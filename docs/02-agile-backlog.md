# Agile delivery backlog

Date: 2026-12-03 (Asia/Almaty). All implementation work is planned, NOT STARTED. Only B-01 documentation is completed in this session. The two iterations group eventual delivery across the user's 15 phases; they do not define or authorize those phases.

## MoSCoW and ordering
Must = necessary for agreed release; Should = valuable if time permits; Could = optional; Won't = excluded from this release. All explicit user features/security controls remain Must. Optional extras never displace a Must. Size S/M/L is relative planning effort, not measured hours. Order within each iteration follows dependencies; teacher review may change it.

| Order / ID | Backlog item | Priority | Iteration | Size | Dependencies | Requirements / stories | Acceptance | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 / B-01 | Requirements, traceable stories, risks, Agile plan, evidence and checkpoint templates | Must | 1 | M | None | NFR-12; all baseline IDs | Phase 01 structural checks; AC-42 contribution only | Documentation complete; approval pending |
| 2 / B-02 | Owner-approved content/privacy inventory and asset rights; review proposed policies | Must | 1 | M | B-01 | FR-01 through FR-12; NFR-05, NFR-10; US-01 through US-07 | AC-01 through AC-06, AC-35, AC-40 (content input only) | Planned |
| 3 / B-03 | Isolated Git repository, design/UML, host feasibility and secure configuration plan | Must | 1 | M | B-01, B-02 | NFR-08, NFR-11, NFR-12; US-16 | AC-38, AC-41, AC-42 | Planned |
| 4 / B-04 | MVC-inspired foundation and MySQL/PDO persistence; no schema in Phase 01 | Must | 1 | L | B-03 | FR-29, FR-32; NFR-06 through NFR-08; US-16 | AC-28 through AC-30, AC-37, AC-38 | Planned |
| 5 / B-05 | Public sections and professional links | Must | 1 | L | B-02, B-04 | FR-01 through FR-12; US-01 through US-04, US-07 | AC-01 through AC-06 | Planned |
| 6 / B-06 | Semantic responsive navigation, light/dark themes and locale-ready structure | Must | 1 | M | B-03, B-05 | FR-14, FR-15; NFR-02 through NFR-04, NFR-09; US-06 | AC-08, AC-09, AC-32 through AC-34, AC-39 | Planned |
| 7 / B-07 | Contact persistence, validation, CSRF, spam control and privacy maintenance | Must | 1 | M | B-02, B-04, B-06 | FR-16, FR-17; NFR-05, NFR-06; US-07 | AC-10 through AC-13, AC-35, AC-36 | Planned |
| 8 / B-08 | Secure administrator provisioning, login, session and rate-limit foundation | Must | 1 | L | B-03, B-04 | FR-18, FR-30, FR-31; NFR-06; US-08 | AC-13 through AC-16, AC-20 | Planned |
| 9 / B-09 | Dashboard, authorization, password change and logout | Must | 2 | M | B-08 | FR-19 through FR-21; NFR-06; US-08, US-15 | AC-17 through AC-20 | Planned |
| 10 / B-10 | Project/skill CRUD | Must | 2 | M | B-09 | FR-22, FR-23; US-09 | AC-21, AC-22 | Planned |
| 11 / B-11 | Education/subject CRUD and relationship handling | Must | 2 | M | B-09 | FR-24; US-10 | AC-23 | Planned |
| 12 / B-12 | Achievement/activity CRUD and profile editing | Must | 2 | M | B-09 | FR-25, FR-26; US-11, US-12 | AC-24, AC-25 | Planned |
| 13 / B-13 | Complete kk/ru/en public/admin UI, CMS drafts and publication rules | Must | 2 | L | B-05, B-06, B-10 through B-12 | FR-13, FR-27; NFR-10; US-05, US-13 | AC-07, AC-26, AC-40 | Planned |
| 14 / B-14 | Private inbox read/unread/deletion and retention checks | Must | 2 | M | B-07, B-09 | FR-28; NFR-05; US-14 | AC-27, AC-35 | Planned |
| 15 / B-15 | Full security, performance, reliability, accessibility and compatibility validation; fix defects | Must | 2 | L | B-10 through B-14 | NFR-01 through NFR-10; all stories | AC-01 through AC-40 | Planned |
| 16 / B-16 | Permission-gated HTTPS launch, hosted checks, release archive, final evidence/reflection | Must | 2 | M | B-15, explicit push/deploy approval | NFR-11, NFR-12; US-16 | AC-41, AC-42 | Planned |
| 17 / B-17 | Inbox pagination for larger message volumes | Should | 2, after Must work | S | B-14 | Supports FR-28; US-14 | Add stable AC if promoted; no implementation yet | Optional, uncommitted |
| 18 / B-18 | Reduced-motion-aware decorative transitions | Could | 2, after Must work | S | B-06, B-15 | Supports NFR-03; US-06 | Add stable AC if promoted; preserve AC-33 | Optional, uncommitted |
| 19 / B-19 | Extra languages, analytics, uploads, public accounts, payments or paid services | Won't | None | - | None | Explicit exclusions | Not in release | Excluded |

## Iteration 1 - Core website and backend
Goal: approved scope/content direction, isolated repository, reviewed design, persistent public portfolio and contact flow, with secure authentication foundations. Entry: Phase 01 review and explicit authorization for the relevant next phase. Deliverables: B-02 through B-08, plus B-01 baseline. Exit: teacher requirements/design feedback recorded; working local prototype; relevant acceptance evidence and open defects documented; no production launch inferred. CSRF, escaping, parameterized queries, secrets protection and authorization foundations accompany the first relevant feature; security is not deferred to iteration 2.

Review: CP-01 requirements, CP-02 design, CP-03 prototype. After actual review, record changes and re-prioritize. None has happened yet.

## Iteration 2 - Administration, localization, security and launch
Goal: complete CMS/inbox/account flows, complete reviewed kk/ru/en experience, quality/security closure and explicitly authorized free HTTPS launch. Entry: iteration 1 prototype and relevant approvals/authorized phases; open defects assessed. Deliverables: B-09 through B-16. Exit: all Must requirements and AC verified, no unresolved high/critical security defects, manual other-person testing, authentic review/evidence, source/backup and reproducible release. Optional B-17/B-18 require deliberate prioritization and new criteria.

Review: CP-04 quality and CP-05 launch. Deployment/push require explicit user approval even if the backlog says Must. No actual schedule, hosting account or review date has been agreed. PDF deadline is 2026-12-06 23:59:59 with timezone unconfirmed; scope, translation and host access are near-term schedule risks.

## Definition of ready and done
Ready: requirements/AC identified, dependencies available, relevant content approved, privacy/security impact understood and current phase explicitly authorized. Done per item: real implementation reviewed by the student, appropriate tests executed with evidence, traceability/progress updated, no secrets/fabricated content and teacher changes captured where provided. Release done additionally requires AC-41/AC-42 and five honestly recorded checkpoints, with actual approvals where required. Documentation completion alone cannot mark implementation or release done.

Track requirement changes by stable ID; retain previous intent and reason. Keep AI evidence across at least six real exchanges, not six manufactured entries in this phase. Future final deliverables from PDF pp.43-44: `01_Report.pdf`, `02_Source` or repository link, `03_AI_Evidence.pdf`, `04_Demo.txt`; these are planned and are not created now.
