# Phases 05–07 backend implementation

Flask application factory, separate development/testing/production configurations, four blueprints, SQLAlchemy 2, Psycopg, Flask-Migrate/Alembic and Werkzeug scrypt hashing are implemented under backend/app. REST resources have /api/v1 as canonical prefix and /api compatibility aliases. The frontend consumes the canonical routes.

## Public and contact routes

GET health checks PostgreSQL. GET content returns the locale-aware public snapshot for the current React adapter, including profile title/photo references. GET profile, education, subjects, projects, projects/{slug}, skills, activities, achievements, social-links, future-plans and privacy expose published data only. Locale defaults to en; unsupported values return 400. Missing locale translations fall back to en. Unknown resources return 404. Stable ordering uses sort_order then id; project category is a query filter.

GET contact-token issues a signed, source-bound, short-lived token and minimum delay. POST contact validates name/email/subject/message, rejects honeypot input, checks Origin, validates token timing/expiry, consumes a one-use nonce and limits the source to three accepted attempts per ten-minute window. The API returns an accepted receipt only after commit. Validation is 422, token/origin rejection 403, throttle 429 and storage failure 503. Email notifications are not configured.

## Auth and authorization

Admin is designed for the API origin. Flask can serve frontend/dist at /admin and its asset routes. The public InfinityFree site can use the Vercel API with omitted credentials for reads/contact; admin API requests always use same origin. This avoids third-party cookies. Teacher acceptance of the split hosting remains pending.

GET auth/csrf initializes a random session token. POST auth/login requires exact ADMIN_ORIGIN plus token, generic password failures and persistent account/source throttles. Only failures consume login allowance. Successful login increments session_version, clears prior cookie state and issues renewed authenticated state. GET auth/me verifies account enabled/version, 30-minute idle and eight-hour absolute limits on every request. POST auth/logout and auth/password revoke prior sessions. Password change verifies current password, confirmation and minimum 12-character new password.

The signed cookie contains only identifier/version/timestamps/CSRF, with HttpOnly, SameSite=Lax and Secure in production. SECRET_KEY is mandatory and no default admin exists. CLI create-admin prompts privately for a password.

## Runtime and security

Production requires PostgreSQL TLS and exact HTTPS origins. NullPool bounds the per-request connection lifecycle for serverless deployment. Application errors return safe JSON, database conflicts return 409, and stack traces/private request data are excluded from custom logging. MAX_CONTENT_LENGTH is 64 KiB. Admin reads use no-store and all mutations require backend authentication, exact Origin and CSRF. React escapes plain text, URLs are scheme validated and public data excludes private messages and account details.

No production database is configured. Local verification uses a disposable PostgreSQL 16 cluster. The development server and synthetic accounts are isolated verification tools.
