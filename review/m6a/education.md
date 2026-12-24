# Educational consistency review

**M6A-RC1 · 23 December 2026 UTC · Internal review · All educational material remains Draft**

The approved inventory, routes, group descriptions and checkpoint tables agree with the local model. The main educational risk is assuming a working link or a self-check proves an individual can demonstrate the required skill. **Educational acceptance is outstanding.** There is no approved individual catalog, applicable campus subject and audit set, evidence rubric or feasible cohort calendar. A limited group preview still needs an explicit owner decision. No learner was observed or assessed.

## How to read the evidence

- [Group review](education-groups.csv) covers all 138 group IDs, displayed minimums, branch differences, optional work, project relationships, checkpoint differences, independent evidence and optional connections.
- [Checkpoint review](education-checkpoints.csv) identifies all 61 activities by month and anchor, with common depth, dependencies, rehearsal evidence, readings and contextual projects.
- [Open editorial actions](education-issues.csv) lists severity, affected records, evidence, recommended resolution and reviewer. ED-01 blocks full educational release. ED-09 covers actual exam administration. Neither a limited preview nor an exam is authorized by this review.
- Use the [calendar review](calendar.md), [public source register](sources.csv) and [resource assignments](resource-placements.csv) for independent scheduling, campus and reading decisions. A public source, local exercise or responsive URL cannot settle those decisions.

I compared Master §§1–9 and the release checks in §10 with the current JSON, guide templates, readiness checks and recommendation rules. I used the [M3 requirement map](../../digital-product/frontend/M3-traceability.md), [M4 crosswalk](../../digital-product/frontend/M4-crosswalk.csv), [M4 teaching register](../../digital-product/frontend/M4-teaching.csv), [M5 records](../../digital-product/frontend/M5-traceability.csv) and [M5 decisions](../../digital-product/frontend/M5-decisions.md) as traceability evidence. Those earlier reviews do not confer educational approval.

The [offline checker](../../scripts/m6a-education.mjs) compared the original Master tables directly. The 29 inventory tuples include the exact source slug, both classifications, language, team size and official weeks. The 18 elective and six extension ranges, 16 domain names and group counts, 138 scope and owner strings, and 12 syllabus descriptions, reference strings and target weeks matched. The script separately checks route order, scope splits, prerequisites, holds, monthly pairings, evidence fields and the first resource of every core topic. These checks cannot judge educational adequacy. The comparisons below address that question at the available group level.

## Routes, evidence and assessment boundaries

Both paths use P01 → P02 → P03 → P04 → P05 → P06. A continues through P07A, B through P07B → P08B. Both then use the same readiness review, P09, P10 and individual evidence review. This gives nine projects on A and ten on B. P04 and P05 are locally required despite their official Optional classification. The three branch records are Open. OPT-12 never gates Forum. No elective substitutes for a required project.

The [bridge prompts](../../src/lib/advice.ts) cover collections, stack, queue, recursion, cost, modeling and tests. Both paths must implement simple LIFO and FIFO structures. Recursion needs L2 explanation at entry and practical application by graduation. A may need recursion, stack or sort practice. B may need queue or shared-state practice. Graph traversal is learned in checkpoints and Lem-in. It is absent from the entry checks. A common shared-state check addresses gaps before concurrency-dependent Forum work, without requiring Net-cat on B. Peer audits, remediation, whole-solution defense and an unfamiliar change remain in the final review. No additional capstone is implied.

**Two wording ambiguities were corrected in RC1.** The [P06 source note](../../src/content/sources.json) now separates required reasoning about caching, freshness and concurrency from recommended implementation and Docker use. The shared [elective review](../../src/components/ElectiveGuide.astro) now explicitly requires whole-solution explanation and independent modification of an unfamiliar part outside the original team role. These corrections preserve the existing decisions.

## Core guides · §§4, 6 and 9.2

