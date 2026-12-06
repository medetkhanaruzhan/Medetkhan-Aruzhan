# Local accessibility evidence

2026-12-06, Asia/Almaty. Chrome, axe-core 4.14.1, local API-backed public preview. Public scan uses WCAG 2 A/AA and 2.1 AA tags with reduced motion so existing fade-in opacity is not sampled mid-animation. 88 surfaces had zero violations; JSON retains incomplete checks requiring manual review. Login scan also had zero violations. This does not certify WCAG compliance or cover all authenticated CMS states.

To reproduce, serve the owner preview on 127.0.0.1:5173, install axe-core into a temporary tools directory, then from frontend run AXE_SCRIPT=/absolute/path/to/axe.min.js node ../docs/evidence/final-refinement/public-accessibility-scan.mjs. The script resolves Playwright from the current frontend package and writes results to /tmp unless AXE_OUTPUT is supplied. No QA dependency was added to production.
