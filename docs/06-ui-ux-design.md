# T3 UI and UX design

## Stitch evidence and review

Observed source is the supplied Google Stitch folder: editorial_it_portfolio_design_system.md, home_desktop/code.html and home_mobile/code.html. Review is based on source inspection. There are two homepage HTML exports and one design-system note. The component filenames listed in that note are reference names, with no matching files in the supplied directory. The wireframes are proposals.

| Dimension | Evidence in Stitch | Refined direction |
| --- | --- | --- |
| Visual hierarchy | The name, decorative chapter labels, stickers and caption compete for first attention. The mobile placeholder appears before the introduction. | Put name, study summary and Projects first. Keep one botanical detail on the hero edge and a useful caption only with an approved photograph. |
| Typography | Cormorant italic titles, Rubik text and recurring Caveat notes create several competing voices. | Playfair Display with Inter. Use sentence-case functional labels and occasional restrained uppercase editorial labels. |
| Palette | Olive, pink and cream give a distinct identity. Butter yellow, powder blue and raspberry dilute the accent system. | Keep ivory, pink and olive. Reserve brighter colors for surfaces or details, with tested dark ink for functional text. |
| Composition | Taped and rotated illustrations, repeat dashed edges, Polaroid layers and card clusters dominate. | Preserve asymmetric editorial proportions and tactile paper. Use a clean photo crop, single border, alternating section surfaces and varied row/list layouts. |
| Navigation | Desktop uses in-page links. On mobile, drawer links reference absent Skills, University Life, Achievements and Contact sections. | Route each destination. Give users a compact primary menu and a keyboard-operable disclosure. |
| Responsive | Two separate HTML documents diverge. The mobile drawer has an 884px minimum height. | One responsive tree. Drawer scrolls within 100dvh. Stack on narrow screens, with target size, gutters and focus order preserved. |
| Accessibility | Some labels and focus classes exist. Mobile drawer code toggles visibility without Escape, focus handoff or restoration. Back-to-top uses smooth scrolling. | Supply skip link, visible focus, dialog behavior, reduced-motion rules and localized associated errors. |
| Component consistency | Repeated utility patterns and separately styled controls drift between exports. | Shared PHP partials for buttons, inputs, section headers, project rows, breadcrumbs and navigation states. |
| Multilingual | Desktop script translates selected data-i18n nodes. Mobile renders four locale buttons but its script does not attach a locale handler. | Server catalogs and database variants. Flexible layout, locale-aware links, language attributes and long-label checks. |
| Professional appearance | “personal zine”, tape and invented demo interests read as a scrapbook prototype. Desktop contact has a mock response. | Use T2 copy and approved imagery only. Lead with education and evidence and use actual contact status from the server. |

## Contemporary Botanical Editorial Portfolio

A warm ivory reading surface, asymmetric 7/5 hero, restrained blush captions and botanical motifs pair editorial expression with the clarity of a professional portfolio. Use a twelve-column desktop grid within 1200px, eight columns at intermediate widths and four columns on mobile. Use 24–32px desktop gutters, 16–20px mobile gutters, and 48–96px spacing between major sections. Text remains around 60–70 characters per line. Image availability changes the hero composition. With no portrait, use a quiet color field and original CSS botanical mark. Pagination, forms and rubric-critical details remain plainly labeled.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas / foreground | #FAF8F2 / #252525 | #20271F / #FAF8F2 |
| Editorial accents | #E8C4CE blush, #C9869C rose, #A4AE8C sage | #E8C4CE blush and #A4AE8C sage |
| Primary action / text | #303C2D / #FAF8F2 | #A4AE8C / #20271F |
| Surface / foreground | #E8C4CE / #303C2D | #303C2D / #FAF8F2 |
| Link and focus | #626E4B on ivory, deep forest focus | Blush link and sage focus on forest |
| Decorative borders | Tone-on-tone on inactive surfaces | Tone-on-tone on inactive surfaces |

Calculated contrast for the seven specified text pairings ranges from 4.98:1 to 14.43:1. The lowest is sage on deep forest (4.98:1), and olive on ivory is 5.13:1. The calculation covers flat colors only. Use #626E4B only on approved light surfaces for readable functional ink. Rose is an accent, with no body-text role. Give controls distinguishable borders and focus of at least 3:1 against adjacent surfaces. Add text/icons to errors and success states. Restrict texture to subtle static background layers. Cap decorative flourishes to selected section breaks. Panels use 0–6px radii. Admin keeps the shared typography and colors in a plain workspace with a sidebar, tables, feedback and accessible forms.

Headings use Playfair Display at 40–72px for hero and 28–44px for sections. Body uses Inter at 16–18px, line-height 1.55. Small editorial labels use 13–14px restrained tracking. A local Java glyph check on Google Fonts upright variable files found all sampled English/Dutch and Russian/Kazakh characters present in Playfair Display, Inter and Noto Serif, including ӘәҒғҚқҢңӨөҰұҮүҺһІі. Use Noto Serif then Georgia for headings, and system sans then Arial for body fallback. Test the actual shipped WOFF2 subsets, styles and weights against the complete strings. Keep OFL notices and Cyrillic glyph coverage when subsetting. [Playfair Display source](https://github.com/google/fonts/tree/main/ofl/playfairdisplay) · [Inter source](https://github.com/google/fonts/tree/main/ofl/inter) · [Noto Serif source](https://github.com/google/fonts/tree/main/ofl/notoserif)

Prototype review targets 320, 390, 768, 1024 and 1440px at 200% zoom where applicable. Verify keyboard order, visible focus, navigation and contact with JS off, locale switching for all four languages, text wrapping, contrast in both themes and no overlapping sticky controls. Prefer 44px targets. Use aria-current on current navigation, label links explicitly and restore focus on menu close. See [wireframes](wireframes/README.md).