The eleven guides contain 76 project topic cards. Each has a depth, evidence, practice, self-check and an Essential first reading. That count is independent of the number of §4 bullets. One card can cover several requirements and repeated groups can have different project targets. Across the records below, the principal outstanding check is whether each prompt and supporting material elicit the intended evidence at the correct depth.

| Guide and prior work | Evidence located in the guide | Boundary or review finding |
|---|---|---|
| [P01](../../src/content/core/P01.json) · Piscine Go and terminal | PG-08 exercises file and argument failures. PG-03 and DM-06 cover encodings and base errors. PG-02 and TD-01 test interacting rules, cost and an independent change. | OS-03 keeps runtime detail at awareness or basic understanding. Reuse demonstrated fundamentals. No required regular expressions, compiler or kernel study. Check the common Unix exercise separately. |
| [P02](../../src/content/core/P02.json) · P01 file and text evidence | Malformed banner, whitespace and repeated newlines, DS-02 map lookup at L3 with collision and load-factor explanation at L2, SA-02 caller reuse and an unseen fixture. | Implementing a hash table stays optional. PG-05 uses library interfaces without a compulsory custom interface or package layout. |
| [P03](../../src/content/p03.json) · reusable P02 renderer and tests | NW-01/02 cover DNS, routing, sockets, reliability, layers and OSI awareness. NW-04 reads raw HTTP at L2. BE-01 and WS-02 apply GET, POST, isolation, validation and escaping at L3. TD-03 requires browser traces, replay and independent handler tests. | L2 raw interpretation does not lower practical handling. The [name-tag lab](../../src/content/p03.md) and sample messages support transfer. A failed POST prompt alone cannot prove both successful and rejected cases. ED-04. |
| [P04](../../src/content/core/P04.json) · P03 server and form | FE-01–04 and FE-07 require semantic HTML, cascade, specificity, box model, Flexbox, responsive tests, rendering explanation and observed use by someone outside the team. | Rendering is L2. Basic usability remains required. Grid and enhanced accessibility study are recommended. No student JavaScript, framework or extra advanced accessibility audit. |
| [P05](../../src/content/core/P05.json) · P03 and P04 | OS-01/12 and SD-01/02 distinguish isolation, layers, cache and runtime. NW-09 uses ports at L3 with bridge and DNS at L2. SD-05/06 require independent mount comparisons and a peer clean run with diagnosis. | The storage experiment does not require a volume in this app. Review environment and Docker metadata against campus instructions. Multi-stage, Compose and delivery hardening stay optional. |
| [P06](../../src/content/core/P06.json) · P03–05 | NW-05, BE-04/05, PG-09, SA-03/05 and TD-05 cover client errors, timeouts, JSON contract, library I/O, mapping, SSR actions, freshness, unit and failure tests. | Explain cache and concurrent-request risks. Implementation remains recommended. A permitted HTML action fulfilling the client-event requirement still needs campus confirmation. |
| [P07A](../../src/content/core/P07A.json) · TCP, Go, I/O and indexing | NW-06/07/10, OS-02/08, AL-12 and TD-07 cover sessions, names, timestamps, history, framing, descriptors, FIFO, broadcast cost, disconnects and race tests. | Both independent mutex and channel experiments are required on A. The final chat need not use both. Confirm connection, port and package specifics separately. |
| [P07B](../../src/content/core/P07B.json) · parsing, stack and recursion | DS-07 and PG-04 test connectivity, placement and copy isolation. AL-04/10 and PS-05 require restoration, justified pruning, both bounds and an optimum. AL-01 distinguishes cost analysis from measurements. | L3 state copying and search plus L4 reasoning apply on B. A formal proof or imposed search design is outside the minimum. Check repeated stack work under ED-06. |
| [P08B](../../src/content/core/P08B.json) · Unix, parsing and sorting | OS-09–11 cover wrappers, paths, metadata, mode bits, links and ACL explanation. PS-03 compares all five listed flags. AL-03/11 and TD-01 test ordering, recursion, failure and cycles. | Basic sort implementation is common. Specialized directory ordering is B work. Faster sort implementation and tracing tools stay optional. Campus package and reference environment remain open. |
| [P09](../../src/content/core/P09.json) · common readiness | DM-03, DS-05, AL-05–07/09 and PS-06 require graph reasoning, adjacency-list use, BFS and DFS demonstrations, reconstruction, capacity, flow, simulation, bounds, fixtures, tests and measurement. | Matrix and edge-list understanding remains L2. Both traversals need practical evidence, with free choice of routing algorithm. Advanced flow, visualizer and concurrency remain outside the required solution. Check movement rules against the campus revision. |
| [P10](../../src/content/core/P10.json) · prior core and shared-state safety | DB-02/04/06/08/09/11 cover ERD, 1NF application, 2NF/3NF explanation, joins, subqueries, constraints, migrations, real rollback, query plan and parameterized Go access. BE-06–08, FE-06, TD-07 and SD-05 require access denial, session invalidation, safe SSR, PRG, browser and server controls, race and logical tests, Docker and persistence. | Hashing and database persistence remain required. Session survival is recommended unless the applicable subject requires it. Confirm the active-session rule. HTTPS deployment and rate limiting stay extensions. No mandatory OAuth, image upload, moderation or deployment. ED-08. |

