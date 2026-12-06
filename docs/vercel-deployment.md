# Vercel production preparation

2026-12-06 · Asia/Almaty. Repository preparation only: **no Vercel deployment, project creation, production migration, production seed, account creation or data reset was performed**. The owner explicitly chose Vercel for both frontend and backend, superseding the earlier split-host implementation target. Teacher acceptance of hosting is a separate academic matter.

## Architecture and exact project settings

Use one Vercel project rooted at the **repository root (`.`)**, not `frontend` or `backend`. [Vercel Services](https://vercel.com/docs/services) is currently Beta on all plans. It builds the two existing applications together under one origin; no framework rewrite or design change.

| Setting | Value |
| --- | --- |
| Proposed project name | `medetkhan-aruzhan-portfolio` (not created) |
| Git repository | `medetkhanaruzhan/Medetkhan-Aruzhan` |
| Production branch | `codex/phase-02-content`, the current reviewed branch |
| Root Directory | `.` / repository root |
| Root Framework Preset | Other; service frameworks are specified in `vercel.json` |
| Root Install/Build/Output overrides | Leave unset; do not override the service settings |
| Node.js Version | 24.x |
| System Environment Variables | Automatically expose enabled |
| Fluid Compute | Enabled/default; no custom memory requirement |
| Function region | Backend `wsgi.py`: `cle1`, near the chosen Neon Ohio region |
| Function max duration | 30 seconds |
| Git automatic deployments | **Disabled** by `git.deploymentEnabled: false`; retain this until explicitly authorized |
| Preview database | A separate Neon branch, never the production connection |

| Service | Root | Framework/entry | Install/build/output |
| --- | --- | --- | --- |
| frontend | `frontend` | `vite` | `npm ci`; `npm run build`; `dist` |
| backend | `backend` | `flask`; `wsgi:app` | Vercel Python builder installs pinned `requirements.txt`; Python 3.14 from `.python-version` |

Top-level ingress sends `/api` and `/api/*` to Flask, preserving the complete path. All other requests enter the frontend service. Frontend SPA rewrites cover `/`, `/en/**`, `/kk/**`, `/ru/**`, `/nl/**` and `/admin/**`. These include locale roots, project detail pages, custom 404s within a locale and old university-route redirects. Unknown non-locale paths use the platform's 404 behavior. Static `/assets`, `/fonts`, `/images` and favicon stay outside SPA rewrites. All 18 reviewed media assets are copied from `frontend/public` by Vite and delivered by the frontend CDN.

The initial generic service catch-all also rewrote Vite virtual modules during real `vercel dev`; the final explicit namespaces avoid HTML responses for JavaScript/media. `/api/v1/unknown-resource` remains a JSON 404, never SPA HTML.

[Service-scoped configuration](https://vercel.com/docs/services/config-reference), [Python runtime/entrypoints](https://vercel.com/docs/functions/runtimes/python) and [function regions](https://vercel.com/docs/functions/configuring-functions/region) informed this configuration. No legacy `builds`/community runtime or `app.run()` server loop is required.

## Environment variables

Set values privately in the intended project's **Settings → Environment Variables**. Do not paste credentials into chat, VITE-prefixed variables, CLI arguments, screenshots or Git. Production and Preview need separate values/secrets.

| Name | Where / value |
| --- | --- |
| `DATABASE_URL` | Required runtime Secret. Neon **pooled** PostgreSQL URI, `sslmode=require` or `verify-full`. Standard `postgresql://` is normalized to Psycopg. Production uses the chosen project/production branch; Preview uses an isolated branch. |
| `SECRET_KEY` | Required runtime Secret, stable across instances, randomly generated with at least 32 characters; distinct in Preview/Production. Never generate a new key on every startup. |
| `FLASK_ENV` | Set `production` in both Vercel Production and Preview. Hosted functions fail closed if set to development/testing. |
| `FRONTEND_ORIGIN` | Optional on Vercel when system URLs are exposed. For a custom canonical domain, set an exact `https://domain` origin without a path. |
| `ADMIN_ORIGIN` | Optional; defaults to the frontend origin. Set the same exact canonical origin when overriding. |
| `DATABASE_URL_UNPOOLED` | **Operator-only** direct Neon URI for migrations. Same branch/database as runtime, no `-pooler` host. Normal function requests do not need it. |
| `ADMIN_EMAIL` | Optional operator-only default for the interactive `create-admin` command. Password is entered hidden, not in an env var/argument. |
| `VITE_API_BASE_URL` | Leave empty/unset for this same-origin architecture. Only public configuration may use `VITE_*`. |

Vercel supplies `VERCEL`, `VERCEL_ENV`, `VERCEL_URL`, `VERCEL_BRANCH_URL` and `VERCEL_PROJECT_PRODUCTION_URL`; do not invent their values. The application trusts only exact configured/platform origins, never a client-supplied Host or forwarded Host. Preview excludes the production alias by default. Redirect additional public domains to the canonical domain or explicitly configure the intended origin. There is no `*.vercel.app` CSRF allowlist.

`API_PROXY_TARGET`, `PLAYWRIGHT_SERVE_BUILD`, `VERCEL_LOCAL_URL`, `TEST_DATABASE_URL` and `E2E_CREDENTIALS_PATH` are local/test settings, not production secrets to configure. Local `.env`, all `.vercel` metadata/pulls, caches and test output are ignored. `.vercelignore` excludes environment files, docs/AI evidence, dependencies and private material from source uploads; public assets/build inputs are preserved.

## Database status and safe operator commands

The owner selected **spring-haze-47821236**, organization aruzhan, primary branch **production** (`br-red-heart-be61fssm`), database **neondb**, region **aws-us-east-2**. Read-only SQLAlchemy/Psycopg probes verified both direct and pooled connections with **client TLS enabled**. The database contains **zero public tables**. No migration, seed or administrator was created there. Credentials were passed through an echo-disabled input channel and kept out of files, arguments and logs.

This empty schema is the principal release blocker: `/health` can connect but content/auth/CMS require the nine application tables and actual reviewed data. Do not point destructive test fixtures or `prepare_e2e.py` at Neon.

Use a trusted operator machine and full repository checkout. Install the pinned runtime/migration packages, and keep the selected target's variables in a **private, permission-600 file outside the checkout**, for example `/secure/path/portfolio-production.env`. Include `FLASK_ENV=production`, pooled `DATABASE_URL`, matching direct `DATABASE_URL_UNPOOLED`, stable `SECRET_KEY`, and the exact HTTPS frontend/admin origins (needed for local CLI without Vercel system metadata). Review inherited environment variables too: Flask does not replace already-exported values with an env file.

From the repository root:

```sh
python3.14 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements.txt
cd backend
export PORTFOLIO_PROD_ENV=/secure/path/portfolio-production.env
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi db current
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi db heads
```

Expected source head is `2b1ee7e8a0cf`. Verify the direct target in Neon Console and review `migrations/versions/2b1ee7e8a0cf_initial_nine_tables.py`. If a database already has unversioned/conflicting tables, stop and inspect; do not stamp or reset it. Before future changes to non-empty data, arrange a verified recovery point. Only when the operator deliberately approves applying the reviewed migration:

```sh
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi db upgrade
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi db check
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi check-deployment
```

Production migration selection rejects a missing direct URI, pooled migration host, non-TLS URI or a direct/runtime branch/database mismatch. Migrations are **not** run by build scripts, app import, cold starts or public HTTP endpoints. `check-deployment` executes a read-only transaction, checks the real migration revision/tables and reports counts without credentials. `--ready` additionally requires an enabled administrator and published profile/projects.

## Reviewed seed and administrator setup

These are separate, deliberate operator actions, not part of deploy/build. Review the existing manifests first. The supplied owner facts were previously authorized; the commands add missing entries, retain later CMS edits/drafts, and only apply explicitly known old-value corrections:

```sh
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi seed --publish-owner-content
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi import-github-projects
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi apply-owner-updates
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi apply-final-refinement
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi create-admin
.venv/bin/flask --env-file "$PORTFOLIO_PROD_ENV" --app wsgi check-deployment --ready
```

`create-admin` prompts for email and a hidden password/confirmation, validates it, hashes with scrypt and refuses to overwrite an existing account. There is no default password/public registration/setup/reset URL. Expected initial reviewed catalog: 20 projects, 15 personal skills, 29 subjects, 3 links and 18 reviewed media assets (15 personal/editorial + 3 project covers). No certificate/private badge is added. Repeated import/upgrade safety was tested only in a fresh isolated local database, not by modifying the chosen Neon branch.

The runtime uses NullPool, bounded connection timeout and disabled automatic prepared statements for PgBouncer. Sessions, revocation, contact/nonces and rate limits persist in PostgreSQL across serverless instances. Cookies are Secure/HttpOnly/SameSite=Lax in production. CSRF remains required for administrator writes. Validated `X-Vercel-Forwarded-For` is used only when actually hosted on Vercel, so local/direct callers cannot choose their throttling identity with a header. Contact persists to the inbox; outbound email is not implemented.

## Manual Vercel setup and release (not executed)

The desktop Vercel connector requires reauthentication. CLI 68.0.0 is authenticated in its current account/team, but this repository is not linked and no matching portfolio project was found; the unrelated existing project was left untouched. Choose/confirm the intended owner/team before creating anything.

The following setup commands are for the operator later; none were run here:

```sh
# From the repository root, after confirming the intended team:
vercel project create medetkhan-aruzhan-portfolio --scope YOUR_TEAM
vercel link --project medetkhan-aruzhan-portfolio --scope YOUR_TEAM
vercel project inspect --non-interactive
```

Confirm the settings table above, add private Production/Preview variables, expose system metadata, and confirm root `.`. Linking is local configuration, not publication. Do not use an unrelated existing project. Connecting Git through the dashboard normally offers an initial Deploy action: **do not click it before release is authorized**. The committed Git deployment suppression prevents automatic push deployments, not deliberate manual releases. [Official Git deployment controls](https://vercel.com/docs/project-configuration/git-configuration).

After schema/content/admin readiness, a real project build and explicit release authorization:

```sh
vercel pull --environment=production
vercel build --prod
vercel deploy --prebuilt --prod --skip-domain
# Inspect and test the returned staged production deployment before promotion:
vercel promote DEPLOYMENT_URL
```

A staged production deployment is already a deployment; neither deploy nor promote was executed in this task. CLI/project builds need the intended project/account settings; this unlinked checkout cannot prove a cloud build. Secret-type variables may not be included in pulled files; supply missing local validation secrets privately rather than printing/pasting them. Keep `.vercel` out of Git. Leave Git auto-deployment disabled until separately approved.

Post-release checks: `/api/v1/health`, all four locales/themes, deep links/reload, image MIME/content, custom 404, CSRF/origin rejection, real secure cookies, administrator CRUD and contact→inbox using an isolated preview database first. Inspect production logs without publishing credentials/messages. Configure and verify the existing 90-day retention/backup procedure separately; no destructive cleanup schedule or endpoint was added under this request.

## Actual verification and remaining blockers

- Current `vercel.json` validates against the live official schema. Native Vercel CLI detects both services and routes API/static assets locally. No cloud deployment/build or account mutation.
- Python 3.14 Linux x86_64 binary-wheel resolution succeeded for all 16 pinned runtime dependencies; dev/audit/Pillow packages stay in the separate full lock file.
- 52 isolated PostgreSQL Pytest passed, including production defaults, secure-cookie/HTTPS policy, exact origins, preview CSRF, trusted proxy handling, migration guards and read-only readiness checks.
- TypeScript, ESLint, 3 Vitest and Vite production build passed. After integrating the remote updates, all 7 Chrome Playwright tests passed **against built `dist`**, including actual login/CMS/alternative-text updates/contact/inbox/logout, all four locales/themes and responsive matrices. The additional native Vercel Services Chrome smoke passed (13.0 s): API/JSON 404, SPA deep links, all 18 manifest media assets, four locales/two themes, real login, CSRF rejection, CMS public refresh, contact/inbox and logout.
- Isolated local upgrade → repeated upgrade → migration check → `check-deployment --ready` passed. Existing owner preview and selected Neon data were not reset. Tests use newly created local `_test`/`_e2e` databases only.
- UI source/public assets match remote commit f8e80e9. Its newer design/media changes were preserved; merged CSS/JS output is 39.80 kB/392.08 kB (9.31/112.61 kB gzip). No additional website design change was made by this deployment task.

Remaining: create/select/link the intended Vercel project; set private variables; apply reviewed migrations/seed/admin setup to the currently empty chosen Neon database; isolate Preview; run the actual Vercel build and, only after authorization, hosted HTTPS/session/routing checks. Services Beta availability, final domain and operational retention/backup verification remain release considerations. No deployed URL, successful cloud build or completed production CMS is claimed.

## Concurrent remote changes

Before pushing, fetch revealed three newer owner/content commits: 8323125, 4935671 and f8e80e9. They were merged, retaining the updated portrait, footer/About/University Life, three project covers and two museum photos. Documentation conflicts preserve both evidence histories; the existing visual E-11 entry stays intact and this deployment entry is E-12. The native media check now follows the reviewed manifest instead of a fixed count. The CMS regression edits a visible alternative text and confirms stored captions via API, respecting the remotely requested caption-free editorial design. Fresh post-merge local fixtures prevent old importer-preserved text from masquerading as current source.
