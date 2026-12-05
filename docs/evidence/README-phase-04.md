# Aruzhan Medetkhan · Personal Portfolio

Contemporary Botanical Editorial portfolio for Software Engineering TSIS #01. React, strict TypeScript, Vite, Tailwind CSS and React Router. English, Kazakh, Russian and Dutch are supported.

## Local development

Node 22.12+ or Node 24 is required for development. From the repository root:

```sh
npm --prefix frontend ci
npm --prefix frontend run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. English starts at /en. Other paths include /kk, /ru and /nl. The theme uses the system preference until an explicit choice is stored.

## Checks and production output

```sh
npm --prefix frontend run typecheck
npm --prefix frontend run lint
npm --prefix frontend test
npm --prefix frontend run test:e2e
npm --prefix frontend run build
npm --prefix frontend run preview
```

Playwright is configured for installed Google Chrome. The frontend/dist directory contains the compiled static site for InfinityFree. Its .htaccess provides locale route fallback. Verify this on the actual account before launch.

## Content and API boundary

T2 content is in content/*.json. Current pages preview supplied owner facts and exclude suggested skills and missing social links. Real projects, photos and goals can be added through the structured content in a later authorized phase. The botanical hero is a generated decorative still life, replaceable through profile_photo when an approved photo and alt text are available.

Copy frontend/.env.example to frontend/.env.local only when an API is available. VITE_API_BASE_URL is public configuration. Keep passwords and database URLs out of VITE_ values. Until configured, the contact button validates fields locally and clearly states that nothing was sent.

The future backend uses Flask, SQLAlchemy, Alembic and Neon PostgreSQL. InfinityFree frontend / Vercel API / Neon database is a proposed split requiring teacher acceptance. See docs/architecture-migration.md. Authentication, production data and deployment belong to later phases. No push or deploy has occurred.
