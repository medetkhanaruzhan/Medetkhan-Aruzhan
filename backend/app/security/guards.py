import functools
import hashlib
import hmac
import secrets
import time
from ipaddress import ip_address
from datetime import timedelta
from flask import abort, current_app, g, request, session
from sqlalchemy import case
from sqlalchemy.dialects.postgresql import insert
from ..extensions import db
from ..models import Administrator, RateLimit, now


def source():
    if current_app.config.get("TRUST_VERCEL_PROXY"):
        try:
            return str(ip_address(request.headers.get("X-Vercel-Forwarded-For", "")))
        except ValueError:
            pass
    return request.remote_addr or "unknown"


def origin_allowed(kind, origin=None):
    origin = request.headers.get("Origin") if origin is None else origin
    return bool(origin) and origin in (current_app.config[kind + "_ORIGIN"],
                                      *current_app.config.get("VERCEL_ORIGINS", ()))


def bucket(value):
    return hmac.new(current_app.secret_key.encode(), str(value).encode(), hashlib.sha256).hexdigest()


def consume(scope, key, limit, seconds):
    stamp = now()
    expired = RateLimit.expires_at <= stamp
    stmt = insert(RateLimit).values(scope=scope, bucket_hash=bucket(key), count=1,
        window_started_at=stamp, expires_at=stamp + timedelta(seconds=seconds))
    stmt = stmt.on_conflict_do_update(index_elements=["scope", "bucket_hash"], set_={
        "count": case((expired, 1), else_=RateLimit.count + 1),
        "window_started_at": case((expired, stamp), else_=RateLimit.window_started_at),
        "expires_at": case((expired, stamp + timedelta(seconds=seconds)), else_=RateLimit.expires_at),
    }).returning(RateLimit.count)
    count = db.session.execute(stmt).scalar_one()
    db.session.commit()
    if count > limit:
        abort(429, description="Too many requests")


def csrf():
    expected = session.get("csrf", "")
    supplied = request.headers.get("X-CSRF-Token", "")
    if not expected or not hmac.compare_digest(expected, supplied):
        abort(403, description="Invalid CSRF token")


def authenticated(fn):
    @functools.wraps(fn)
    def wrapped(*args, **kwargs):
        stamp = time.time()
        admin = db.session.get(Administrator, session.get("admin_id")) if session.get("admin_id") else None
        if not admin or not admin.enabled or admin.session_version != session.get("version") or stamp - session.get("born", 0) > 28800 or stamp - session.get("seen", 0) > 1800:
            session.clear()
            abort(401, description="Authentication required")
        # Origin is independent of CORS and is also enforced on same-origin writes.
        if request.method not in ("GET", "HEAD", "OPTIONS"):
            if not origin_allowed("ADMIN"):
                abort(403, description="Origin denied")
            csrf()
        session["seen"] = stamp
        g.admin = admin
        return fn(*args, **kwargs)
    return wrapped


def new_csrf():
    session["csrf"] = secrets.token_urlsafe(32)
    return session["csrf"]
