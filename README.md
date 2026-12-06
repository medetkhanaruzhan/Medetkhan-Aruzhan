# Aruzhan Medetkhan · Full-stack Portfolio

React/TypeScript/Vite frontend and Flask/SQLAlchemy/PostgreSQL backend. English, Kazakh, Russian and Dutch public content, light/dark themes and an authenticated content management interface.

## macOS local setup

Use Node 22.12+ or 24, Python 3.12+ and PostgreSQL 16+. Verification used Node 24 and Python 3.14. From the repository directory (its name begins with a space):

```sh
python3 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements.lock.txt
npm --prefix frontend ci
cp backend/.env.example backend/.env
```

Edit backend/.env privately. For a local PostgreSQL cluster, set DATABASE_URL to a local database URL using the postgresql+psycopg scheme. Generate a random SECRET_KEY and write it directly into the ignored .env file; never paste it into evidence. FRONTEND_ORIGIN and ADMIN_ORIGIN must match the browser address exactly, for example http://127.0.0.1:5173. Set FLASK_ENV=development.

One isolated local PostgreSQL option using a fresh directory and loopback-only trust authentication is below. Use this only for local development, with no production data. The port must be free.

```sh
export PORTFOLIO_PGDATA="$(mktemp -d /tmp/portfolio-local-XXXXXX)"
/opt/homebrew/opt/postgresql@16/bin/initdb -D "$PORTFOLIO_PGDATA/data" -A trust -U portfolio_local --encoding=UTF8
/opt/homebrew/opt/postgresql@16/bin/pg_ctl -D "$PORTFOLIO_PGDATA/data" -l "$PORTFOLIO_PGDATA/server.log" -o "-h 127.0.0.1 -p 55439 -k $PORTFOLIO_PGDATA" start
/opt/homebrew/opt/postgresql@16/bin/createdb -h 127.0.0.1 -p 55439 -U portfolio_local portfolio_local
/opt/homebrew/opt/postgresql@16/bin/createdb -h 127.0.0.1 -p 55439 -U portfolio_local portfolio_test
```

The matching development DATABASE_URL is postgresql+psycopg://portfolio_local@127.0.0.1:55439/portfolio_local. Leave DATABASE_URL_UNPOOLED empty locally or use the same local URL.

```sh
cd backend
.venv/bin/flask --app wsgi db upgrade
.venv/bin/flask --app wsgi db check
.venv/bin/flask --app wsgi seed
.venv/bin/flask --app wsgi create-admin
.venv/bin/flask --app wsgi run --host 127.0.0.1 --port 5001
```

The seed defaults to drafts. Review/publish in CMS, or explicitly run seed --publish-owner-content for the supplied owner facts in an isolated preview. Re-running the seed preserves edits. Administrator creation prompts for email and a confirmed password. No default credentials exist.

In a second terminal at the repository root:

```sh
npm --prefix frontend run dev -- --host 127.0.0.1
```

Open /en for public pages and /admin/login for administration at the Vite URL. Vite proxies /api to Flask on port 5001 while preserving the browser Origin. To use another backend locally, set API_PROXY_TARGET when launching Vite. If browser port changes, update the backend origin settings and restart it.

## Verification

```sh
npm --prefix frontend run typecheck
npm --prefix frontend run lint
npm --prefix frontend test
npm --prefix frontend run build
cd backend
TEST_DATABASE_URL=postgresql+psycopg://portfolio_local@127.0.0.1:55439/portfolio_test .venv/bin/pytest
```

Pytest refuses remote or non-test database names before its isolated TRUNCATE cleanup. It applies Alembic migrations, never production create/drop operations. requirements.lock.txt pins the verified environment including test/audit tooling.

Full-stack Playwright expects installed Chrome, Vite on 4173 and the backend configured with FRONTEND_ORIGIN/ADMIN_ORIGIN=http://127.0.0.1:4173. Use a separate local database ending in _e2e, run migrations there, then backend/.venv/bin/python backend/scripts/prepare_e2e.py with that backend configuration. The helper generates a private /tmp/portfolio-e2e-credentials.json and imports isolated seed facts. It refuses remote/non-test databases. Then run npm --prefix frontend run test:e2e -- --workers=1. Do not run this against production data.

## Deployment and secrets

The current owner-selected target is **one Vercel Services project** for the Vite frontend and Flask API under the same origin. See [the exact deployment guide](docs/vercel-deployment.md) for settings, variables, migration/admin commands, verification and blockers. Earlier InfinityFree/split-host records remain historical evidence; this request does not claim teacher approval.

Use repository Root Directory `.`, Node 24.x, frontend service root `frontend` with `npm ci`/`npm run build`/`dist`, and backend service root `backend` with `wsgi:app`, Python 3.14 and the pinned runtime `requirements.txt`. Local development/tests still use `requirements.lock.txt`. Services is Beta; no cloud project or deployment was created. Git automatic deployment is explicitly disabled in `vercel.json`.

