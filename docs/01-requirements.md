# Phase 01 - Requirements baseline

Baseline date: 2026-12-03 (Asia/Almaty). Version: 0.1. Status: draft prepared; stakeholder and teacher approval pending. This document defines future behavior; it does not claim implementation or passing tests.

## Authority and source boundary
The user's current Phase 01 request controls this work. The supplied `Lesson #14 - Software Engineering - TSIS #01.pdf` is assignment evidence, not an instruction to execute later tasks or send a submission. All 55 pages were text-extracted; T1 pages 18-19, checkpoint page 48 and deadline page 52 were also visually inspected. T1 asks for at least 8 FR, 6 NFR and 6 stories; this baseline exceeds the user's stricter 16/8/10 minimum. Authentication is optional in the PDF (p.11) but mandatory in the user's scope. CSS frameworks are allowed in the PDF (p.13), but the user specifies CSS3/vanilla JavaScript. Additional languages are optional in the PDF (p.8) and excluded here. The document's example subdomain is illustrative, not an availability claim.

Relevant reference pages: 6-13 (objective/boundaries), 18-19 (T1), 25-31 (repository, localization, tests and AI evidence), 32-35 (launch/content), 43-44 (submission artifacts), 48-50 (checkpoints/done). Page 52 states December 06, 2026 23:59:59; its timezone is unspecified and must be confirmed. No external reference websites were opened or copied. No submission action is authorized.

## Objective, audience and user goals
Create an original, truthful, secure and responsive full-stack portfolio presenting a KBTU student's education, capabilities and goals in Kazakh, Russian and English. Visitors should understand the student's profile, assess work, follow professional links and send a message. The student administrator should maintain content and translations, manage messages and protect account access without editing application source.

Target audience: prospective internship employers/recruiters, KBTU teachers, classmates and potential collaborators. Actors: **Website Visitor** (unauthenticated public reader/sender) and **Administrator** (the single student content owner). Teachers review engineering evidence; they do not receive administrator authority by default.

## Scope and constraints
In scope: all public sections, light/dark themes, desktop/mobile navigation, language selection, translated UI/content/errors/metadata, contact validation/storage/spam controls, MySQL-backed content, protected dashboard, specified CRUD, profile editing, multilingual publishing, inbox management, password change and logout. One administrator role; no public registration. Text and approved external image references are sufficient initially; file-upload functionality is not required.

Stack: HTML5/CSS3/vanilla JS, PHP 8.x, MySQL, PDO, MVC-inspired separation and PHP sessions. Production: InfinityFree free hosting plus free HTTPS subdomain; no production Node.js/Python, paid services, or assumed shell/cron/SMTP access. Host capabilities must be verified in a later phase. Git/GitHub and development-only Playwright are planned. No dependency installations, application files, database schemas, Git pushes or deployments in Phase 01.

Exclusions: public user accounts, social login, payments, blog/comments, analytics/tracking, extra languages, cloud APIs, email-delivery guarantees, private photo/document vault, public file uploads, rich HTML content editing, automatic translation services, and purchased hosting/domains. Do not publish student IDs, home address, phone number, grades or personal documents (PDF p.10). Do not infer personal details from filesystem account names.

## Assumptions and proposed policy decisions
These are planning defaults, not user/teacher approvals. Change through the backlog and checkpoint log if rejected.

| ID | Assumption / proposed decision | Confirmation needed |
| --- | --- | --- |
| A-01 | One student owner and one manually provisioned administrator; no public provisioning endpoint. | Owner and future secure setup method. |
| A-02 | `kk`, `ru`, `en`; initial default `kk`, remembered explicit selection; unknown locale falls back to `kk`. | Owner's preferred default language. |
| A-03 | Only owner-approved public facts/assets/links; no invented biography. | Name, major, school, subjects, projects, skills, achievements, hobbies, activities, plans and rights. |
| A-04 | Contact stores name (1-100 characters), email (valid, <=254), message (10-2000); no attachments or subject field. | Owner accepts fields and limits. |
| A-05 | Contact retention 90 days, cleanup on a bounded server request or manual maintenance (no cron assumed); administrator may delete earlier. | Owner policy and host implementation feasibility. |
| A-06 | Login: five failed attempts within 15 minutes per normalized account and per source bucket each trigger a 15-minute cooldown; counters survive session replacement. Contact: three accepted messages per source bucket per 10 minutes, honeypot and >=3-second form age. | Security review and host-compatible storage. No permanent raw IP logging planned. |
| A-07 | Administrator idle timeout 30 minutes, absolute timeout 8 hours; password minimum 12 characters, maximum 72 UTF-8 bytes for default bcrypt compatibility; no forced composition rules. | Owner and design/security review. |
| A-08 | Administrator UI, public UI, essential content and errors are translated; all three variants required before a content record can be published. | Owner translation review and publishing workflow. |
| A-09 | No dates/durations for the other 14 phases are supplied. Two iterations are delivery groupings, not authorization to execute. | User defines Phase 02 onward; teacher confirms deadline timezone. |

