# Technical qualification

M6A-RC1-9737341423d6 · groups-6606e9decd94 · 23 December 2026 UTC

[Review instructions and rollback](local-review.md) · [Acceptance matrix](acceptance.md) · [Build and content hashes](manifest.json) · [Test logs](logs/)

## What changed in the candidate

The candidate differs from the [accepted M5 snapshot](logs/snapshot.log) in five product files. No dependencies, route identities, storage versions, existing test expectations, student policy, mandatory work or educational sequence changed.

| Observation | Correction and retest |
|---|---|
| P06’s short official-source note grouped concepts and implementation under “recommended.” | [P06 source note](../../src/content/sources.json) distinguishes required reasoning from recommended implementation. No change to the SA-05 question or saved answer. |
| The shared elective paragraph could be read as explaining only one's own change. | [Individual review](../../src/components/ElectiveGuide.astro) states whole-solution defense and independent modification outside the original team role. The existing evidence and prompts stay intact. |
| WebKit on Windows tabbed past ordinary links to the first button. [First run](logs/qualification-initial.log) had 11 of 12 passing. | [Skip link](../../src/components/Frame.astro) and [guide entry actions](../../src/components/CoreGuide.astro) now explicitly participate in normal tab order with tabindex 0. The identical [keyboard test](logs/keyboard-retest.log) and full suite passed. Native link traversal on other controls still depends on the browser’s keyboard settings. |
| Mobile first paint on the two long core guides missed the target. Career missed on a subsequent run. | [Styles](../../src/styles/guide.css) defer layout of offscreen guide and Career sections on narrow screens. Direct fragment navigation renders the full flow. Keyboard, small-screen touch, direct fragments, Back and zoom retested. See lab results below. |

An [initial type check](logs/check-initial.log) also caught an unchecked indexed argument in the new test fixture. The fixture now passes named values. No production API or assertion was relaxed.

## Regression and integrity

| Check | Observed result | Evidence |
|---|---|---|
| Astro diagnostics | 84 files, 0 errors, 0 warnings and 0 hints | [Check](logs/check.log) |
| Vitest | 158 original checks and four additional cases, 162 passed across 12 files | [Original](logs/unit-original.log), [expanded suite](logs/unit.log), [new cases](../../tests/qualification.test.ts) |
| Static build | 222 HTML pages. Repeat build matched the SHA-256 of all 244 output files. Same workspace, installed dependencies and toolchain. No clean-machine installation claim. | [First build](logs/build.log), [repeat](logs/rebuild.log), [comparison](logs/rebuild-check.log) |
| Playwright | 198 passed in 9.0 min. 66 per engine, two workers, no skipped cases. Chromium 151.0.7922.34, Firefox 153.0, WebKit 26.5 from the locked Playwright browser set on Windows. | [Regression log](logs/regression.log), [new tests](../../e2e/qualification.spec.ts) |
| Educational structure | Direct Master field comparison and offline fingerprints. Checked 138 group rows, 61 activity rows, 421 project links, 287 suggested prerequisites and 398 related links. | [Model check](logs/education.log), [review](education.md) |
| Provisional calendar | Two alternatives for both routes. 540 day and 244 activity comparisons regenerated and checked. | [Calendar check](logs/calendar.log), [limits](calendar.md) |
| Route and initial request sweep | 222 of 222 documents matched the build. Zero observed issues over 38,478 rendered internal links, 234 unique external targets and 244 unique local request URLs. All pages showed Draft or group preview text. The [static HTML comparison](logs/static-links.json) separately resolved 39,133 authored internal links, including script-free fallback navigation. Every external URL matched the source and resource register. | [Page evidence](routes.json), [script](../../scripts/m6a-routes.mjs) |
| Compatibility and rollback | Synthetic path B, core response, history, elective response, reminder and opt-out across five keys. 39 archived responses replayed at the same origin. Keys remained byte-identical after M5 and again on return to RC1. | [Replay log](logs/rollback.log), [harness](../../scripts/m6a-rollback.mjs) |

The negative tests exercise case collisions, unknown IDs, route membership and order, strict phase data shape, impossible numeric depths, missing topics, duplicate and invalid references, prerequisite cycles, branch scope, invalid hours, scoring fields and false review assertions. Related topics may reference one another. Current aliases are search text attached to an existing group. The build has no canonical individual alias resolver or scoring model. Reconcile those separately if the missing catalog is ever supplied. Neither an arbitrary semantic error in free text nor an unsafe third-party page can be ruled out by schema tests.

## Browser behavior and privacy

- Chromium, Firefox and WebKit exercised guest entry, direct URLs, filtering, empty results, Back, edit and undo, cross-path history, independent audit and work notes, reminders, negative and positive optional comparisons, decline, export and reset. Storage cases include compatible prior v1, stale prompts, corrupt and future formats, denied access, quota, stale writes and preserved raw strings. No automatic conversion or data import was added.
- The [rollback exercise](logs/rollback.log) intercepts local requests inside a disposable Chromium page. It reads the archived files without replacing the live server. This checks cross-version reading in one origin. It does not validate the contents of an actual user's profile.
- The route sweep checks live HTML against disk, unique DOM IDs, internal link targets including fragments, English language, one main heading, no initial local writes, same-origin initial requests, no queries on that guest sweep, no-referrer metadata and safe external link attributes. A [separate test](../../e2e/qualification.spec.ts) simulates an HTTP 503 in an isolated reading tab and checks opener isolation, referrer, Back and preserved evidence. Public resource checks were performed separately from the app.
- Search and catalog filters can encode public queries in history. Selected path, answers, audit status, comparison inputs and declarations are kept out of generated URLs. Shared profiles and downloaded JSON are private-data risks. The sweep excludes browser extensions and third-party site behavior. No account, analytics, portal call, score, certificate or unlock was added.

