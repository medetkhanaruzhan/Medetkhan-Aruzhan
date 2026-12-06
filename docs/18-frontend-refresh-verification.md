# Frontend revision and catalog verification

2026-12-06, Asia/Almaty. Authorized scope: revise the frontend using the second supplied Stitch export and publish reviewed GitHub projects, including mini-projects. Existing architecture, requirement IDs, nine-table schema and public/admin functionality remain in place. No deployment or teacher approval.

## Design outcome

The previous large overlapping hero and sparse project list were replaced with the supplied reference’s more compact editorial composition. The header now includes the supplied sun emblem, direct Home/Skills links and a smaller Explore menu. The homepage uses a framed introduction, restrained mosaic edge, arched botanical image, story panel, paired education previews, three selected projects and university/achievement previews. Warm cream, olive and blush remain; dark mode uses forest surfaces and cream type. Mobile stacks the introduction, actions and image deliberately.

Projects use a responsive three/two/one-column grid with decorative CSS covers, technology labels, localized categories, detail links and real repository links. Covers are not screenshots or evidence of a deployed application. Known category labels are localized without changing API keys; custom CMS categories fall back to their stored label. The school’s number is language-neutral. Header controls retain 44px minimum touch dimensions.

The supplied reference remains unchanged in Downloads. A real reference screenshot is saved as `evidence/screenshots/refresh-stitch-reference.png`. The emblem was extracted from that export; no random portraits, external music or private documents were imported. Placeholder personal claims from the export were excluded. Fonts and the earlier botanical illustration are retained from the existing implementation.

## Verified story

Owner/source review → versioned four-language manifest → explicit import CLI → local PostgreSQL → public API snapshot → React grid/filter/detail → CMS editing with persisted changes. The import creates 20 projects initially and zero on repetition. Existing human edits and draft state survive re-import. Project technology taxonomy does not become a personal Skills claim.

| Check | Actual result |
| --- | --- |
| Backend `.venv/bin/pytest -q` | 33 passed, isolated local `portfolio_test`, 5.85s |
| TypeScript `npm run typecheck` | Passed |
| ESLint `npm run lint` | Passed |
| Vitest `npm test` | 3 passed |
| Production `npm run build` | Passed; JS approximately 377kB / 110kB gzip, CSS 27kB / 7kB gzip |
| `API_PROXY_TARGET=http://127.0.0.1:5002 npm run test:e2e` | 5 Chrome tests passed, 36.2s; separate local `portfolio_refresh_e2e` |
| Responsive matrix | Home/Education/Contact at six widths × four locales; Projects at the same widths/locales; no horizontal overflow in these checks |
| Interactions | Public navigation, mobile dialog/Escape, language/theme persistence, semesters, project categories, project details and gallery passed |
| Full-stack regression | Real admin login, content edits/public refresh, NL translation, contact/inbox/read/delete/logout passed with synthetic test data |
| Screenshots | Actual desktop/mobile/light/dark/project/education/menu captures; reviewed home, project grid, middle sections and dark/mobile layouts |
| Focused screenshot run | No page errors or HTTP ≥400 responses observed |

The E2E database was created locally, migrated, seeded and imported independently of the owner’s preview database. Tests do not run against Neon or production. Prior phase screenshots were backed up, new captures saved with `refresh-` names, and the originals restored unchanged. Browser tests now write routine screenshots to ignored `frontend/test-results/screenshots/`, so later test runs cannot overwrite committed historical evidence. No successful cloud connection or hosted release is claimed.

## Defects found and corrected

1. File links initially used GitHub `tree` paths. Corrected file resources to `blob` in the manifest and matching imported local records, preserving other edits.
2. Existing seed test used `translations[0]` despite unspecified database ordering. Select the English translation by locale instead; the seed implementation already preserved edits.
3. CMS showed “Content saved” before refreshing its record list. Immediately re-editing could load stale data and overwrite the first edit. The success notice now follows refresh; Edit is disabled while busy. The full-stack test verifies consecutive edits.
4. New browser test’s accessible-name expectation omitted whitespace introduced around visually hidden text. Corrected the expectation to the actual accessible name.
5. Browser tests shared one database while running content writes and exact-count reads concurrently. Run one worker. The responsive test now waits for the rendered heading, rather than measuring a loading screen; its timeout covers the full matrix.
6. JSON import in the Node-based browser test needed an explicit JSON import attribute. Added it.
7. Repeating the full suite without re-preparing its isolated database exhausted the persistent contact throttle (HTTP 429). Re-ran prepare_e2e.py only against the local *_e2e database; production rate limits were not weakened. Prepare this fixture before each full suite run.
8. An auxiliary screenshot script expected a changing theme label; the control is a fixed-label pressed toggle. Corrected the capture script and waited for the actual theme attribute. Successful replacement captures are retained.

## Remaining boundaries

Human translation/design review is still needed. Portraits, project screenshots, live demos and additional personal facts remain unprovided. The owner-reported Marketplace contribution is clearly distinguished from features visible in public main. Repository technologies do not imply proficiency. Emblem rights must be confirmed before public deployment. Neon/hosted connectivity and teacher acceptance of split hosting remain pending. This revision does not establish a complete WCAG audit or all historical acceptance criteria.

## Reproduction

Local preview: API at 5001, Vite at 5173, using the existing ignored backend environment. Run `flask --app wsgi import-github-projects` from the configured backend when installing this revision elsewhere. Restart the API after updating its Python code. See README for migrations, owner seed and private admin creation.

Browser suite: use a separate local database ending `_e2e`, migrate it, run `scripts/prepare_e2e.py`, run `import-github-projects`, start its API with FRONTEND_ORIGIN and ADMIN_ORIGIN set to `http://127.0.0.1:4173`, then run the command above. The CLI explicitly publishes the reviewed manifest; review it before using another environment. After retaining 44px header targets, the two affected responsive browser tests passed again (16.9s) and the production build passed.

## Supplied reference integrity

- `education_desktop/code.html` — SHA-256 `7f32853151021e4f5188f7fbc00ad15f0e226653c10d3dace7b62ab58f0ec817`
- `home_dark_mode/code.html` — SHA-256 `63532fea6d3454989a2dc5af4f3ec362ac4ce063d889258ebc818b203bd93bf9`
- `home_desktop/code.html` — SHA-256 `5693fa817fcdbd7d99aad1e22721f9626ad95884199ce2050c66653126800b85`
- `home_mobile/code.html` — SHA-256 `5cd3a1a445afe11fe8d65b1f8b5466cbbea4c48f7979cea4bffe95f351901641`
- `projects_desktop/code.html` — SHA-256 `fffc42a46d63a00d1e8140d5d73620375f5b7d817f0803b357eb8ca782cdf665`

## Git review

Verified project root/branch/origin and fetched remote history: 0 ahead / 0 behind before committing. Thirteen ignore probes passed, including environments, credentials/keys, dependencies, caches and private assets. Gitleaks v8.30.1 scanned the staged export with zero findings. Whitespace checks exclude the exact prompt evidence, which intentionally retains the original user’s trailing space. Regular commits/pushes are authorized; no force push or deployment.
