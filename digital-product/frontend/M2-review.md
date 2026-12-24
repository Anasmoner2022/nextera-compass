# NextEra Compass · M2 acceptance review

**Roadmap and project catalog · 23 December 2026 · Local review only**

M1 has technical and UX acceptance. **P03 remains an educational Draft.** The other 28 projects are inventory records. Zero guides have editorial sign-off. No publication, deployment or later milestone was initiated.

[Home](http://127.0.0.1:4321/) · [Journey](http://127.0.0.1:4321/journey/) · [Projects](http://127.0.0.1:4321/projects/) · [Local instructions](../../README.md) · [Editorial backlog](editorial-backlog.md)

## Owner walkthrough

1. Visit Home with no selections. Choose P03 and study week 5. Follow the CP03 practice link. In the guide, mark the failed POST question **Need practice**. Return to Home to see the specific priority.
2. Open Journey and select A. Visit Net-cat, set it as current and record a work update. Switch to B. The saved A report remains visible in **My activity**, while Home invites a different choice. Switch back to A to restore that context.
3. Open the [filtered catalog](http://127.0.0.1:4321/projects/?official=Optional&role=Core). Only Stylize and Dockerize should appear. Compare an inventory page with the [P03 draft](http://127.0.0.1:4321/projects/ascii-art-web/). Use Back to retain filters. Selecting **Reviewed guide** yields an explanatory empty state.
4. Visit the [common gate](http://127.0.0.1:4321/journey/#gate). Record a queue gap and inspect its exercise. Review the [Forum safety check](http://127.0.0.1:4321/journey/#forum) separately. Confirm that answering project questions has no effect on either readiness check.
5. Inspect **Local progress**. Export a JSON copy, try canceling reset and use a disposable browser profile to confirm deletion.

## Screenshots

Local Chromium captures with reduced motion. Examples of saved work use temporary test profiles. Mobile screenshots use touch emulation.

| Experience | Desktop · 1440 × 900 | Mobile · 390 × 844 |
|---|---|---|
| Guest Home | [Desktop](../../review/m2/desktop-home.png) | [Mobile](../../review/m2/mobile-home.png) |
| Returning learner | [Desktop](../../review/m2/desktop-return.png) | [Mobile](../../review/m2/mobile-return.png) |
| Route comparison | [Desktop](../../review/m2/desktop-journey.png) | [Mobile](../../review/m2/mobile-journey.png) |
| Roadmap and study hours | [Desktop](../../review/m2/desktop-budget.png) | [Mobile](../../review/m2/mobile-budget.png) |
| Path split and common gate | [Desktop](../../review/m2/desktop-branch.png) | [Mobile](../../review/m2/mobile-branch.png) |
| Targeted practice | [Desktop](../../review/m2/desktop-gate.png) | [Mobile](../../review/m2/mobile-gate.png) |
| Project catalog | [Desktop](../../review/m2/desktop-catalog.png) | [Mobile](../../review/m2/mobile-catalog.png) |
| Official Optional and NextEra core | [Desktop](../../review/m2/desktop-filtered.png) | [Mobile](../../review/m2/mobile-filtered.png) |
| P04 inventory | [Desktop](../../review/m2/desktop-inventory.png) | [Mobile](../../review/m2/mobile-inventory.png) |
| P03 Draft | [Desktop](../../review/m2/desktop-guide.png) | [Mobile](../../review/m2/mobile-guide.png) |

## Acceptance against Master §10.3

| Criterion | M2 assessment | Evidence and limits |
|---|---|---|
| AC-01 · Inventory | Met | Compared all seven §3 fields directly for each of the 29 IDs. Zero differences. Six Mandatory, 18 Optional and five Open. Eleven core records across both paths and 18 electives. Independent role, official status, language, domain, family, duration and guide-status filters. |
| AC-02 · Progression | Met | Both routes share P01–P06. A adds Net-cat. B adds Tetris Optimizer and My LS 1. Both then cross the common gate before Lem-in and Forum. Nine or ten projects. Visualizations stays elective. Switching keeps inactive reports out of current advice. |
| AC-03 · Guide scope | Partial by design | The P03 Draft retains its eleven sections. Each remaining record shows a summary, prerequisites, official facts, route context or elective estimate, pending-source notice and private report controls. Full guides remain outside M2. |
| AC-04 · Time | Met | Windows and net allocations reconcile exactly, including all checkpoint allowances. All 18 elective study ranges matched §5. The ranges exclude variable audit time and sit outside the core total. |
| AC-05 · Knowledge | Scope preserved | Discovery labels use the 16 domain names. No new competency records, coverage scores or verified claims. The individual catalog remains unavailable. |
| AC-06 · Checkpoints | Timing only | The optional relative-week selector uses 12 targets in weeks 2–24, two per month. It shows a short topic cue and links only to existing CP03 or CP04 material where applicable. No new syllabus pages or exams. |
| AC-07 · Guest and storage | Met | Browse without writing state. Search, filter, Back, optional path, current project, study week, reports, export and scoped reset exercised. Blocked, quota-limited, stale, corrupt and future records handled. |
| AC-08 · Advice | Met for supported checks | Seven common prompts and one independent Forum safety prompt use separate unknown, gap and demonstration reports. Practice and Undo remain available. Work and audit reports never fill evidence. No scoring, access gates or elective eligibility inferences. |
| AC-09 · Career | Outside M2 | Elective browsing is unrestricted. No career features or automatic elective recommendations were added. |
| AC-10 · Interface | Tested in scope | Reused M1 typography, navigation, dialogs and controls. Keyboard focus, compact navigation, narrow reflow and automated accessibility checks exercised. Manual screen reader and physical-device evaluation remain open. |
| AC-11 · Student work | Preserved | Phase 1 student work excludes JavaScript. Elective pages explain the defer rule if a subject requires it. Campus compatibility remains under review. |
| AC-12 · Quality | Evidence below | Local build, automated checks, corrections, retest and review captures. No launch claim. |

## Timing reconciliation

| Allocation | Path A | Path B |
|---|---:|---:|
| Active days and weeks | 130 days · 26 weeks | 140 days · 28 weeks |
| Gross learning before reservations | 312 h | 332 h |
| Net project learning and practice | 240 h | 260 h |
| Peer audits | 180 h | 200 h |
| Preparation, exams and feedback | 24 + 36 + 12 h | 24 + 36 + 12 h |
| Individual bridge and buffer | 8 + 20 h | 8 + 20 h |
| **Total including checkpoints** | **520 h** | **560 h** |

The gross row shows the starting allocation. Subtracting 72 hours yields the net learning row. Only the net row enters the total alongside audits, checkpoint reservations, bridge and buffer. The [calculation](../../src/lib/roadmap.ts) uses five active days of four hours per week. [Day range tests](../../tests/roadmap.test.ts) assert each learning and audit window and both convergence points. Per-project net hours and real dates await cohort scheduling.

## Decisions and remaining limits

- **Route and guide boundaries.** Home replaces the former root redirect. The P03 URL is unchanged. The original guest test now opens the explicit guide URL, and a new test follows Home to P03. There are no empty future screens. The guide search stays scoped to P03. Global search and the catalog serve project discovery.
- **Content.** Inventory summaries and prerequisite notes condense Master §§3–5. Family assignments and domain tags are navigation aids. Bridge and Forum tasks are draft practice examples. No elective is required for either path. Graph algorithms come during Lem-in. Recursion at the gate remains L2, with application expected by graduation.
- **Local reports.** The original P03 key still stores the path and its eight answers. A separate versioned record stores current selection, optional week, work and audit reports, and readiness answers. History preserves the latest report per project and inactive branch. It is editable, with no chronological log or official evidence store. Undo applies to the last prompt edit on the current page. Calendar dates and official portal status are never inferred.
- **Recovery.** A blocked or full store keeps edits on the open page. Export before navigating. Incompatible data remains available in the export until explicit reset. Other browser profiles and origins cannot read this origin’s local history. Shared profiles can see it. A stale tab avoids overwriting newer data. Automatic cross-tab merging is outside scope.
- **Open editorial work.** Campus subject and audit applicability, exact reading fit and study time, minimum competency traceability, HTTP handler testing, DevTools demonstrations, checkpoint-aware daily plans and individual catalog recovery remain in the [editorial backlog](editorial-backlog.md). Technical acceptance does not authorize student publication.

## Verification

Run locally on Windows with Node 24.22.1, npm 12.2.0 and the existing lockfile. The [review instructions](../../README.md) list the repeatable commands. No new package dependency was needed.

| Check | Final observation |
|---|---|
| Astro and TypeScript | 41 files, zero errors, warnings or hints |
| Static build | 32 HTML pages across Home, Journey, catalog and 29 project destinations |
| Vitest | 84 of 84 passed across seven files, including the 36 M1 tests |
| Playwright | 93 of 93 passed in 2.1 minutes. All 31 scenarios passed in each of Chromium 151.0.7922.34, Firefox 153.0 and WebKit 26.5, including all eleven original P03 scenarios. |
| Accessibility | No axe violations under the selected WCAG 2 A/AA, 2.1 AA and 2.2 AA rules for the sampled Home, Journey, expanded catalog, P04, P03 gap and mobile menu states in all three engines. |
| Internal destinations | 1,889 anchor occurrences checked across the static HTML. No missing internal pages, missing fragment IDs or duplicate IDs. Home, Journey, Projects and P03 returned HTTP 200 matching the final build. |
| Responsive checks | 320, 375, 390, 768, 1024, 1280 and 1440 CSS pixels in the browser suites. A separate Chromium touch walkthrough used a 320-pixel menu, combined filters, project selection and return to Home. |
| Weight | Shared client scripts total approximately 7.9 kB after local gzip. The catalog filter adds approximately 1 kB. These are compression estimates. |

**Corrections and retest.** The first Astro check caught an incorrect relative import in the catalog. After fixing it, the initial three-engine run passed 91 of 93 cases. Firefox and WebKit missed a shortcut sent during the return navigation to Home. Instrumenting Firefox reproduced this before the page was interactive. The test now waits for the visible search control before pressing Ctrl+K and still asserts focus, Enter navigation and the roadmap destination. The complete rerun passed without retries.

**Limits.** Automated accessibility scans and touch emulation cannot establish full conformance. Physical phones, manual screen reader use, learner observation and a real cohort calendar remain untested. The app has no account system, portal integration, backend, official unlocking or analytics.

## Revised effort for M3–M6

Estimates are person-days of effort. They assume one engineer, one editor, reviewer access and one correction round per milestone. Approval delays, cohort observation time, individual record recovery and deployment are excluded. No work on those milestones has begun.

| Milestone | Engineering | Editorial | Basis after M2 |
|---|---:|---:|---|
| M3 · Core guides | 3–5 | 16–25 | The routing and reporting controls are available. Ten additional core guides need full source reconciliation, and P03 still needs editorial review. |
| M4 · Knowledge and checkpoints | 5–8 | 12–20 | The week targets work. Topic tags do not establish the required crosswalk, verified depth or teaching order on both routes. |
| M5 · Electives and career | 3–4 | 18–28 | All 18 electives now have stable, searchable records with correct ranges and reusable layout. This reduces the upper engineering allowance by one day. Seventeen historical entries supplied inventory alone. Review and writing remain substantial. |
| M6 · Pilot qualification | 4–6 | 4–7 | Reuse the regression suite. Keep manual accessibility, device, scheduling and learner checks in the estimate. |
| **Remaining effort** | **15–23** | **50–80** | The previous estimate for these same four milestones was 15–24 engineering and 50–80 editorial days. |

Source access and educational review remain the largest uncertainties. Revisit the estimate after the first inventory-only elective receives full review.

**Review boundary.** M2 stops here. M3 requires explicit owner approval.
