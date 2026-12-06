# Final portfolio refinement

2026-12-06 · Asia/Almaty. Owner-authorized refinement of the existing application, not a rebuild. The changes below are implemented and locally verified; publication, teacher approval and final submission remain outstanding. Earlier evidence is preserved.

## Audit and requirement gaps

Reviewed AGENTS, README, requirements/backlog/progress, architecture, database/security design, traceability, source and the original 55-page TSIS assignment. The assignment requires truthful personal/academic content, privacy, public HTTPS and submission evidence. Its report/AI-evidence/demo deliverables and supervision checkpoints were not treated as already completed. The React/Flask/PostgreSQL stack follows the owner's later explicit instruction; teacher acceptance of split hosting remains outstanding.

| Baseline gap | Implemented outcome | Stable requirements |
| --- | --- | --- |
| Interests and plans were omitted/empty | Owner-confirmed interests integrated into About prose; career/study ambitions and office photographs in footer-accessible plans | FR-02, FR-07, FR-10, FR-26 |
| Separate activities/awards routes and inconsistent mobile navigation | One University Life view; exactly seven primary destinations in both menus; legacy redirects; plans/privacy only in footer | FR-08/09, FR-13/15, FR-25 |
| No approved personal photographs in the database | Twelve reviewed WebP references, four-language alternatives/captions and existing content-media placements | FR-01/03/07/08/09/10, FR-26/27 |
| Non-project records did not expose attached media | API serializes approved media and dimensions; public pages consume the CMS snapshot | FR-26/27/29 |
| Existing media metadata could not be edited | Authenticated/CSRF-protected PUT and Settings editor update captions, alternatives, approval and metadata | FR-26/27 |
| Hero placeholder and oversized empty presentation | Larger name/real portrait, borderless introduction, compact About essay, editorial university/office photography and quieter project cards | NFR-02/03/04 |
| Shared page description and provisional policy wording | Localized per-page descriptions/title/Open Graph locale; policy describes actual form, inbox, preferences and retention policy | FR-12/13/32 |

Public destinations: Home, About Me, Education, Projects, Technical Skills, University Life, Contact. `/en/activities`, `/en/university-activities` and `/en/achievements` (and locale equivalents) redirect to University Life, retaining query/hash. The former Contact-body policy link was removed as well, so Privacy and Plans links occur only in the footer; the final contact regression passed again (9.3 s). Activity/achievement records and their independent admin CRUD remain intact.

## Personal content and photographs

The existing Python/technology biography is preserved. New prose covers drawing/art, fiction, museums/travel, piano started in summer 2026, Kazakh/Russian/English and previously studied Turkish. There is no separate Hobbies page or hobby-card collection. Plans clearly describe exploration of backend/data engineering, a master's degree, study/work abroad, learning Go and a future Booking.com Amsterdam ambition. No job, offer, mastered Go, internship, percentage or new award is asserted.

| Original supplied file | Public copy | Placement |
| --- | --- | --- |
| IMG_8581.JPG | portrait.webp | Home portrait, as specifically selected by owner |
| IMG_4395 2.JPG | museum-visit.webp | About |
| IMG_3380.JPG | museum-tapestry.webp | About |
| 0c388d3c-bf0b-49ca-a760-d96cce7d0c3d 3.JPG | mona-lisa.webp | About |
| IMG_6491.JPG | library-visit.webp | About |
| IMG_4489 2.JPG | museum-interior.webp | About |
| ` -19.jpg` | kbtu-building.webp | Education |
| IMG_5612.JPG | university-group.webp | University Life and Home preview |
| IMG_5710.JPG | university-recognition.webp | University Life event photograph |
| C9D0E5BA-5133-4CBD-9865-07605ADD4A60.JPG | university-hall.webp | University Life |
| IMG_2782.HEIC | booking-atrium.webp | Plans |
| IMG_2754.HEIC | booking-entrance.webp | Plans |

The owner expressly authorized IMG_5710 in follow-up answer **2** after the visible appreciation letter was identified. It is an event image, not a separate certificate gallery. The Choice badge IMG_8582.jpg (number/QR) is excluded. IMG_5612 2.JPG is byte-identical to IMG_5612.JPG and was not duplicated.

Original Downloads files were read only. HEIC conversion used sips into a temporary directory. Pillow applied orientation, resizing and a portrait crop only; no retouching, filters or generated replacement. Copies have no EXIF, fit a 1600-pixel long edge (portrait 960×1280), and total 2,709,242 bytes. Dimensions, byte counts, SHA-256 and four localized alternatives were checked against `content/final-refinement.json`. Non-hero photographs load lazily with intrinsic dimensions; the portrait has high fetch priority. Captions avoid unsupported dates/venue claims.

Original floral artwork, pink/olive/ivory palette, mosaic frame, Cormorant/Rubik/Source Code Pro and light/dark themes remain. WOFF2 copies reduce the four active font files from 1,495,132 to 494,288 bytes without removing glyphs. The original emblem remains in source; its 243×256 transparent WebP derivative is 51,700 bytes instead of 400,976. Original fonts/licenses and source artwork are retained.

## Database, API and CMS

No new tables, schema migration or destructive operation. The nine-table design and previous security boundaries remain. `ContentMedia.asset` is an ORM relationship; eager-loaded translations/media reduce repeated reads. Unapproved media is excluded from serialized public content. Static approved copies are ordinary public assets, not private document storage.

