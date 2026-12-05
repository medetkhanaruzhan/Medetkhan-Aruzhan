# Full-stack integration

Public route layouts remain intact. PortfolioProvider fetches /api/v1/content by locale and supplies database data to existing components. Local T2 JSON now supplies static category/section labels only in runtime pages. API failure shows a localized loading/error/retry surface and never silently substitutes seed content. Query changes preserve selected semester/category. A route navigation remount fetches newly committed data.

The API client uses VITE_API_BASE_URL for public split-host requests or same-origin /api through the Vite proxy by default. Public requests omit credentials. Admin requests always use same-origin cookies and in-memory CSRF. The Vite proxy preserves Origin for validation and targets API_PROXY_TARGET or localhost:5001.

Contact uses a real server token, respects the returned minimum delay, disables duplicate submissions and accepts success only with a committed receipt. Server errors stay visible. No email delivery claim is made.

## Verified workflow

Browser automation signs into the real Flask service, creates isolated synthetic records, edits translations in React, verifies stored PostgreSQL-backed API values and checks the public page. Coverage includes projects, education, skills, achievements and activities plus the profile display name. It submits a contact message, finds it in the private inbox, marks it read, deletes it and logs out, then verifies backend denial. Synthetic test content is removed or restored.

Earlier frontend coverage was retained and adapted from seed-module interception to API snapshot fixtures. The synthetic filtering/gallery test still never writes project examples into owner data. The original Phase 04 test source is preserved under docs/evidence/phase-04-test-baseline.

## Deployment boundary

InfinityFree remains the proposed compiled public frontend host. Flask API and same-origin admin SPA are proposed on Vercel. Package frontend/dist with the API so Flask's /admin and /assets routes can serve it; confirm actual provider build/file inclusion before deploying. Neon credentials remain backend-only. This topology and teacher acceptance are unverified. Never route admin cookies through unrelated sites or persist authentication tokens in localStorage.
