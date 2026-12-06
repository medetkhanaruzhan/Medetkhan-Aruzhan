# Stitch fidelity and owner content correction

2026-12-06, Asia/Almaty. The owner rejected the preceding approximation: the supplied Stitch artwork, typography, portrait mat and social controls were missing, school information was repeated and Skills was underpopulated. This iteration responds to those specific corrections; no design approval is inferred.

## Decisions and implementation

| Owner/reference detail | Actual implementation |
| --- | --- |
| Floral header and footer | Original JPEG embedded in the current Stitch Home/Desktop file, extracted byte-for-byte into `frontend/public/images/stitch-floral.jpg`; local hosting, theme-aware washes and readable navigation panels |
| Original typography | Locally hosted OFL Cormorant normal/italic, Rubik and Source Code Pro; original font licenses included; existing fallbacks retained |
| Architectural portrait frame | Pastel four-direction mosaic mat, 3:4 empty portrait with the reference’s botanical branch SVG, source sun emblem and university/major caption; real approved CMS portraits still supported |
| Reference controls | Four language buttons (KK/RU/EN/NL), active pressed state, accessible names, URL/preference persistence and an equivalent selector inside the mobile dialog |
| Supplied social links | GitHub, LinkedIn and Instagram icons in the hero; labelled links in the floral footer; actual owner-supplied destinations persisted in PostgreSQL |
| Skills | Python plus 14 newly confirmed technologies, grouped into programming/frontend/backend/databases/tools/testing; no percentages or proficiency claims |
| Featured projects | Owner selected Scrawl, Student Marketplace and Smart Campus; explicit catalog ordering updated while all twenty projects remain available |
| Repetition | Removed Home’s school/story/education repeats and About’s copied school/degree blocks; school facts remain in Education; Python’s grade-history annotation removed from Skills; short Home introduction and separate About biography |

The original exported image URL redirected to a Google sign-in HTML page. It was not an image and was not used. The connected Stitch read-only `download_file` returned the current Home/Desktop HTML with the original JPEG embedded (81,892 bytes, 735×460). The source style identifies the uploaded file as `18-297ef7.jpg`. No substitute generated painting or screenshot crop was used. The Stitch project itself was not modified. Source project: `17448751996265150931`, screen `node_6867351097793328844`.

The original header/footer composition is retained with small translucent navigation panels for text readability. Routes, CMS, contact delivery and API failure behavior remain functional. A flex page shell keeps the footer at the bottom of short pages. The owner’s exact screenshots and comments are evidence of requested changes, not claims that the old implementation was approved.

## Content, identifiers and persistence

`content/owner-public-updates.json` records the direct owner confirmations, exact supplied links, old/new copy pairs and project ordering. Existing HOME-02, ABOUT-01, SKILL-01, LINK-02 and LINK-03 retain their IDs. Newly confirmed skill records use SKILL-14 through SKILL-27; suggested SKILL-02 through SKILL-13 remain unpublished. Locale catalogs contain all four translations and unchanged school facts for Education.

From the configured backend, run `.venv/bin/flask --app wsgi apply-owner-updates`. The explicit command adds missing confirmed owner records, creates the supplied public social records and changes known old wording/order only. Existing custom biography text, social edits, publication choices and custom order values are preserved. The local preview applied 36 changes, then zero on repeat. Nine tables and the schema are unchanged. GitHub technology taxonomy remains excluded from personal Skills. The E2E preparation helper now imports the catalog and applies these confirmed updates itself, only after its isolated local database guard.

## Verification

- 35 PostgreSQL Pytest passed (8.59s), including repeatability, confirmed social/skill publication, selected ordering and preservation of human edits/drafts.
- TypeScript, ESLint, 3 Vitest and production build passed. Build: approximately 388kB JS (111kB gzip) and 34kB CSS (8kB gzip); font/art transfers are additional and no hosted performance claim is made.
- Initial browser run passed five cases and found one Dutch 320px overflow: a long skill-category word forced the CSS grid’s minimum content width. Fixed with `min-width:0`, wrapping and language-aware hyphenation; the three affected browser cases then passed (21.4s).
- Final complete Chrome browser run: all 6 tests passed (44.8s), including the full-stack regression and corrected responsive matrix.
- Character-map inspection confirmed the downloaded regular Cormorant, Rubik and Source Code Pro files contain the Latin/Dutch accents, Russian alphabet and all 18 upper/lower Kazakh-specific letters checked. Actual local font requests loaded in Chrome.
- Actual desktop, mobile, menu, dark-mode, Skills, Education and footer captures are stored under `evidence/screenshots/stitch-fidelity-*.png`. Focused capture observed zero page errors and zero HTTP failures. Earlier evidence was preserved.

The browser checks cover public pages, four-language/six-width matrices, actual original artwork references, mosaic CSS, social destinations, fifteen skills, selected project order, school exclusion outside Education, language/theme persistence and real synthetic CMS/contact/inbox/logout workflows. Local PostgreSQL only; Neon connectivity/deployment remains unverified.

Requirements affected: FR-05 (projects), FR-06 (confirmed skills), FR-11 (approved links), FR-14 (themes), FR-26 (profile/link content), NFR-02 (responsive layouts). IDs are unchanged. Complete assignment-wide accessibility, hosted performance, teacher approval and production deployment are outside this correction.

Git review: fetched the authorized project branch with 0/0 divergence before committing; staged-export Gitleaks v8.30.1 reported zero findings. Original prompt whitespace is retained as evidence. Font license text is unchanged apart from normalized line endings/trailing whitespace. No force push or deployment.