`flask --app wsgi apply-final-refinement` explicitly imports the reviewed manifest. It adds missing INT-01/INT-02/FUT-01, missing media/placements and exact-old-value policy corrections; preserves later edits/drafts, existing review state and existing selected portraits. Repeat run changes zero. Existing media deliberately detached through CMS is not silently reattached. The Dutch piano text was corrected before publication to avoid implying formal lessons.

The local owner preview has **20 projects, 15 personal skills, 29 subjects, 3 social links, 12 media references**, with no duplicate `(kind, slug)` keys. Existing project taxonomy/contributions/featured ordering, social URLs and school data are retained. Suggested/repository-only technology tags remain excluded from personal Skills.

Testing uses isolated local `portfolio_test` and `portfolio_refresh_e2e`. The owner preview is not reset by tests. Local PostgreSQL persistence is verified; **Neon connectivity is NOT VERIFIED**. CMS continues to use same-origin HttpOnly sessions, CSRF/origin checks and server authorization. No production secrets, default administrator or new external service were introduced. Contact messages persist to the protected inbox; no outbound email delivery is claimed.

## Actual verification

| Check | Result |
| --- | --- |
| Pytest against isolated PostgreSQL | 37 passed, latest complete run 15.54 s |
| Alembic `db check` | No new upgrade operations |
| TypeScript and ESLint | Passed |
| Vitest | 3 passed |
| Chrome Playwright full suite | 7 passed, 3.6 min |
| Public responsive matrix | 216 page combinations: 9 routes × 4 locales × 2 themes × widths 320/390/1440; existing six-width tests retained |
| Project navigation | Twenty repository link targets; localized detail-page verification expanded to all 20 in four locales; separate final recheck passed (18.4 s) |
| Real full-stack workflow | Login → PostgreSQL CRUD → public refresh, profile/translation changes, contact → inbox, media caption edit → public figure, logout → denied API |
| Public axe-core scan | 88 route/locale/theme surfaces, zero violations for WCAG 2 A/AA and 2.1 AA tags, reduced motion; incomplete checks retained in JSON |
| Login axe-core scan | Zero violations for the same tags |
| Keyboard/reflow spot checks | Skip link focuses main; invalid contact focuses first field; mobile Escape restores trigger; existing gallery Escape/return-focus; 720 px equivalent to 200% desktop reflow |
| Photo integrity | Twelve hashes/dimensions/byte counts/no-EXIF/four-language alternatives verified |
| Production build | Passed; JS 391.85 kB / 112.49 kB gzip, CSS 38.53 kB / 9.09 kB gzip; ignored frontend/dist |

Real screenshots are in `docs/evidence/screenshots/final-*`; prior screenshots are unchanged. Inspected Home, About, Education, University Life, plans, Projects, Skills and Contact in rendered Chrome. Public automated accessibility results are retained under `docs/evidence/final-refinement/`. This is scoped evidence, not a declaration of complete WCAG compliance or all 42 historical AC passing.

Defects found and corrected: the initial nav assertion ran during API loading (added an awaited assertion); Dutch 320-pixel captions needed minimum-zero grid tracks and wrapping; the media selector/JSON textarea needed stable accessible names after population. An early contrast scan sampled the existing fade-in animation, producing transient opacity findings; the settled/reduced-motion scan passed without weakening contrast rules. About was reduced from oversized interest sections to one continuous biography with supporting photographs.

## Remaining submission and release work

- Owner/native-speaker review of all four translations and final composition; independent-person usability/accessibility review. Admin interface chrome remains English, so NFR-10/AC-40 is not fully closed even though public content/editable translations cover four locales.
- Verify subject completion status with the owner; the 29 supplied subjects are listed without inventing completion claims.
- Teacher checkpoints and acceptance of InfinityFree frontend + Vercel Flask/same-origin admin + Neon. No deployment or cloud connection was authorized/performed in this refinement.
- Configure private production settings; verify hosted routing, persistent media inclusion, HTTPS, CSRF/cookies/CORS, Neon pooling/TLS and contact delivery/inbox. Configure the documented daily 90-day cleanup and matching backup retention, and test backup restore.
- Run hosted NFR-01/AC-31 throttled cold-cache performance and CLS/LCP/transfer checks. Local compression is not a hosted performance result.
- Client-side title/description/OG metadata is implemented; social crawler previews, canonical production URLs and HTTP status/fallback behavior require the actual hosting configuration.
- Finish `01_Report.pdf`, `03_AI_Evidence.pdf` and `04_Demo.txt` from genuine evidence (assignment pp.43–44), source/repository handover, student reflection, teacher reviews and final independent testing. Do not invent a release URL, credentials, feedback or a personal reflection.

Git commits and ordinary pushes are owner-authorized. Repository identity, diff/ignore/private-asset checks, secret scan and remote synchronization are recorded after the verification above. No force push, parent-repository operation or deployment.

Staged-index export secret scan: Gitleaks v8.30.1 reported zero findings. Tracked-path probes found no private .env, credential/key files, raw QR badge or test output. Source diff checks passed; the exact request evidence intentionally retains its original trailing space. Original and WOFF2 glyph maps match, including tested Kazakh/Cyrillic/Latin characters.

Implementation commits: `8a987ab` (reviewed prose/media/API/CMS) and `7fe82cc` (public composition, navigation, font/image derivatives and browser regressions). The documentation/evidence commit follows these. All three are intended for the existing `codex/phase-02-content` branch; verify remote equality after the ordinary push before reporting synchronization.