### Individual defense and AI

[Core review](../../src/components/CoreGuide.astro) explicitly names PE-05 and PE-06 at L5. Each core record includes an independent variation, from changing an interacting rule on P01 to modifying an unfamiliar filter on P10. A team result, checked box or saved exercise cannot replace that defense. Electives share the individual rule. The P03 HTTP case, P07A concurrency experiments, P07B and P09 counterexamples and P10 denials and rollback are especially important for assessor review.

[Project guidance](../../src/components/Study.astro) and the AI groups cover framing, decomposition, checking generated code and dependencies, diagnosis, test critique, privacy and human ownership. P07B and P09 require checking algorithm and complexity suggestions. P10 requires checking SQL, data design and security suggestions. The [career explanation](../../src/pages/career/%5Bslug%5D.astro) includes permitted, verified and defended assistance in projects, labs, peer audits and graduation evidence. **All checkpoints prohibit AI.** CE-05 is optional applied integration after the foundation. No use of an AI service is needed to browse or self-assess.

## Group scope, relationships and repetition

| Review | Result and interpretation |
|---|---|
| Domains and counts | PG 9, PS 6, DS 9, AL 12, DM 7, OS 12, NW 11, BE 10, DB 11, FE 7, WS 8, SA 7, SD 6, TD 8, PE 6, AI 9. These are group counts only. |
| Branch-only work | A has AL-12 and NW-06. B has DS-07, AL-10, AL-11, OS-09 and OS-10. No direct common topic, checkpoint dependency or common prerequisite chain requires an exclusive group. Related links can lead to another branch for exploration. |
| Mixed targets | Five groups add A work to the common baseline. OS-07/08 cover diagnostics and both synchronization experiments. NW-07/08/10 add framing, connection handling and socket diagnostics. Five add B work. PG-04 covers state copying, DS-06 hierarchy, AL-03 ordering, AL-04 deeper recursion and OS-11 wrappers. The other 121 groups have common scope. |
| Minimum and recommended | The [display rules](../../src/lib/requirements.ts) separate 15 recommended or conditional topics. The eleven explicit §6.2 recommendations are separated, alongside enhanced accessibility, multi-stage builds, session persistence and advanced index internals from §4. No confirmed compulsory promotion of these extensions was found. ED-04 and ED-05 describe narrower interpretation risks. |
| Prerequisites | 287 directed refresher links are acyclic, with no wrong-path chain. The 398 related links are contextual. Ordering remains provisional. For example, AL-02 suggests PS-06 review before CP04 binary search, while formal counterexample practice appears in CP10. The CP04 activity itself asks for slice knowledge. A refresher is not an additional admission requirement. |
| Project evidence | Of 421 group-to-core links, 76 point to a direct topic, 165 to a related topic and 180 to a general guide section. Every group has independent practice and an evidence prompt. DS-08, AL-02 and DM-04 rely on common practice and checkpoints without a linked core guide. These are valid teaching settings. The 180 contextual links need an evidence review under ED-02. |
| Reuse and distinct outcomes | Reuse stack, queue and sorting evidence from CP04–05 when equivalent. Keep P07A broadcast analysis, P07B restored state and P08B specialized ordering distinct. CP08 traversal practice can support P09, whose separate routing and legality evidence still matters. P04, P10 and OPT-12 share usability techniques with different tasks. Git and CE-01 overlap explicitly. ED-06. |
| Limits | The model retains distinct IDs for DM-03 graph concepts, DS-05 representation and AL-05/06 traversal, and for DB-06 integrity, BE-06 application rules and WS-02 validation. Direct, related and contextual links do not establish introduction, reinforcement or assessment of individual outcomes. The reported historical 676 items cannot be used as a denominator. No numerical coverage or verified mastery is available. |

