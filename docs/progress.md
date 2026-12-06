# Compact project handoff

Updated 2026-12-06, Asia/Almaty. Latest actual work: owner-authorized visual refinement and photo integration (simplified footer, Recent Projects heading/card alignment, About Me editorial layout without artificial captions, University Life KBTU Choice card integration, and new Home portrait). Read [final-refinement.md](final-refinement.md) for consolidated audit, decisions, commands, verification, defects and submission limits. Preserve prior evidence. No deployment or teacher approval.

## Repository and authorization

Independent root `/Users/aruzhanmedetkhan/Desktop/ Personal-Portfolio` (leading space), branch `codex/phase-02-content`, origin `https://github.com/medetkhanaruzhan/Medetkhan-Aruzhan.git`. Normal commits/pushes are authorized. Verify root/fetch/review/tests/secret scan before push, then verify remote match/clean tree. No parent-home Git, force push, destructive operations or deployment.

## Stack and current behavior

React/strict TS/Vite/Tailwind; Flask factory/blueprints/services, SQLAlchemy/Psycopg/Alembic; nine PostgreSQL tables. Four public locales en(default)/kk/ru/nl, light/dark, API snapshot with visible loading/errors. Signed/revocable HttpOnly admin sessions, CSRF/origin checks, persistent rate limits, contact storage/inbox and real CRUD remain.

Primary nav is exactly Home/About Me/Education/Projects/Technical Skills/University Life/Contact. Plans and Privacy are footer-only. Public activities/achievements/university-activities routes redirect to University Life, keeping locale/query/hash. Admin kinds/CRUD remain separate. School appears only on Education. About preserves the biography and integrates confirmed interests/languages as prose; plans describe ambitions without claiming a current job or Go proficiency.

Data: 20 reviewed projects (all ten source repositories), 15 confirmed personal skills, 29 subjects, 3 socials, 12 approved personal photos, no duplicate content keys. Home projects remain Scrawl/Student Marketplace/Smart Campus. Repository technology tags stay excluded from personal Skills. Existing contribution evidence, links and edits are preserved.

`import-github-projects`, `apply-owner-updates`, then `apply-final-refinement` explicitly import the reviewed manifests and preserve later edits/drafts. Repeat final import changes zero. New records: INT-01/INT-02/FUT-01; policy exact-old-value corrections. Twelve static WebP media references/placements/alt/captions use existing tables; no migration. Non-project records now expose approved media/dimensions. Settings supports guarded metadata/alt/caption/review edits. No uploads configured.

Owner chose IMG_8581 for Home. IMG_5710 event photograph is explicitly approved (answer 2); no certificate gallery. IMG_8582 badge/QR is excluded; the second group photo is byte-identical and omitted. Originals intact. Cropping/orientation/resizing/metadata stripping only; no generated or retouched portrait. Source floral artwork, mosaic, fonts/licenses and emblem remain; WOFF2/optimized emblem derivatives reduce delivery size.

## Actual verification

37 isolated PostgreSQL Pytest, 3 Vitest, 7 Chrome Playwright, TypeScript/ESLint/build and migration check passed. Final matrix: 216 page/locale/theme/width combinations at 320/390/1440; earlier six-width scenarios retained. All-project/localized detail navigation expanded. Full-stack synthetic CRUD/public refresh, caption edit/public figure, contact/inbox and logout passed. 88 public axe surfaces plus login: zero tagged WCAG A/AA violations, incomplete/manual items retained. Keyboard skip/contact focus/menu/gallery and reflow spot checks passed. Real final-* screenshots are retained beside earlier evidence. All historical AC are not declared passed.

## Local runtime and remaining work

User preview: Vite `http://127.0.0.1:5173/en`, Flask5001, local PostgreSQL55439. Ignored backend/.env supplies local config; never print credentials. Test databases are local `portfolio_test` and `portfolio_refresh_e2e`; prepare_e2e.py rotates only synthetic credentials/rate buckets and includes all importers. One browser worker avoids shared-fixture mutations. API5002 is test-only and should be stopped after checks; keep user5173/5001 available.

Neon/hosted connectivity, deployment, TLS/performance/crawler routing, daily retention/backup scheduling/restore, native-speaker and independent-person review, teacher checkpoints and acceptance of split InfinityFree/Vercel/Neon hosting remain pending. Admin chrome is still English. Confirm course completion status without inventing it. Finish assignment report/AI-evidence PDFs/demo/source handover and authentic student reflection/reviews before submission. Do not fabricate a URL, credentials, review or release result.
