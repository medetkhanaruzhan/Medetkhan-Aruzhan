# Compact project handoff

Updated 2026-12-06, Asia/Almaty. Latest task: owner-authorized Vercel production preparation, **no deployment**. Read [vercel-deployment.md](vercel-deployment.md) first for exact settings, commands, actual checks and blockers; [final-refinement.md](final-refinement.md) preserves the previous content/design audit.

Remote commits 8323125/4935671/f8e80e9 were integrated without replacing their UI/content changes: updated portrait/footer/About/University Life, three project covers and two additional museum images. Current reviewed manifest has 18 media assets (15 personal/editorial and 3 project covers).

## Repository and authorization

Independent root `/Users/aruzhanmedetkhan/Desktop/ Personal-Portfolio` (leading space), branch `codex/phase-02-content`, origin `https://github.com/medetkhanaruzhan/Medetkhan-Aruzhan.git`. Normal commits/pushes authorized. Verify root/fetch/review/tests/secret scan and remote equality/clean tree. No parent Git, force push, automatic deployment or production data reset. User's latest Vercel request supersedes the previous InfinityFree implementation target; teacher acceptance is not claimed.

## Prepared deployment

Root vercel.json uses Services (Beta), frontend `frontend`/Vite/npm ci/npm run build/dist and backend `backend`/Flask/wsgi:app/Python3.14. Function wsgi.py uses cle1/30s. API prefix preserved; explicit /, four locale and admin SPA rewrites avoid rewriting JavaScript/media. CDN serves existing public assets. `git.deploymentEnabled=false` prevents automatic push deployments. Root `.vercelignore` excludes env/private/docs/dependencies/test output; `.vercel/` is Git-ignored at every level. No cloud project was created or linked.

Runtime requires pooled DATABASE_URL, stable SECRET_KEY and FLASK_ENV=production. Exact FRONTEND_ORIGIN/ADMIN_ORIGIN may be set for custom domains; trusted Vercel system URLs are used otherwise. Preview defaults to its own deployment/branch URLs, not production. Never use Host as a CSRF allowlist. Validated X-Vercel-Forwarded-For is trusted only when hosted on Vercel. Cookies Secure/HttpOnly/SameSite=Lax, session revocation/CSRF/rate limits/contact persistence remain.

Lean pinned backend/requirements.txt contains 16 runtime/migration dependencies; full local/test lock stays unchanged. NullPool, connect timeout and disabled automatic prepared statements suit PgBouncer. No migrations, seeding or admin provisioning on import/build/request. Manual production Alembic requires TLS, direct URL and matching branch/database. New `check-deployment [--ready]` checks tables/revision/counts in a read-only transaction.

## Database and actual tests

Owner explicitly selected Neon `spring-haze-47821236`, organization aruzhan, primary `production` (`br-red-heart-be61fssm`), neondb, aws-us-east-2. SQLAlchemy/Psycopg direct and pooled connections both verified with client TLS. **Zero public tables**; production migrations, seed and admin setup were not run. Credentials were kept out of files/arguments/logs. Desktop Vercel connector needs reauthentication; CLI is authenticated but no matching portfolio project exists in its visible account/team (unrelated project untouched).

52 isolated PostgreSQL Pytest, 3 Vitest, TypeScript, ESLint and production build passed. Existing 7 Chrome Playwright tests passed against built dist; a separate native Vercel Services test passed including SPA/API/JSON404, 18 reviewed media paths, 4 locales/2 themes, auth/CSRF/CMS/contact/inbox/logout. Current JSON validates against the official schema. All 16 runtime dependencies resolve Linux Python3.14 wheels. Fresh local databases used for tests; existing owner and Neon data not reset. Repeated local migration/no-drift/readiness check passed. UI src/public match f8e80e9, with the remote UI preserved exactly.

## Existing content and local work

React/strict TS/Vite/Tailwind + Flask/SQLAlchemy/Psycopg/Alembic and nine tables retained. Public nav: Home/About Me/Education/Projects/Technical Skills/University Life/Contact; Plans/Privacy footer-only. Activities/achievements separate CMS kinds, one public view/old redirects. About interests/languages and ambitions are owner-confirmed. No Go proficiency/Booking.com job claim.

The source catalog retains 20 projects, 15 personal skills, 29 subjects and 3 socials; the latest remote-reviewed manifest includes the new portrait/Choice card/museum additions and project covers (18 media). Historical IMG_8581/IMG_5710 approvals remain in earlier evidence; latest remote content supersedes the initial portrait choice. Preserve original photos/source artwork/fonts and remote evidence. Importers preserve existing edits/drafts; owner database was not reset or silently rewritten. Its public snapshot currently exposes 16 media references; the two newest remote museum additions require a deliberate importer run for that local preview. Fresh deployment fixtures use the complete 18-asset manifest.

Local owner preview: Vite5173/API5001/PostgreSQL55439 using ignored backend/.env. Never print it. Preparation tests use new isolated `_test`/`_e2e` databases; metadata/synthetic credentials under /tmp/portfolio-vercel-prep. Native Vercel dev3199 and API5002 are test-only; stop them after checks and keep owner preview available.

## Remaining release/submission steps

Create/select the intended Vercel project/account, set private variables, isolate Preview, apply reviewed production migrations and seed/admin setup deliberately, run the actual Vercel build, then obtain explicit deployment authorization. Verify hosted HTTPS/cookies/routing/Neon, domain and retention/backup process. No deployed URL or complete production CMS is claimed. Admin chrome is English; native-speaker/independent-person review, course completion confirmation, teacher checkpoints and assignment report/AI-evidence PDFs/demo/reflection remain pending.
