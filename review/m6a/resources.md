# Resource and source qualification

M6A-RC1 · 23 December 2026 UTC · Internal review · Master §§4–5, 7–8, 9.3 and 10

**Editorial decision pending.** All 193 reading assignments remain Draft. One direct connection remains unresolved. Separate browser checks located both the interactive Go lesson and the Stanford PDF page. No resource has a measured study duration. No campus subject or audit has been confirmed.

| Evidence | What to inspect |
|---|---|
| [193 assignments](resources.csv) | Each exact section and URL, source type, language, priority, reason, intended depth or activity, evidence, duplication, accessibility and follow-up |
| [318 placements](resource-placements.csv) | The specific activity and evidence at each Knowledge and checkpoint destination, including differences from the reading's original context |
| [234 URL checks](resource-access.csv) | 176 distinct reading URLs plus 58 public project documents, HTTP result, timestamp, redirect destination, media type, HTML language, fragment check and response digest |
| [39 text checks](resource-sections.csv) | Additional search markers for HTML readings without a fragment, with separate dates and response digests |
| [58 source decisions](sources.csv) | Separate rows for the public subject and audit of each project with draft summaries, policy distinctions and pending campus decisions |

## What could be reached

Direct public GET requests returned HTTP 200 for 175 of 176 distinct reading URLs across 138 underlying documents. No request established a removed page. The 58 public project documents also returned HTTP 200 as plain text. These observations apply to the checking network and time only.

