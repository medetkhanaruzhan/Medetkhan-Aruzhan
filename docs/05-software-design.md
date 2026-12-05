# Software design — T4 architecture migration

## Scope and source

Design proposal for teacher review. T1 requirements and T2 content/privacy are the inputs. The supplied Stitch export is evidence of a prototype, with no authority to implement, publish or import placeholders as facts. English is default. Kazakh, Russian and Dutch are first-class locales. The project uses one portfolio owner and one provisioned administrator.

## Routes and information architecture

Public pages use /{locale}/… with stable route keys and fixed slugs shared by all languages. Root redirects to the saved allowlisted locale or en. An explicit locale in a URL takes precedence. Locale links preserve the route key and entity slug, with stable section IDs. The menu shows Home, About, Education, Projects and Contact. An accessible Explore disclosure groups Skills, University Life, Achievements and Future Plans. Footer repeats Contact, approved social links and Privacy.

| Public GET suffix | Controller/action | Content |
| --- | --- | --- |
| / | PortfolioController.home | Profile summary and links to featured sections |
| /about | PortfolioController.about | Profile and approved interests |
| /education | PortfolioController.education | KBTU, school and courses by semester |
| /projects | ProjectController.index | Published projects |
| /projects/{slug} | ProjectController.show | Detail, contributions, technologies, gallery and approved links |
| /skills | PortfolioController.skills | Evidence-qualified published skills |
| /university-life | PortfolioController.activities | University activities |
| /achievements | PortfolioController.achievements | Approved textual achievements |
| /future-plans | PortfolioController.future | Owner-approved study and career plans |
| /contact | ContactController.form | Localized form and approved social links |
| /privacy | PortfolioController.privacy | Reviewed localized privacy statement |

POST /api/v1/contact invokes the future ContactController.submit Flask route. Error views use the current locale. Unknown supported-locale page paths show a localized not-found view. Unsupported locale paths redirect to the saved locale or English. SPA hosting serves the app shell for supported locale paths. Missing public records produce localized empty states or a 404 for a detail. No draft details are returned. Locale and theme preferences are allowlisted, and theme uses explicit local preference or the system setting. React Router renders the pages and JavaScript handles interactive navigation and form state. The SPA requires JavaScript. Future Flask endpoints return JSON.

Future admin React screens use the same locale prefix. API endpoints use /api/v1/admin/… on the API origin. Guest routes are GET and POST /admin/login. Protected GET screens are /admin (Dashboard), /admin/profile, /admin/education, /admin/projects, /admin/skills, /admin/activities, /admin/achievements, /admin/translations, /admin/messages, /admin/messages/{id} and /admin/settings. Resource mutations use explicit POST actions (create/update/delete, publish, mark read/unread) and allowlisted resource keys. Password change is POST /admin/settings/password. Logout is POST /admin/logout. Message reads use GET without changing state. Access checks run before lookup or mutation. GET screens include CSRF-protected forms and never delete or publish. Successful mutations return JSON status; React updates or refetches the relevant data.

## Components and request lifecycle

| Component | Responsibility |
| --- | --- |
| Router and middleware | Match explicit HTTP methods and routes. Resolve locale, set safe headers, check admin session and apply CSRF on form submissions. Map expected errors to views. |
| Public controllers | Parse inputs, invoke validators/services, choose status or redirect and pass view models. |
| AdminController | Dashboard, resource dispatch through a fixed type/action map, translated field editing and inbox controls. AuthController handles login, password change and logout. |
| Models | ContentItem, Translation, ContactMessage, Administrator and MediaAsset represent typed records and publication state. |
| Services | ContentService resolves published localized data and coordinates edits. AuthService owns password/account state, throttling and session transitions. ContactService coordinates spam controls and persistence. MediaService controls asset approval and delivery eligibility. |
| Repositories / SQLAlchemy | ContentRepository, AccountRepository, ContactRepository, MediaRepository and RateLimitRepository hold prepared SQL and transaction boundaries. A SQLAlchemy session factory reads backend-only configuration and scopes transactions to requests. |
| Validation and views | Validator defines per-form rules and stable error codes. Localization maps them to four locale dictionaries. React components accept only view models, escape contextually and share layouts, navigation and form partials. |
| Media management | Initial custodial workflow uses reviewed images provisioned by the owner, generated asset names and recorded rights/alt text. CMS selects approved IDs and orders them in a gallery. Browser file upload is outside the initial design. |

Static query identifiers come from fixed server maps. Locale catalogs handle UI, form, metadata and errors. Database translations handle content. Publishing requires reviewed required fields across all four locales. Public reads select the requested locale and published items only. Keep incomplete changes in a draft workflow: unpublish first if editing would remove required public fields. T2's locale files are design-time seeds keyed by ID. A future importer validates them, joins variants, maps sections to allowed types and admits only reviewed public records.

## T4 deployment and runtime design

React 19, strict TypeScript, Vite, Tailwind CSS and custom CSS render the public experience. React Router handles /{locale}/… routes. Static catalogs and the T2 JSON seed supply content in this phase. The typed API service defines GET /api/v1/profile, education, subjects, projects, skills, activities, achievements and social-links plus project details. Backend work will introduce Flask blueprints, service classes, SQLAlchemy repositories, Alembic and Neon PostgreSQL.

Build frontend/dist locally and serve those static files on InfinityFree using its .htaccess rewrite for locale routes. The API is proposed on Vercel and data on Neon. The teacher must confirm acceptance of this split. Flask on Vercel is documented as a function. Account limits, TLS, CORS, cold-start behavior and routing still require hosted checks. Never store runtime sessions or uploads in ephemeral Vercel filesystem storage. [Vercel Flask](https://vercel.com/docs/frameworks/backend/flask)

Controllers become Flask route functions/blueprints. Services and repositories keep their business responsibilities. React pages replace view templates. Localization stays in locale-specific content and UI catalogs. POSTs respond with JSON status and receipts. Client code displays success only after a valid accepted receipt. Contact uses an anonymous short-lived anti-spam token endpoint and no browser credentials. Authentication endpoints are future work. See the migration record for admin session and cross-site cookie decisions.

Current frontend source uses components, pages, layouts, hooks, services, locales, styles and types directories. Database entities remain at nine. No Flask backend or database has been provisioned.