## Functional requirements (32)
All are release Must requirements. MoSCoW distinguishes optional enhancements in the backlog; a Must does not authorize current implementation.

| ID | Required behavior | Acceptance |
| --- | --- | --- |
| FR-01 | Show a short approved introduction and clear identity on Home. | AC-01 |
| FR-02 | Show approved About Me content. | AC-01 |
| FR-03 | Show KBTU, the owner's major and previous high school using approved facts. | AC-02 |
| FR-04 | Show completed subjects with accurate learning descriptions. | AC-02 |
| FR-05 | Show published projects with descriptions, technologies and safe evidence links when supplied. | AC-03 |
| FR-06 | Show published technical skills without fabricated proficiency claims. | AC-03 |
| FR-07 | Show hobbies and interests. | AC-04 |
| FR-08 | Show published achievements. | AC-04 |
| FR-09 | Show published extracurricular activities. | AC-04 |
| FR-10 | Show future study and career plans. | AC-04 |
| FR-11 | Provide approved professional links and a contact entry point. | AC-05 |
| FR-12 | Show a privacy statement covering contact data, purpose, access, retention, deletion method and essential preferences/sessions. | AC-06 |
| FR-13 | Switch kk/ru/en on every main page while preserving page/section context and selected locale on reload. | AC-07 |
| FR-14 | Switch light/dark themes and remember explicit choice; use system preference on first visit. | AC-08 |
| FR-15 | Provide usable desktop/mobile navigation to all public sections. | AC-09 |
| FR-16 | Store one valid contact submission in MySQL and show an accessible localized confirmation. | AC-10 |
| FR-17 | Validate contact input on the server; apply CSRF, honeypot, minimum form age and persistent rate limiting before storage. | AC-11, AC-12, AC-13 |
| FR-18 | Authenticate the provisioned administrator using password verification and generic failures; provide no public registration. | AC-14, AC-15 |
| FR-19 | Authorize dashboard and every administrator read/mutation server-side; show management navigation and inbox summary. | AC-17 |
| FR-20 | Log out through a protected action that destroys the session and cookie. | AC-18 |
| FR-21 | Change password after verifying the current password, matching confirmation and policy; invalidate old sessions. | AC-19 |
| FR-22 | Create, list, update and delete projects with validation and confirmed deletion. | AC-21 |
| FR-23 | Create, list, update and delete skills with validation and confirmed deletion. | AC-22 |
| FR-24 | Create, list, update and delete education entries and completed subjects with validation. | AC-23 |
| FR-25 | Create, list, update and delete achievements and activities with validation. | AC-24 |
| FR-26 | Edit profile introduction, about, hobbies/interests, plans, professional links and privacy content. | AC-25 |
| FR-27 | Manage kk/ru/en content variants and publication status; keep incomplete drafts private. | AC-26 |
| FR-28 | List/read stored messages, mark read/unread and permanently delete with confirmation; never expose inbox publicly. | AC-27 |
| FR-29 | Persist dynamic content, contact messages and authentication controls in MySQL using PDO prepared queries and UTF-8 support. | AC-28, AC-29 |
| FR-30 | Secure sessions, regenerate ID on login, enforce expiry and reject expired/revoked sessions. | AC-14, AC-20 |
| FR-31 | Enforce persistent account/source login throttling across new browser sessions. | AC-16 |
| FR-32 | Return safe localized validation/not-found/service errors and record sanitized operational diagnostics without leaking internals. | AC-30 |

## Non-functional requirements (12)
Targets below are proposed measurable release gates; no measurements have been taken. Use synthetic approved fixtures; record browser/tool versions, dataset, environment and limitations with results.