## Checkpoint and monthly syllabus review · §7

All six month views present both syllabi from the beginning of their four-week window. The previews pair relative even weeks, three hours each, individual work and no AI. The monthly views reuse the same targets and exercises as the full pages. The following describes practice, never an administered test or a claim that teaching fits before the sitting.

| Month | First checkpoint | Second checkpoint | Review decision |
|---|---|---|---|
| 1 · W1–4 | CP01 W2 · control flow, decomposition, constraints, text validation, truth tables, De Morgan and traces | CP02 W4 · length and capacity, values and pointers, copies, runes, linear work and sets | Preserve §7 scope pending the DM-06 decision. Reuse Piscine evidence. |
| 2 · W5–8 | CP03 W6 · maps, hashing, load factor, IDs, structure choice, relations, IP and DNS | CP04 W8 · both searches, one sort, growth rates, raw HTTP, methods and status | Require map use and basic sorting. Leave hash-table and advanced sort implementations optional. |
| 3 · W9–12 | CP05 W10 · stack, queue, call trace, kernel, isolation, scheduling and concurrency | CP06 W12 · actual bounds, amortization, counting, descriptors, VM and container model, client failures | Explain recursion at entry and Theta/Omega here. Avoid interpreting a branch reading level as a new common target. |
| 4 · W13–16 | CP07 W14 · degree sum, paths, adjacency, trees, linked lists and synchronization reasoning | CP08 W16 · implement BFS and DFS on a cyclic graph and justify adjacency-list traversal cost | Common understanding of synchronization and lists is distinct from mandatory A experiments or optional linked-list implementation. Earlier independent traversal practice is needed on both routes. |
| 5 · W17–20 | CP09 W18 · parents, shortest unweighted route, constraints, capacities, conflicts, scheduling and structures | CP10 W20 · greedy choices, load distribution, bounds, invariants and counterexamples | No hidden requirement for Tetris, directory traversal or advanced network flow. Check the fit of the generic optimization reading. |
| 6 · W21–24 | CP11 W22 · ERD, keys, junctions, queries, joins, grouping and normal forms | CP12 W24 · validation, constraints, ACID, rollback, indexes, request security, sessions and failure testing | CP12 reasoning alone cannot demonstrate P10 transaction rollback, index experiment or security tests. Secure earlier teaching on B. |

The §7 sets contain 68 distinct groups, 89 checkpoint–group pairs and 132 topic links. No branch-only group appears. The §6.2 list names main settings. There are 31 §7 pairs absent from those main settings, including BE and WS work in CP12. The explicit syllabus supplies these links. **DM-06 at CP02 is the sole reverse difference** and remains open under ED-03. The 33 pairs with multiple activities link to the first match from Knowledge. See ED-11 for navigation review.

