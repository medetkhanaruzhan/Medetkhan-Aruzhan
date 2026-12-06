# T4 frontend implementation

Implemented in frontend/ with React 19, TypeScript strict mode, React Router, Vite, Tailwind CSS v4 and shared CSS tokens. Source modules separate components, layouts, pages, hooks, services, UI locales, styles and types.

## Pages and components

Home, About, Education, Projects, Project Detail, Skills, University Life, Achievements, Future Plans, Contact and Privacy all have route components. A missing project or page has a localized not-found state. Project details are data-driven and empty in owner content. Semester selection persists in URL search parameters. Project categories derive from supplied published data; filters appear only when useful.

Shared components include header, desktop disclosure, modal mobile navigation, language selector, theme control, footer, actions, headings, project rows, tags, timeline, recognition panel, gallery lightbox, form fields, empty states and feedback. Gallery uses native dialog behavior and focus restoration. Meaningful images require alt text. The mobile menu uses native modal focus trapping and Escape. Reduced-motion preferences disable entrance/hover transitions. Local font assets include OFL licenses.

Source data comes from the T2 four locale files. Functional UI strings are held in typed locale catalogs. Language switches preserve page, project slug and query parameters, update HTML lang/title/description, and persist preference. Theme follows OS until explicitly selected and persists choice. Missing social links are hidden.

## Validation and service boundary

Contact name/email/subject/message validation handles required fields, email shape and Unicode length. Pending submission disables fields and duplicate submissions. A configured future API must issue a form token and a valid committed receipt before success is displayed. Without configuration, form checks remain local and clearly explain that no message was sent. API reads and submission are typed, have timeouts, accept only configured HTTPS bases in production and send no browser credentials.

Owner content includes only Python learning; inferred skills remain excluded. No proficiency percentages or invented projects, career goals, certificates or portraits were added. The hero image is an AI-generated olive-branch study rather than a personal photograph.

## Actual verification

- Dependency installation completed with a pinned package-lock.
- Strict TypeScript and production build passed. Latest output has 55 transformed modules, approximately 358 KB JS (103 KB gzip) and 16.75 KB CSS (4.9 KB gzip).
- ESLint passed, including React Hooks rules.
- Vitest passed 3 tests for seed qualification, safe URLs and form validation.
- Playwright Chrome passed 3 browser tests covering public pages, locale/theme persistence, semester switching, contact validation, 72 width/locale/representative-page combinations, missing HTTP assets, console errors, mobile menu Escape, and synthetic project filtering/gallery interaction.
- Tested widths 320, 390, 768, 1024, 1440 and 1920. Screenshots captured at 390 and 1440 and visually reviewed. Fixed CTA alignment and screenshot capture during animation.
- Project fixture records were injected into browser responses only and never written into owner content.

Backend, Pytest, API delivery, administrative authentication, real project data, hosted rewrite/CORS behavior and full fluent translation review remain pending. Browser tests cover Chromium through installed Chrome. Firefox, WebKit, real-device and independent-person reviews remain future quality work. Frontend rendering is client-side and requires JavaScript.

## Phase 05 integration

Implement the API contracts and server validation, token/age/source spam controls, durable limits, secrets and PostgreSQL transactions. Add subject to public privacy notices before accepting submissions. Replace the seed adapter with runtime-validated API reads. Confirm split-hosting acceptance and the same-origin admin proposal.
# Revision — 2026-12-06

The second owner-supplied Stitch export informed an actual editorial layout revision. The public site now consumes 20 reviewed repository/mini-project records from PostgreSQL. Existing API-driven pages, four-language navigation and CMS remain. See [catalog](17-github-project-catalog.md) and [actual revision verification](18-frontend-refresh-verification.md). Earlier phase evidence below is historical.
