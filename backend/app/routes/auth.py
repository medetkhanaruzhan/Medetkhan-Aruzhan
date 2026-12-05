import time
from flask import Blueprint, abort, current_app, jsonify, request, session
from werkzeug.security import check_password_hash, generate_password_hash
from ..extensions import db
from ..models import Administrator, RateLimit, now
from ..schemas.validation import email, password
from ..security.guards import authenticated, consume, csrf, new_csrf, source, bucket

bp = Blueprint("auth", __name__)
DUMMY_HASH = generate_password_hash("not-an-account-password", method="scrypt")


@bp.get("/auth/csrf")
def token():
    return jsonify(csrfToken=new_csrf())


@bp.post("/auth/login")
def login():
    if request.headers.get("Origin") != current_app.config["ADMIN_ORIGIN"]:
        abort(403)
    csrf()
    data = request.get_json()
    if not isinstance(data, dict):
        abort(422)
    account = email(data.get("email")).lower()
    candidate = data.get("password")
    if not isinstance(candidate, str) or len(candidate) > 128:
        abort(422)
    for scope, key in (("login-account", account), ("login-source", source())):
        row = db.session.get(RateLimit, (scope, bucket(key)))
        if row and row.count >= 5 and row.expires_at > now():
            abort(429, description="Too many requests")
    admin = db.session.execute(db.select(Administrator).filter_by(username_normalized=account)).scalar_one_or_none()
    valid = check_password_hash(admin.password_hash if admin else DUMMY_HASH, candidate)
    if not admin or not admin.enabled or not valid:
        from datetime import timedelta
        for scope, key in (("login-account", account), ("login-source", source())):
            consume(scope, key, 5, 900)
            row = db.session.get(RateLimit, (scope, bucket(key)))
            if row.count >= 5:
                row.expires_at = now() + timedelta(minutes=15)
                row.blocked_until = row.expires_at
                db.session.commit()
        abort(401, description="Invalid credentials")
    admin.session_version += 1
    db.session.commit()
    session.clear()
    session.permanent = True
    session.update(admin_id=admin.id, version=admin.session_version, born=time.time(), seen=time.time())
    return jsonify(email=admin.username_normalized, csrfToken=new_csrf())


@bp.get("/auth/me")
@authenticated
def me():
    from flask import g
    return jsonify(email=g.admin.username_normalized, csrfToken=session["csrf"])


@bp.post("/auth/logout")
@authenticated
def logout():
    from flask import g
    g.admin.session_version += 1
    db.session.commit()
    session.clear()
    return "", 204


@bp.post("/auth/password")
@authenticated
def change_password():
    from flask import g
    data = request.get_json()
    if not isinstance(data, dict):
        abort(422)
    old = data.get("current_password")
    if not isinstance(old, str) or not check_password_hash(g.admin.password_hash, old):
        abort(422, description="Current password is invalid")
    new = password(data.get("new_password"))
    if new != data.get("confirmation"):
        abort(422, description="Password confirmation differs")
    g.admin.password_hash = generate_password_hash(new, method="scrypt")
    g.admin.session_version += 1
    db.session.commit()
    session.clear()
    return "", 204
