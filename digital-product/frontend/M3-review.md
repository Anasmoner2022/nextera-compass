# NextEra Compass · M3 review

23 December 2026 · **Ready for technical and educational review. All eleven guides remain Draft. Publication is blocked.**

[Local preview](http://127.0.0.1:4321/) · [All core drafts](http://127.0.0.1:4321/projects/?status=Draft+guide) · [Roadmap](http://127.0.0.1:4321/journey/) · [Review instructions](../../README.md) · [38 screenshots](../../review/m3/README.md)

## What changed

The M1 guide layout now serves all 11 core projects from the same M2 URLs. The 18 electives remain inventory records. Home and the menu use the current project when it belongs to the active path. If it belongs to the other path, the student can choose a new project or switch back. The inactive record stays in history. A count such as “All 8 prompts answered · Self-report only” can appear alongside unresolved practice needs. It certifies nothing.

The original P03 answers and path stay in their existing key. M2 history stays in its existing key. Each added guide has a separate versioned record, so even matching prompt IDs in different guides remain independent. The combined export preserves its earlier fields and adds a guides object. Unreadable or incompatible records remain available for export. Browser storage restrictions can limit changes to the current tab until it closes or navigates away.

## Review by project

The two numeric columns show primary teaching topics and resource assignments. They count content, with no inference about competencies or learners.

| Draft guide | What students practice | Topics | Readings | Screens |
|---|---|---:|---:|---|
| [P01 · Go Reloaded](http://127.0.0.1:4321/projects/go-reloaded/) | Convert and tokenize files, propagate errors and independently change interacting rules. | 6 | 12 | [Desktop](../../review/m3/desktop-P01.png) · [Mobile](../../review/m3/mobile-P01.png) |
| [P02 · ASCII Art](http://127.0.0.1:4321/projects/ascii-art/) | Preserve glyph whitespace and line breaks, explain hashing and reuse the rendering boundary. | 6 | 10 | [Desktop](../../review/m3/desktop-P02.png) · [Mobile](../../review/m3/mobile-P02.png) |
| [P03 · ASCII Art Web](http://127.0.0.1:4321/projects/ascii-art-web/) | Trace raw HTTP and isolated requests. Compare DevTools and client captures with handler tests. | 6 | 9 | [Desktop](../../review/m3/desktop-P03.png) · [Mobile](../../review/m3/mobile-P03.png) |
| [P04 · ASCII Art Web Stylize](http://127.0.0.1:4321/projects/ascii-art-web-stylize/) | Apply semantic HTML, Flexbox and responsive CSS, explain browser rendering and test with an outside user. | 5 | 9 | [Desktop](../../review/m3/desktop-P04.png) · [Mobile](../../review/m3/mobile-P04.png) |
| [P05 · ASCII Art Web Dockerize](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/) | Build, configure and diagnose a container. Compare volumes and binds independently and verify clean execution. | 7 | 14 | [Desktop](../../review/m3/desktop-P05.png) · [Mobile](../../review/m3/mobile-P05.png) |
| [P06 · Groupie Tracker](http://127.0.0.1:4321/projects/groupie-tracker/) | Join JSON relationships, handle client failures, use server-side events and explain freshness and resource lifetime. | 7 | 8 | [Desktop](../../review/m3/desktop-P06.png) · [Mobile](../../review/m3/mobile-P06.png) |
| [P07A · Net-cat](http://127.0.0.1:4321/projects/net-cat/) | Frame TCP messages, coordinate concurrent clients, experiment with channels and mutexes and test cleanup. | 7 | 9 | [Desktop](../../review/m3/desktop-P07A.png) · [Mobile](../../review/m3/mobile-P07A.png) |
| [P07B · Tetris Optimizer](http://127.0.0.1:4321/projects/tetris-optimizer/) | Validate pieces, restore grid state during backtracking, justify pruning and compare measured costs. | 6 | 9 | [Desktop](../../review/m3/desktop-P07B.png) · [Mobile](../../review/m3/mobile-P07B.png) |
| [P08B · My LS 1](http://127.0.0.1:4321/projects/my-ls-1/) | Trace Unix wrappers, permissions, links and cycles. Implement a basic sort and compare the required flags. | 7 | 11 | [Desktop](../../review/m3/desktop-P08B.png) · [Mobile](../../review/m3/mobile-P08B.png) |
| [P09 · Lem-in](http://127.0.0.1:4321/projects/lem-in/) | Demonstrate BFS and DFS, reconstruct routes and compare capacity, conflicts, legality and completion time. | 7 | 9 | [Desktop](../../review/m3/desktop-P09.png) · [Mobile](../../review/m3/mobile-P09.png) |
| [P10 · Forum](http://127.0.0.1:4321/projects/forum/) | Connect SQLite modeling, rollback, query plans and sessions with secure server-rendered forms, concurrency and Docker persistence. | 12 | 23 | [Desktop](../../review/m3/desktop-P10.png) · [Mobile](../../review/m3/mobile-P10.png) |

## Educational review

- [Traceability review](M3-traceability.md) maps all 76 Master §4 bullets in source order and separately records evidence for 76 topic entries. Topics can serve multiple requirements. All eleven §9.2 template requirements have a draft location in every guide.
- [Source and conflict register](M3-sources.md) links 11 public subjects and 11 public audits, the NextEra distinctions and the campus questions. The 123 assignments cover 114 distinct URLs across 90 documents. They include 109 Essential and 14 Recommended readings. All have a checked section or reading target, an evidence task and pending editorial status. Linux manual pages had intermittent access failures. Each was accessible on review.
- [Editorial backlog](editorial-backlog.md) keeps campus applicability, resource times, evidence review, daily scheduling and individual catalog recovery open. Student publication requires editorial approval.

### Assumptions, differences and unresolved decisions

The handoff’s Master §§4 and 6.2 provide the educational specifications and competency groups. The separate individual catalog was unavailable. The guide model validates identifiers against the approved group lookup. It treats mixed depths by activity, without assigning a uniform target to all underlying skills. Any finer mapping awaits the missing individual records. Historical descriptions and the public master branch cannot settle campus-specific decisions.

The source review corrected the public Net-cat coordination requirement and the Lem-in tunnel limit. The My LS 1 historical path/filepath guidance conflicts with the public package list. The draft withholds that recommendation. Confirm that the campus accepts a Groupie Tracker form event, and confirm Forum package, session, and password rules. NextEra retains its ERD and password hashing requirements. The project team should validate technical defense, HTTP tests and DevTools evidence with real learners.

The 91 learning-day proposals span the combined inventory, including both alternatives. Students take only their chosen sequence. Proposals describe ordering within approved gross windows. The four focused hours on each of five active days per week must accommodate the actual cohort calendar. Per-project net time, individual resource minutes and checkpoint placement remain unresolved. In particular, CP07 and CP08 precede both gross Lem-in starts. CP09 also precedes the Path B start. Common preparation needs calendar review before publication. No approved durations, assessment policies, progression rules, classifications or educational specifications were changed.

## Acceptance comparison

| Implementation Plan and Master | M3 finding |
|---|---|
| AC-01 and AC-02 · §§2–3 | Preserved 29 identities, 6 Mandatory, 18 Optional and 5 Open. P04 and P05 remain progression-required. Groupie Tracker Visualizations stays elective. Both paths reach Forum through the common gate. |
| AC-03 · §§4, 9.2–9.3 | All 11 core templates render, with prior and new knowledge, distinct scope, practical transfer, self-checks, technical defense, readings and next steps. Editorial acceptance remains pending. Elective authoring is outside M3. |
| AC-04 · §2.2 | Path A retains 9 projects, 26 weeks and 520 hours. B retains 10 projects, 28 weeks and 560 hours. Net project study is 240 and 260 hours. Peer audits take 180 and 200. Each path reserves 24 hours for preparation, 36 for twelve individual exams, 12 for feedback, 8 for the common bridge and 20 for the final buffer. |
| AC-07 and AC-08 · §§6.4, 9.1–9.4 | Guest access, contextual shortcut, self-report labels, per-guide practice links, history, export and reset work. No answer creates an official result or a mastery score. |
| AC-10 · §9 | Responsive and keyboard regressions plus automated accessibility checks passed within the tested scope. Physical-device and screen-reader validation remain open. |
| AC-11 · §§1, 4–5 | Phase 1 student work excludes JavaScript. AI requires verification and defense in projects, labs and peer audits. Checkpoints remain individual and prohibit AI. |
| AC-12 · §10 | Repeatable static build and regression results appear below. No publication or deployment. |
| AC-05, AC-06 and AC-09 | Only in-guide group and checkpoint references were used. The 28 references link to common topics for review. Knowledge and checkpoint pages, elective guides and career recommendations remain outside M3. |


## Verification

| Check | Actual result |
|---|---|
| `npm.cmd run check` | 44 files, zero errors, warnings or hints |
| `npm.cmd test` | 100 passed across 8 Vitest suites, including 16 new M3 cases |
| `npm.cmd run build` | 32 static HTML pages and local assets |
| `npm.cmd run test:e2e` | 141 passed in 3.3 minutes on the final run with three workers. Chromium, Firefox and WebKit each passed 47 cases, including 16 M3 scenarios per engine |
| Local integrity | All 32 preview responses matched their built HTML. All 2,675 in-page and cross-page links resolved. No duplicate HTML IDs |
| Additional accessibility and script-disabled checks | Chromium axe scans on all eleven guides with expanded details at 1440 and 390 CSS pixels found zero violations in 22 scans after correction. All eleven guides exposed study content, public sources and labs with browser scripting disabled. |
| Additional interaction checks | All 11 guide searches reached the intended topic. All 98 prerequisite, topic and defense prompts exposed a practice link and retained the response on reload. |
| Weight | The largest guide HTML compressed to 28,209 bytes with gzip. Shared browser modules totaled 8,436 compressed bytes. The catalog adds 955 compressed bytes. These are local measurements. |

The first unit run while three guides were unfinished caught the catalog difference. A build guard now requires every core draft. Type checking also caught a details-element typing problem and a Node-only asset import. The corrected asset uses the local SVG template at build time. A broader axe scan after the first 141-case run flagged the search button on all eleven desktop pages. The visual shortcut was part of the visible label and absent from the accessible name. The shortcut now sits outside the button, which retains aria-keyshortcuts. The expanded guide regression now runs all default axe rules. The final test runs above include these corrections. Existing tests were updated where the requested terminology, search matches, navigation and guide counts changed. The previous M1 and M2 flows remain exercised.

The browser suite checks both route orders, reversible selection, current project navigation, the common gate and Forum bridge, narrow-screen reflow, every guide’s unknown and gap states, reload, defense, local export and reset, corrupt and unsupported data and blocked storage. The app uses browser scripting for interactions. Students’ Phase 1 projects still exclude JavaScript. No dependencies were added. No live learner study, real campus assessment, physical device or manual screen-reader session was performed.

## Updated M4–M6 effort

Estimated person-days assuming the current static architecture, reviewer access and one correction pass per milestone. This is remaining work only. Waiting for access or owner decisions, separate individual catalog recovery, further M3 editorial sign-off, observation time and deployment are excluded.

| Later milestone | Engineering | Editorial | Basis after M3 |
|---|---:|---:|---|
| M4 · Knowledge and checkpoint preparation | 4–7 | 13–21 | The group validator and 28 existing references reduce wiring work. Cross-path teaching order and precise mixed-depth review need their own pass. |
| M5 · Electives and career guidance | 3–4 | 20–30 | Reuse the guide template and catalog. The 123 assignments for 11 core guides and 22 separate source checks show how much review is needed for 18 diverse electives and their restrictions. |
| M6 · Pilot qualification | 4–6 | 5–8 | Reuse 141 browser tests. Allow for manual accessibility, actual learner observations, timing adjustments and link checks across the larger corpus. |
| **Total** | **11–17** | **38–59** | M2 estimated 12–18 engineering and 34–55 editorial days for these same milestones. |

**Review boundary** · M3 stops here for explicit owner approval. No M4–M6 implementation, accounts, portal integration, backend, deployment or publication.