Nine common activities reuse a reading assigned in a branch guide. For example, CP05 recursion uses a Tetris reading labeled L3 in its original project. The common target asks for a trace. A project-level resource label cannot set exam depth. CP07–09 and CP11–12 have unresolved sequencing or sitting conflicts. Approved tooling, confidentiality checks, thresholds and retakes remain campus decisions. The illustrative mark split is not applied. No real item bank was accessed.

## All electives · §5

The five ASCII extensions are independent options after P02. Forum options all follow P10. Each range below is extra focused study time. Peer audit and review need separate capacity. No estimate has been measured here. The [foundation](../../src/content/m5/foundations.json), [web](../../src/content/m5/web.json) and [Forum](../../src/content/m5/forum.json) records provide a distinct minimum, prior learning, example, evidence, question, recommended practice and exclusion. Group links indicate context. All campus revisions remain unconfirmed.

| ID · prerequisite · hours | Evidence and scope decision |
|---|---|
| OPT-01 · P01 · 12–20 | Shell and Git history, remote exchange, merge conflict and fresh-copy evidence. Reuse relevant CE-01 work without requiring either option. |
| OPT-02 · stack and sorting at CP05 level · 30–45 | Open. Independent checker, valid moves and cost comparison. No added optimality proof. The sorting exercise is in CP04. |
| OPT-03 · Go, Unix and memory · 24–40 | Open, C. Trace and extend the supplied code, test an update, explain allocation, build and pipe cleanup. Distinguish build knowledge from a custom Makefile or optional SQLite. My LS or Forum is preferred timing. |
| OPT-04 · P02 · 8–16 | ANSI selection and reset boundaries with repeated matches and malformed flags. Preserve plain mode. |
| OPT-05 · P02 · 8–12 | Compare exact output bytes, bad options and failed writes. Cloud storage is outside the task. |
| OPT-06 · P02 · 8–16 | Switch banners, preserve defaults and isolate missing, damaged and invalid inputs. |
| OPT-07 · P02 · 12–20 | Demonstrate width-dependent alignment, odd spacing and single-word cases. No invented overflow policy. |
| OPT-08 · P02 · 16–24 | Compare expected and decoded text, ambiguous patterns and damage. Explain recovery limits. |
| OPT-09 · P03 · 12–24 | Demonstrate server download, actual format, byte count, transfer headers and resource failure. Reconfirm applicable format and header constraints. |
| OPT-10 · P06 · 12–20 | Compose range and category filters, demonstrate boundaries, empty results and reset. No compulsory live updates inferred. |
| OPT-11 · P06 · 16–28 | **Hold.** Coordinate to marker, missing address and provider failure. Confirm full map interaction without learner JavaScript or defer. |
| OPT-12 · P06 · 12–20 | Eight-rule review, outside-user feedback, revision and retest. Visualizations remains elective. |
| OPT-13 · P06 · 12–24 | **Hold.** Multiple attributes, normalization, matching labels while typing and cost comparison. Submit-only search would lose a requirement. |
| OPT-14 · P10 · 20–32 | Explain OAuth and OIDC, callbacks, provider identity, linking and rejected state. Keep local sign-in. Confirm applicable providers. |
| OPT-15 · P10 · 16–24 | Multipart type, size, retrieval and failed storage tests. Check campus boundary convention before accepting the stated limit. |
| OPT-16 · P10 · 20–32 | **Hold.** TLS, rate-limit recovery and session survival are additional work. Resolve password wording while preserving the core hashing baseline. |
| OPT-17 · P10 · 16–28 | Compare roles, state changes, approval and rejected actions after demotion. Keep core access control separate. |
| OPT-18 · P10 · 24–40 | Test notifications, SQL history, edit and deletion consistency with failed writes. No implicit WebSockets or JavaScript requirement. |

The [optional checks](../../src/lib/optional.ts) preserve browsing and an opt-out. A requested elective needs current and named prerequisite learning, work and audit reports, compatible campus confirmation, no reported route gap or open work, explicit prerequisite and remediation declarations, protected time, reserved peer review and sufficient spare time. The two skill-based options rely on explicit prior-skill declarations. A saved practice exercise is a bookmark. It provides no assessment result. OPT-11, OPT-13 and OPT-16 stay withheld even after a positive compatibility declaration. Any required student JavaScript defers the option until after the JavaScript piscine. The upper estimate is a conservative planning assumption under ED-12.

