# M1 review · ASCII Art Web

**NextEra Compass 0.1.0 · P03 content revision 1 · 23 December 2026**

**Ready for owner review as a local draft.** A guest can choose a path, study a topic, find a practice exercise, revise a private self-check and see a next action. All eleven sections of the Master §9.2 template are present. Campus applicability, educational review and durations remain open. No later milestone, deployment or publication was started.

[Open P03](http://127.0.0.1:4321/projects/ascii-art-web/) · [Run or reproduce the walkthrough](../../README.md)

## What to look for

1. In **Project details**, compare the one-week official overview estimate with the gross NextEra targets of seven learning days and five peer-audit days. Check the public source warning.
2. Search for **HTTP**. P03 should appear alongside its matching topics. Open [NW-04](http://127.0.0.1:4321/projects/ascii-art-web/#NW-04), read the raw message example and return from the lab. Compare raw message understanding at L2 with server behavior at L3. Follow the CP04 link in either direction.
3. Select **Need practice** on the [failed POST question](http://127.0.0.1:4321/projects/ascii-art-web/#ask-TD-03). The resulting task asks you to reproduce the failure and test it. Its study link points to Go’s ResponseRecorder example. Reload, change the answer and try Undo.
4. Open [Next step](http://127.0.0.1:4321/projects/ascii-art-web/#next-step). Unknown answers prompt a check. Gaps lead back to practice. Eight positive self-reports prompt a review of P04 prerequisites. The portal remains authoritative for actual audit and progression status.

## Screen captures

Captured from the local static build in Chromium with reduced motion. The phone view uses touch emulation. Example answers were confined to disposable browser contexts.

| Desktop · 1440 × 900 | Mobile · 390 × 844 |
|---|---|
| [Overview](../../review/desktop.png) | [Overview](../../review/mobile.png) |
| [Path selection](../../review/desktop-path.png) | [Guide menu](../../review/mobile-menu.png) |
| [HTTP knowledge](../../review/desktop-knowledge.png) | [HTTP practice](../../review/mobile-lab.png) |
| [Gap recommendation](../../review/desktop-gap.png) | [Gap recommendation](../../review/mobile-gap.png) |
| | [P04 suggestion](../../review/mobile-next-step.png) |

## Acceptance against Master §10.3

The assessment below applies to M1. Whole-program criteria remain open where the implementation plan assigns further work to later milestones.

| Criterion | Result for P03 | What remains outside the slice |
|---|---|---|
| AC-01 · Inventory | Matched 29 identities and unique slugs. Six Mandatory, 18 Optional, five Open. Eleven core and 18 elective records. Official status and NextEra role are separate. | Catalog filtering and browsing |
| AC-02 · Paths | Validated the ordered 9 and 10 project references. The chooser explains the split, shared gate and rejoining. Switching preserves P03 evidence. Visualizations stays elective. | Journey screens and full routing logic |
| AC-03 · Guide | All 11 sections present for P03. The guide distinguishes prerequisites, minimum depth, recommended work, exclusions, evidence, official requirements and local advice. | Source sign-off, durations and 28 other guides |
| AC-04 · Time | P03 shows the official estimate and gross local planning windows separately. No net hours inferred. | Full path budget arithmetic and calendar |
| AC-05 · Knowledge | Six L2/L3 topics, 24 relevant group references, draft labels and working links. No individual records or coverage calculations. | Full 16-domain and 138-group crosswalk, individual catalog recovery |
| AC-06 · Checkpoints | CP03 at week 6 and CP04 at week 8 link to NW-01 and NW-04. Both show the three-hour, individual, no-AI rule. Only draft practice appears. | Complete syllabi and teaching sequence across 12 checkpoints |
| AC-07 · Access | Guest search, no-results recovery, optional path, local persistence, export, confirmed reset and blocked storage tested. The page itself establishes P03 context. | Cross-project current selection and catalog filtering |
| AC-08 · Self-check | P03 passes. Eight editable prompts distinguish unknown, practice and self-reported demonstration. Undo, targeted readings and next actions tested. | No official verification or unlock is inferred |
| AC-09 · Career | Outside M1. No career recommendations, employment claims or eligibility logic. | Career and optional extensions |
| AC-10 · Interface | English UI, responsive layout, native controls, visible focus, text states, keyboard navigation and automated checks exercised. | Physical devices, manual screen reader review and learner observation |
| AC-11 · Student scope | The P03 assignment and practice use Go and server-rendered HTML. JavaScript is explicitly excluded from student work. Compass uses client scripting for interactive controls. | Other core projects and elective compatibility review |
| AC-12 · Evidence | In-scope build, validation, interaction and accessibility checks recorded below. | Broader pilot qualification |

## Source and editorial decisions

- The Master §§2–4, 6–7 and 9 govern this slice. A direct comparison against all 29 historical `phase: 0` entries found no mismatches in slug, official status, team, language or weeks after normalizing team-range dashes. All 24 group IDs and their scope text matched the supplied Master. The historical 55-row file stays outside the app.
- The [01Edu public subject](https://github.com/01-edu/public/blob/master/subjects/ascii-art-web/README.md) and [public audit](https://github.com/01-edu/public/blob/master/subjects/ascii-art-web/audit/README.md) were checked on 23 December 2026. The historical review had no retrieved audit. Both links now reference the mutable public master branch. The applicable campus revision and audit rules remain unconfirmed. The source panel attributes the package and templates constraints to the public subject.
- The historical HTTP L4 target was superseded by the Master’s L2 reading and L3 application split. The independent name-tag lab and prompts are proposed examples. A learner may use equivalent evidence. Checkpoint examples contain no exam material.
- [Nine reading records](../../src/content/p03.json) include section, rationale, priority, level, format, language, date and status. All nine URLs returned HTTP 200 during the link check. Eight fragment targets resolved. The handshake reading uses the glossary entry itself. Seven sections are marked Essential and two Recommended. The httptest example is essential here because the guide asks for a reproducible handler test. The broader HTTP overview is supplementary. These editorial choices await review.
- **Open content work** includes confirming the campus subject and audit, reviewing the assigned sections, prompts and labs, estimating resource minutes and establishing daily net time with a cohort calendar. The individual catalog was unavailable. No unverified minutes, competency IDs, coverage rates or verified achievements were generated.

## Implementation choices and limits

Astro produces one static page and a root redirect. Navigation, search and recommendations stay within P03. The path chooser and P04 summary supply context without linking to unbuilt pages. A light interface, violet accent, locally bundled Inter font and an original pixel illustration distinguish the guide. There is no account, analytics service, backend or portal integration.

The eight-prompt advice rule is a conservative design choice covering the renderer prerequisite, six topic checks and individual defense. A single outstanding prompt keeps the suggestion focused on evidence or practice. No path choice is required. Undo retains the latest prior answer for each prompt during the current page session.

The guide stores path and self-reports on this browser origin. Anyone sharing the browser profile can see them. If access fails, the guide offers in-memory use and JSON export. An incompatible save stays preserved until the user explicitly resets it. Simultaneous changes in other tabs are protected against stale writes. The interface does not merge sessions. Without scripting the text, topic disclosures and readings remain available.

## Verification on 23 December 2026

The final Windows run used Node 24.22.1, npm 12.2.0 and the lockfile. [Commands and review steps](../../README.md) are reproducible from the project root.

| Check | Observed result |
|---|---|
| Astro check | 20 files, zero errors, warnings or hints |
| Astro static build | Success. One P03 page plus root redirect |
| Vitest | 36 passed across 3 files. Includes invalid data, duplicate IDs, missing references, review labels, version checks, advisory and storage edge cases |
| Playwright | 33 passed in approximately 1.1 minutes. Eleven scenarios each in Chromium 151.0.7922.34, Firefox 153.0 and WebKit 26.5 |
| Accessibility | axe found zero violations under the selected WCAG 2 A/AA, 2.1 AA and 2.2 AA tags in the expanded topic and gap state and the mobile menu, across all three engines |
| Reflow and interaction | Tested 320, 375, 390, 768, 1024, 1280 and 1440 CSS pixel viewports across the suite. Checked keyboard search, Escape, focus, Back, deep links, gaps, reload, export, cancellation, scoped reset, version conflicts, unavailable storage and reading without scripting |
| Local load | No third-party requests or automatic writes on guest entry. The page, script, CSS, two SVGs and font total 157,980 bytes on disk. Gzipping the text assets and retaining the WOFF2 yields 73,968 bytes, including 3,275 bytes of script. Actual transfer size depends on server compression. |

**Corrections and retest.** Initial setup required matching Playwright browser binaries, sharing the local preview and correcting test configuration and a project-result selector. The first three-engine run passed 25 of 27. Firefox could activate the search opener again when Enter restored focus. WebKit did not consistently focus the button before opening the dialog. Consuming Enter in the input and explicitly focusing the trigger resolved both failures. The keyboard scenario then passed twice in each engine. Additional scenarios covered an earlier save and the narrow-screen HTTP exercise. The expanded suite passed twice, including after the last copy changes.

The checks support an M1 review decision. Automated scans cannot establish full accessibility conformance. No manual screen reader session, hardware phone testing, classroom validation or campus authorization was performed.

## Revised remaining effort

These are **person-days of work** for planning. The ranges use the same assumption of one engineer, one curriculum editor, reviewer access and one correction cycle per milestone as the approved plan. They exclude approval delays, waiting for cohort observations, recovery of missing individual records and deployment. Outstanding P03 editorial review is included with the core work.

| Milestone | Engineering | Editorial | Basis |
|---|---:|---:|---|
| M2 · Roadmap and catalog | 3–5 | 4–6 | Reuse validated identities, path selection, local controls and storage tests. Filtering, schedule math and full routing remain. |
| M3 · Core guides | 3–5 | 16–25 | Reuse the guide layout, gap interaction and tests. Generalize P03-specific content and validate the ten additional guides. One guide already required nine section checks and two authority checks. |
| M4 · Knowledge and checkpoints | 5–8 | 12–20 | Two practice previews leave the full crosswalk, depth decisions and teaching order unproved. Retain the planned range. |
| M5 · Electives and career | 3–5 | 18–28 | Seventeen elective entries supply inventory alone. Allow more editorial time for original examples, missing sources and no-JavaScript compatibility decisions. |
| M6 · Pilot qualification | 4–6 | 4–7 | Multi-engine tests are reusable. The observed focus issues reinforce the need for manual accessibility and learner testing. |
| **Remaining total** | **18–29** | **54–86** | The approved plan had 20–31 engineering and 51–83 editorial days remaining after M1. |

The main uncertainty is editorial throughput. P03 showed that checking a public link still leaves applicability, section fit and time estimates to resolve. Reassess the range after reviewing the first inventory-only elective if that milestone is authorized.

**Decision boundary.** The local slice is ready for owner review. M2 requires a separate approval.