| ID | Category and measurable target | Acceptance |
| --- | --- | --- |
| NFR-01 | Performance: hosted Home cold-cache median of 3 runs at 390x844, 1.6 Mbps down/750 Kbps up, 150 ms latency and 4x CPU slowdown: LCP <=2.5 s, CLS <=0.1 and initial transfer <=1 MB. Record host variance. | AC-31 |
| NFR-02 | Responsiveness: no unintended horizontal scrolling, clipped controls or overlap at widths 320, 390, 768, 1024 and 1440 CSS px in both themes and all three languages. | AC-32 |
| NFR-03 | Accessibility: essential flows target WCAG 2.2 AA; keyboard completion, visible focus, labels, semantic landmarks, alt text, normal-text contrast >=4.5:1, large text/UI contrast >=3:1, and reflow at 200% zoom. No serious/critical automated findings; manual review is also required. | AC-33 |
| NFR-04 | Usability: consistent labels; contact, language and theme controls reachable within two navigation actions from Home. At least one other person completes finding a project, switching locale and sending a test message without assistance. | AC-34 |
| NFR-05 | Privacy: collect only approved contact fields, do not publish private identifiers, restrict inbox to admin, delete messages after 90 days per A-05 and disclose essential storage; no third-party tracking. Rate-control pseudonyms expire after their needed windows; a derived cooldown may persist 15 minutes. | AC-06, AC-35 |
| NFR-06 | Security: all user-derived query values bound, output escaped for context, identifiers/URLs allowlisted, all mutations CSRF-protected, passwords hashed/verified, sessions hardened, routes authorized, secrets protected, errors sanitized and throttling enforced. Zero unresolved critical/high security defects at release. | AC-13 through AC-20, AC-29, AC-36 |
| NFR-07 | Reliability: failed mutations do not report success or leave partial records; controlled database failures give safe responses; a source/database backup can be restored to a separate test environment with no sensitive evidence published. No uptime SLA is assumed for free hosting. | AC-30, AC-37 |
| NFR-08 | Maintainability: separate routing/controllers, data access, views, translations and configuration; no copied credentials; documented local setup, test commands and deployment process; every release AC has a test/evidence link. | AC-38 |
| NFR-09 | Compatibility: essential flows work in available Chromium, Firefox and WebKit-based development browsers plus one real mobile browser; record versions and any unavailable browser as NOT RUN. | AC-39 |
| NFR-10 | Localization quality: every essential public/admin label, content field, validation/error/confirmation and metadata has reviewed kk/ru/en text; correct HTML lang and UTF-8; no missing-key markers or broken Kazakh/Cyrillic glyphs. | AC-40 |
| NFR-11 | Deployment: production uses only host-compatible PHP/MySQL/static assets on a free InfinityFree HTTPS subdomain, valid TLS/no mixed content, no paid service and no Node/Python runtime. Sensitive configuration must be unreachable by HTTP. | AC-41 |
| NFR-12 | Engineering evidence: preserve at least six real meaningful AI exchanges, trace every AC to executed test evidence, retain teacher checkpoint changes, source/release identity and launch evidence, and record a 400-600-word final reflection. | AC-42 |

## User stories (16)

| ID | Actor and goal | Requirements | Acceptance |
| --- | --- | --- | --- |
| US-01 | As a Website Visitor, I want an introduction and About section so I can understand the student's identity. | FR-01, FR-02; NFR-01, NFR-04 | AC-01, AC-31, AC-34 |
| US-02 | As a Website Visitor, I want education and subjects so I can assess academic background. | FR-03, FR-04 | AC-02 |
| US-03 | As a Website Visitor, I want projects and skills so I can assess demonstrated ability. | FR-05, FR-06 | AC-03 |
| US-04 | As a Website Visitor, I want interests, achievements, activities and plans so I can understand the student's direction. | FR-07 through FR-10 | AC-04 |
| US-05 | As a Website Visitor, I want a complete preferred-language experience so I can read comfortably. | FR-13; NFR-10 | AC-07, AC-40 |
| US-06 | As a Website Visitor, I want accessible responsive navigation and theme choice so I can use my device comfortably. | FR-14, FR-15; NFR-02, NFR-03, NFR-09 | AC-08, AC-09, AC-32, AC-33, AC-39 |
| US-07 | As a Website Visitor, I want safe contact and clear privacy information so I can send an enquiry knowingly. | FR-11, FR-12, FR-16, FR-17; NFR-05, NFR-06 | AC-05, AC-06, AC-10 through AC-13, AC-35 |
| US-08 | As an Administrator, I want protected sign-in and a dashboard so only I can access management tools. | FR-18, FR-19, FR-30, FR-31; NFR-06 | AC-14 through AC-17, AC-20, AC-36 |
| US-09 | As an Administrator, I want project/skill CRUD so my public portfolio remains current. | FR-22, FR-23; NFR-04 | AC-21, AC-22, AC-34 |
| US-10 | As an Administrator, I want education/subject CRUD so I can update academic content. | FR-24 | AC-23 |
| US-11 | As an Administrator, I want achievement/activity CRUD so I can maintain accurate milestones. | FR-25 | AC-24 |
| US-12 | As an Administrator, I want profile editing so I can update my introduction, interests, plans and links. | FR-26 | AC-25 |
| US-13 | As an Administrator, I want translation drafts and publication checks so incomplete content stays private. | FR-27; NFR-10 | AC-26, AC-40 |
| US-14 | As an Administrator, I want a private inbox with deletion so I can manage contact messages responsibly. | FR-28; NFR-05 | AC-27, AC-35 |
| US-15 | As an Administrator, I want password change and logout so I can control continued account access. | FR-20, FR-21, FR-30; NFR-06 | AC-18 through AC-20 |
| US-16 | As an Administrator, I want dependable persistent content, safe failures and documented release checks so I can maintain and launch the site. | FR-29, FR-32; NFR-06 through NFR-08, NFR-11, NFR-12 | AC-28 through AC-30, AC-37, AC-38, AC-41, AC-42 |