Set private `DATABASE_URL`, stable `SECRET_KEY` and `FLASK_ENV=production` in the correct Vercel environment. API calls remain relative; leave `VITE_API_BASE_URL` unset. Exact custom origins may use FRONTEND_ORIGIN/ADMIN_ORIGIN; otherwise trusted Vercel system URL metadata is used. Credentials must never use VITE-prefixed variables. Secure/HttpOnly/SameSite=Lax sessions and CSRF/origin checks remain enabled.

Run migrations/seed/admin creation manually from a trusted checkout, not from builds or requests. Production migration commands require matching direct `DATABASE_URL_UNPOOLED` with TLS. `flask --app wsgi check-deployment --ready` is a read-only readiness check; it never migrates, seeds or creates accounts. No reset/stamp/downgrade/setup endpoint was added. Configure retention/backup operations separately; no destructive cleanup was run or scheduled.

The owner chose Neon project spring-haze-47821236 / production / neondb. Direct and pooled client TLS connections were verified read-only; it currently has zero public tables. Review/apply the migrations and reviewed data/admin setup before release. Actual cloud build, hosted HTTPS/session checks and final domain remain unverified until the intended project is configured and deployment is explicitly authorized.

Latest preparation checks: 52 PostgreSQL Pytest, 3 Vitest, 7 Playwright tests against built dist plus 1 native Vercel Services test; TypeScript/ESLint/build/schema validation and Linux Python-wheel resolution passed. Website UI/assets are unchanged.

## Reviewed GitHub projects and latest design revision

The 2026-12-06 update follows the second supplied Stitch reference. It adds 20 reviewed project/mini-project descriptions in four languages, with sources and team contributions in [docs/17-github-project-catalog.md](docs/17-github-project-catalog.md). Import them explicitly after migrations/owner seed:

```sh
cd backend
.venv/bin/flask --app wsgi import-github-projects
```

The command publishes the reviewed manifest, adds project technology tags and the supplied GitHub profile, and preserves existing CMS edits/drafts. Repeat imports insert zero. No schema change is required. Review manifest facts and translations before use outside the local preview. Technology tags are excluded from the personal Skills collection.

For browser tests, run prepare_e2e.py before each full suite (it resets only isolated test rate buckets and rotates the synthetic account password), then run this importer in that E2E database. The suite uses one worker to keep CMS mutations isolated from catalog-count checks. A second local API at 5002 can be tested with `API_PROXY_TARGET=http://127.0.0.1:5002 npm --prefix frontend run test:e2e`; set that API’s exact allowed origins to http://127.0.0.1:4173. Keep the owner preview API at 5001 independent. Actual results, screenshots and remaining release limitations are in [docs/18-frontend-refresh-verification.md](docs/18-frontend-refresh-verification.md).

## Stitch fidelity and confirmed owner content

The current correction restores the original floral artwork, mosaic portrait mat, reference fonts and language/social buttons. Confirmed skills and supplied LinkedIn/Instagram links are persisted through an explicit content update:

```sh
cd backend
.venv/bin/flask --app wsgi apply-owner-updates
```

Run it after migrations and the reviewed GitHub import. It preserves later custom CMS edits and publication choices; repeat runs change zero records. School information is shown only on Education. Missing portraits retain the source design’s botanical placeholder. `scripts/prepare_e2e.py` now prepares owner updates and the catalog automatically on isolated local test databases. Actual results and asset provenance are in [docs/19-stitch-fidelity-correction.md](docs/19-stitch-fidelity-correction.md).

## Final personal-content refinement

The current audit, changes, photo inventory, tests and submission limits are consolidated in [docs/final-refinement.md](docs/final-refinement.md). Main navigation has seven destinations; activities and achievements share University Life, while their admin management stays separate. Plans and Privacy are footer-only. About contains the confirmed interests/languages, and Home uses the owner's selected IMG_8581 portrait.

After the existing reviewed seed/catalog/owner-update commands, explicitly import the new approved prose, policies and twelve photographs:

```sh
cd backend
.venv/bin/flask --app wsgi apply-final-refinement
```

Re-running preserves CMS edits/drafts and changes zero. No migration is needed. Manage the new interest/future records under Admin Profile; edit image alternatives/captions/review metadata under Settings and assign media in the content editor. Files are reviewed static references, not an upload service. The private Choice QR badge and duplicate group image are excluded. E2E preparation includes this importer automatically.

Latest local verification: 37 Pytest, 3 Vitest, 7 Chrome Playwright tests, TypeScript, ESLint, migration check and production build passed. Public axe scans cover 88 combinations with zero tagged WCAG A/AA violations; independent/manual review, fluent admin localization, hosted performance/TLS/Neon and submission PDFs/demo remain outstanding. No deployment has occurred.
