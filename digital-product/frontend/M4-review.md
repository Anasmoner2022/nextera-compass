# M4 review · Knowledge and checkpoint preparation

23 December 2026 · Owner review requested · Local preview only

**M4 engineering is complete. All education remains Draft.** The approved Master Specification governs scope. The timetable requires owner review. In particular, Path A's CP08 target and Path B's CP09 target overlap full audit weeks. Students cannot be promised that all preparation fits. No policy, project, duration, mandatory work or threshold was changed.

## Review the experience

1. Open [Knowledge](http://127.0.0.1:4321/knowledge/). Search for **BFS**, **DS-02** or a domain. Compare [maps and hashing](http://127.0.0.1:4321/knowledge/DS-02/) with [mutexes and channels](http://127.0.0.1:4321/knowledge/OS-08/). Inspect the common requirement, the Path A experiment and the context of each reading.
2. From [P03](http://127.0.0.1:4321/projects/ascii-art-web/#NW-04), follow the topic to Knowledge, open its reading context, then return to a checkpoint. Project self-reports retain their original storage and scope.
3. Inspect [all six months](http://127.0.0.1:4321/checkpoints/), [month 4](http://127.0.0.1:4321/checkpoints/month/4/) and [CP08 practice](http://127.0.0.1:4321/checkpoints/CP08/#topic-2). Expand both teaching windows. Save a private reminder and open [Home](http://127.0.0.1:4321/). Switch paths and return. The reminder records only a wish to practise.
4. Check [month 6](http://127.0.0.1:4321/checkpoints/month/6/) and [CP12](http://127.0.0.1:4321/checkpoints/CP12/) against the B sequence. See the [desktop and mobile gallery](../../review/m4/README.md) and [local run instructions](../../README.md).

## Review files

| Evidence | How to use it |
|---|---|
| [Competency crosswalk](M4-crosswalk.csv) | 138 unique group rows. Filter by domain or scope. Compare verbatim §6.2 wording, minimum activities, branch targets, recommendations, owners, guide evidence, §7 connections, prior work, practice and reading keys. |
| [Teaching before assessment](M4-teaching.csv) | 122 rows. Filter by checkpoint and path. Inspect each of the 61 common topics, readiness assumptions, first proposed contact, independent practice, expected depth, evidence and schedule risks. |
| [Timing conflicts](M4-timing.md) | Gross windows for all 12 targets, proposed independent work and decisions held for the owner. |
| [Resource register](M4-resources.csv) and [supplemental sections](M4-readings.md) | Join the assignment column to the reading keys in the other two files. The 152 assignments include all 123 M3 placements and 29 supplements. |
| [Workload review](M4-workload.md) | Planning arithmetic, URL reuse, pressure by month, unresolved reading fit and the proposed feasibility check. |
| [Editorial backlog](editorial-backlog.md) | Outstanding campus, evidence, depth, timing, source and individual-record work. |

The [review generator](../../scripts/m4-review.mjs) reads the same validated model as the pages and writes UTF-8 CSV with a byte order mark for spreadsheet use. It does not contact external services. Assignment labels are references to readings. Topic numbers are page anchors. Neither defines new competency IDs.

## Comparison with the Master and approved plan

| Criterion | M4 finding | Remaining qualification |
|---|---|---|
| AC-05 · §6 | **Technical pass.** 16 domains, 138 stable groups, 906 alias entries, identifier and concept search, project and scope filters. All groups have a purpose, learning context, exercise, evidence and linked reading. | 676 historical individual records remain unavailable. The §6.5 normalization, denominator and evidence gates remain open. No scores or coverage percentages. |
| AC-05 · mixed depth | **Technical pass.** Two A-only and five B-only groups, ten mixed groups and 15 groups with recommended or conditional extensions. The remaining common material remains accessible on both routes. Project topics, reading levels and group requirements are distinct. | Owner review of individual graduation targets remains necessary wherever no explicit target exists. No inferred uniform level or individual I/R/V/O assessment record. |
| AC-06 · §7 | **Technical pass.** Twelve common preparation pages, two syllabi per month, alternate weeks 2–24, three hours each, individual, no AI. The 89 group references expand to 68 distinct approved groups. All six monthly outlines provide depths, sections and exercises. | Dates, permitted materials, thresholds and reassessment remain pending. No exam engine, official items, answers, grading or thirteenth core exam. |
| M4 teaching-before-assessment check | **Matrix complete. Timetable unresolved.** Both paths have a proposed independent introduction or review and rehearsal ahead of each target. Same-week, late, missing and partial teaching remain explicit. | The audit conflicts, CP07 preparation and Path B database lead time require decisions. The matrix demonstrates possible activities, without certifying that all activities fit. |
| AC-04 · §2.2 | **Arithmetic pass.** A remains 26 weeks and 520 hours, B remains 28 and 560. Net study is 240 and 260. Both totals already include 24 preparation, 36 assessment and 12 feedback hours. | Per-resource time, dated allocations and capacity require measurement. |
| AC-07 and AC-08 | **Technical pass.** Guest navigation, search, gap links, path switching, separate reminders, explicit export and reset. Unreadable, incompatible, blocked and stale records retain appropriate protections. | Reminders and self-reports carry no official status. No backend, accounts or automatic assessment. Local changes made without working storage are temporary. |
| AC-10 and AC-12 | **Automated checks passed.** Responsive layouts, keyboard access, link and schema checks, browser regressions and representative accessibility scans. | Automated checks cannot establish full assistive-technology usability or student readiness. |
| AC-01, AC-02, AC-03 and AC-11 | **Existing scope preserved.** 29 identities, 11 Draft core guides, 18 elective inventory records, both progression rules, common gate and Forum guidance. Official classification stays separate. Visualizations stays elective. No student JavaScript requirement. | M3 technical acceptance remains separate from editorial approval. Elective authoring and AC-09 career work are outside M4. |

## Verification

| Check on the final build | Result |
|---|---|
| `npm.cmd run check` | 63 files. Zero errors, warnings or hints. |
| `npm.cmd test` | 128 passed across nine files, including 28 M4 cases. |
| `npm.cmd run build` | 206 static pages including 174 new Knowledge and Checkpoint pages. |
| `npm.cmd run test:e2e -- --workers=3` | [165 passed in 4.0 minutes](../../review/m4/playwright.txt). All 141 prior browser cases plus 24 M4 cases. Chromium, Firefox and WebKit each ran 55 tests. |
| Accessibility and layout | M4 Axe scans covered seven learning views per browser, including expanded content, with no reported violations. Keyboard and mobile navigation, 320-pixel reflow, path switching, private reminder persistence, export and reset passed. |
| Additional narrow-screen sweep | In Chromium with scripts disabled and all main disclosure sections expanded, all 174 new pages had a single main heading, visible Draft label and no horizontal overflow at 320 pixels. The topic and reading checks found no empty sections. |
| Static and live comparison | All 206 local responses matched the built pages. Checked 37,163 local link occurrences. No missing page targets, unresolved anchors or duplicate page IDs. Largest compressed M4 HTML page was 34,455 bytes using gzip. |
| Review evidence | 138 groups, 122 path-topic rows, 152 assignments and 804 valid local links in the CSV files. All reading keys resolved. The generator reproduced the four data and source files byte for byte. Confirmed 13 desktop and 13 mobile PNG files. |

The initial regression found that the project menu had two links called Checkpoints. The global links in that menu now say **Monthly syllabi** and **All skill groups**. The unchanged original test passed on all three browsers. A new test also initially compared the entire P03 record after explicitly selecting B. It now verifies an unchanged record before the switch and permits only the intended path change afterward. All results above are from the corrected implementation. The [unit tests](../../tests/learning.test.ts) and [browser scenarios](../../e2e/learning.spec.ts) are included.

## Assumptions, discrepancies and blockers

- The existing Astro, TypeScript, Zod, Markdown and JSON approach is unchanged. No dependency was added. The static build uses original group IDs and M3 resource records. Group definitions and owners were compared against the Master. Draft aliases, prerequisite links, purposes, independent activities, reading selections and the division of §7 into 61 teachable topics are editorial proposals. No new individual outcomes or progression rules were derived.
- The Master does not give an individual graduation level for every skill. Activity wording and approved mixed levels take precedence. Nine groups have checkpoint or lab settings without an assigned primary project. The experience directs students to independent work in those cases. A link to an additional project supplies context only. The §6.2 DM-06 mention of CP02 remains visible in planned settings. §7 does not list DM-06 at CP02, so it was not added to that assessment.
- All monthly views are available in advance. Week targets are relative to the start of Phase 1. Suggested study windows use gross roadmap offsets from draft guide proposals. No actual dates or proof of prior teaching are inferred. W13 is fully allocated to audit on both paths. The earlier CP07 option competes with CP06. W16 on A and W18 on B require a dated, non-overlapping resolution. Review CP11–12 first teaching and security evidence on B.
- Editorial and campus review remain open for section relevance, effort, version, subject and audit applicability, prerequisites, practical evidence and remediation. In particular, confirm P03 HTTP testing and Browser DevTools evidence, actual Forum security and transaction practice, and independent defense. No reconstruction of the missing individual catalog was attempted.

## Remaining effort after M4

Person-days for one engineering and one editorial workstream, with one correction pass and reasonable access to reviewers. These estimates exclude waiting for campus decisions or participants, recovery of individual records, previous milestones' still-open editorial sign-off and deployment.

| Milestone | Engineering | Editorial | Reason for the estimate |
|---|---:|---:|---|
| M5 · Electives and career guidance | 3–5 | 21–32 | The shared pages, search and group links can be reused. The 18 separate elective dispositions and source, compatibility and scope checks still need review. The 152 reading assignments illustrate the cost of checking context as well as access. |
| M6 · Pilot qualification | 5–7 | 7–11 | The 206-page baseline and browser suite reduce repeated work. Allow time for manual accessibility, two-route observations, calendar reconciliation, corrections and another evidence pass. |
| **Remaining total** | **8–12** | **28–43** | The comparable M3 estimate was 7–10 engineering and 25–38 editorial days. The two audit collisions and variation in readiness before checkpoints increase the review allowance. |

**Stop at M4.** M5 and M6 have not started. No deployment, publication, external distribution or student pilot took place.
