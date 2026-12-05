# Phases 05–07 actual verification

Date 2026-12-05, Asia/Almaty. All database execution below used an isolated loopback PostgreSQL 16 cluster created for this task. No Neon credentials were present. No production database, account or deployment was modified.

## Baseline

Before changes, TypeScript, ESLint, Vitest 3/3, production build and Chrome Playwright 3/3 passed on the Phase 04 frontend. Original browser test source was preserved. Existing test coverage was adapted for the real API without removing scenarios.

## Final backend results

- Python import/compile checks passed.
- Alembic initial upgrade applied to the isolated PostgreSQL development database and separate *_test database. db check reported no new operations.
- Seed inserted 39 qualifying content records with four locale variants under the explicit local publication flag, then inserted 0 on rerun. The default draft mode and preservation of human changes were separately tested.
- Pytest passed 32 cases. Coverage includes valid/invalid/unknown login, CSRF/origin denial, account/source failure throttling, logout, password change/revocation, expiry/disabled accounts, authorization on all admin resource groups, public locale and fallback behavior, missing resources, project filtering, draft exclusion, contact validation/persistence/replay/timing/rate limits/body caps, CRUD/duplicates, full editor payload round trips, relationships, media validation, headers and CORS.
- pip-audit initially reported 50 findings across Pillow 12.3 and the environment pip. Updated Pillow to 13 and pip to the available fixed release. Repeat audit reported no known vulnerabilities. Verified versions are in backend/requirements.lock.txt.
- PostgreSQL runtime health returned status=ok and database=postgresql. This is local verification; actual Neon connectivity remains unverified.

## Final frontend results

TypeScript and ESLint passed. Vitest passed 3 tests. Production build passed with 58 modules, approximately 374 KB JS (109 KB gzip) and 18.55 KB CSS (5.3 KB gzip). Production npm audit reported 0 vulnerabilities.

Chrome Playwright passed 4 tests. The full-stack test performed real sign-in, API/React editing, PostgreSQL persistence and public refresh for projects, education, skills, achievements and activities. It verified profile name editing and restoration, NL translation editing/public display, real contact receipt, private inbox visibility, read marking/deletion and logout denial.

Existing tests retained public navigation, locale/theme preferences, semester selection, contact validation, no observed page errors, asset requests, 72 representative width/locale/page checks and synthetic project category/gallery interaction. Widths were 320, 390, 768, 1024, 1440 and 1920. Synthetic fixture projects remain outside owner content.

## Defects found and corrected

1. The first local PostgreSQL executable was a client-only libpq tool. Used the installed PostgreSQL 16 server binaries.
2. An escaped migration-template placeholder produced an invalid generated Python revision. Corrected template interpolation and generated a valid initial revision before applying it.
3. New database records were initially absent on pages hardwired to single T2 IDs. Added dynamic education/activity/achievement collections.
4. React Router ranked public locale routes ahead of /admin/* for several screens. Added explicit admin routes.
5. Implicit textarea/select labels complicated reliable editing and accessibility. Linked labels explicitly to editor controls.
6. Full serialized CMS payloads carried empty skill_ids for non-project records and were rejected. Corrected this and added five round-trip regression cases.
7. Dashboard capture occurred before counts loaded. Added visible data-loading feedback and waited for actual statistics before capture.
8. Signed login credentials now revoke earlier sessions by incrementing the account version on successful sign-in.

## Evidence and limits

Actual screenshots are phase-05-dashboard.png and phase-05-admin-messages.png under evidence/screenshots. They show only synthetic verification data. Screenshots were visually inspected. No teacher approval is recorded.

Neon connectivity, deployed InfinityFree/Vercel topology, production TLS/proxy source behavior, scheduled retention/backups, real media approvals, Firefox/WebKit/real-device behavior, fluent admin chrome localization, independent-user review and performance targets remain unverified. Admin functional labels currently use English, with four-language content editors. Media uses owner-verified references rather than uploads. Email notifications are not configured.
