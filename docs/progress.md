# Compact project handoff

Updated 2026-12-06 (Asia/Almaty). Phases 01–07 completed locally; latest follow-up corrects the owner-rejected visual approximation to match the actual Stitch artwork and supplied screenshots. No deployment or teacher approval.

## Repository and stack

Independent root: `/Users/aruzhanmedetkhan/Desktop/ Personal-Portfolio` (leading space). Branch `codex/phase-02-content`; origin `https://github.com/medetkhanaruzhan/Medetkhan-Aruzhan.git`. Preserve previous evidence and remote changes. Regular commits/pushes are authorized; force pushes, destructive Git and deployment require separate approval.

React/TypeScript/Vite, four locales en/kk/ru/nl, light/dark themes; Flask factory/blueprints/services, SQLAlchemy/Psycopg/Alembic and nine PostgreSQL tables. Signed/revocable HttpOnly admin sessions, CSRF/origin controls, persistent rate limits, contact persistence and real CRUD are implemented. InfinityFree frontend + Vercel API/same-origin admin + Neon remains a proposed split requiring teacher acceptance.

## Current completed follow-up

Restored the original floral header/footer JPEG through connected Stitch, Cormorant/Rubik/Source Code Pro with local OFL licenses, pastel portrait mat, botanical placeholder, sun medallion, social icon controls and segmented locale buttons. Avoid deleting distinctive source details without asking. School facts/history are restricted to Education, with duplicate Home/About blocks removed.

`content/github-projects.json` contains 20 reviewed projects/mini-projects representing all ten public GitHub repositories. Owner confirmed Scrawl backend and Marketplace RBAC/frontend/authentication/authorization/messaging roles. Other claims are limited to source evidence. Course iterations are grouped. No student IDs, music or private documents were copied. All four locales have content; translation review remains pending.

`flask --app wsgi import-github-projects` inserts missing project records/tags/GitHub profile and preserves existing edits, publication state and translations. Local owner preview now contains all 20. Owner selected Scrawl, Student Marketplace and Smart Campus for Home. Repeat import inserts zero. Technology taxonomy uses existing skills/project_skills but is excluded from public personal Skills. No schema migration. Public content remains API-driven with visible errors, no static fallback.

The owner confirmed 15 skills (Python plus Java/JS/TS, React/Angular/HTML/CSS, Django/DRF/Flask, PostgreSQL, Git, Pytest/Vitest) and supplied LinkedIn/Instagram @aryyme. `flask --app wsgi apply-owner-updates` applies known old/new content and order changes, adds missing confirmed skills/social links and preserves later human edits/drafts. Local apply: 36 changes then 0. Source is content/owner-public-updates.json; stable new skill IDs SKILL-14–27, original suggestions stay unpublished.

Fixed a CMS race: success notice now follows list refresh and Edit is disabled while busy, preventing consecutive edits from loading stale content.

## Actual verification

Latest correction: 35 isolated PostgreSQL Pytest, 3 Vitest, TypeScript, ESLint and build passed; all 6 Chrome Playwright tests passed (44.8s), recorded in docs/19. Earlier revision passed 5 browser tests. New source-fidelity/social/skill/school-placement checks were added; a Dutch 320px overflow was fixed and affected matrix tests passed again. Six-width/four-locale matrices cover Home/Education/Contact and Projects. Real synthetic admin edits/public refresh/contact/inbox/logout verified on separate local `portfolio_refresh_e2e`; no owner preview data is reset. Earlier screenshot files preserved; new real captures use refresh-* names. See docs/17–19 for catalog sources, limitations and defects/corrections.

## Local development and remaining work

Vite runs at `http://127.0.0.1:5173/en`, Flask at 5001 and local PostgreSQL at 55439. Private ignored backend/.env supplies the local development configuration; never print it. No default admin credentials exist. Local preview data is not Neon data. Configure cloud credentials privately, verify hosted connectivity, review translations/design/media rights and confirm split hosting before any authorized deployment. Goals, personal photographs and live demo URLs remain unprovided.

README and docs/12–19 give setup and verification commands. E2E requires an isolated local *_e2e database, migrations, prepare_e2e.py and import-github-projects, with its backend allowed origins at 4173. Test runner uses one worker because it shares one fixture database. Keep local user servers available after verification. Do not claim all historical AC or a full accessibility audit passed.
