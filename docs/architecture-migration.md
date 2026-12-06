# Architecture migration — engineering iteration T4

Date 2026-12-05, Asia/Almaty. The explicit Phase 04 instruction replaces the PHP/MySQL proposal with React/TypeScript/Vite and Python Flask/SQLAlchemy/Neon PostgreSQL. This records a user-directed architectural change. Teacher acceptance remains pending.

## Previous and current design

| Concern | Previous T3 proposal | Current proposal or implementation |
| --- | --- | --- |
| Rendering | PHP templates | Implemented React pages, reusable components and React Router |
| Interface | HTML/CSS/vanilla JS | Vite, strict TypeScript, Tailwind v4 and custom token CSS |
| Backend | PHP controller/service/repository monolith | Planned Flask blueprints, services and SQLAlchemy repositories |
| Database | MySQL and PDO | Planned Neon PostgreSQL and Alembic; nine logical tables retained |
| Authentication | PHP sessions and password hashing | Planned Werkzeug scrypt hashes, revocable signed credentials and account version checks |
| Hosting | InfinityFree PHP/static/MySQL | InfinityFree compiled frontend; proposed Vercel Flask API and Neon data |
| Verification | PHP checks and browser plan | TypeScript, ESLint, Vitest, Playwright implemented; Pytest planned for backend |

Original AGENTS, architecture, security, data design, traceability and UML sources are retained under evidence/t3-architecture before edits. T1 requirement IDs stay stable. Technology-specific wording in FR-18/21/29/30 and NFR-08/11 and related acceptance methods now refers to the replacement equivalents. The original T1 baseline remains historical evidence.

## Benefits and trade-offs

React enables shared client components and typed form/data contracts. Flask separates request handling from presentation. SQLAlchemy and Alembic support versioned PostgreSQL changes. Costs include frontend JavaScript dependency, client-rendered metadata limitations for crawlers, cross-origin networking, more deployment configuration, and separate provider availability/quotas. Vite environment values are public build-time configuration and must never contain secrets.

Compiled frontend files remain on InfinityFree as required. Its rewrite support must be verified for direct links and browser history. Upload only frontend/dist contents. Never upload source evidence, private inputs or backend config. The provided .htaccess covers locale routes. Rebuild after changing VITE_API_BASE_URL.

Vercel documents Flask support through its Python runtime. Verify actual free account eligibility, cold-start effects, request limits and region. Neon provides pooled and direct connections; request traffic should use bounded pooled access and migrations should use direct credentials. Do not rely on function-local files for sessions or durable media. [Vercel Flask](https://vercel.com/docs/frameworks/backend/flask) · [Neon pooling](https://neon.com/docs/connect/connection-pooling)

The split-hosting arrangement requires confirmation with the teacher before launch. No approval or deployment is claimed. Cross-origin public contact uses a scoped form token, Origin validation, server-side spam protection and credentials omitted. Future admin is proposed on the API origin to avoid third-party-cookie dependency. Alternative cross-site admin would require Secure/SameSite=None cookies, exact credentialed CORS, CSRF and browser validation. This proposal is a remaining deployment decision.

## API contracts for Phase 05

Base configuration is frontend/.env.example VITE_API_BASE_URL. Empty configuration keeps delivery unavailable. All endpoints take allowlisted locale=en|kk|ru|nl. GET resources return the typed JSON shape, with application/json. Missing detail returns 404. Invalid input returns 422, unauthorized access 401/403, throttling 429 and service failure 503. Never pass raw server exceptions into visible text.

| Route | Response or request |
| --- | --- |
| GET /api/v1/profile | Profile with name, introduction, biography, portrait |
| GET /api/v1/education | ContentRecord[] containing education records |
| GET /api/v1/subjects | ContentRecord[] with semester and nullable completion_status |
| GET /api/v1/projects | Project[] published records |
| GET /api/v1/projects/{slug} | Project or 404 |
| GET /api/v1/skills | ContentRecord[] with evidence qualification |
| GET /api/v1/activities | ContentRecord[] |
| GET /api/v1/achievements | ContentRecord[] |
| GET /api/v1/social-links | SocialLink[] reviewed safe URLs |
| GET /api/v1/contact-token | Short-lived token tied to server form-age/source tracking; no-store |
| POST /api/v1/contact | Name, email, subject, message plus X-Contact-Token. Return status=accepted and nonempty receiptId only after commit |

The token endpoint and durable throttling must enforce the server-held timing and source constraints. No browser credentials are sent on public requests. Loading/error/success states are implemented, with success dependent on the accepted receipt. Reads currently use the unchanged T2 seed through the content service. Future API integration must runtime-validate public response shapes before replacing that adapter. JSON typing alone does not validate untrusted responses.

Subject is an explicit new T4 field, limited to 1–120 characters. The proposed database field and API contract include it. T2 privacy text is preserved and displayed with an honest inactive-service notice; add subject to privacy notices before accepting real messages. No production database or authentication was implemented.

## Vercel topology follow-up — 2026-12-06

The owner's later explicit request supersedes the hosting row and split-delivery paragraphs above for the current implementation. Both React/Vite and Flask now have one repo-root Vercel Services configuration and one public origin; Neon remains PostgreSQL storage. API ingress preserves `/api/*`, the frontend service serves approved static assets and locale/admin SPA routes, and administrator API authorization remains in Flask. No UI rebrand or database redesign. Services is Beta; the prepared files do not imply a deployed site or teacher approval. See [current settings and safe manual setup](vercel-deployment.md). Historical T4 reasoning and earlier evidence are retained.