| Reading URL type | Observation | Required follow-up |
|---|---|---|
| 135 HTML links with fragments | 134 exact `id` or named-anchor matches in returned HTML. One host timeout left a fragment unconfirmed. | Verify where each anchor lands and whether it covers every named subsection. |
| 39 HTML links without fragments | Text markers were located for 38. [A Tour of Go](https://go.dev/tour/flowcontrol/1) returned a shell without the assigned loop text. The rendered lesson displayed the first example. | Check PG-01 keyboard access, including the existing [Go specification alternative](https://go.dev/ref/spec#For_statements). A page that renders its own script does not change the Phase 1 student language rule. |
| Two PDF links | The [operating systems chapter](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf) returned and a text spot-check located §§2.2 and 2.4 and the mode discussion on PDF page 13. [Stanford page 28](https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1238/lectures/03-decomposition/lecture.pdf#page=28) opened at the assigned slide in the browser viewer. | Check reflow, reading order and equivalent text on both PDFs. |

**Rendered locator evidence.** On 23 December 2026 at 22:38 UTC, two isolated headless Playwright contexts opened the assigned URLs directly at 1250 × 980. Both returned HTTP 200. Visual inspection of Chromium 156.0.8078.4 showed the PS-01 PDF viewer at page 28 of 60 with the heading “Top Down strategy”. Chromium 151.0.7922.34 displayed PG-01 “For” at lesson 1 of 14 with the first loop example visible. The checks used fresh contexts without user data. No example was run. This establishes location in the observed browsers only. The static scans retain their original results.

**Availability follow-up.** The [malloc manual](https://man7.org/linux/man-pages/man3/malloc.3.html#DESCRIPTION) for OPT-03 timed out on six direct attempts. A separate web reader exposed the description. Treat this as intermittent or environment-dependent access. The [ACL](https://man7.org/linux/man-pages/man5/acl.5.html#CORRESPONDENCE_BETWEEN_ACL_ENTRIES_AND_FILE_PERMISSION_BITS), [symbolic link](https://man7.org/linux/man-pages/man7/symlink.7.html#DESCRIPTION) and [socket](https://man7.org/linux/man-pages/man8/ss.8.html#OPTIONS) manual pages returned on retry. Check these sections on the intended network and select an equivalent accessible source if access remains unreliable. The [Debian stable manual](https://manpages.debian.org/stable/coreutils/stty.1.en.html#size) resolved to [trixie](https://manpages.debian.org/trixie/coreutils/stty.1.en.html#size). Recheck the tool version before use. No assigned URL changed.

**Accessibility follow-up.** Eleven distinct returned HTML URLs lacked a language declaration on the root element. Review the affected rows, code and command blocks at high zoom, diagram and math alternatives, keyboard access, assistive technology behavior and any sign-in or cost barriers. These checks remain open across all third-party material. A text match may come from a table of contents. It cannot establish suitability, learner access or comprehension.

## Educational review

| Origin | Assignments | Essential | Recommended | Reference | Alternative | Evidence basis |
|---|---:|---:|---:|---:|---:|---|
| Core guides, including P03 once | 123 | 109 | 14 | 0 | 0 | Individual reading prompt |
| Knowledge supplements | 29 | 9 | 0 | 18 | 2 | Parent group prompt |
| Electives | 35 | 22 | 3 | 10 | 0 | Parent activity and one direct group per reading |
| Career extensions | 6 | 0 | 0 | 6 | 0 | Parent activity only, including its group context |
| **All** | **193** | **140** | **17** | **34** | **2** | **No verified outcomes** |

The [M4 resource register](../../digital-product/frontend/M4-resources.csv) already includes all [M3 core assignments](../../digital-product/frontend/M3-sources.md). The [M5 register](../../digital-product/frontend/M5-resources.csv) adds 41 optional readings. Earlier historical seeds are outside the current assignments. The six career readings do not create new group requirements. Their post-Forum recommendation conditions stay intact.

The owner needs to reconcile the 34 Reference and two Alternative labels with the Essential, Recommended and Deep Dive vocabulary in §9.3. Core records provide format and language. Supplements lack dedicated fields for these, so the register marks reviewer inferences. Optional language comes from the M5 register. A stated activity is retained when a numerical reading depth is unavailable. Confirm the depth in context before approval. Essential in an elective applies only inside that elective.

### Priority reviews for the academic owner

| Records | Finding | Resolution needed |
|---|---|---|
| NW-11 and BE-09 | Their only Knowledge readings are Recommended. [HTTP flow](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview#http_flow) is a narrow entry point for layers and performance. [Shared map access](https://go.dev/blog/maps#concurrency) leaves request isolation and cancellation in question. | Check the minimum independently. Select targeted substitutes or additional sections where existing teaching is insufficient. |
| PG-01, PS-01, PS-02, PS-06, DS-01, OS-04, PE-01 through PE-06, AI-01, AI-02, AI-08 and AI-09 | Together with NW-11 and BE-09, 18 groups have no Essential reading in Knowledge. Some rely on prior knowledge or practice. | Document the shortest supported route per group. Retain optional priorities until a decision is made. Check defense and transfer through independent work. |
| P03, NW-10 and TD-03 | The [HTTP test example](https://pkg.go.dev/net/http/httptest#example-ResponseRecorder) is Essential. The [DevTools walkthrough](https://developer.chrome.com/docs/devtools/network#details) is Recommended. Both skills have practical evidence prompts. | Confirm a passing and failing handler test with status and body, plus a valid and rejected POST compared with client replay. Keep the DevTools skill available independently of that reading. |
| CP01 topics 3 and 5, CP02 topic 2, CP04 topic 5, CP06 topic 2 | These five reading placements share no group ID with their Knowledge placements. For instance, slice growth can illustrate amortization without explaining its cost. | Review the indirect links against the rehearsal prompts. Add a focused substitute where the bridge is insufficient. |
| CP02, CP04, CP05, CP06 and CP10 | Nine placements use readings originating in Path A or B. CP05 recursion and CP10 optimization require particular care. | Teach the common activity on both paths. Keep branch implementation depth separate. Check that CP10 includes actual greedy reasoning beyond the definition of optimization. |
| All 61 common checkpoint topics | 63 placements include six Recommended and three Reference links. Two topics each use two readings. | Verify a preparation route independent of optional reading. Keep first teaching before assessment. See the [calendar review](calendar.md). |
| P05 and OPT-12 | The [Docker introduction](https://docs.docker.com/learn/content/what-is-a-container/#what-a-container-is) includes a Node.js example. The [eight rules](https://ixdf.org/literature/article/shneiderman-s-eight-golden-rules-will-help-you-design-better-interfaces) and [user research guidance](https://www.w3.org/WAI/test-evaluate/involving-users/#basics) serve different purposes. | Keep Docker practice in Go. Check the outside-user evidence for Visualizations separately from the Recommended reading. Visualizations stays elective. |

These flags overlap. The placement register distinguishes 255 displayed Knowledge placements across 138 groups from 63 checkpoint placements across both paths. It omits duplicate copies of a common topic for the second path. Fifty-nine readings appear in more than one Knowledge group. Review each use against its own evidence. For instance, the P06 JSON reading appears in seven groups.

### Repetition and workload

Fifteen exact URLs recur across 32 assignments. Twenty-eight underlying documents appear more than once, including distinct fragments. Reuse a relevant prior reading when its depth and evidence match. Keep different tasks visible, such as copying a slice and measuring the work of growing it. Check shared Git evidence across OPT-01 and CE-01.

Knowledge folds three exact-URL references. DS-09 shows the P06 map assignment and folds P02. TD-01 shows the P01 test assignment and folds P02. OS-03 shows the P01 operating systems reading and folds P05. **The OS-03 entries name different sections of the same PDF.** Check whether the P05 sections need their own visible locator. Both assignments remain in their original guides and this register.

No time has been imputed. For each row the timing lead should distinguish first use, navigation or setup, practice, evidence and repeat use. Check overlap with labs before summing. Reconcile initial learning within the [net 240 or 260 hours](../../digital-product/frontend/M4-workload.md). Keep the 24 hours of preparation, 36 hours of assessment and 12 hours of feedback distinct. Elective and career estimates do not establish reading durations. All feasibility judgments remain provisional.

## Public sources and campus decisions

The [M3](../../digital-product/frontend/M3-sources.md) and [M5](../../digital-product/frontend/M5-sources.md) public summaries remain Draft. The source register carries forward those summaries and records fresh public retrieval evidence. Public `master` can change. The digest identifies the response observed here, without establishing a Git revision or a campus version. No campus material was available.

**Two decisions per project remain open.** The campus subject lead must identify the applicable subject revision, constraints and permitted tools. The campus audit lead must separately identify the applicable audit revision, tests, submission rules and interpretations. The NextEra owner should record both decisions, differences, date and reviewer before approving the guide. Approval of one document cannot clear the other.

| Recommendation hold | Public evidence and decision |
|---|---|
| OPT-11 Geolocalization | The [subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/README.md) points to JavaScript event material. Confirm provider and map display requirements against the [audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/audit/README.md). |
| OPT-13 Search Bar | The [subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/README.md) also refers to JavaScript events. Confirm the full labeled suggestion behavior in the [audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/audit/README.md). |
| OPT-16 Forum Security | Resolve the [subject's password wording](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/README.md) and [audit expectations](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/audit/README.md) separately. Preserve the approved one-way hashing baseline, including for [core Forum](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/README.md). |

All three remain browsable and excluded from recommendations. If JavaScript is required for OPT-11 or OPT-13, defer until after the JavaScript piscine. Confirm P06 server-rendered interactions independently. Also check the P07A client limit and imports, the P08B package discrepancy and the P10 session rule. P04 and P05 remain official Optional projects required on both NextEra paths.

### Direct public references

| Project | 01Edu | NextEra | Subject | Audit |
|---|---|---|---|---|
| P01 · Go Reloaded | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/go-reloaded/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/go-reloaded/audit/README.md) |
| P02 · ASCII Art | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/audit/README.md) |
| P03 · ASCII Art Web | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/audit/README.md) |
| P04 · ASCII Art Web Stylize | Optional | Progression-required (official optional) | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/stylize/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/stylize/audit/README.md) |
| P05 · ASCII Art Web Dockerize | Optional | Progression-required (official optional) | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/dockerize/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/dockerize/audit/README.md) |
| P06 · Groupie Tracker | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/audit/README.md) |
| P07A · Net-cat | Open | Path A | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/net-cat/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/net-cat/audit/README.md) |
| P07B · Tetris Optimizer | Open | Path B | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/tetris-optimizer/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/tetris-optimizer/audit/README.md) |
| P08B · My LS 1 | Open | Path B | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/my-ls-1/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/my-ls-1/audit/README.md) |
| P09 · Lem-in | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/lem-in/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/lem-in/audit/README.md) |
| P10 · Forum | Mandatory | Common core | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/audit/README.md) |
| OPT-01 · Git | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/git/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/git/audit/README.md) |
| OPT-02 · Push Swap | Open | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/push-swap/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/push-swap/audit/README.md) |
| OPT-03 · ATM Management | Open | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/atm-management-system/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/atm-management-system/audit/README.md) |
| OPT-04 · ASCII Art Color | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/color/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/color/audit/README.md) |
| OPT-05 · ASCII Art Output | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/output/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/output/audit/README.md) |
| OPT-06 · ASCII Art FS | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/fs/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/fs/audit/README.md) |
| OPT-07 · ASCII Art Justify | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/justify/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/justify/audit/README.md) |
| OPT-08 · ASCII Art Reverse | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/reverse/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/reverse/audit/README.md) |
| OPT-09 · ASCII Art Web Export File | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/export-file/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/export-file/audit/README.md) |
| OPT-10 · Groupie Tracker Filters | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/filters/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/filters/audit/README.md) |
| OPT-11 · Groupie Tracker Geolocalization | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/audit/README.md) |
| OPT-12 · Groupie Tracker Visualizations | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/visualizations/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/visualizations/audit/README.md) |
| OPT-13 · Groupie Tracker Search Bar | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/audit/README.md) |
| OPT-14 · Forum Authentication | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/authentication/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/authentication/audit/README.md) |
| OPT-15 · Forum Image Upload | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/image-upload/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/image-upload/audit/README.md) |
| OPT-16 · Forum Security | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/audit/README.md) |
| OPT-17 · Forum Moderation | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/moderation/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/moderation/audit/README.md) |
| OPT-18 · Forum Advanced Features | Optional | Elective | [Subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/advanced-features/README.md) | [Audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/advanced-features/audit/README.md) |

## Reproduce the review

Run `python scripts/m6a-resources.py` from the workspace root with Python 3.9 or newer and its standard library. The default pass is offline. It checks milestone references and evidence against the current model, then regenerates the assignments, placements and source decisions from the stored snapshots. The narrative records this candidate only.

For a later public recheck in a separate working copy, `python scripts/m6a-resources.py --refresh --retry --sections` replaces the two snapshots. The first pass uses up to six workers with at most two concurrent requests per origin. Retries of unconfirmed results run sequentially. This review used an additional `--retry` for the remaining timeout. The separate text check uses up to four workers with the same origin limit. HTTP results can vary. Sixteen HTML responses had different byte digests between the two passes, so a changed digest alone cannot establish a change in the lesson. Review the differences and update the narrative before reusing it.