## Career review · §8

The [career model](../../src/content/m5/career.json) separates Phase 1 foundations, practical evidence, portfolio work and actual application requirements. The eight profiles are qualitative. They make no vacancy, salary, guarantee or hiring probability claim.

| Profile | Foundation example | Gap or limiting condition |
|---|---|---|
| Backend engineering internship · primary | P03, P06, P10 request, schema and failure case | Documented API, second database and reviewed change. Production experience remains separate. |
| Software engineering internship · primary | P01, P02, P09, P10 reusable logic and defended change | Larger-codebase maintenance and team review experience. |
| Junior Go backend · stretch | P06, P09, P10 service and cost reasoning | Reliability, cancellation, observability and employer experience conditions. |
| Solutions and integration trainee · alternative | P03, P06, P10 sanitized field mapping | Vendor environment, contract changes and credential handling. |
| QA and testing internship · alternative | P01, P03, P10 reproducible failure | Risk selection, exploration and cross-environment triage. |
| Full-stack · further study | P03, P04, P10 SSR usability evidence | Client state and browser programming come after the JavaScript piscine. |
| AI integration · further study | P06, P10 API and validation evidence | Structured output, evaluation, tool boundaries and cost. AI assistance alone cannot demonstrate integration. |
| Machine learning · further study | P06, P09 data and algorithm reasoning | Math, model training, evaluation and operations remain beyond CE-05. |

All six extensions remain optional after Forum, required evidence, route audits and remediation. The selected path plus both readiness checks and individual evidence declarations are used for suggestions. The additional backend selection CE-01 through CE-04 plus CE-06 sums to **46–66 hours**. CE-05 is separate. No extension should delay the next phase.

| Extension | Additional hours | Evidence reviewed |
|---|---|---|
| CE-01 · Git workflow | 6–8 | Issue, branch, pull request, review, conflict and tested resolution. |
| CE-02 · REST | 12–16 | JSON contract, validation, errors, OpenAPI and request tests, preserving the SSR submission. |
| CE-03 · PostgreSQL | 10–14 | Separate migration, connection handling, integrity and plan comparison. P10 keeps SQLite. |
| CE-04 · Delivery | 12–18 | CI, Compose, configuration, logs and safe staging rehearsal. No public deployment required. |
| CE-05 · AI integration | 12–18 | Mock or isolated API, structured output evaluation, failures, tools, latency, cost, security and privacy. Simulation is labeled. |
| CE-06 · Portfolio | 6–10 | Case study, README, demo, factual CV entry and mock interview revision. |

The eleven optional upgrade ideas match the intended CLI, reusable library, JSON endpoint, accessibility, clean CI, integration, chat diagnostics, search benchmark, filesystem testing, route comparison and Forum delivery themes. Six related exercise links are one-way examples under ED-10. Required foundation evidence, employer suitability and application preparation remain separate.

## Reproduce the structural review

From the repository root with the locked dependencies installed, run the following. The first command checks the stored Master field fingerprint and both generated ledgers. The second additionally reads the separately supplied approved text. Replace the quoted argument with its local path. The checker accepts a UTF-8 BOM and Windows line endings. Omit `--check` only to regenerate the two evidence tables. The prose and issue register require human review after content changes.

```powershell
node scripts/m6a-education.mjs --check
node scripts/m6a-education.mjs --check --master "NextEra-Compass-Master-Specification.md"
```

The normalized Master SHA-256 is `e9b484c1a09a17beb80e1a3cb8a0456b2c04c9bdb7114667739662ef8a9f9752`. The six compared table extracts hash to `6e23652e94a6cc8e62a90f7ee84344df48891288574023159f9f4121fb2cf1c0`. The checker neither starts a public listener nor writes student state.
