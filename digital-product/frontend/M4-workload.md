# Resources and study workload

23 December 2026 · Draft · Master §§2.2, 4, 6, 7 and 9.3

**The programme totals balance. Feasibility remains unconfirmed.** The gross sequence contains two full-audit target weeks. The 24-hour preparation allowance alone cannot be assumed to fund first teaching for graph algorithms, relational work and security. The [timing register](M4-timing.md) identifies the competing commitments and options requiring owner review.

## Reconcile hours once

| Planning quantity | A | B |
|---|---:|---:|
| Weeks at 20 focused hours | 26 | 28 |
| Gross project study days | 78 | 83 |
| Gross project hours before reservation | 312 | 332 |
| **Net project and lab learning** | **240** | **260** |
| Targeted preparation | 24 | 24 |
| 12 individual checkpoints at three hours each | 36 | 36 |
| Feedback and remediation | 12 | 12 |
| Peer audit windows | 180 | 200 |
| Readiness bridge | 8 | 8 |
| Buffer | 20 | 20 |
| **Total hours** | **520** | **560** |

The last seven allocations from net learning through buffer add to the total. Gross project hours already include the 72-hour reservation. Reading, new-topic teaching, lab practice, building, testing, debugging, documentation and project evidence share the same 240 or 260 hours. Preparation and feedback average two hours and one hour per checkpoint respectively if spread evenly. Those averages illustrate pressure on the budget. No per-topic, per-resource or per-project duration is approved. No elective or career work is included.

## Reading coverage

The [152-row register](M4-resources.csv) records section, URL, purpose, reading focus, context, linked groups, checkpoint topics, access date, review and time status. It joins [M3 project assignments](M3-sources.md) with [M4 supplemental sections](M4-readings.md). Count assignments separately from URLs. An assignment can be reused in different groups and activities. Comparing URLs without fragment identifiers gives a coarse document count.

| Context | Essential | Recommended | Alternative | Reference | Assignments or uses | Distinct URLs |
|---|---:|---:|---:|---:|---:|---:|
| M3 assignments across the 11 guides | 109 | 14 | 0 | 0 | 123 | 114 |
| M4 supplements | 9 | 0 | 2 | 18 | 29 | 29 |
| Distinct assignments in the register | 118 | 14 | 2 | 18 | 152 | 143 |
| Knowledge placements | 213 | 22 | 2 | 18 | 255 | 143 |
| Topic reading placements for the 12 checkpoints | 54 | 6 | 0 | 3 | 63 | 52 |

- **Essential** designates a first section in its named setting. Read the part needed for the activity and check existing evidence before repeating it. A project label retains that project's scope. An essential branch reading never requires the other path's project.
- **Recommended** provides additional depth by choice. For instance, an advanced implementation does not replace explaining the common concept. A recommendation cannot define a compulsory checkpoint target.
- **Alternative** is a second explanation of the same aim. Select one. For example, [Go map types](https://go.dev/ref/spec#Map_types) can support a lookup question in [DS-02](http://127.0.0.1:4321/knowledge/DS-02/). Do not assign both by default.
- **Reference** supports a specific question, example or unfamiliar term. A student checking an invariant can use the designated Cornell section linked in [CP10](http://127.0.0.1:4321/checkpoints/CP10/#topic-3) and return to the exercise. No full-document requirement is implied.

All 138 groups have independent practice, an evidence prompt and at least one section. All 61 preparation topics have a section. Six topics point to a recommended reading in its original context. Review whether those selections alone are adequate for the common task. The 18 groups with no Essential assignment are PG-01, PS-01, PS-02, PS-06, DS-01, OS-04, NW-11, BE-09, PE-01–06, AI-01, AI-02, AI-08 and AI-09. Their current links support targeted lookup or optional study. Confirm that prior learning, project work or facilitated practice provides sufficient introduction. **Availability of a link cannot establish coverage of individual outcomes.**

The register covers 116 distinct underlying documents. M3 records the prior access checks. M4 checked all 29 supplemental URLs on 23 December 2026. All 26 underlying documents returned HTTP 200 with a browser-style request. All 15 HTML fragments resolved. The PDF target falls within the file. Some non-browser requests encountered restrictions or intermittent service, including a Raspberry Pi page and a Stanford slide deck. Recheck on the campus network, retain an accessible alternative if needed and confirm the applicable version. Access checks establish neither suitability nor study time.

## Compare actual reading pressure

| Selected core path | Guide assignments | Essential assignments | Essential URLs | All guide URLs | Additional distinct URLs in common preparation | Combined distinct URLs |
|---|---:|---:|---:|---:|---:|---:|
| A · 9 projects | 103 | 91 | 86 | 97 | 15 | 112 |
| B · 10 projects | 114 | 100 | 95 | 106 | 10 | 116 |

These figures compare discovery options, including optional material. They exclude Knowledge-only enrichment from the path totals. Of the 52 checkpoint URLs, 37 already appear in A guides and 42 in B guides. Nine topic placements reuse sections originating in a branch guide. Only the named common activity applies. The other branch's practical specialization, setup and evidence do not transfer. Counting every placement as another reading would inflate the workload.

| Monthly pair | Activities | Reading placements | Main constraint and proposed reuse |
|---|---:|---:|---|
| CP01–02 | 10 | 10 | Confirm prior foundations early. Reuse a text sample and isolate a logic or aliasing error. |
| CP03–04 | 10 | 11 | Use one small table for lookup and search. Reuse HTTP evidence. Compare search methods without adding a second required sort. |
| CP05–06 | 12 | 12 | Share a small trace between stack and recursive control flow. Distinguish measurement from complexity reasoning. Reserve a client-failure rehearsal before day 57. |
| CP07–08 | 9 | 10 | Reuse one cyclic graph for representation and traversal. Schedule synchronization reasoning separately. W13 and A W16 have no project time. |
| CP09–10 | 8 | 8 | Extend the earlier graph with parent links and capacity constraints. Test a greedy choice against a counterexample. B W18 has no project time. |
| CP11–12 | 12 | 12 | Carry one small relational example into rollback and authorization failures. B first teaching is late or incomplete for several topics. Protect actual Forum implementation and test evidence. |

## Decision before a timetable can be approved

1. Pilot the cited sections alongside the actual build, independent lab, defense and error-recovery tasks on both paths. Measure time spent on first contact separately from repeated lookup, preparation and remediation. Include learners who lack the assumed prerequisites.
2. Map observed blocks to a dated, non-overlapping calendar using the [teaching matrix](M4-teaching.csv). Record prior knowledge, missed depth, accessibility, language, documentation version and the reason for every repeated reading. Retain separate totals for 240/260 net study, 24 preparation, 36 assessment and 12 feedback hours.
3. If measured work exceeds the allocation, remove redundant reading and leave extensions optional first. Ask the owner about bringing existing study earlier if depth still cannot be reached. If a full audit or missing prerequisite prevents a viable slot, keep the timetable provisional. Do not assume overtime, compress audits, reduce depth, add mandatory projects or consume the buffer automatically.
