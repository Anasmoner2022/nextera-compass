# NextEra Compass · Internal release qualification

**Recommendation — Not ready for a controlled pilot.** The local candidate is available for owner review. The teaching examples and sources for the proposed tasks have no campus or educational clearance, and the weekly plan cannot yet support all twelve sittings as written. A smaller usability study could be considered after the owner clears an explicit subset, reviews the accessibility limits and authorizes M6B.

[Open local preview](http://127.0.0.1:4321/) · [Start, rebuild or roll back](local-review.md) · [Review acceptance by AC](acceptance.md) · [Technical results and performance](technical.md)

| Review identity | Internal record |
|---|---|
| Candidate | M6A-RC1-9737341423d6 · groups-6606e9decd94 · [manifest](manifest.json) |
| Date and scope | 23 December 2026 UTC · Phase 1 only · M1–M5 technically accepted |
| Evidence | 222 routes checked and two byte-identical builds. All 162 unit tests and 198 browser tests passed. [Detailed logs](logs/). |
| Technical exceptions | CP12 missed the mobile paint budget by 16 ms in the full run. Its faster isolated repeat does not close the issue. Live screen-reader speech and physical device checks remain outstanding. [Measurements and limits](technical.md). |
| Educational status | All 29 guides Draft. Group-level preview. No individual catalog, measured mastery, official results, certificates or portal unlocking. |
| Review gate | No recruitment, learner activity, pilot outcomes, distribution, deployment or publication. No M6B work authorized. |

## Most important decisions

1. **Clear the exact pilot tasks.** Review the [proposed protocol](pilot.md) with the campus, accessibility and privacy reviewers. Name the permitted devices, tasks, pages and facilitators. Confirm an appropriate reading, expected evidence and source interpretation for each task. Exclude unapproved or conflicting instruction. Verify the intended assistive technology manually. Then obtain explicit written owner approval for the named revision before contacting anyone.
2. **Keep source claims limited.** All [58 public documents](sources.csv) responded. Zero applicable campus subjects or audits have been confirmed. Keep OPT-11 Geolocalization, OPT-13 Search Bar and OPT-16 Forum Security available for exploration and off the recommendation list. Require independent subject and audit decisions. Preserve the no-JavaScript student policy and password hashing baseline.
3. **Resolve the calendar before relying on dates.** A remains 26 weeks and 520 h. B remains 28 weeks and 560 h. Net project and lab study is 240/260 h. The [calendar register](calendar.md) compares moving branch audits earlier with splitting the audit around the sitting and moving the bridge later. Neither changes the live roadmap. Confirm peer coverage, CP07 lead time, CP08/09 sitting capacity and CP11/12 teaching on a dated cohort calendar. Use only explicitly provisional examples in any separately approved navigation study.
4. **Validate the minimum and evidence.** Of 421 project links, 180 lead to general sections. Review practical HTTP and DevTools evidence, independent defense, the CP02/DM-06 discrepancy, branch readings in common practice and recovery of gaps. The [193 assignments](resources.csv) have no measured study durations. Eighteen groups lack an Essential reading. The OPT-03 malloc manual timed out in direct checks. Review equivalents and the shortest learning route. Never infer mandatory study from a resource label.
5. **Keep the full release blocked.** The historical 676 individual records are unavailable. Only the owner can authorize catalog reconstruction or an explicitly limited group-level study. No publication until the catalog, subject and audit applicability, learning evidence, actual calendar, QA, pilot review and owner release decision are complete.

## Evidence index

| Review question | Evidence |
|---|---|
| What meets the Master and what is unverified? | [AC-01 through AC-12](acceptance.md) · [Education](education.md) · [138 groups](education-groups.csv) · [61 checkpoint activities](education-checkpoints.csv) |
| What should reviewers address first? | [Consolidated backlog](backlog.csv) · 25 open items with affected records, evidence, action and reviewer. Seven Blocker, ten High, six Medium and two Low. Severity applies to the named decision. A blocked elective does not prevent browsing unrelated guides. |
| Can both routes fit? | [Calendar alternatives](calendar.md) · [540 day allocations](calendar-days.csv) · [244 teaching checks](calendar-teaching.csv) |
| Which readings and sources need review? | [Findings and three holds](resources.md) · [Assignments](resources.csv) · [318 placements](resource-placements.csv) · [234 URL checks](resource-access.csv) · [Section checks](resource-sections.csv) · [Subject and audit register](sources.csv) |
| What was tested? | [Technical report](technical.md) · [Performance](performance.json) · [Route audit](routes.json) · [Accessibility tree](accessibility.json) · [Rollback](logs/rollback.log) |
| What does it look like? | [Desktop](guide-desktop.png) · [Mobile](guide-mobile.png) · [Native 200% zoom](guide-zoom.png) |
| How would a pilot work? | [Proposed study for 6–8 learners](pilot.md) · [Blank observation sheet](pilot-observations.csv) · [Blank issue form](pilot-issues.csv) |

The local candidate archive, checksum list and separate M5 rollback image are stored alongside this report in the original workspace. Keep all three private. The candidate contains the review material and local build. The live server serves only dist.