## Given/When/Then acceptance criteria (42)
Every row is a planned test specification, **NOT RUN**. Future test IDs are TC-01 through TC-42 respectively (AC-01 -> TC-01, etc.); populate actual method, environment, result, defect and evidence path in a later test log. References to policies mean the explicit proposed values in A-02 through A-08, pending review. Public expectations require approved content fixtures; no real personal facts are supplied yet.

| ID | Given | When | Then (measurable expected result) |
| --- | --- | --- | --- |
| AC-01 | Approved introduction/about fixtures in all three languages | Each locale's Home/About is opened | Both texts match their selected fixture, identity is visible and no placeholder biography appears. |
| AC-02 | Approved KBTU, major, high school and two subject fixtures | Education/subjects are opened in each locale | All three education facts and both subjects/descriptions match stored fixtures. |
| AC-03 | Two published projects, two skills and one unpublished project | Projects/skills are opened | Exactly two projects and two skills appear with approved descriptions; unpublished content is absent; supplied evidence links use allowed schemes. |
| AC-04 | Approved hobbies, achievement, activity and study/career-plan fixtures | Relevant sections are opened in kk/ru/en | Each category displays its corresponding approved text without invented accomplishments. |
| AC-05 | Two approved HTTPS professional links | Visitor activates each link and the contact entry | Each target matches the approved URL; contact is reachable within two actions; unsafe URL schemes are rejected in the CMS. |
| AC-06 | Contact form and privacy page in each locale | Visitor reads privacy before submitting | Statement identifies fields, purpose, administrator access, 90-day retention, deletion contact method and essential storage; no raw email or phone is required to be published. |
| AC-07 | Any main public/admin page in one supported locale | Each other locale is selected and page reloaded | Same page/section and new locale remain; navigation and messages use that locale; unsupported locale selects kk with no path inclusion. |
| AC-08 | No saved preference, then an explicit theme choice | System theme is read; visitor toggles theme and reloads | Initial theme follows system; explicit choice survives reload and navigation in both themes. |
| AC-09 | Viewports 390x844 and 1440x900 | Visitor opens/closes mobile menu by pointer/keyboard and navigates all sections | Every target is reachable, menu state is announced, Escape closes it and focus returns to its trigger. |
| AC-10 | Valid CSRF, empty honeypot, form age >=3 s and unused contact allowance | Valid name/email/message are submitted once | Exactly one message is stored with unread state and timestamp; localized confirmation appears only after successful storage; refreshing the response adds zero messages. |
| AC-11 | Valid contact form token and a baseline message count | Each blank/oversized name, malformed/oversized email, and 9/2001-character message is submitted with JS disabled | Server rejects each invalid value, associates a localized field error and inserts zero messages; valid boundary lengths are accepted. |
| AC-12 | A contact form with valid token | Honeypot is filled, age <3 s, or a fourth accepted attempt is made within 10 minutes from one source bucket (including a new session) | Each disallowed attempt inserts zero messages; a legitimate attempt after the window may succeed; counters do not rely only on cookies. |
| AC-13 | Forms for login, contact, every admin mutation and logout | Each request is sent with missing/invalid CSRF token, then a valid token | Invalid requests cause zero state changes and a safe 403 response; valid token requests proceed to validation/authorization. |
| AC-14 | A provisioned administrator hash and anonymous session | Correct credentials and CSRF are submitted over HTTPS | Authentication succeeds, session ID changes, old ID cannot access admin, and dashboard is reachable; stored password remains a hash verified with password_verify. |
| AC-15 | Unknown account or wrong password | Login is attempted; public registration/setup routes are probed | Same generic failure is shown without identifying existing accounts; no public registration/provisioning route exists and no admin session is issued. |
| AC-16 | One normalized account/source with zero failures | Five failures occur within 15 min, then a sixth attempt is sent in a new session | Sixth attempt is blocked for the 15-minute cooldown even if password is correct; separate tests prove account and source limits independently; after cooldown correct credentials may succeed. |
| AC-17 | Anonymous session, then authenticated admin | Dashboard, each management read and each mutation are requested directly | Anonymous requests return safe login redirect/401/403 with no protected data/mutation; admin sees all management links and correct unread count. |
| AC-18 | Authenticated admin and captured session cookie | Valid logout POST is performed, then protected content is requested with old cookie/back navigation | Cookie/session are invalidated, old cookie cannot authorize, and protected responses use no-store so cached inbox content is not redisplayed. |
| AC-19 | Authenticated admin and a second valid session | Wrong current password, mismatched confirmation, <12-character or >72-byte replacement are tried; then a valid password is submitted | Invalid trials do not change hash; valid change stores a new hash, old password fails, new password works and all prior sessions are revoked with re-login required. |
| AC-20 | HTTPS authenticated session | Cookies are inspected, idle exceeds 30 min, absolute age exceeds 8 h, and a revoked session is replayed in separate tests | Cookies have Secure/HttpOnly/SameSite=Lax, strict mode is enabled, and each expired/revoked session is denied on its next request. |
| AC-21 | Authorized admin and project fixture | Project is created, listed, updated, published with three variants, then deleted after confirmation | One record is added, changes persist after reload, public view matches published data, deletion removes it, and cancelled deletion changes zero records. |
| AC-22 | Authorized admin and skill fixture | Skill is created, read, updated and confirmed-deleted | Each state persists after reload and matches public published content; invalid input/cancelled deletion changes zero records. |
| AC-23 | Authorized admin and separate education/subject fixtures | Each entity undergoes create/read/update/confirmed-delete | Both entity types persist correct changes, reject invalid input and leave no orphaned public subject data; deletion relationship policy is confirmed in design. |
| AC-24 | Authorized admin and separate achievement/activity fixtures | Each entity undergoes create/read/update/confirmed-delete | Both types show correct persisted/public state; invalid input and cancelled deletion change zero records. |
| AC-25 | Authorized admin and approved profile text/links | Introduction, about, hobbies, plans, links and privacy are each edited | All six categories persist and appear in the correct published locale; script-bearing URLs and invalid content are rejected. |
| AC-26 | Draft missing one essential language variant | Admin saves draft and tries publishing; then fills all three variants and publishes | Incomplete draft saves privately but publish is rejected; complete record publishes in kk/ru/en with no missing fields. |
| AC-27 | Two unread stored messages and anonymous browser | Admin reads, marks unread/read and confirmed-deletes one; anonymous browser probes inbox/detail URLs | Counts follow 2 -> 1 -> 2 -> 1 -> 1, deleted message is absent after reload, cancelled deletion preserves it and anonymous requests disclose no messages. |
| AC-28 | MySQL test store and Kazakh/Cyrillic fixtures | Admin saves content and valid contact, browser/PHP session is restarted and content read again | Text round-trips without corruption; content/messages and rate controls persist independently of a single session. |
| AC-29 | Synthetic database and attack strings in every user-derived input class | SQL-injection payloads are submitted and data-access code is inspected | No bypass/unintended query/data damage occurs; all values use bound PDO parameters and dynamic identifiers use allowlists. |
| AC-30 | Unknown route and simulated database failure | Public read, contact write and admin write are attempted in each locale | Correct 404/503-class outcome and localized safe feedback appear; no stack trace, SQL, credentials or user message body leaks; failed writes do not claim success. |
| AC-31 | Hosted Home and the NFR-01 cold-cache profile | Three runs are measured | Median LCP <=2.5 s, CLS <=0.1 and initial transfer <=1 MB; reports include actual values and host/browser conditions. |
| AC-32 | Main public/admin views in kk/ru/en and both themes | Widths 320/390/768/1024/1440 are tested | No unintended horizontal scrolling, clipped controls, overlapping essential text or inaccessible actions occurs in the full matrix. |
| AC-33 | Main views, contact, login and CMS forms | Keyboard, 200% zoom, contrast and automated accessibility review are performed | Essential flows complete without a mouse; focus/labels/landmarks/alt text exist; contrasts meet NFR-03; zero serious/critical automated findings; manual results recorded. |
| AC-34 | A person other than the student and synthetic data | They find a project, select a locale and send a test message; admin navigation is reviewed | All three tasks complete without assistance; contact/language/theme need <=2 navigation actions from Home; common admin labels are consistent and observations are logged. |
| AC-35 | Synthetic messages aged 89 and 91 days plus expired rate buckets | Retention maintenance runs, admin deletes another message and public output/storage is reviewed | 91-day message and expired buckets are gone, 89-day message remains unless explicitly deleted; no tracking, private identifiers or public inbox data is found. |
| AC-36 | All public/admin input and output contexts and release source | Stored/reflected XSS payloads, secret/credential probes and security review run | Payloads render inert, disallowed schemes fail, hashes/secrets/logs/backups cannot be fetched, every mutation/route is protected and no high/critical finding remains unresolved. |
| AC-37 | Backup of synthetic source/data and a forced failure during a multi-step write | Restore is performed into a separate test environment and failure recovery is checked | Restored counts/text match backup; failed operation leaves zero partial entities, no false success and no private backup in the public tree. |
| AC-38 | Implemented repository and documented setup/test/deploy steps | A reviewer follows steps and inspects separation/traceability | Steps reproduce local setup without secret guessing; controller/data/view/config/locale concerns are separated; every AC maps to test evidence and no production Node/Python is needed. |
| AC-39 | Recorded Chromium/Firefox/WebKit development versions and a real mobile browser | Navigation, locale/theme, valid/invalid contact and login/logout run in each | Essential flows pass in each actual environment; unsupported/unavailable checks remain NOT RUN and block unqualified compatibility claims. |
| AC-40 | Complete essential public/admin text, errors and metadata inventory | Owner reviews each locale and deployed pages/forms are inspected | All inventory entries have reviewed kk/ru/en values; HTML lang matches, UTF-8 glyphs are intact and zero missing-key/untranslated essential strings remain. |
| AC-41 | Explicit deployment approval and a free InfinityFree subdomain | Release is uploaded and HTTPS public URL, assets, forms, admin and credential paths are checked | Valid HTTPS/no mixed content and all essential flows work; no paid service or Node/Python runtime is required; private configuration returns no content. |
| AC-42 | Release candidate and actual evidence archive | Student audits final submission package and explains work | All 42 AC have actual results/evidence, >=12 distinct tests and >=1 other-person review exist, >=6 exact AI exchanges are preserved, five checkpoint statuses/changes are honest, 3 accepted/1 corrected/1 rejected AI suggestions have real evidence, and URL/commit/date/screenshots plus a 400-600-word reflection are present. |

