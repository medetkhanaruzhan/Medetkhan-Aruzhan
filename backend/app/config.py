import os
from datetime import timedelta
from sqlalchemy.pool import NullPool
from sqlalchemy.engine import make_url
from urllib.parse import urlsplit


def database_url(value):
    if value.startswith("postgres://"):
        value = value.replace("postgres://", "postgresql+psycopg://", 1)
    elif value.startswith("postgresql://"):
        value = value.replace("postgresql://", "postgresql+psycopg://", 1)
    if not value.startswith("postgresql+psycopg://"):
        raise RuntimeError("A PostgreSQL DATABASE_URL is required")
    return value


def exact_origin(value, production=False):
    """Validate an origin, never a wildcard, path or client-supplied Host."""
    try:
        parsed = urlsplit(value)
        valid = (parsed.scheme in (("https",) if production else ("http", "https"))
                 and parsed.hostname and not parsed.username and not parsed.password
                 and parsed.path in ("", "/") and not parsed.query and not parsed.fragment
                 and "*" not in parsed.netloc and parsed.port != 0)
    except (ValueError, TypeError):
        valid = False
    if not valid:
        raise RuntimeError("Configure an exact HTTPS origin in production (no path or wildcard)")
    return f"{parsed.scheme}://{parsed.netloc}".rstrip("/")


def vercel_origins(mode):
    if os.environ.get("VERCEL") != "1" or mode != "production":
        return ()
    names = ["VERCEL_URL", "VERCEL_BRANCH_URL"]
    if os.environ.get("VERCEL_ENV") == "production":
        names.append("VERCEL_PROJECT_PRODUCTION_URL")
    return tuple(exact_origin("https://" + os.environ[name], True)
                 for name in names if os.environ.get(name))


def require_database_tls(uri):
    if make_url(uri).query.get("sslmode") not in ("require", "verify-full"):
        raise RuntimeError("Production PostgreSQL requires TLS")


def migration_url(configured, testing=False, production=False):
    """Select a direct migration target without silently crossing Neon branches."""
    if testing:
        return configured
    direct = os.environ.get("DATABASE_URL_UNPOOLED")
    if production and not direct:
        raise RuntimeError("Production migrations require DATABASE_URL_UNPOOLED")
    target = database_url(direct or configured)
    destination, runtime = make_url(target), make_url(configured)
    if destination.host and destination.host.split(".")[0].endswith("-pooler"):
        raise RuntimeError("Migrations require a direct, non-pooled PostgreSQL connection")
    if production:
        require_database_tls(target)
        def endpoint(host):
            parts = (host or "").split(".")
            parts[0] = parts[0].removesuffix("-pooler")
            return ".".join(parts)
        if endpoint(destination.host) != endpoint(runtime.host) or destination.database != runtime.database:
            raise RuntimeError("Migration and runtime URLs must target the same database and Neon branch")
    return target


class Config:
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"poolclass": NullPool, "pool_pre_ping": True,
                                "connect_args": {"connect_timeout": 10, "prepare_threshold": None}}
    MAX_CONTENT_LENGTH = 65536
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_NAME = "portfolio_admin"
    PERMANENT_SESSION_LIFETIME = timedelta(hours=8)
    CONTACT_MIN_AGE = 3
    FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../frontend/dist"))


class DevelopmentConfig(Config):
    SESSION_COOKIE_SECURE = False


class TestingConfig(Config):
    TESTING = True
    SESSION_COOKIE_SECURE = False


class ProductionConfig(Config):
    SESSION_COOKIE_SECURE = True