## Accessibility and visual checks

- Automated axe scans cover selected desktop and mobile page types and expanded interactive states, including a corrupt-preference warning and reset confirmation. No violations were reported by those tested scans. Untested combinations and manual contrast and focus review remain outside that result.
- Keyboard-only tests traverse the skip link, main content, guide start, radio group, gap, Undo, search, focused disclosure and Escape. Touch input at 320 × 720 exercises a below-fold self-check, menu, checkpoint and reminder. Expanded and collapsed reflow are checked at 320 CSS pixels. A viewport simulation does not reproduce physical touch, mobile operating systems or every font setting.
- The [accessibility tree](accessibility.json) records 17 Chromium checks including heading, main, search dialog and focused field, polite status, radio state, undo, mobile navigation and pressed reminder. **Live speech was deliberately left outstanding at the owner’s request.** Narrator remained off. No audio was captured. Verify reading order, announcements after dynamic changes, dialog boundaries, focus visibility, error recovery and screen-reader navigation on intended devices before the pilot.
- [Native zoom](logs/zoom.log) used a fresh profile in locally available full Chromium 156.0.8078.4. The 151 headless shell was used for regular regression. At 200% page zoom with device scale 1, eleven representative pages fit a 629 CSS pixel viewport within a 1280 pixel window. P03 search disclosure and menu focus return passed. [Desktop](guide-desktop.png), [mobile](guide-mobile.png) and [200% zoom](guide-zoom.png) images were inspected.
- No claim of WCAG 2.2 AA conformance. Repeat manual checks on real mobile devices and the actual campus setup. Check third-party alternatives and the blocked/offline experience separately. Automatic review blocked recursive cleanup of four disposable zoom-test folders and a calendar verification copy under Windows Temp. Those folders hold test data and are outside the candidate.

## Mobile performance

[Capture script](../../scripts/m6a-performance.mjs) · [All final measurements](performance.json) · [M5 baseline](logs/m5-performance.json) · [Intermediate measurement](logs/guide-adjustment.json)

Chromium headless, 390 × 844 CSS pixels, DPR 2, touch and mobile emulation, loopback Astro preview. Three rounds with a fresh context for each route, cache disabled, service workers blocked, 150 ms latency, 1.6 Mbit/s down, 0.75 Mbit/s up and fourfold CPU throttling. Each observation includes load, font readiness and an additional 1.2 seconds. Cold browser cache does not imply a cold operating-system cache or field performance. The network and compute settings are lab assumptions.

The table gives medians. Initial JS sums encoded script response bodies with gzip for any executable inline script. The compressed limit is conservatively 100,000 bytes. Largest contentful paint (LCP) target is 2,500 ms. Cumulative layout shift (CLS) uses the largest session window excluding recent input, target 0.1. Filter timing measures the complete 29-row catalog from a synthetic P03 input through two animation frames and checks for exactly one visible result. Its target is 200 ms. This estimates browser rendering time.

| Route | Initial JS, bytes | LCP, ms | CLS | Median budgets |
|---|---:|---:|---:|---|
| / | 11,565 | 1636 | 0.0000 | Inside |
| /journey/ | 11,565 | 2348 | 0.0000 | Inside |
| /projects/ | 12,520 | 1872 | 0.0000 | Inside |
| /knowledge/ | 12,404 | 1460 | 0.0000 | Inside |
| /checkpoints/ | 11,565 | 1872 | 0.0000 | Inside |
| /career/ | 11,565 | 2060 | 0.0000 | Inside |
| /projects/ascii-art-web/ | 11,565 | 2188 | 0.0009 | Inside |
| /projects/forum/ | 11,565 | 2064 | 0.0009 | Inside |
| /checkpoints/CP12/ | 11,565 | 2516 | 0.0009 | Outside |
| /career/options/ | 11,565 | 1580 | 0.0000 | Inside |

The filter median was **51.6 ms** across 51.6, 50.0, 55.8 ms. Maximum compressed JS was 12,520 bytes. Maximum observed CLS was 0.0009. **Median exceptions** — /checkpoints/CP12/ at 2516 ms LCP. Keep performance qualification open. Profile these routes on intended devices and repeat the same lab before broadening use.

Individual LCP trials above target include /checkpoints/CP12/ (trial 1, 2516 ms), /journey/ (trial 2, 2732 ms), /checkpoints/CP12/ (trial 3, 2564 ms). The baseline medians for P03 and Forum were 3,072 and 3,092 ms. The intermediate Career median was 2,708 ms. The final measurement includes both layout corrections. Values near 2,500 ms have little margin. Validate on the target network and devices before relying on these estimates.

**CP12 remains an exception.** In the full run its LCP was 2,516, 2,088 and 2,564 ms. The harness returned exit code 1. The [isolated diagnostic](logs/cp12-diagnostic.json) immediately repeated the three cold trials on CP12 only, with the same code, conditions and unchanged build. It measured 2,720, 2,272 and 2,280 ms, median 2,280 ms. Retain the original 2,516 ms result for qualification. All six primary routes and three of four extra routes met the medians. The additional sample indicates variability and does not establish consistent headroom. No further production change was made on the basis of this borderline result. Check the long practice page with a performance trace on the intended devices before treating this issue as closed.