## Risks, open inputs and change control
See [risk register](risk-register.md) for 12 risks and mitigations. Required before content implementation: owner-approved public name/biography, KBTU major/high school, subject/project/skill and other personal content, links/assets/rights, three-language review, preferred default language and contact/privacy policy. Required before launch: host compatibility, free subdomain, HTTPS capability, isolated repository/GitHub destination, teacher feedback and explicit push/deploy authorization. Never request account passwords in chat.

This is a proposed baseline. User stories and AC can be refined with approval; keep original IDs and record the reason, affected IDs and actual teacher feedback in [checkpoint log](teacher-checkpoints.md). Passing Phase 01 structural checks does not satisfy future AC. Next-phase execution requires a new user instruction.

## Owner refinement clarification — 2026-12-06

The owner explicitly changed presentation, retaining stable requirement IDs. FR-07 interests belong within About prose, without a separate Hobbies page/cards. FR-08 and FR-09 share University Life, with legacy redirects and separate FR-25 admin management. FR-10 plans and FR-12 Privacy are footer-only under FR-15. Navigation has seven primary destinations. Confirmed interests/plans and twelve approved photographs now replace their missing local content. IMG_5710 event-image publication was separately approved; the private Choice badge/QR is excluded. See [final refinement](final-refinement.md) for actual coverage, evidence and remaining gaps. This clarification does not invent teacher approval or declare all AC passed.
