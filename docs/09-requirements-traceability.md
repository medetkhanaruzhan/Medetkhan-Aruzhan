# T3 functional requirements traceability

UC keys are aliases in the [use case diagram](uml/use-case.puml). Related behavior shares a use case where the diagram intentionally stays at user-goal level. Entity names match the [ERD](uml/database-erd.puml). AC IDs are from T1, with the T2 locale expansion applied to planned coverage. Status for website verification is NOT RUN.

| FR | Page or flow | React / Flask component | Use case | Data | Planned verification |
| --- | --- | --- | --- | --- | --- |
| FR-01 | Home | PortfolioController, ContentService | UC01 | content_items, translations | AC-01 compare owner-approved introduction |
| FR-02 | About | PortfolioController, ContentService | UC01 | content_items, translations | AC-01 biography per locale |
| FR-03 | Education | PortfolioController, ContentRepository | UC02 | content_items, translations | AC-02 KBTU, major and school |
| FR-04 | Education course groups | PortfolioController, ContentService | UC02 | content_items, translations | AC-02 group data and completion state |
| FR-05 | Projects and project detail | ProjectController, MediaService | UC03, UC04 | content_items, translations, project_skills, content_media | AC-03 published records and approved links |
| FR-06 | Skills | PortfolioController, ContentService | UC01, UC13 | content_items, translations | AC-03 exclude suggested/unverified claims |
| FR-07 | About interests | PortfolioController, ContentService | UC01 | content_items, translations | AC-04 approved interests or omitted block |
| FR-08 | Achievements | PortfolioController, ContentService | UC05 | content_items, translations | AC-04 verified approved recognition text |
| FR-09 | University Life | PortfolioController, ContentService | UC01, UC14 | content_items, translations | AC-04 published activities |
| FR-10 | Future Plans | PortfolioController, ContentService | UC01 | content_items, translations | AC-04 approved plans or empty state |
| FR-11 | Contact and site footer | ContactController, ContentService | UC01, UC08 | content_items, translations | AC-05 verify approved URLs and contact path |
| FR-12 | Privacy | PortfolioController | UC01, UC08 | content_items, translations | AC-06 compare four notices to implemented policy |
| FR-13 | All locale-aware pages | LocaleResolver, ViewRenderer | UC06 | translations, media_translations | AC-07 all four locales, English fallback, same route |
| FR-14 | Global theme | ViewRenderer, theme enhancement | UC07 | Client preference | AC-08 toggle, reload and system default |
| FR-15 | Header and footer | Router, ViewRenderer | UC01 | Route map | AC-09 keyboard/nav on desktop and mobile |
| FR-16 | Contact | ContactController, ContactService | UC08 | contact_messages | AC-10 valid message persists once with confirmation |
| FR-17 | Contact | CsrfMiddleware, Validator, ContactService | UC08 | rate_limits, contact_messages | AC-11/12/13 invalid fields, spam and token cases |
| FR-18 | Admin login | AuthController, AuthService | UC09 | administrators, rate_limits | AC-14/15 valid and invalid login, provisioned only |
| FR-19 | Dashboard and all admin paths | AuthorizationMiddleware, AdminController | UC20 | administrators, contact_messages | AC-17 direct anonymous denial and authenticated summary |
| FR-20 | Admin logout | AuthController, SessionStore | UC19 | Flask session credential | AC-18 logout and stale session denial |
| FR-21 | Admin settings | AuthController, AuthService | UC18 | administrators | AC-19 verify old password and revoke sessions |
| FR-22 | Admin projects | AdminController, ContentService, MediaService | UC12 | content_items, translations, project_skills, content_media, media | AC-21 CRUD, confirmation and invalid references |
| FR-23 | Admin skills | AdminController, ContentService | UC13 | content_items, translations | AC-22 CRUD and evidence qualification |
| FR-24 | Admin education | AdminController, ContentService | UC11 | content_items, translations | AC-23 education and subjects CRUD plus parent integrity |
| FR-25 | Admin activities and achievements | AdminController, ContentService | UC14, UC15 | content_items, translations | AC-24 CRUD and privacy filtering |
| FR-26 | Admin profile | AdminController, ContentService | UC10 | content_items, translations, content_media, media | AC-25 profile, links, interests, plans and privacy edits |
| FR-27 | Admin translations | AdminController, ContentService | UC16 | translations, media_translations, content_items | AC-26 draft isolation and four-locale publication gate |
| FR-28 | Admin inbox | AdminController, ContactService | UC17 | contact_messages | AC-27 list/read/mark/delete, anonymous denial |
| FR-29 | Dynamic public and admin flows | SQLAlchemy session factory and repositories | UC01, UC08, UC09, UC12 | all nine tables | AC-28/29 persistence, UTF-8 and bound SQLAlchemy statements review |
| FR-30 | Login and protected screens | AuthService, SessionStore, AuthorizationMiddleware | UC09, UC20 | administrators, Flask session credential | AC-14/20 session rotation, expiry and revocation |
| FR-31 | Admin login | AuthService, RateLimitRepository | UC09 | rate_limits | AC-16 account/source cooldown across sessions |
| FR-32 | Error states | Router, Validator, LocaleResolver, ViewRenderer | UC01, UC08, UC09 | sanitized operational logs | AC-30 localized 404/503/validation with no internals |

