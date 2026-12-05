# Database implementation

Nine application tables implement the approved logical model. Alembic maintains an additional migration version table.

| Model/table | Implemented responsibility |
| --- | --- |
| Administrator / administrators | Normalized unique account, hashed password, enabled flag and revocation version |
| ContentItem / content_items | Typed content, publication/order, optional parent and semester, evidence, URLs, dates and issuer |
| Translation / translations | Composite content/locale PK, four locale allowlist, title/summary/body/contribution |
| ProjectSkill / project_skills | Composite key, project/skill FKs and service-side kind checks |
| Media / media | Safe reference, rights, dimensions, size/type caps and approval |
| ContentMedia / content_media | Roles/ordering, unique cover slot and FK policies |
| MediaTranslation / media_translations | Localized alt and captions |
| ContactMessage / contact_messages | Private minimal fields, UTC receipt time and read state |
| RateLimit / rate_limits | Atomic PostgreSQL upserts for durable limits, source HMAC and expiry |

Shared created/updated timestamps are ORM maintained on editable records. PostgreSQL FK/unique/CHECK constraints protect locale, kind, status, dimensions and relationships. Date/issuer fields implement requested activity/achievement metadata without adding tables. Subject is stored under the approved T4 adjustment. Existing source IDs become stable lowercase slugs and serialize back to uppercase T2 IDs where required.

## Migration and seeding

Run flask --app wsgi db upgrade from backend after configuration. The initial revision is generated SQLAlchemy/Alembic table DDL with reproducible constraints, not runtime create_all. flask --app wsgi db check verifies metadata parity. Offline SQL is available with flask --app wsgi db upgrade --sql. No production downgrade or drop was performed.

DATABASE_URL is used for requests. DATABASE_URL_UNPOOLED overrides migration connections only outside testing. Automated tests force the isolated configured test URL, preventing an inherited production migration URL from being used. Neon requires TLS. Actual Neon connectivity remains unverified because credentials are absent.

flask --app wsgi seed imports missing four-language records idempotently. Default imports are drafts. The explicit --publish-owner-content flag publishes only supplied owner facts and policy drafts when complete; it excludes suggested skills, absent content, social placeholders and projects. Existing records and human edits are preserved on every rerun. Local verification inserted 39 records and then 0. All 29 courses retain unknown completion. The privacy seed adds localized notice of the subject field.

flask --app wsgi cleanup removes messages older than 90 days and expired throttle metadata. Arrange daily controlled maintenance before production and align backup expiry/restore policy. Private dumps must remain outside Git and the public web root.
