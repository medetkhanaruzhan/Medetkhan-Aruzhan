# T3 software design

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

POST /{locale}/contact invokes ContactController.submit. Error views use the current locale. Malformed locale or slug paths give a safe 404. Missing public records produce localized empty states or a 404 for a detail. No draft details are returned. Locale and theme preferences are allowlisted, and theme uses explicit local preference or the system setting. Primary interactions work with server links and forms. JavaScript enhances disclosure, theme and status handling.

Admin routes use the same locale prefix. Guest routes are GET and POST /admin/login. Protected GET screens are /admin (Dashboard), /admin/profile, /admin/education, /admin/projects, /admin/skills, /admin/activities, /admin/achievements, /admin/translations, /admin/messages, /admin/messages/{id} and /admin/settings. Resource mutations use explicit POST actions (create/update/delete, publish, mark read/unread) and allowlisted resource keys. Password change is POST /admin/settings/password. Logout is POST /admin/logout. Message reads use GET without changing state. Access checks run before lookup or mutation. GET screens include CSRF-protected forms and never delete or publish. Successful POSTs redirect with 303 to GET.

## Components and request lifecycle

| Component | Responsibility |
| --- | --- |
| Router and middleware | Match explicit HTTP methods and routes. Resolve locale, set safe headers, check admin session and apply CSRF on form submissions. Map expected errors to views. |
| Public controllers | Parse inputs, invoke validators/services, choose status or redirect and pass view models. |
| AdminController | Dashboard, resource dispatch through a fixed type/action map, translated field editing and inbox controls. AuthController handles login, password change and logout. |
| Models | ContentItem, Translation, ContactMessage, Administrator and MediaAsset represent typed records and publication state. |
| Services | ContentService resolves published localized data and coordinates edits. AuthService owns password/account state, throttling and session transitions. ContactService coordinates spam controls and persistence. MediaService controls asset approval and delivery eligibility. |
| Repositories / PDO | ContentRepository, AccountRepository, ContactRepository, MediaRepository and RateLimitRepository hold prepared SQL and transaction boundaries. One PDO connection factory reads deploy-only configuration, uses UTF-8 and exceptions and disables emulated prepares where supported. |
| Validation and views | Validator defines per-form rules and stable error codes. Localization maps them to four locale dictionaries. PHP templates accept only view models, escape contextually and share layouts, navigation and form partials. |
| Media management | Initial custodial workflow uses reviewed images provisioned by the owner, generated asset names and recorded rights/alt text. CMS selects approved IDs and orders them in a gallery. Browser file upload is outside the initial design. |

Static query identifiers come from fixed server maps. Locale catalogs handle UI, form, metadata and errors. Database translations handle content. Publishing requires reviewed required fields across all four locales. Public reads select the requested locale and published items only. Keep incomplete changes in a draft workflow: unpublish first if editing would remove required public fields. T2's locale files are design-time seeds keyed by ID. A future importer validates them, joins variants, maps sections to allowed types and admits only reviewed public records.

## Deployment layout and migration

Host a PHP monolith with MySQL on one InfinityFree account and free HTTPS subdomain. Proposed public root contains index.php and versioned static assets. Keep PHP internals, configuration and non-public data above the web root where supported. If that placement is unavailable, prove deny rules and direct-HTTP denial before launch. If routing rewrite is blocked, use a front-controller query route with the same allowlisted route keys. Confirm PHP/PDO, InnoDB transactions, sessions, HTTPS, routing, filesystem placement and retention maintenance on the actual account. The provider advertises PHP, MySQL/MariaDB, SSL, free subdomains and .htaccess support. [InfinityFree free hosting](https://www.infinityfree.com/)

Stitch supplies two HTML documents using a Tailwind CDN script, inline JS and remote font assets. No React app is present in the supplied files. Extract layout, neutralize demo copy and mock handlers, translate the utility patterns into CSS variables and reusable selectors, and converge both documents into one responsive template tree. Self-host approved fonts and reviewed assets. Vanilla JS handles enhancements with server-backed routing, contact and localization. The deployed site uses PHP and static files. Development validation can use existing local tools.

Two design tradeoffs guide the proposal. Stable locale URLs make translation links shareable at the cost of route-prefix plumbing. Typed content in a single table with locale rows reduces repeated translation infrastructure, at the cost of application validation of record-type relationships. See [database design](07-database-design.md), [security design](08-security-design.md) and [traceability](09-requirements-traceability.md).
