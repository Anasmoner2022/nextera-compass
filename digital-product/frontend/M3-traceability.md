# M3 · Educational traceability review

23 December 2026 · All eleven core guides remain Draft. This review maps 76 requirement bullets from Master §4 to the local preview in their original order. Every row has a draft location. The 76 topic entries are teaching and assessment opportunities. Group references can repeat, and they cannot establish individual coverage or verified competency.

The targets use Master §§4 and 6.2. L1 indicates awareness, L2 understanding, L3 application, L4 analysis and L5 individual transfer and defense. Mixed targets retain their narrower scope. Where no individual target was supplied, wording describes the activity at group level. The 676 historical individual records and their evidence thresholds remain unavailable.

## Template review across all guides

The eleven content requirements in §9.2 use the accepted navigation. Closely related material shares a section. Dates, per-resource minutes, campus rules and editorial approval remain open in every row of the [source register](M3-sources.md).

| §9.2 | Where to inspect | Review result |
|---|---|---|
| 1 | Overview and project details | Distinct classification, role, team, language, official weeks and gross learning and audit windows |
| 2 | Official sources | Separate public subject and audit with a dated check and campus caveat |
| 3 | Overview | Purpose and observable outcomes |
| 4 | Before you start | Reuse prior evidence, answer an entry question and follow targeted practice on a gap |
| 5 | Minimum knowledge | Group references, depth, evidence, recommendations and exclusions |
| 6 | Learning path | Ordered day proposals with separate audit dates pending and 72 hours reserved inside each route |
| 7 | Resources | Section, priority, depth, publisher, purpose and evidence. Times and review open |
| 8 | Practice lab | Transfer task, failure examples and pitfalls without a complete solution |
| 9 | Working with AI | Project-specific verification and technical ownership. Individual checkpoints prohibit AI |
| 10 | Audit self-check | Unknown, need practice and can demonstrate. Individual PE-05 and PE-06 defense at L5. All responses are private self-reports |
| 11 | Next step | Path alternatives, readiness checks, Forum bridge and final evidence review. No unlocked state |

Each checkpoint link refers to relevant common topics only. A link can revisit earlier material. It establishes neither the date of instruction nor a branch-specific assessment. Full exam content and checkpoint pages are outside M3.

## P01 · Go Reloaded

**Draft** · 01Edu Mandatory · NextEra Common core · 6 gross learning days · 4 audit days

Use the Piscine control-flow check before file work. Trace arguments and failures across files, RAM and storage. Distinguish representations before ordering transformations. Run missing, empty and mixed input fixtures. Explain byte boundaries, base conversion, interacting edits, scan costs, process memory and aliasing. Independently change one rule.

