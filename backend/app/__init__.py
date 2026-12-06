import os
import secrets
from pathlib import Path
from flask import Flask, abort, jsonify, request, send_from_directory
from dotenv import load_dotenv
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from werkzeug.exceptions import HTTPException
from .config import DevelopmentConfig, TestingConfig, ProductionConfig, database_url, exact_origin, vercel_origins, require_database_tls
from .extensions import db, migrate


def create_app(overrides=None):
    on_vercel = os.environ.get("VERCEL") == "1"
    hosted = on_vercel and os.environ.get("VERCEL_ENV") != "development"
    if not on_vercel:
        load_dotenv(Path(__file__).resolve().parents[1] / ".env", override=False)
    app = Flask(__name__, static_folder=None)
    mode = os.environ.get("FLASK_ENV", "production" if hosted else "development")
    if hosted and mode != "production":
        raise RuntimeError("Hosted Vercel environments require FLASK_ENV=production")
    variants = {"development": DevelopmentConfig, "testing": TestingConfig, "production": ProductionConfig}
    if mode not in variants:
        raise RuntimeError("Unsupported FLASK_ENV")
    app.config.from_object(variants[mode])
    key = os.environ.get("SECRET_KEY", "")
    deployment_origins = vercel_origins(mode)
    default_origin = (deployment_origins[-1] if os.environ.get("VERCEL_ENV") == "production"
                      else deployment_origins[0]) if deployment_origins else "http://127.0.0.1:5173"
    frontend_origin = os.environ.get("FRONTEND_ORIGIN") or default_origin
    app.config.update(
        SQLALCHEMY_DATABASE_URI=database_url(os.environ.get("DATABASE_URL", "postgresql+psycopg://localhost/portfolio")),
        SECRET_KEY=key,
        FRONTEND_ORIGIN=frontend_origin,
        ADMIN_ORIGIN=os.environ.get("ADMIN_ORIGIN") or frontend_origin,
        VERCEL_ORIGINS=deployment_origins,
        TRUST_VERCEL_PROXY=hosted,
        SESSION_COOKIE_SECURE=mode == "production",
        TESTING=mode == "testing",
        ENVIRONMENT=mode,
    )
    if overrides:
        app.config.update(overrides)
    if len(app.config["SECRET_KEY"]) < 32 or app.config["SECRET_KEY"].startswith("replace-"):
        raise RuntimeError("Set a random SECRET_KEY of at least 32 characters")
    for name in ("FRONTEND_ORIGIN", "ADMIN_ORIGIN"):
        app.config[name] = exact_origin(app.config[name], mode == "production")
    if mode == "production":
        require_database_tls(app.config["SQLALCHEMY_DATABASE_URI"])
    db.init_app(app)
    migrate.init_app(app, db, directory=str(Path(__file__).resolve().parents[1] / "migrations"))
    from .routes import public, auth, admin, contact
    for prefix in ("/api/v1", "/api"):
        for module in (public, auth, admin, contact):
            app.register_blueprint(module.bp, url_prefix=prefix, name=module.bp.name + prefix.replace("/", "_"))

    @app.before_request
    def options():
        if request.method == "OPTIONS":
            return "", 204

    @app.after_request
    def headers(response):
        origin = request.headers.get("Origin")
        is_admin = "/admin" in request.path or "/auth" in request.path
        from .security.guards import origin_allowed
        if origin_allowed("ADMIN" if is_admin else "FRONTEND", origin):
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Vary"] = "Origin"
            response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, PATCH, DELETE, OPTIONS"
            response.headers["Access-Control-Allow-Headers"] = "Content-Type, X-CSRF-Token, X-Contact-Token"
            if is_admin:
                response.headers["Access-Control-Allow-Credentials"] = "true"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Cache-Control"] = "no-store"
        if app.config["ENVIRONMENT"] == "production":
            response.headers["Strict-Transport-Security"] = "max-age=31536000"
        return response

    @app.errorhandler(Exception)
    def errors(error):
        db.session.rollback()
        if isinstance(error, HTTPException):
            return jsonify(error={"code": error.code, "message": error.description}), error.code
        if isinstance(error, IntegrityError):
            return jsonify(error={"code": 409, "message": "Conflicting record or relationship"}), 409
        if isinstance(error, SQLAlchemyError):
            return jsonify(error={"code": 503, "message": "Data service unavailable"}), 503
        app.logger.error("Request failed; reference %s", secrets.token_hex(8))
        return jsonify(error={"code": 500, "message": "Service unavailable"}), 500

    @app.route("/admin", defaults={"path": ""})
    @app.route("/admin/<path:path>")
    def admin_spa(path):
        if not Path(app.config["FRONTEND_DIST"], "index.html").exists():
            abort(503, description="Build the administrator frontend first")
        return send_from_directory(app.config["FRONTEND_DIST"], "index.html")

    @app.route("/assets/<path:path>")
    def assets(path):
        return send_from_directory(Path(app.config["FRONTEND_DIST"]) / "assets", path)

    @app.route("/fonts/<path:path>")
    def fonts(path):
        return send_from_directory(Path(app.config["FRONTEND_DIST"]) / "fonts", path)

    @app.route("/images/<path:path>")
    def images(path):
        return send_from_directory(Path(app.config["FRONTEND_DIST"]) / "images", path)

    from .services.seed import register_commands
    register_commands(app)
    from .services.github_import import register_import
    register_import(app)
    from .services.owner_updates import register_owner_updates
    register_owner_updates(app)
    from .services.final_refinement import register_final_refinement
    register_final_refinement(app)
    from .services.deployment import register_deployment_check
    register_deployment_check(app)
    return app