Cross-cutting coverage includes AC-32 responsive widths, AC-33 keyboard and contrast, AC-35 retention, AC-36 security, AC-40 all four localized surfaces and AC-41 HTTPS. The next verification plan should associate concrete test IDs, environment and evidence with these mappings.

## T4 migration note

Requirement IDs and business behavior are retained. FR-18, FR-21, FR-29 and FR-30 and NFR-08/NFR-11 have superseded PHP/PDO/MySQL technology wording under the explicit T4 request. AC-14, AC-19, AC-20, AC-29, AC-38 and AC-41 will verify Flask/SQLAlchemy/Neon and split deployment equivalents. Historical requirements are preserved for engineering evidence. Subject (1–120 characters) is added to the contact contract by the T4 request. Update backend storage and privacy wording for that field before accepting real messages. Current T2 policy is displayed with a preview notice.


## Phases 05–07 actual implementation

FR-01–15 public content/routes/localization/themes now consume the database snapshot through PortfolioProvider. FR-16/17 contact persistence, validation and spam controls are implemented. FR-18–21 administrator login, protection, logout and password change are implemented with revocation. FR-22–27 CMS CRUD, profile, education/subjects and four-language editing/publication gates are implemented. FR-28 private inbox management and FR-29 PostgreSQL/SQLAlchemy persistence are implemented. FR-30/31 session expiry and persistent failure throttles and FR-32 safe API errors are implemented.

Evidence includes 32 PostgreSQL Pytest cases and full-stack Playwright CRUD/public-refresh/contact/inbox/logout workflows in docs/16-implementation-verification.md. These results cover implementation behavior locally. All 42 AC are not declared passed: performance, complete fluent admin UI localization, independent-person review, backup restore and deployed-site/TLS checks remain pending. No requirement IDs were reassigned.

## Final refinement coverage — 2026-12-06

| IDs retained | Current implementation / actual evidence |
| --- | --- |
| FR-01/02/03/07/10, FR-26/27 | Home portrait, preserved biography + integrated interests, Education facade and prose plans use approved CMS records/media; final_refinement importer and PostgreSQL regression tests |
| FR-08/09/15/25 | University Life combines existing text/event media; three legacy route aliases redirect; seven-link desktop/mobile menus; separate activities/achievements admin CRUD verified |
| FR-05/06/11/13/14 | Existing 20-project catalog, 15 personal skills and 3 socials preserved; project filtering/links/details, semester query, four locales and both themes verified in Playwright |
| FR-12/16–21/28–32 | Policy updated for actual collection/inbox/preferences; existing secure contact/admin behavior regression passed; media PUT requires session, CSRF and complete approved alt translations |
| NFR-02/03/04/05 | 216 final page/locale/theme/width combinations; 88 axe public surfaces + login with zero tagged violations; keyboard/reflow checks and real final screenshots. Independent/manual full audit remains pending |
| NFR-01/10/11, AC-31/40/41 | Font/image delivery improved, but hosted performance/TLS/Neon NOT VERIFIED; public four-locale copy implemented, owner/native-speaker review and admin chrome localization remain pending |

Latest: 37 Pytest, 3 Vitest, 7 Playwright, TypeScript/ESLint/build and migration check passed locally. Concrete commands, failures/corrections and submission limitations are consolidated in [final-refinement.md](final-refinement.md). Historical planned mappings above are retained as evidence, not current pass declarations.

## Vercel production preparation — 2026-12-06

The owner's explicit hosting request changes current deployment topology to one Vercel Services project while retaining React/Flask/SQLAlchemy/Alembic/Neon and all requirement IDs. FR-13/14/15/18–21/25–32 are regression-verified locally through the actual Services router and built frontend. NFR-08/11 production configuration now includes exact trusted origins, hosted production defaults, secure cookies, serverless pooling, direct/TLS/matching-target migration guards and a read-only readiness command. No schema migration or UI redesign was introduced.

52 Pytest, 3 Vitest, 7 built-frontend Playwright plus 1 native Services smoke, TypeScript/ESLint/build, official JSON schema and Linux Python-wheel checks passed. The chosen Neon project's direct/pooled client TLS works, but tables=0; no production migration/seed/admin or Vercel deployment. AC-31/41 and real hosted acceptance remain NOT RUN, not passed. Exact settings, manual commands and limits: [vercel-deployment.md](vercel-deployment.md). Earlier InfinityFree/split-host mappings remain historical evidence.