Keep stack, heap and garbage collection introductory. Leave compilers, required regex, profiling, advanced linguistics, concurrency and networking outside the minimum.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 1 | Why | [Outcomes](http://127.0.0.1:4321/projects/go-reloaded/#overview) |
| 2 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/go-reloaded/#before) |
| 3 | New minimum | [PG-08](http://127.0.0.1:4321/projects/go-reloaded/#PG-08) · [PG-03](http://127.0.0.1:4321/projects/go-reloaded/#PG-03) · [DM-06](http://127.0.0.1:4321/projects/go-reloaded/#DM-06) · [PG-02](http://127.0.0.1:4321/projects/go-reloaded/#PG-02) · [TD-01](http://127.0.0.1:4321/projects/go-reloaded/#TD-01) |
| 4 | OS/memory | [OS-03](http://127.0.0.1:4321/projects/go-reloaded/#OS-03) |
| 5 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/go-reloaded/#learning-path) |
| 6 | Evidence | [Lab](http://127.0.0.1:4321/projects/go-reloaded/#practice) · [TD-01](http://127.0.0.1:4321/projects/go-reloaded/#TD-01) · [Defense](http://127.0.0.1:4321/projects/go-reloaded/#ask-defense) |
| 7 | Out of scope | [Scope](http://127.0.0.1:4321/projects/go-reloaded/#scope) |
| 8 | AI | [AI use](http://127.0.0.1:4321/projects/go-reloaded/#ai-guidance) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [PG-08 · CLI, files and errors](http://127.0.0.1:4321/projects/go-reloaded/#PG-08) | L3 | Show a successful round trip, a missing argument, a missing source file and a destination that cannot be written. Explain where each failure originates. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-PG-08) |
| [OS-03 · Memory and persistence](http://127.0.0.1:4321/projects/go-reloaded/#OS-03) | L2 basics · L1–L2 runtime | Draw the input file, an in-memory representation and the saved output. Predict what survives exit and which change can affect an aliased slice. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-OS-03) |
| [PG-03 · Bytes, runes and text boundaries](http://127.0.0.1:4321/projects/go-reloaded/#PG-03) | L3 | Annotate byte positions and rune values for a short mixed string and explain one boundary where byte slicing would split an encoding. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-PG-03) |
| [DM-06 · Numeric representations](http://127.0.0.1:4321/projects/go-reloaded/#DM-06) | L3 | Explain a binary and hexadecimal representation of the same number. Distinguish an unsupported digit from overflow in a test. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-DM-06) |
| [PG-02 · Parsing and rule order](http://127.0.0.1:4321/projects/go-reloaded/#PG-02) | L3 | Trace one entry through tokenization and two interacting rules. Change one operation independently and show the exact result of both orders. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-PG-02) |
| [TD-01 · Boundary tests and basic cost](http://127.0.0.1:4321/projects/go-reloaded/#TD-01) | Apply tests · explain cost | Show a test that fails for the expected reason, a fix and a regression run. Estimate what happens to work and temporary storage if input size doubles. [Prompt](http://127.0.0.1:4321/projects/go-reloaded/#ask-TD-01) |

**Transfer** · [Reorder a list of labels](http://127.0.0.1:4321/projects/go-reloaded/#practice). Can you trace an unfamiliar mixed input from the arguments to the saved file, then change one rule on your own and test its effect on another rule? [Individual defense](http://127.0.0.1:4321/projects/go-reloaded/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/go-reloaded/#ai-guidance)

**Common checkpoint references** · [CP01 · week 2](http://127.0.0.1:4321/projects/go-reloaded/#CP01) · [CP02 · week 4](http://127.0.0.1:4321/projects/go-reloaded/#CP02)

**Open review** · Check ambiguity when counts, punctuation, articles and quotes overlap. Confirm handling of malformed conversions with the campus. [Review the next step](http://127.0.0.1:4321/projects/go-reloaded/#next-step)

## P02 · ASCII Art

**Draft** · 01Edu Mandatory · NextEra Common core · 6 gross learning days · 4 audit days

Reuse P01 file and string evidence. Move from banner rows and glyphs to mapping, rendering and reusable boundaries. Compare map lookup and indexing. Explain collision and load factor. Test malformed banners, spaces, blank lines and output across callers. Each teammate changes an unfamiliar stage.

Building a hash table and extending the ASCII family remain optional. No prescribed hierarchy.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 9 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/ascii-art/#before) |
| 10 | New minimum | [PG-03](http://127.0.0.1:4321/projects/ascii-art/#PG-03) · [PG-05](http://127.0.0.1:4321/projects/ascii-art/#PG-05) · [DS-02](http://127.0.0.1:4321/projects/ascii-art/#DS-02) · [SA-01](http://127.0.0.1:4321/projects/ascii-art/#SA-01) · [SA-02](http://127.0.0.1:4321/projects/ascii-art/#SA-02) |
| 11 | Evidence | [TD-01](http://127.0.0.1:4321/projects/ascii-art/#TD-01) · [Lab](http://127.0.0.1:4321/projects/ascii-art/#practice) · [Defense](http://127.0.0.1:4321/projects/ascii-art/#ask-defense) |
| 12 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/ascii-art/#learning-path) |
| 13 | Out of scope | [Scope](http://127.0.0.1:4321/projects/ascii-art/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [PG-03 · Read a banner without losing spaces](http://127.0.0.1:4321/projects/ascii-art/#PG-03) | L3 | Annotate one glyph in a small valid fixture. Remove a row in a disposable copy and show where the damaged structure is detected. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-PG-03) |
| [PG-05 · Model a glyph and its behavior](http://127.0.0.1:4321/projects/ascii-art/#PG-05) | L3 structs and methods · L2 interfaces | Show a struct and method in use on a small fixture, then trace a value through an existing library interface. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-PG-05) |
| [DS-02 · Look up glyphs and explain hashing](http://127.0.0.1:4321/projects/ascii-art/#DS-02) | L3 maps · L2 hashing | Demonstrate a present key, a missing key and a present empty value. Draw two colliding keys, compute a sample load factor and justify your choice of index. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-DS-02) |
| [SA-01 · Preserve rows across multiple lines](http://127.0.0.1:4321/projects/ascii-art/#SA-01) | L3 | Compare a hand-drawn result with the complete rendered text, including a repeated character, a space and successive line breaks. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-SA-01) |
| [SA-02 · Separate loading, rendering and output](http://127.0.0.1:4321/projects/ascii-art/#SA-02) | L3 | Show the same rendering operation used by the CLI and a test with in-memory data. Demonstrate that the caller can handle a failure. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-SA-02) |
| [TD-01 · Test the entire rendering pipeline](http://127.0.0.1:4321/projects/ascii-art/#TD-01) | L3 | Show a passing fixture, an intentionally malformed one and a regression test that catches a whitespace change. Explain the complete run independently. [Prompt](http://127.0.0.1:4321/projects/ascii-art/#ask-TD-01) |

**Transfer** · [Draw a rhythm from percussion cards](http://127.0.0.1:4321/projects/ascii-art/#practice). Can you trace the entire journey from banner data to output, change a part you did not originally own and prove the rendering boundary still works? [Individual defense](http://127.0.0.1:4321/projects/ascii-art/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/ascii-art/#ai-guidance)

**Common checkpoint references** · [CP02 · week 4](http://127.0.0.1:4321/projects/ascii-art/#CP02) · [CP03 · week 6](http://127.0.0.1:4321/projects/ascii-art/#CP03)

**Open review** · Confirm supplied banner revisions, permitted input and exact newline cases. [Review the next step](http://127.0.0.1:4321/projects/ascii-art/#next-step)

## P03 · ASCII Art Web

**Draft** · 01Edu Mandatory · NextEra Common core · 7 gross learning days · 5 audit days

Start with the P02 renderer. Follow DNS, IP, ports, sockets, TCP reliability, layering and raw HTTP through handlers, forms, templates and failures. Label CRLF, headers, body, methods, redirects and statelessness. Isolate two requests, reject invalid values, escape output and independently change a handler. Compare DevTools and client traces and run red and green HTTP tests.

OSI and simultaneous requests require awareness. Understand shared state. Socket implementation, advanced synchronization, database, JavaScript, advanced HTTP and cloud are outside this project.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 14 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/ascii-art-web/#before) |
| 15 | New minimum knowledge | [NW-01](http://127.0.0.1:4321/projects/ascii-art-web/#NW-01) · [NW-02](http://127.0.0.1:4321/projects/ascii-art-web/#NW-02) · [NW-04](http://127.0.0.1:4321/projects/ascii-art-web/#NW-04) · [Raw exchange](http://127.0.0.1:4321/projects/ascii-art-web/#sample-http) |
| 16 | Apply | [BE-01](http://127.0.0.1:4321/projects/ascii-art-web/#BE-01) · [WS-02](http://127.0.0.1:4321/projects/ascii-art-web/#WS-02) · [TD-03](http://127.0.0.1:4321/projects/ascii-art-web/#TD-03) |
| 17 | Concurrency | [BE-01](http://127.0.0.1:4321/projects/ascii-art-web/#BE-01) |
| 18 | Evidence | [Lab](http://127.0.0.1:4321/projects/ascii-art-web/#practice) · [TD-03](http://127.0.0.1:4321/projects/ascii-art-web/#TD-03) · [Defense](http://127.0.0.1:4321/projects/ascii-art-web/#ask-defense) |
| 19 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/ascii-art-web/#learning-path) |
| 20 | Out of scope | [Scope](http://127.0.0.1:4321/projects/ascii-art-web/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [NW-01 · IP, ports and DNS](http://127.0.0.1:4321/projects/ascii-art-web/#NW-01) | L2 | Label the host, port and path in a URL. Explain why a working local address can fail from a second device. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-NW-01) |
| [NW-02 · TCP and sockets](http://127.0.0.1:4321/projects/ascii-art-web/#NW-02) | L2 | Sketch both endpoints, label the handshake and show where the first HTTP bytes travel. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-NW-02) |
| [NW-04 · HTTP messages](http://127.0.0.1:4321/projects/ascii-art-web/#NW-04) | L2 | Annotate one request and response. Point to the blank line, explain the body and distinguish a redirect from the response that follows it. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-NW-04) |
| [BE-01 · Server and handlers](http://127.0.0.1:4321/projects/ascii-art-web/#BE-01) | L3 | Demonstrate two different submissions without one affecting the other. Independently change a route or handler outside your team role and explain the result. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-BE-01) |
| [WS-02 · Validation and safe rendering](http://127.0.0.1:4321/projects/ascii-art-web/#WS-02) | L3 | Show one rejected submission and one safely displayed value containing angle brackets. Justify the status and resulting HTML for each. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-WS-02) |
| [TD-03 · HTTP testing](http://127.0.0.1:4321/projects/ascii-art-web/#TD-03) | L3 | Capture a valid and a rejected POST in DevTools. Compare the payload, headers, status and response with an HTTP client replay. Run independent success and failure tests that assert both response code and body. Show a failing test and the targeted fix. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web/#ask-TD-03) |

**Transfer** · [Build a name tag](http://127.0.0.1:4321/projects/ascii-art-web/#practice). Can you explain the whole app and independently change a handler outside your original team role? [Individual defense](http://127.0.0.1:4321/projects/ascii-art-web/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/ascii-art-web/#ai-guidance)

**Common checkpoint references** · [CP03 · week 6](http://127.0.0.1:4321/projects/ascii-art-web/#CP03) · [CP04 · week 8](http://127.0.0.1:4321/projects/ascii-art-web/#CP04)

**Open review** · Validate the DevTools capture and HTTP test evidence with a reviewer. Confirm campus routes, banners and status rules. [Review the next step](http://127.0.0.1:4321/projects/ascii-art-web/#next-step)

## P04 · ASCII Art Web Stylize

**Draft** · 01Edu Optional · NextEra Progression-required (official optional) · 5 gross learning days · 3 audit days

Reuse the P03 response flow. Connect semantic structure to selectors, cascade, specificity, boxes, Flexbox and media queries. Explain DOM, CSSOM, style, layout and paint. Compare viewport widths, observe a non-team user, revise feedback and independently justify an interface change.

Readable behavior is required. Grid and enhanced accessibility stay recommended. No frontend frameworks or JavaScript. CP04 revisits the earlier HTTP exchange only.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 21 | Classification and P03 prerequisite | [Sources](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#official) · [Prerequisites](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#before) |
| 22 | New minimum | [FE-01](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-01) · [FE-02](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-02) · [FE-03](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-03) · [FE-04](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-04) · [FE-07](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-07) |
| 23 | Evidence | [FE-07](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-07) · [Lab](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#practice) · [Defense](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-defense) |
| 24 | Recommended | [Scope](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#scope) |
| 25 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#learning-path) |
| 26 | Out of scope | [Scope](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [FE-01 · Give the document a clear structure](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-01) | L3 | Show the unstyled document and explain its reading order. Demonstrate that activating a label targets the intended control. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-FE-01) |
| [FE-02 · Explain the winning style and box size](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-02) | L3 | Show which selector wins and why. Predict the outer border width of a padded control, then compare with the measured box. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-FE-02) |
| [FE-03 · Design for changing widths](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-03) | L3 | Show the same form, wide result and long error on narrow and wide screens. Explain the flex behavior, the breakpoint and how users reach the full result. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-FE-03) |
| [FE-04 · Follow a change from HTML to pixels](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-04) | L2 | Trace a control from the DOM to the screen. Compare a color edit with a width edit and explain which can move nearby content. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-FE-04) |
| [FE-07 · Test feedback with an outside user](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#FE-07) | L3 | Describe the task, what the outside user did, a design decision that followed and the result of retesting the change. Show how an invalid submission leads to actionable feedback. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-FE-07) |

**Transfer** · [Adapt a station notice](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#practice). Can you independently change a part of the interface you did not design, justify its effect on a user’s task and show that both viewport sizes and server responses still work? [Individual defense](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ai-guidance)

**Common checkpoint references** · [CP04 · week 8](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#CP04)

**Open review** · Validate the external-user task and readable interface expectations without adding an enhanced accessibility audit. [Review the next step](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#next-step)

## P05 · ASCII Art Web Dockerize

**Draft** · 01Edu Optional · NextEra Progression-required (official optional) · 5 gross learning days · 4 audit days

Start with the working P03 and P04 app. Connect processes, kernel boundaries, VMs, namespaces and cgroups to builds and runtime behavior. Explain layers, cache, bridge networking and DNS. Build and run with configuration and port publishing. Compare bind and volume storage separately. Diagnose failures and obtain a clean run by a second person.

No app volume requirement. Multi-stage builds, Compose and deeper security are recommended. No orchestration, kernel internals or required public deployment.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 27 | Classification and P03–04 prerequisites | [Sources](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#official) · [Prerequisites](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#before) |
| 28 | Minimum understanding | [OS-01](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#OS-01) · [OS-12](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#OS-12) · [SD-01](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-01) · [SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-02) · [NW-09](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#NW-09) |
| 29 | Apply | [SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-02) · [NW-09](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#NW-09) · [SD-06](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-06) |
| 30 | Volumes and bind mounts | [SD-05](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-05) · [Lab](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#practice) |
| 31 | Recommended | [Scope](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#scope) |
| 32 | Evidence | [SD-06](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-06) · [Defense](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-defense) |
| 33 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#learning-path) |
| 34 | Out of scope | [Scope](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [OS-01 · Processes and the kernel](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#OS-01) | L2 | Point out a running process, trace one request across the kernel boundary and explain what happens to its memory at exit. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-OS-01) |
| [OS-12 · Compare containers and virtual machines](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#OS-12) | L2 | Draw a VM and two Linux containers. Label the kernels, processes, an isolated resource view and a resource limit. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-OS-12) |
| [SD-01 · Images, layers and container lifetime](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-01) | L2 concepts · L3 run | Show two disposable containers created from the same image and explain which changes they share. Distinguish restarting one from replacing it. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-SD-01) |
| [SD-02 · Build context, Dockerfile and cache](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-02) | L3 build · L2 cache | Show a working local build, annotate its Dockerfile and compare logs from unchanged and edited builds. Explain one cache miss. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-SD-02) |
| [NW-09 · Reach the server from the host](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#NW-09) | L3 binding and publishing · L2 bridge and DNS | Draw the route of a local request and demonstrate a successful response. Reproduce and diagnose a wrong port or address. Explain where another container would resolve a name. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-NW-09) |
| [SD-05 · Test volumes and bind mounts separately](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-05) | L2 concepts · practical experiment | Record a marker’s location and visibility before and after replacement for a writable layer, a named volume and a bind mount. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-SD-05) |
| [SD-06 · Document and diagnose a clean run](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#SD-06) | L3 | Show a peer’s clean run from the README, an observed failure and its diagnosis. Change one runtime setting independently and repeat a local request. [Prompt](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-SD-06) |

**Transfer** · [Which notebook survives a replacement?](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#practice). Can you explain the full build and run on a clean machine, then independently diagnose a change to the image, environment or network that a teammate originally handled? [Individual defense](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#ai-guidance)

**Common checkpoint references** · [CP05 · week 10](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#CP05) · [CP06 · week 12](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#CP06)

**Open review** · Confirm metadata and cleanup expectations, the allowed build environment and the clean-run evidence. [Review the next step](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#next-step)

## P06 · Groupie Tracker

**Draft** · 01Edu Mandatory · NextEra Common core · 11 gross learning days · 6 audit days

Reuse P03–P05. Trace the client contract, headers, timeouts, JSON, library interfaces, linked entities and server-side actions. Simulate slow, malformed and unsuccessful responses. Explain closure, Reader and Writer, indexing trade-offs, freshness and shared state. Defend the HTTP, domain and API boundaries.

Use HTML forms and server rendering. Cache implementation, concurrent fetching and Docker remain recommended. Database, custom REST service and frameworks are outside the minimum.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 35 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/groupie-tracker/#before) · [Sources](http://127.0.0.1:4321/projects/groupie-tracker/#official) |
| 36 | New minimum | [NW-05](http://127.0.0.1:4321/projects/groupie-tracker/#NW-05) · [BE-04](http://127.0.0.1:4321/projects/groupie-tracker/#BE-04) · [PG-09](http://127.0.0.1:4321/projects/groupie-tracker/#PG-09) · [BE-05](http://127.0.0.1:4321/projects/groupie-tracker/#BE-05) |
| 37 | Apply | [SA-03](http://127.0.0.1:4321/projects/groupie-tracker/#SA-03) · [BE-05](http://127.0.0.1:4321/projects/groupie-tracker/#BE-05) |
| 38 | Caching/concurrency | [SA-05](http://127.0.0.1:4321/projects/groupie-tracker/#SA-05) · [Scope](http://127.0.0.1:4321/projects/groupie-tracker/#scope) |
| 39 | Evidence | [TD-05](http://127.0.0.1:4321/projects/groupie-tracker/#TD-05) · [Lab](http://127.0.0.1:4321/projects/groupie-tracker/#practice) · [Defense](http://127.0.0.1:4321/projects/groupie-tracker/#ask-defense) |
| 40 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/groupie-tracker/#learning-path) |
| 41 | Out of scope | [Scope](http://127.0.0.1:4321/projects/groupie-tracker/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [NW-05 · Client requests and failures](http://127.0.0.1:4321/projects/groupie-tracker/#NW-05) | L3 | Compare a valid response, a non-success response and a delayed one. Explain resource closure, client behavior and visitor feedback for each. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-NW-05) |
| [BE-04 · JSON and data contracts](http://127.0.0.1:4321/projects/groupie-tracker/#BE-04) | L3 | Show a round trip and explain which values the contract requires. Demonstrate a case that parses but should be rejected. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-BE-04) |
| [PG-09 · Readers, writers and resource lifetime](http://127.0.0.1:4321/projects/groupie-tracker/#PG-09) | L2 interfaces · L3 library use | Use a memory buffer to exercise the same JSON operation as a response body. Show where a read or write error becomes visible. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-PG-09) |
| [BE-05 · Identity and relationships](http://127.0.0.1:4321/projects/groupie-tracker/#BE-05) | L3 mapping · compare costs | Use shuffled fixtures to show stable associations and defend a lookup choice with time and space reasoning. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-BE-05) |
| [SA-03 · Server actions and boundaries](http://127.0.0.1:4321/projects/groupie-tracker/#SA-03) | L3 | Demonstrate a working user action and two different failure states. Point out the boundaries using your own project organization. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-SA-03) |
| [SA-05 · Freshness and shared state](http://127.0.0.1:4321/projects/groupie-tracker/#SA-05) | L2 | Draw the lifetime of a result used by two visitors and identify a stale-data or shared-state risk. Explain why you would adopt or omit each optimization. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-SA-05) |
| [TD-05 · Simulated failures and reproducibility](http://127.0.0.1:4321/projects/groupie-tracker/#TD-05) | L3 | Show one failing case, the smallest fixture that reproduces it and a passing check after a fix. Have a peer repeat the run. [Prompt](http://127.0.0.1:4321/projects/groupie-tracker/#ask-TD-05) |

**Transfer** · [Museum opening hours](http://127.0.0.1:4321/projects/groupie-tracker/#practice). Can you explain the whole request from browser to external data and back, then change a teammate’s mapping or failure behavior independently? [Individual defense](http://127.0.0.1:4321/projects/groupie-tracker/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/groupie-tracker/#ai-guidance)

**Common checkpoint references** · [CP03 · week 6](http://127.0.0.1:4321/projects/groupie-tracker/#CP03) · [CP06 · week 12](http://127.0.0.1:4321/projects/groupie-tracker/#CP06)

**Open review** · Resolve campus event expectations against the no-JavaScript rule and recheck the live API contract before use. [Review the next step](http://127.0.0.1:4321/projects/groupie-tracker/#next-step)

## P07A · Net-cat

**Draft** · 01Edu Open · NextEra Path A · 8 gross learning days · 6 audit days

Path A builds on basic networking and Go I/O. Start with the TCP lifecycle and delimiter framing, then address multiple clients, shared membership and cleanup. Demonstrate mutexes and channels independently. Compare FIFO, ID lookup, broadcast cost and blocking. Inspect process, port, socket and descriptor behavior. Test partial frames, disconnects and races.

Explain threads, scheduling, goroutines and parallelism. Choose a permitted chat coordination approach. Advanced patterns remain recommended. Practice stack, recursion and sorting as needed before the common gate.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 42 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/net-cat/#before) |
| 43 | TCP application and client behavior | [NW-06](http://127.0.0.1:4321/projects/net-cat/#NW-06) · [NW-07](http://127.0.0.1:4321/projects/net-cat/#NW-07) · [Sources](http://127.0.0.1:4321/projects/net-cat/#official) |
| 44 | Minimum OS knowledge | [OS-02](http://127.0.0.1:4321/projects/net-cat/#OS-02) · [OS-08](http://127.0.0.1:4321/projects/net-cat/#OS-08) · [NW-10](http://127.0.0.1:4321/projects/net-cat/#NW-10) · [Lab](http://127.0.0.1:4321/projects/net-cat/#practice) |
| 45 | Data structures/algorithms | [AL-12](http://127.0.0.1:4321/projects/net-cat/#AL-12) · [NW-10](http://127.0.0.1:4321/projects/net-cat/#NW-10) |
| 46 | Evidence | [TD-07](http://127.0.0.1:4321/projects/net-cat/#TD-07) · [Defense](http://127.0.0.1:4321/projects/net-cat/#ask-defense) · [Scope](http://127.0.0.1:4321/projects/net-cat/#scope) |
| 47 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/net-cat/#learning-path) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [NW-06 · TCP sockets and client sessions](http://127.0.0.1:4321/projects/net-cat/#NW-06) | L3 | Capture a transcript with two overlapping clients, a late arrival and a departure. Label the peer endpoints and compare each view with the subject. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-NW-06) |
| [NW-07 · Buffers and message boundaries](http://127.0.0.1:4321/projects/net-cat/#NW-07) | L3 | Feed equivalent text in different chunk sizes and compare the resulting messages. Add one malformed input and an interrupted final frame. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-NW-07) |
| [OS-02 · Processes, threads and goroutines](http://127.0.0.1:4321/projects/net-cat/#OS-02) | L2 scheduling · L3 observation | Match the server to a running process. Show a silent connected client alongside an active one and explain what the observation tells you about scheduling. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-OS-02) |
| [OS-08 · Shared state, mutexes and channels](http://127.0.0.1:4321/projects/net-cat/#OS-08) | L3 | Keep two small runnable experiments with the same expected result. Explain how each prevents lost updates and how all workers stop. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-OS-08) |
| [AL-12 · Client indexing and broadcast cost](http://127.0.0.1:4321/projects/net-cat/#AL-12) | L3 ID lookup and FIFO · L4 broadcast cost | Demonstrate FIFO order and an ID lookup, then compare attempted writes, bytes and waiting points for two different audience sizes. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-AL-12) |
| [NW-10 · Socket diagnostics and cleanup](http://127.0.0.1:4321/projects/net-cat/#NW-10) | L2 descriptors and blocking · L3 diagnostics | Record process, port, socket states and open descriptors before, during and after repeated local connections. Reconcile the observations with the session list. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-NW-10) |
| [TD-07 · Concurrent failures and race testing](http://127.0.0.1:4321/projects/net-cat/#TD-07) | L3 | Save a repeatable concurrent test, its race-detector result and the expected versus observed behavior for a client that drops mid-message. [Prompt](http://127.0.0.1:4321/projects/net-cat/#ask-TD-07) |

**Transfer** · [One tally, two coordination experiments](http://127.0.0.1:4321/projects/net-cat/#practice). Can you trace a disconnect through a teammate’s code, predict its effect on the remaining clients and independently change a failure test? [Individual defense](http://127.0.0.1:4321/projects/net-cat/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/net-cat/#ai-guidance)

**Common checkpoint references** · [CP05 · week 10](http://127.0.0.1:4321/projects/net-cat/#CP05) · [CP06 · week 12](http://127.0.0.1:4321/projects/net-cat/#CP06) · [CP07 · week 14](http://127.0.0.1:4321/projects/net-cat/#CP07)

**Open review** · Confirm the connection cap, port behavior, import list and channel or mutex rule. Check failure evidence across multiple clients. [Review the next step](http://127.0.0.1:4321/projects/net-cat/#next-step)

## P07B · Tetris Optimizer

**Draft** · 01Edu Open · NextEra Path B · 7 gross learning days · 6 audit days

Path B builds on parsing and slices. Use a short recursion and stack exercise for gaps. Model valid connected shapes, aliasing, search state and restoration. Run a separate LIFO example. Explain call frames, feasibility bounds, branching, polynomial and exponential growth, safe pruning and measured costs. Challenge a known optimum with a counterexample.

A correctness argument is required. Formal proof, advanced graph algorithms and a specific optimization strategy are outside the minimum. My LS 1 follows on B.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 48 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/tetris-optimizer/#before) |
| 49 | New minimum | [DS-07](http://127.0.0.1:4321/projects/tetris-optimizer/#DS-07) · [PG-04](http://127.0.0.1:4321/projects/tetris-optimizer/#PG-04) · [AL-04](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-04) · [AL-10](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-10) |
| 50 | Bounds, optimality and complexity | [PS-05](http://127.0.0.1:4321/projects/tetris-optimizer/#PS-05) · [AL-01](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-01) |
| 51 | Evidence | [Lab](http://127.0.0.1:4321/projects/tetris-optimizer/#practice) · [Defense](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-defense) · [Scope](http://127.0.0.1:4321/projects/tetris-optimizer/#scope) |
| 52 | AI | [AI use](http://127.0.0.1:4321/projects/tetris-optimizer/#ai-guidance) |
| 53 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/tetris-optimizer/#learning-path) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [DS-07 · Pieces, coordinates and connectivity](http://127.0.0.1:4321/projects/tetris-optimizer/#DS-07) | L3 | Keep a valid piece, a disconnected example with the same cell count and a malformed file. Explain which check distinguishes them and show a placement that crosses an edge. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-DS-07) |
| [PG-04 · Aliasing in a two-dimensional grid](http://127.0.0.1:4321/projects/tetris-optimizer/#PG-04) | L3 | Predict the effect of editing one child cell in two copy experiments. Record the parent and sibling grids after the edit and explain each result. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-PG-04) |
| [AL-04 · Recursion and the LIFO call stack](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-04) | L3 | Trace a three-level call and return sequence next to your own small stack. Mark the active choice, the pending alternative and what remains after the base case. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-AL-04) |
| [AL-10 · Backtracking, restoration and pruning](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-10) | L3 search · L4 pruning rationale | Keep a before-and-after state trace, a failed branch followed by a successful sibling and an argument for one safe rejection. Include a test that would catch a bad rejection. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-AL-10) |
| [PS-05 · Feasibility, bounds and optimality](http://127.0.0.1:4321/projects/tetris-optimizer/#PS-05) | L4 | Annotate a known-optimum fixture with both bounds, a legal placement and an informal correctness argument. Include a counterexample to an unsound shortcut. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-PS-05) |
| [AL-01 · Search growth and measured cost](http://127.0.0.1:4321/projects/tetris-optimizer/#AL-01) | L4 analysis · L3 measurements | Show measurements for two input families, including fixtures of similar size with different branching. Explain a time and space trade-off in your implementation. [Prompt](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-AL-01) |

**Transfer** · [Reserve two seats without losing a choice](http://127.0.0.1:4321/projects/tetris-optimizer/#practice). Can you explain a failed branch, justify the smallest size and independently modify one part of your solution without changing the expected results? [Individual defense](http://127.0.0.1:4321/projects/tetris-optimizer/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/tetris-optimizer/#ai-guidance)

**Common checkpoint references** · [CP02 · week 4](http://127.0.0.1:4321/projects/tetris-optimizer/#CP02) · [CP05 · week 10](http://127.0.0.1:4321/projects/tetris-optimizer/#CP05) · [CP06 · week 12](http://127.0.0.1:4321/projects/tetris-optimizer/#CP06) · [CP10 · week 20](http://127.0.0.1:4321/projects/tetris-optimizer/#CP10)

**Open review** · Confirm piece grammar, labeling and the ambiguity of multiple valid minimum squares. [Review the next step](http://127.0.0.1:4321/projects/tetris-optimizer/#next-step)

## P08B · My LS 1

**Draft** · 01Edu Open · NextEra Path B · 6 gross learning days · 5 audit days

Path B continues after Tetris Optimizer. Apply Unix wrappers and path resolution, metadata, permission bits and flags to a controlled directory tree. Compare octal permissions, ACL behavior, inodes, hard and symbolic links, a broken link and cycles. Match the five required flags. Implement a basic sort and recursive DFS. Test listing order and explain costs.

Understand O(n log n) sorting. Advanced sort implementation and strace remain recommendations. Practice queues or synchronization where a gap remains.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 54 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/my-ls-1/#before) |
| 55 | New minimum | [OS-11](http://127.0.0.1:4321/projects/my-ls-1/#OS-11) · [OS-09](http://127.0.0.1:4321/projects/my-ls-1/#OS-09) · [OS-10](http://127.0.0.1:4321/projects/my-ls-1/#OS-10) · [PS-03](http://127.0.0.1:4321/projects/my-ls-1/#PS-03) · [AL-11](http://127.0.0.1:4321/projects/my-ls-1/#AL-11) |
| 56 | Common sorting | [AL-03](http://127.0.0.1:4321/projects/my-ls-1/#AL-03) · [Scope](http://127.0.0.1:4321/projects/my-ls-1/#scope) |
| 57 | Evidence | [TD-01](http://127.0.0.1:4321/projects/my-ls-1/#TD-01) · [Lab](http://127.0.0.1:4321/projects/my-ls-1/#practice) · [Defense](http://127.0.0.1:4321/projects/my-ls-1/#ask-defense) |
| 58 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/my-ls-1/#learning-path) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [OS-11 · Paths and filesystem calls](http://127.0.0.1:4321/projects/my-ls-1/#OS-11) | L2 system calls · L3 wrappers | Use Go filesystem wrappers on a controlled tree. Match two paths to one entry, then record the operation, path and error from an unsuccessful lookup. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-OS-11) |
| [OS-09 · Inodes, metadata and long listings](http://127.0.0.1:4321/projects/my-ls-1/#OS-09) | L3 | Compare a file, a hard link and a symbolic link. Annotate the long listings with the observed identities, link counts, sizes and timestamps. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-OS-09) |
| [OS-10 · Permissions, ACLs and links](http://127.0.0.1:4321/projects/my-ls-1/#OS-10) | L3 mode bits and links · L2 ACLs | Predict a permission string from an octal mode and check a single bit in Go. Demonstrate a dangling link and explain how an ACL mask can qualify group access. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-OS-10) |
| [PS-03 · CLI flags, operands and reference behavior](http://127.0.0.1:4321/projects/my-ls-1/#PS-03) | L3 | Keep a comparison for -l, -R, -a, -r and -t, plus combinations that mix selection, order and recursion. Record any unresolved platform difference. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-PS-03) |
| [AL-03 · Sorting directory entries](http://127.0.0.1:4321/projects/my-ls-1/#AL-03) | L3 basic sort and ordering · L2 O(n log n) | Run your own basic sort on unsorted, reversed and tied fixtures. Compare the results with the required order and explain why a merge-based sort scales differently. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-AL-03) |
| [AL-11 · Recursive traversal and cycles](http://127.0.0.1:4321/projects/my-ls-1/#AL-11) | L2 tree concepts · L3 recursive DFS | Draw the visit and return order for a nested fixture. Demonstrate termination with an ancestor link, a broken link and hidden entries under recursive listing. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-AL-11) |
| [TD-01 · Fixture tests and diagnostics](http://127.0.0.1:4321/projects/my-ls-1/#TD-01) | L3 | Provide unit tests and a repeatable terminal comparison. Reproduce one failed lookup and explain the observed diagnostic from its underlying cause. [Prompt](http://127.0.0.1:4321/projects/my-ls-1/#ask-TD-01) |

**Transfer** · [Three names, one changing directory](http://127.0.0.1:4321/projects/my-ls-1/#practice). Can you diagnose a mismatched listing outside your own team role and independently change the relevant behavior or test? [Individual defense](http://127.0.0.1:4321/projects/my-ls-1/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/my-ls-1/#ai-guidance)

**Common checkpoint references** · [CP04 · week 8](http://127.0.0.1:4321/projects/my-ls-1/#CP04) · [CP05 · week 10](http://127.0.0.1:4321/projects/my-ls-1/#CP05) · [CP07 · week 14](http://127.0.0.1:4321/projects/my-ls-1/#CP07) · [CP08 · week 16](http://127.0.0.1:4321/projects/my-ls-1/#CP08)

**Open review** · Resolve the historical path/filepath discrepancy. Confirm target OS and reference behavior without invoking os/exec inside the submission. [Review the next step](http://127.0.0.1:4321/projects/my-ls-1/#next-step)

## P09 · Lem-in

**Draft** · 01Edu Mandatory · NextEra Common core · 10 gross learning days · 6 audit days

Both paths enter through the common gate. Introduce graph concepts here. Compare representations and reconstruct paths. Show BFS and DFS independently. Analyze adjacency-list costs, capacity, legal turns, route and load choices, state transitions and termination. Compare optima, invalid maps, regressions, counterexamples and measured performance.

Graph algorithms are learned here. Both searches need practical evidence but the final algorithm is open. Advanced flow is recommended. Visualization, concurrency and formal proof remain optional.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 59 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/lem-in/#before) · [Checkpoint links](http://127.0.0.1:4321/projects/lem-in/#checkpoints) |
| 60 | Minimum | [DM-03](http://127.0.0.1:4321/projects/lem-in/#DM-03) · [DS-05](http://127.0.0.1:4321/projects/lem-in/#DS-05) · [AL-05](http://127.0.0.1:4321/projects/lem-in/#AL-05) · [AL-06](http://127.0.0.1:4321/projects/lem-in/#AL-06) · [AL-07](http://127.0.0.1:4321/projects/lem-in/#AL-07) · [AL-09](http://127.0.0.1:4321/projects/lem-in/#AL-09) |
| 61 | Flow, capacity and justification | [AL-09](http://127.0.0.1:4321/projects/lem-in/#AL-09) · [PS-06](http://127.0.0.1:4321/projects/lem-in/#PS-06) · [Scope](http://127.0.0.1:4321/projects/lem-in/#scope) |
| 62 | Simulation | [AL-09](http://127.0.0.1:4321/projects/lem-in/#AL-09) · [Lab](http://127.0.0.1:4321/projects/lem-in/#practice) |
| 63 | Evidence | [PS-06](http://127.0.0.1:4321/projects/lem-in/#PS-06) · [Defense](http://127.0.0.1:4321/projects/lem-in/#ask-defense) |
| 64 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/lem-in/#learning-path) |
| 65 | AI | [AI use](http://127.0.0.1:4321/projects/lem-in/#ai-guidance) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [DM-03 · From map to graph](http://127.0.0.1:4321/projects/lem-in/#DM-03) | L2 concepts · L3 modeling | Draw the graph from a small input and reconcile its degrees with its links. Show an invalid input and an unreachable target. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-DM-03) |
| [DS-05 · Choosing a representation](http://127.0.0.1:4321/projects/lem-in/#DS-05) | L3 adjacency list · L2 matrix and edge list | Show your adjacency list and explain the time and space trade-offs for two different graph shapes. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-DS-05) |
| [AL-05 · Breadth-first search](http://127.0.0.1:4321/projects/lem-in/#AL-05) | L3 apply · L4 analyze | Run BFS on a small cyclic graph, annotate the queue and distances, and justify the cost. A separate exercise can supply this evidence. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-AL-05) |
| [AL-06 · Depth-first search](http://127.0.0.1:4321/projects/lem-in/#AL-06) | L3 apply · L4 analyze | Demonstrate DFS on a graph with a cycle and a dead end. Analyze its stack use and compare reachable sets with BFS. Both searches need practical evidence, even if the final router uses only one or neither. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-AL-06) |
| [AL-07 · Reconstructing a path](http://127.0.0.1:4321/projects/lem-in/#AL-07) | L3 | Show a parent trace, a valid reconstructed path and a no-route case. Compare the path length with a tiny hand-calculated example. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-AL-07) |
| [AL-09 · Capacity, conflicts and scheduling](http://127.0.0.1:4321/projects/lem-in/#AL-09) | L3 apply · L4 compare | Present two competing schedules on one map. Show a turn with contention and explain how occupancy, route length and workload affect the final turn. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-AL-09) |
| [PS-06 · Correctness and performance](http://127.0.0.1:4321/projects/lem-in/#PS-06) | L3 test · L4 analyze | Show unit and integration tests, a known optimum, a failed prediction and a benchmark comparison. Explain the gap between a traversal bound and the cost of the entire run. [Prompt](http://127.0.0.1:4321/projects/lem-in/#ask-PS-06) |

**Transfer** · [Dispatching parcels through a depot](http://127.0.0.1:4321/projects/lem-in/#practice). Can you defend each part of your team’s routing algorithm, show a counterexample to a weaker approach and independently adapt the schedule to a changed constraint? [Individual defense](http://127.0.0.1:4321/projects/lem-in/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/lem-in/#ai-guidance)

**Common checkpoint references** · [CP07 · week 14](http://127.0.0.1:4321/projects/lem-in/#CP07) · [CP08 · week 16](http://127.0.0.1:4321/projects/lem-in/#CP08) · [CP09 · week 18](http://127.0.0.1:4321/projects/lem-in/#CP09) · [CP10 · week 20](http://127.0.0.1:4321/projects/lem-in/#CP10)

**Open review** · Confirm turn semantics and legality fixtures including the single tunnel between endpoints. Check routing quality and individual algorithm defense. [Review the next step](http://127.0.0.1:4321/projects/lem-in/#next-step)

## P10 · Forum

**Draft** · 01Edu Mandatory · NextEra Common core · 20 gross learning days · 7 audit days

Review the chosen route and shared-state bridge. Model SQLite data, then work through transactions, Go integration, account and session boundaries, features, SSR and delivery. Demonstrate ERD and keys, 1NF, query results, rollback, execution plans, parameter binding, expiry, access control, hashing, injection, XSS and CSRF protections. Test PRG, permissions, concurrency and container persistence. Defend an unfamiliar change.

Understand 2NF, 3NF, subqueries, ACID, migrations and indexing. Session restart persistence, deeper index internals, HTTPS delivery and rate limits are recommended unless stronger subject rules apply. No extra capstone.

### Master §4 review

| Row | Requirement in source order | Draft locations |
|---|---|---|
| 66 | Prerequisites | [Prerequisites](http://127.0.0.1:4321/projects/forum/#before) |
| 67 | Database | [DB-02](http://127.0.0.1:4321/projects/forum/#DB-02) · [DB-06](http://127.0.0.1:4321/projects/forum/#DB-06) · [DB-04](http://127.0.0.1:4321/projects/forum/#DB-04) · [DB-08](http://127.0.0.1:4321/projects/forum/#DB-08) · [DB-09](http://127.0.0.1:4321/projects/forum/#DB-09) |
| 68 | Go database | [DB-11](http://127.0.0.1:4321/projects/forum/#DB-11) · [TD-07](http://127.0.0.1:4321/projects/forum/#TD-07) |
| 69 | Identity, authorization and sessions | [BE-07](http://127.0.0.1:4321/projects/forum/#BE-07) · [BE-08](http://127.0.0.1:4321/projects/forum/#BE-08) · [Sources](http://127.0.0.1:4321/projects/forum/#official) |
| 70 | Baseline web security | [BE-07](http://127.0.0.1:4321/projects/forum/#BE-07) · [BE-08](http://127.0.0.1:4321/projects/forum/#BE-08) · [BE-06](http://127.0.0.1:4321/projects/forum/#BE-06) · [FE-06](http://127.0.0.1:4321/projects/forum/#FE-06) · [Scope](http://127.0.0.1:4321/projects/forum/#scope) |
| 71 | Architecture | [BE-06](http://127.0.0.1:4321/projects/forum/#BE-06) · [DB-11](http://127.0.0.1:4321/projects/forum/#DB-11) |
| 72 | Frontend | [FE-06](http://127.0.0.1:4321/projects/forum/#FE-06) |
| 73 | Delivery | [SD-05](http://127.0.0.1:4321/projects/forum/#SD-05) |
| 74 | Evidence | [TD-07](http://127.0.0.1:4321/projects/forum/#TD-07) · [Lab](http://127.0.0.1:4321/projects/forum/#practice) · [AI use](http://127.0.0.1:4321/projects/forum/#ai-guidance) · [Defense](http://127.0.0.1:4321/projects/forum/#ask-defense) |
| 75 | Learning flow | [Proposed days](http://127.0.0.1:4321/projects/forum/#learning-path) |
| 76 | Out of scope | [Scope](http://127.0.0.1:4321/projects/forum/#scope) |

### Minimum knowledge and individual evidence

| Group and topic | Target | Practical evidence |
|---|---|---|
| [DB-02 · Model the relationships](http://127.0.0.1:4321/projects/forum/#DB-02) | L3 ERD and 1NF · L2 2NF and 3NF | Present your ERD and a small set of example rows. Justify a many-to-many mapping and identify a dependency that could lead to inconsistent updates. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-02) |
| [DB-06 · Schema and integrity](http://127.0.0.1:4321/projects/forum/#DB-06) | L3 constraints · L2 migrations | Create the schema from scratch. Demonstrate a rejected duplicate or missing reference and verify that reopening the database preserves existing records. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-06) |
| [DB-04 · Queries and filters](http://127.0.0.1:4321/projects/forum/#DB-04) | L3 SQL practice · L2 subqueries | Show SQL and expected results for two users with overlapping categories. Demonstrate CRUD separately if the application has no reason to expose every operation. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-04) |
| [DB-11 · Go and database resources](http://127.0.0.1:4321/projects/forum/#DB-11) | L3 | Show a parameterized query and write. Exercise an empty result, a value containing punctuation and an interrupted or failed operation. Identify who releases each resource. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-11) |
| [DB-08 · Transactions and rollback](http://127.0.0.1:4321/projects/forum/#DB-08) | L2 ACID · L3 transaction and rollback | Compare committed rows with the state after a forced failure between writes. Show the HTTP result and verify the invariant independently in the database. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-08) |
| [DB-09 · Index and query plan experiment](http://127.0.0.1:4321/projects/forum/#DB-09) | L2 trade-offs · L3 experiment | Present both plans, the data size and a reason to keep or remove the index. A changed plan alone does not establish a speed improvement. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-DB-09) |
| [BE-07 · Identity and permissions](http://127.0.0.1:4321/projects/forum/#BE-07) | L3 | Demonstrate registration and sign-in with safe password storage. Verify allowed and denied actions for a visitor and two accounts, including each account’s personal filter. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-BE-07) |
| [BE-08 · Server-side sessions](http://127.0.0.1:4321/projects/forum/#BE-08) | L3 | Using disposable accounts and separate browser contexts, demonstrate the session policy, expiry and logout. Show the denied request after invalidation without revealing token values. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-BE-08) |
| [BE-06 · Business rules and server validation](http://127.0.0.1:4321/projects/forum/#BE-06) | L3 rules · middleware concepts | Trace a valid and rejected operation from form to database. Demonstrate unit tests for the rule and an HTTP test that checks both response and stored state. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-BE-06) |
| [FE-06 · Safe server-rendered forms](http://127.0.0.1:4321/projects/forum/#FE-06) | L3 | Show the HTTP sequence, safe display of text containing markup characters and rejection of a request missing required CSRF protection. Record an outside user’s experience. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-FE-06) |
| [TD-07 · Concurrent requests and failures](http://127.0.0.1:4321/projects/forum/#TD-07) | L3 shared state and tests · L1–L2 cancellation | Show concurrent requests from distinct test users, a race-detector run and a separate check for lost updates or invalid final state. Explain any untested cases. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-TD-07) |
| [SD-05 · Reproducible delivery and persistence](http://127.0.0.1:4321/projects/forum/#SD-05) | L3 | Show a fresh documented run and the same stored record after a container restart. Explain the expected behavior when a replacement container reuses storage. [Prompt](http://127.0.0.1:4321/projects/forum/#ask-SD-05) |

**Transfer** · [The last workshop place](http://127.0.0.1:4321/projects/forum/#practice). Can you explain the complete app, including security and failure behavior, then change and test an unfamiliar feature without help? [Individual defense](http://127.0.0.1:4321/projects/forum/#ask-defense) · [AI verification](http://127.0.0.1:4321/projects/forum/#ai-guidance)

**Common checkpoint references** · [CP11 · week 22](http://127.0.0.1:4321/projects/forum/#CP11) · [CP12 · week 24](http://127.0.0.1:4321/projects/forum/#CP12)

**Open review** · Reconcile single-active sessions, package and password requirements. Review SQLite persistence, the security tests and each student’s individual transfer evidence. [Review the next step](http://127.0.0.1:4321/projects/forum/#next-step)
