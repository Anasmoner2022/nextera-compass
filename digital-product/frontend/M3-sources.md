# M3 · Source, conflict and resource register

23 December 2026 · All 11 guides are Draft. Publication remains blocked.

## Authority and method

- The owner’s approved Master Specification §§1–4, 6.2, 7 and 9.2–9.3 and Implementation Plan M3 govern the educational review. The local [inventory](../../src/content/inventory.json) and [group scopes](../../src/content/guide-groups.json) retain the approved identities and targets. See the [requirement review](M3-traceability.md) for individual project mappings.
- The handoff contains the core educational specifications and group catalog within the Master. No separate approved individual export was available. Historical v03 material is comparison evidence only. Its labels do not grant approval. None of the 676 reported historical individual records has been reconstructed here.
- Each linked 01Edu subject and audit was read independently on the public master branch. These 22 references are mutable. All campus revisions, restrictions, local differences and reviewer decisions are unconfirmed. No campus-only materials or portal records were used. The highlights below guide review. Consult the full applicable texts before submission.
- Resource review covers 123 assignments, including 109 Essential and 14 Recommended, across 114 distinct URLs and 90 documents. Section names and their fit were checked during drafting. HTTP checks and HTML anchor checks covered 102 assignments with fragments. The other 21 identify sections, examples or pages in the text. A check establishes public access at review time. It cannot guarantee ongoing access or establish teaching quality.
- Linux manual pages intermittently timed out on repeat requests. All seven opened on review. The Princeton analysis reading was checked directly after the web reader could not open it. Microsoft Learn and Docker redirects were followed and the current destination links checked. Recheck mutable pages, imported packages and versions before release.
- **Every resource below** has an access check dated 23 December 2026, pending editorial review and an unknown study duration. No trial data supports per-resource estimates. Links on the group IDs lead to the actual assignments including the rationale, expected evidence and publisher. The [editorial backlog](editorial-backlog.md) tracks release gates.

## Review decisions

Never upgrade an optional recommendation to a requirement based on a resource. Use only the assigned section. Examples in other languages or involving a web client illustrate a concept. Phase 1 student work excludes JavaScript. No direct link or historical audit status establishes campus applicability. Where a conflict remains, the academic owner must confirm the applicable documents and record the decision.

## P01 · Go Reloaded

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/go-reloaded/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/go-reloaded/README.md) · Use Go standard packages to transform an input file into an output file. Account for hexadecimal and binary conversions, case changes with counts, punctuation groups, quotes and articles.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/go-reloaded/audit/README.md) · Check the command arguments and combinations of edits, including edits near boundaries.
- **NextEra distinction or unresolved conflict** · NextEra adds independent sequence practice, testing and an explanation of rule order. Confirm ambiguous inputs with your campus.
- **Campus confirmation** · Standard Go packages. Treat source and destination as separate arguments. Campus interpretation of edge cases is still open.
- **Publication blocker** · Check ambiguity when counts, punctuation, articles and quotes overlap. Confirm handling of malformed conversions with the campus.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [PG-08](http://127.0.0.1:4321/projects/go-reloaded/#go-args) | Essential · L3 | Go · [os](https://pkg.go.dev/os#Args) | Args |
| [PG-08](http://127.0.0.1:4321/projects/go-reloaded/#go-read) | Essential · L3 | Go · [os](https://pkg.go.dev/os#ReadFile) | ReadFile |
| [PG-08](http://127.0.0.1:4321/projects/go-reloaded/#go-write) | Essential · L3 | Go · [os](https://pkg.go.dev/os#WriteFile) | WriteFile |
| [PG-08](http://127.0.0.1:4321/projects/go-reloaded/#go-errors) | Essential · L3 | Go · [Effective Go](https://go.dev/doc/effective_go#errors) | Errors · opening discussion of PathError |
| [OS-03](http://127.0.0.1:4321/projects/go-reloaded/#os-memory) | Essential · L2 | Operating Systems: Three Easy Pieces · [Introduction to Operating Systems](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf) | §2.2 Virtualizing Memory and §2.4 Persistence · opening paragraphs only |
| [OS-03](http://127.0.0.1:4321/projects/go-reloaded/#go-storage) | Essential · L1–L2 | Go · [Frequently Asked Questions](https://go.dev/doc/faq#stack_or_heap) | Pointers and Allocation · heap or stack question |
| [PG-03](http://127.0.0.1:4321/projects/go-reloaded/#go-text) | Essential · L3 | Go · [Strings, bytes, runes and characters in Go](https://go.dev/blog/strings#utf-8-and-string-literals) | UTF-8 and string literals through Range loops |
| [DM-06](http://127.0.0.1:4321/projects/go-reloaded/#go-base) | Essential · L3 | Go · [strconv](https://pkg.go.dev/strconv#ParseInt) | ParseInt · base, bit size and errors |
| [PG-02](http://127.0.0.1:4321/projects/go-reloaded/#go-fields) | Essential · L3 | Go · [strings](https://pkg.go.dev/strings#Fields) | Fields · behavior on runs of whitespace |
| [PG-02](http://127.0.0.1:4321/projects/go-reloaded/#go-results) | Essential · L3 | Go · [Effective Go](https://go.dev/doc/effective_go#multiple-returns) | Functions · Multiple return values |
| [TD-01](http://127.0.0.1:4321/projects/go-reloaded/#go-test) | Essential · L3 | Go · [Add a test](https://go.dev/doc/tutorial/add-a-test) | The two test functions and the go test run |
| [OS-03 · TD-01](http://127.0.0.1:4321/projects/go-reloaded/#slice-alias) | Recommended · L3 · use if a gap remains | Go · [Go Slices: usage and internals](https://go.dev/blog/slices-intro#slice-internals) | Slice internals and Growing slices |

## P02 · ASCII Art

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/ascii-art/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/README.md) · Render an argument using the supplied, unchanged banner files. Inspect eight rows per glyph and the blank separators.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/audit/README.md) · Check standard packages, output alignment, spaces and newline behavior.
- **NextEra distinction or unresolved conflict** · NextEra requires a map exercise, hashing explanation and reusable boundary even if your rendering strategy differs.
- **Campus confirmation** · Confirm the assigned banner data and reference output before evaluating whitespace. Keep optional family features independent.
- **Publication blocker** · Confirm supplied banner revisions, permitted input and exact newline cases.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [PG-03](http://127.0.0.1:4321/projects/ascii-art/#go-split) | Essential · L3 | Go · [strings](https://pkg.go.dev/strings#Split) | Split · separators and empty strings |
| [PG-03](http://127.0.0.1:4321/projects/ascii-art/#go-fields) | Recommended · L3 | Go · [strings](https://pkg.go.dev/strings#Fields) | Fields · behavior on runs of whitespace |
| [PG-05](http://127.0.0.1:4321/projects/ascii-art/#go-methods) | Essential · L3 | Go · [Effective Go](https://go.dev/doc/effective_go#methods) | Methods · opening example and Pointers vs. Values |
| [PG-05](http://127.0.0.1:4321/projects/ascii-art/#go-contract) | Essential · L2 and library use | Go · [Effective Go](https://go.dev/doc/effective_go#interfaces) | Interfaces and other types · Interfaces |
| [DS-02](http://127.0.0.1:4321/projects/ascii-art/#go-map) | Essential · L3 | Go · [Go maps in action](https://go.dev/blog/maps#working-with-maps) | Working with maps and Iteration order |
| [DS-02](http://127.0.0.1:4321/projects/ascii-art/#hash-model) | Essential · L2 | Pat Morin · [Open Data Structures](https://opendatastructures.org/ods-java/5_1_ChainedHashTable_Hashin.html) | §5.1 ChainedHashTable: Hashing with Chaining · opening model and Figure 5.1 only |
| [SA-01](http://127.0.0.1:4321/projects/ascii-art/#go-join) | Essential · L3 | Go · [strings](https://pkg.go.dev/strings#Join) | Join · separator placement and example |
| [SA-01](http://127.0.0.1:4321/projects/ascii-art/#go-rows) | Recommended · L3 · represent rows | Go · [Effective Go](https://go.dev/doc/effective_go#two_dimensional_slices) | Data · Two-dimensional slices |
| [SA-02](http://127.0.0.1:4321/projects/ascii-art/#go-results) | Essential · L3 | Go · [Effective Go](https://go.dev/doc/effective_go#multiple-returns) | Functions · Multiple return values |
| [TD-01](http://127.0.0.1:4321/projects/ascii-art/#go-test) | Essential · L3 | Go · [Add a test](https://go.dev/doc/tutorial/add-a-test) | Both test functions and the failing test run |

## P03 · ASCII Art Web

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-web/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/README.md) · Use standard Go packages, HTML files in the root templates directory, GET / and POST /ascii-art. Offer the standard, shadow and thinkertoy banners.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/audit/README.md) · Check 200, 400, 404 and 500 responses. Document authors, usage, purpose and the algorithm in the README.
- **NextEra distinction or unresolved conflict** · NextEra adds network explanations, HTTP tests and browser diagnostics. Keep the renderer reusable.
- **Campus confirmation** · Confirm the text control, banner choice, submit action, visible result, code mapping, root templates and permitted standard Go imports.
- **Publication blocker** · Validate the DevTools capture and HTTP test evidence with a reviewer. Confirm campus routes, banners and status rules.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [NW-01](http://127.0.0.1:4321/projects/ascii-art-web/#uri-authority) | Essential · L2 | MDN · [URI authority](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Authority#syntax) | Syntax · host and port |
| [NW-02](http://127.0.0.1:4321/projects/ascii-art-web/#tcp-handshake) | Essential · L2 | MDN · [TCP handshake](https://developer.mozilla.org/en-US/docs/Glossary/TCP_handshake) | The three steps that establish a connection |
| [NW-04](http://127.0.0.1:4321/projects/ascii-art-web/#http-messages) | Essential · L2 | MDN · [HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages#anatomy_of_an_http_message) | Anatomy of an HTTP message through HTTP responses |
| [NW-02 · NW-04](http://127.0.0.1:4321/projects/ascii-art-web/#http-flow) | Recommended · L2 | MDN · [Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview#http_flow) | HTTP flow |
| [BE-01](http://127.0.0.1:4321/projects/ascii-art-web/#go-server) | Essential · L3 | Go · [net/http](https://pkg.go.dev/net/http#hdr-Servers) | Servers |
| [BE-01 · WS-02](http://127.0.0.1:4321/projects/ascii-art-web/#go-form) | Essential · L3 | Go · [net/http](https://pkg.go.dev/net/http#Request.ParseForm) | Request.ParseForm |
| [WS-02](http://127.0.0.1:4321/projects/ascii-art-web/#go-escaping) | Essential · L3 | Go · [html/template](https://pkg.go.dev/html/template#hdr-Contexts) | Contexts · introductory example |
| [TD-03](http://127.0.0.1:4321/projects/ascii-art-web/#go-recorder) | Essential · L3 | Go · [net/http/httptest](https://pkg.go.dev/net/http/httptest#example-ResponseRecorder) | ResponseRecorder · example |
| [TD-03](http://127.0.0.1:4321/projects/ascii-art-web/#network-tools) | Recommended · L3 | Chrome DevTools · [Inspect network activity](https://developer.chrome.com/docs/devtools/network#details) | Inspect a resource's details |

## P04 · ASCII Art Web Stylize

**01Edu Optional** · **NextEra Progression-required (official optional)** · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-web-stylize/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/stylize/README.md) · Keep the web project working. Use CSS to make it consistent, readable and responsive, with feedback for interactions.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/stylize/audit/README.md) · Check resizing, readability, contrast and the underlying Go application.
- **NextEra distinction or unresolved conflict** · 01Edu lists this as Optional. NextEra requires it on both paths, including Flexbox and a usability test with someone outside the team.
- **Campus confirmation** · Keep the base web rules and standard Go package restriction. Test legibility across colors and widths.
- **Publication blocker** · Validate the external-user task and readable interface expectations without adding an enhanced accessibility audit.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [FE-01](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#html-structure) | Essential · L3 | MDN Web Docs · [Structuring documents](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents#html_for_structuring_content) | HTML for structuring content and HTML layout elements in more detail |
| [FE-02](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#css-cascade) | Essential · L3 | MDN Web Docs · [Handling conflicts](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts#understanding_the_cascade) | Understanding the cascade · specificity and source order |
| [FE-02](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#css-box) | Essential · L3 | MDN Web Docs · [The box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model#what_is_the_css_box_model) | What is the CSS box model? · standard and alternative models and DevTools inspection |
| [FE-03](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#css-flex) | Essential · L3 | MDN Web Docs · [Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox#the_flex_model) | The flex model through Wrapping |
| [FE-03](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#css-queries) | Essential · L3 | MDN Web Docs · [Media query fundamentals](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Media_queries#how_to_choose_breakpoints) | How to choose breakpoints and Mobile-first responsive design |
| [FE-03](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#css-grid) | Recommended · Optional · compare layouts | MDN Web Docs · [CSS grid layout](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids#what_is_grid_layout) | What is grid layout? |
| [FE-04](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#browser-render) | Essential · L2 | MDN Web Docs · [Populating the page: how browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work#parsing) | Parsing and Render · DOM, CSSOM, style, layout and paint only |
| [FE-07](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#ux-test) | Essential · L3 | GOV.UK Service Manual · [Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing#steps-to-follow) | Steps to follow · Design the tasks and Run a session |
| [FE-07](http://127.0.0.1:4321/projects/ascii-art-web-stylize/#form-http) | Recommended · L2 HTTP · L3 form review | MDN Web Docs · [Sending form data](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data#on_the_client_side_defining_how_to_send_the_data) | On the client side: defining how to send the data · action and method |

## P05 · ASCII Art Web Dockerize

**01Edu Optional** · **NextEra Progression-required (official optional)** · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/dockerize/README.md) · Containerize the existing Go application. Supply a Dockerfile and identify the resulting image and container. Apply Docker metadata and account for unused objects.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/dockerize/audit/README.md) · Check the build, startup, application behavior and metadata such as labels.
- **NextEra distinction or unresolved conflict** · 01Edu lists this as Optional. NextEra requires it on both paths. Test a bind mount and a volume separately. The web app need not use a volume.
- **Campus confirmation** · Preserve the base web rules and standard Go package restriction. Check Dockerfile practices, the image, the container and labels. Review cleanup safely in an isolated environment.
- **Publication blocker** · Confirm metadata and cleanup expectations, the allowed build environment and the clean-run evidence.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [OS-01](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#os-runtime) | Essential · L2 | Operating Systems: Three Easy Pieces · [Introduction to Operating Systems](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf) | §§2.1–2.2 · CPU and memory virtualization, then page 13 on user and kernel mode |
| [OS-01](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#go-routines) | Essential · L2 | Go · [Effective Go](https://go.dev/doc/effective_go#goroutines) | Concurrency · Goroutines, opening paragraphs |
| [OS-12](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-vm) | Essential · L2 | Docker · [What is a container?](https://docs.docker.com/learn/content/what-is-a-container/#containers-versus-virtual-machines) | Containers versus virtual machines |
| [OS-12](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-kernel) | Essential · L2 | Docker · [Docker Engine security](https://docs.docker.com/engine/security/#kernel-namespaces) | Kernel namespaces and Control groups only |
| [SD-01](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-image) | Essential · L2 and local run | Docker · [What is a container?](https://docs.docker.com/learn/content/what-is-a-container/#what-a-container-is) | What a container is and What an image is |
| [SD-01 · SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-layers) | Essential · L2 and build observation | Docker · [How image layers and the build cache work](https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/#step-2-look-at-the-layers) | Steps 2 and 3 · inspect layers and observe cache behavior |
| [SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-file) | Essential · L3 | Docker · [Dockerfile overview](https://docs.docker.com/build/concepts/dockerfile/#dockerfile) | Dockerfile · instructions and syntax |
| [SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-context) | Essential · L3 | Docker · [Build context](https://docs.docker.com/build/concepts/context/#what-is-a-build-context) | What is a build context? and .dockerignore files |
| [SD-02](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-multistage) | Recommended · Optional · explain stage boundaries | Docker · [Multi-stage builds](https://docs.docker.com/build/building/multi-stage/#use-multi-stage-builds) | Use multi-stage builds |
| [NW-09](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-ports) | Essential · L3 | Docker · [Port publishing and mapping](https://docs.docker.com/engine/network/port-publishing/#publishing-ports) | Publishing ports · host addresses and local-only publication |
| [NW-09](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-bridge) | Essential · L2 | Docker · [Bridge network driver](https://docs.docker.com/engine/network/drivers/bridge/#differences-between-user-defined-bridges-and-the-default-bridge) | Differences between user-defined bridges and the default bridge |
| [SD-05](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-storage) | Essential · L2 and practical experiment | Docker · [Keep data with volumes and bind mounts](https://docs.docker.com/learn/content/keep-data-with-volumes-and-bind-mounts/#step-1-watch-the-data-disappear) | Steps 1–3 and 5 · writable layer, volume, bind mount and choice |
| [SD-06](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-env) | Essential · L3 | Docker · [Running containers](https://docs.docker.com/engine/containers/run/#environment-variables) | Overriding image defaults · Environment variables |
| [SD-06](http://127.0.0.1:4321/projects/ascii-art-web-dockerize/#docker-exit) | Essential · L3 | Docker · [Running containers](https://docs.docker.com/engine/containers/run/#exit-status) | Exit status |

## P06 · Groupie Tracker

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/groupie-tracker/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/README.md) · Use the artists, locations, dates and relations API data in a Go web application. Provide a client action that causes a request to the server.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/audit/README.md) · Check data presentation, an event such as form submission, and errors in the Go server.
- **NextEra distinction or unresolved conflict** · Confirm which interaction the campus accepts. Use server-rendered forms without JavaScript. Escalate a conflicting requirement before publication. Caching, concurrency and Docker are recommended.
- **Campus confirmation** · Standard Go backend packages. The public reference describes a client-driven request. Confirm form submission against the local subject and audit. The JavaScript prohibition remains in force.
- **Publication blocker** · Resolve campus event expectations against the no-JavaScript rule and recheck the live API contract before use.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [NW-05 · TD-05](http://127.0.0.1:4321/projects/groupie-tracker/#client-do) | Essential · L3 | Go · [net/http](https://pkg.go.dev/net/http#Client.Do) | Client.Timeout and Client.Do · status, errors and response body |
| [BE-04 · PG-09](http://127.0.0.1:4321/projects/groupie-tracker/#json-codec) | Essential · L3 | Go · [encoding/json](https://pkg.go.dev/encoding/json#Decoder.Decode) | Decoder.Decode and Encoder.Encode |
| [PG-09](http://127.0.0.1:4321/projects/groupie-tracker/#io-contract) | Essential · L2 contract · L3 use | Go · [io](https://pkg.go.dev/io#Reader) | Reader.Read and Writer.Write |
| [BE-05](http://127.0.0.1:4321/projects/groupie-tracker/#map-lookup) | Essential · L3 | Go Blog · [Go maps in action](https://go.dev/blog/maps#working-with-maps) | Working with maps |
| [SA-03](http://127.0.0.1:4321/projects/groupie-tracker/#safe-templates) | Essential · L3 | Go · [html/template](https://pkg.go.dev/html/template#hdr-Security_Model) | Security Model |
| [SA-05](http://127.0.0.1:4321/projects/groupie-tracker/#http-freshness) | Essential · L2 | IETF · [RFC 9111 · HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2) | §4.2 Freshness · opening definitions before §4.2.1 |
| [TD-05](http://127.0.0.1:4321/projects/groupie-tracker/#test-server) | Essential · L3 | Go · [net/http/httptest](https://pkg.go.dev/net/http/httptest#NewServer) | NewServer and its example |
| [SA-05](http://127.0.0.1:4321/projects/groupie-tracker/#map-concurrency) | Recommended · L2 | Go Blog · [Go maps in action](https://go.dev/blog/maps#concurrency) | Concurrency |

## P07A · Net-cat

**01Edu Open** · **NextEra Path A** · [Draft guide](http://127.0.0.1:4321/projects/net-cat/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/net-cat/README.md) · Build a TCP chat with names, timestamps, history and join or leave notices. Use goroutines with channels or mutexes. Skip empty messages. The public version specifies up to ten connections and default port 8989.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/net-cat/audit/README.md) · Check default and supplied ports, arguments, simultaneous clients, disconnects and the package list.
- **NextEra distinction or unresolved conflict** · Confirm the campus limit and allowed imports. NextEra requires separate mutex and channel experiments. Choose the coordination strategy for the chat.
- **Campus confirmation** · Recheck allowed packages and the connection limit against the campus version. Keep the subject’s in-project coordination rule separate from the two NextEra experiments.
- **Publication blocker** · Confirm the connection cap, port behavior, import list and channel or mutex rule. Check failure evidence across multiple clients.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [NW-06](http://127.0.0.1:4321/projects/net-cat/#tcp-listener) | Essential · L3 | Go · [net](https://pkg.go.dev/net#Listener) | Listener · Accept, Close and Addr |
| [NW-07](http://127.0.0.1:4321/projects/net-cat/#line-framing) | Essential · L3 | Go · [bufio](https://pkg.go.dev/bufio#Reader.ReadString) | Reader.ReadString · delimiter and error behavior |
| [OS-02](http://127.0.0.1:4321/projects/net-cat/#go-scheduling) | Essential · L2 | Go · [Frequently Asked Questions](https://go.dev/doc/faq#goroutines) | Why goroutines instead of threads? |
| [OS-08](http://127.0.0.1:4321/projects/net-cat/#go-mutex) | Essential · L3 | Go · [sync](https://pkg.go.dev/sync#Mutex) | Mutex · Lock and Unlock |
| [OS-08](http://127.0.0.1:4321/projects/net-cat/#go-channels) | Essential · L3 | Go · [Effective Go](https://go.dev/doc/effective_go#channels) | Concurrency · Channels |
| [AL-12](http://127.0.0.1:4321/projects/net-cat/#client-map) | Essential · L3 | Go · [Go maps in action](https://go.dev/blog/maps#working-with-maps) | Working with maps and Concurrency |
| [AL-12](http://127.0.0.1:4321/projects/net-cat/#fifo-queue) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/queue.html) | queue · Definition and Formal Definition |
| [NW-10](http://127.0.0.1:4321/projects/net-cat/#socket-states) | Essential · L3 | iproute2 via man7.org · [ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html#OPTIONS) | OPTIONS · listening, all, numeric, processes and TCP |
| [TD-07](http://127.0.0.1:4321/projects/net-cat/#go-race) | Essential · L3 | Go · [Data Race Detector](https://go.dev/doc/articles/race_detector#Usage) | Usage, Report Format and How To Use |

## P07B · Tetris Optimizer

**01Edu Open** · **NextEra Path B** · [Draft guide](http://127.0.0.1:4321/projects/tetris-optimizer/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/tetris-optimizer/README.md) · Read a single file, validate the pieces and find the smallest square. Label pieces with uppercase letters in input order. Report malformed input with ERROR.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/tetris-optimizer/audit/README.md) · Compare valid and invalid fixtures, output and minimum square size. Check the standard package rule.
- **NextEra distinction or unresolved conflict** · NextEra adds independent restoration and pruning experiments and analysis of bounds. A formal proof is outside the minimum.
- **Campus confirmation** · The public version requires at least one piece and standard Go packages. Check ambiguous valid arrangements by legality and minimal size.
- **Publication blocker** · Confirm piece grammar, labeling and the ambiguity of multiple valid minimum squares.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [DS-07](http://127.0.0.1:4321/projects/tetris-optimizer/#cell-connectivity) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/connectedGraph.html) | connected graph · Definition |
| [PG-04](http://127.0.0.1:4321/projects/tetris-optimizer/#slice-internals) | Essential · L3 | Go · [Go Slices: usage and internals](https://go.dev/blog/slices-intro#slice-internals) | Slice internals and Growing slices (the copy and append functions) |
| [AL-04](http://127.0.0.1:4321/projects/tetris-optimizer/#recursive-cases) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/recursion.html) | recursion · Definition and Note |
| [AL-04](http://127.0.0.1:4321/projects/tetris-optimizer/#lifo-stack) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/stack.html) | stack · Definition and Formal Definition |
| [AL-10](http://127.0.0.1:4321/projects/tetris-optimizer/#choice-tree) | Essential · L3 | Stanford University · [CS106B Backtracking 1](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1206/lectures/backtracking1/) | Slide 5 · Tracing down and back. Slide 6 · Choose-explore-unchoose |
| [AL-10](http://127.0.0.1:4321/projects/tetris-optimizer/#bound-example) | Recommended · L4 reasoning only | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/branchNbound.html) | branch and bound · Note · shortest route example |
| [PS-05](http://127.0.0.1:4321/projects/tetris-optimizer/#optimization-goal) | Essential · L4 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/optimization.html) | optimization problem · Definition and Note |
| [AL-01](http://127.0.0.1:4321/projects/tetris-optimizer/#search-measurements) | Essential · L3 | Go · [testing](https://pkg.go.dev/testing#hdr-Benchmarks) | Benchmarks · use the form supported by your Go version |
| [AL-01](http://127.0.0.1:4321/projects/tetris-optimizer/#growth-model) | Essential · L4 | Princeton University · [Analysis of Algorithms](https://algs4.cs.princeton.edu/14analysis/) | 1.4 · Mathematical models and Memory usage |

## P08B · My LS 1

**01Edu Open** · **NextEra Path B** · [Draft guide](http://127.0.0.1:4321/projects/my-ls-1/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/my-ls-1/README.md) · Match the required Unix listing behavior and order for -l, -R, -a, -r and -t, including long format.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/my-ls-1/audit/README.md) · Compare controlled listings and flag combinations with ls. The public audit excludes os/exec.
- **NextEra distinction or unresolved conflict** · The historical package guidance and public list differ on path/filepath. Leave it out pending campus confirmation. Run reference comparisons outside the submission.
- **Campus confirmation** · The public folder is my-ls. Retain the approved P08B identity. Check the campus package list and target Unix environment separately.
- **Publication blocker** · Resolve the historical path/filepath discrepancy. Confirm target OS and reference behavior without invoking os/exec inside the submission.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [OS-11](http://127.0.0.1:4321/projects/my-ls-1/#unix-paths) | Essential · L2 | Linux manual pages via man7.org · [path_resolution(7)](https://man7.org/linux/man-pages/man7/path_resolution.7.html#DESCRIPTION) | DESCRIPTION · Steps 1–3, from the starting directory to the final entry |
| [OS-11 · OS-10](http://127.0.0.1:4321/projects/my-ls-1/#go-metadata) | Essential · L3 | Go · [os](https://pkg.go.dev/os#Lstat) | Lstat and Stat |
| [OS-09 · OS-10](http://127.0.0.1:4321/projects/my-ls-1/#unix-inode) | Essential · L3 | Linux manual pages via man7.org · [inode(7)](https://man7.org/linux/man-pages/man7/inode.7.html#DESCRIPTION) | DESCRIPTION · inode fields and The file type and mode |
| [OS-09 · AL-11](http://127.0.0.1:4321/projects/my-ls-1/#link-kinds) | Essential · L3 | Linux manual pages via man7.org · [symlink(7)](https://man7.org/linux/man-pages/man7/symlink.7.html#DESCRIPTION) | DESCRIPTION · opening comparison of hard and symbolic links |
| [OS-10](http://127.0.0.1:4321/projects/my-ls-1/#acl-mask) | Essential · L2 | Linux manual pages via man7.org · [acl(5)](https://man7.org/linux/man-pages/man5/acl.5.html#CORRESPONDENCE_BETWEEN_ACL_ENTRIES_AND_FILE_PERMISSION_BITS) | Correspondence between ACL entries and file permission bits |
| [PS-03](http://127.0.0.1:4321/projects/my-ls-1/#ls-options) | Essential · L3 | GNU Coreutils via man7.org · [ls(1)](https://man7.org/linux/man-pages/man1/ls.1.html#DESCRIPTION) | DESCRIPTION · -a, -l, -r, -R and -t |
| [AL-03](http://127.0.0.1:4321/projects/my-ls-1/#entry-sort) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/insertionSort.html) | insertion sort · Definition and Note |
| [AL-03](http://127.0.0.1:4321/projects/my-ls-1/#merge-growth) | Essential · L2 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/mergesort.html) | merge sort · Definition and running time |
| [AL-11](http://127.0.0.1:4321/projects/my-ls-1/#directory-dfs) | Essential · L3 | NIST · [Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/depthfirst.html) | depth-first search · Definition and Note |
| [TD-01](http://127.0.0.1:4321/projects/my-ls-1/#listing-tests) | Essential · L3 | Go · [testing](https://pkg.go.dev/testing#hdr-Subtests_and_Sub_benchmarks) | Subtests and Sub-benchmarks · T.Run |
| [TD-01](http://127.0.0.1:4321/projects/my-ls-1/#syscall-trace) | Recommended · L3 optional | strace via man7.org · [strace(1)](https://man7.org/linux/man-pages/man1/strace.1.html#DESCRIPTION) | DESCRIPTION · system calls, arguments and return values |

## P09 · Lem-in

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/lem-in/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/lem-in/README.md) · Read a farm from a file and move all ants in as few turns as possible. Echo the input, then list moved ants per turn. Respect room capacity except at start and end. Use each tunnel at most once per turn.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/lem-in/audit/README.md) · Check invalid farms, legal links, room conflicts and at most one move per ant per turn. Verify the standard package rules.
- **NextEra distinction or unresolved conflict** · NextEra requires both BFS and DFS demonstrations. The final routing algorithm remains your choice. Learn graphs during Lem-in.
- **Campus confirmation** · Review start and end exceptions, room and tunnel capacities, format and route quality as independent checks. A direct start-to-end edge still has a per-turn limit.
- **Publication blocker** · Confirm turn semantics and legality fixtures including the single tunnel between endpoints. Check routing quality and individual algorithm defense.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [DM-03](http://127.0.0.1:4321/projects/lem-in/#graph-terms) | Essential · L2 terms · L3 model | Oscar Levin · [Discrete Mathematics · An Open Introduction, 3rd edition](https://discrete.openmathbooks.org/dmoi3/sec_gt-intro.html) | §4.1 Definitions · Graph Definition, Handshake Lemma 4.1.5 and Graph Theory Definitions |
| [DS-05](http://127.0.0.1:4321/projects/lem-in/#graph-storage) | Essential · L3 list · L2 alternatives | Princeton University · [Algorithms, 4th edition · Undirected Graphs](https://algs4.cs.princeton.edu/41graph/) | §4.1 Graph representation |
| [AL-05](http://127.0.0.1:4321/projects/lem-in/#bfs-layers) | Essential · L3–L4 | Pat Morin · [Open Data Structures · Graph Traversal](https://opendatastructures.org/ods-cpp/12_3_Graph_Traversal.html#SECTION001631000000000000000) | §12.3.1 Breadth-First Search · queue, layers and running time |
| [AL-06](http://127.0.0.1:4321/projects/lem-in/#dfs-stack) | Essential · L3–L4 | Pat Morin · [Open Data Structures · Graph Traversal](https://opendatastructures.org/ods-cpp/12_3_Graph_Traversal.html#SECTION001632000000000000000) | §12.3.2 Depth-First Search · stack, recursion and running time |
| [AL-07](http://127.0.0.1:4321/projects/lem-in/#path-parents) | Essential · L3 | CP-Algorithms · [Breadth-first search](https://cp-algorithms.com/graph/breadth-first-search.html#description-of-the-algorithm) | Description of the algorithm · the distance and parent arrays |
| [AL-09](http://127.0.0.1:4321/projects/lem-in/#flow-basics) | Essential · Explain capacity and apply it to a turn | MIT 6.854 · [Lecture 6 · Network Flows](https://courses.csail.mit.edu/6.854/19/Scribe/s6-maxflow/s6-maxflow.html#the-maximum-flow-problem) | The Maximum Flow Problem · capacity and flow conservation definitions only |
| [AL-09](http://127.0.0.1:4321/projects/lem-in/#flow-extensions) | Recommended · Optional · explain an improvement | CP-Algorithms · [Maximum flow · Ford-Fulkerson and Edmonds-Karp](https://cp-algorithms.com/graph/edmonds_karp.html#ford-fulkerson-method) | Ford-Fulkerson method · residual capacity and augmenting paths |
| [PS-06](http://127.0.0.1:4321/projects/lem-in/#route-bench) | Essential · L3 measure · L4 analyze | Go · [testing](https://pkg.go.dev/testing#hdr-Benchmarks) | Benchmarks |
| [PS-06](http://127.0.0.1:4321/projects/lem-in/#route-tests) | Recommended · L3 | Go · [testing](https://pkg.go.dev/testing#hdr-Subtests_and_Sub_benchmarks) | Subtests and Sub-benchmarks |

## P10 · Forum

**01Edu Mandatory** · **NextEra Common core** · [Draft guide](http://127.0.0.1:4321/projects/forum/) · Campus revision pending

- [Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/README.md) · Build a SQLite forum with Docker, registration, sessions, categorized posts, comments, likes and dislikes on posts and comments, category filters and personal created and liked posts. Check permitted packages. Frontend libraries and frameworks are prohibited.
- [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/audit/README.md) · Check browser sessions and expiry, permissions, filtering, database behavior and container execution. The public version specifies one active session per user.
- **NextEra distinction or unresolved conflict** · Confirm the campus session rule. The public text advises a diagram and treats password protection as bonus work. NextEra requires an ERD and appropriate password hashing, plus security, rollback, query plan and persistence evidence.
- **Campus confirmation** · Check registration fields, public visibility, signed-in actions and filters, SQL creation, selection and insertion, error handling, Docker execution and allowed database, password and token packages. The public bonus wording about encryption does not substitute for NextEra password hashing.
- **Publication blocker** · Reconcile single-active sessions, package and password requirements. Review SQLite persistence, the security tests and each student’s individual transfer evidence.

| Assignment | Priority and depth | Publisher and reading | Section |
|---|---|---|---|
| [DB-02](http://127.0.0.1:4321/projects/forum/#entity-keys) | Essential · L3 | Harvard University · [CS50 SQL · Lecture 1 · Relating](https://cs50.harvard.edu/sql/notes/1/#entity-relationship-diagrams) | Entity Relationship Diagrams and Keys |
| [DB-02](http://127.0.0.1:4321/projects/forum/#normal-forms) | Essential · L3 1NF · L2 2NF and 3NF | Microsoft Learn · [Description of the database normalization basics](https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description#first-normal-form) | First normal form through Third normal form |
| [DB-06](http://127.0.0.1:4321/projects/forum/#schema-rules) | Essential · L3 DDL · L2 changes | Harvard University · [CS50 SQL · Lecture 2 · Designing](https://cs50.harvard.edu/sql/notes/2/#create-table) | CREATE TABLE, Table Constraints, Column Constraints and Altering Tables |
| [DB-06](http://127.0.0.1:4321/projects/forum/#sqlite-foreign) | Essential · L3 | SQLite · [SQLite Foreign Key Support](https://www.sqlite.org/foreignkeys.html#fk_enable) | §2 Enabling Foreign Key Support |
| [DB-04](http://127.0.0.1:4321/projects/forum/#query-relations) | Essential · L3 joins and groups · L2 subqueries | Harvard University · [CS50 SQL · Lecture 1 · Relating](https://cs50.harvard.edu/sql/notes/1/#subqueries) | Subqueries, JOIN and Groups |
| [DB-04](http://127.0.0.1:4321/projects/forum/#select-clauses) | Essential · L3 | SQLite · [SELECT](https://www.sqlite.org/lang_select.html#simple_select_processing) | §§2.1, 2.3, 2.4 and 2.6 · FROM, WHERE, groups, DISTINCT, then §§4–5 · ordering and limits |
| [DB-04](http://127.0.0.1:4321/projects/forum/#data-changes) | Essential · L3 | Harvard University · [CS50 SQL · Lecture 3 · Writing](https://cs50.harvard.edu/sql/notes/3/#inserting-data) | Inserting Data, Deleting Data and Updating Data |
| [DB-11](http://127.0.0.1:4321/projects/forum/#go-query) | Essential · L3 | Go · [Querying for data](https://go.dev/doc/database/querying#multiple_rows) | Querying for multiple rows and Handling errors |
| [DB-11](http://127.0.0.1:4321/projects/forum/#bind-values) | Essential · L3 | Go · [Avoiding SQL injection risk](https://go.dev/doc/database/sql-injection) | Contrasting query examples and parameter placeholders |
| [DB-11](http://127.0.0.1:4321/projects/forum/#go-pool) | Essential · Explain resource lifetime and blocking | Go · [Managing connections](https://go.dev/doc/database/manage-connections) | Opening overview and Setting connection pool properties |
| [DB-08](http://127.0.0.1:4321/projects/forum/#go-transaction) | Essential · L3 | Go · [Executing transactions](https://go.dev/doc/database/execute-transactions#best_practices) | Best practices and Example |
| [DB-08 · TD-07](http://127.0.0.1:4321/projects/forum/#acid-concurrency) | Essential · L2 ACID · L3 test | Harvard University · [CS50 SQL · Lecture 5 · Optimizing](https://cs50.harvard.edu/sql/notes/5/#transactions) | Transactions and Race Conditions |
| [DB-09](http://127.0.0.1:4321/projects/forum/#sqlite-plan) | Essential · L2 index concepts · L3 experiment | SQLite · [EXPLAIN QUERY PLAN](https://sqlite.org/eqp.html#table_and_index_scans) | §1.1 Table and Index Scans |
| [BE-07 · BE-06](http://127.0.0.1:4321/projects/forum/#permissions) | Essential · L3 | OWASP · [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#deny-by-default) | Deny by Default and Validate the Permissions on Every Request |
| [BE-07](http://127.0.0.1:4321/projects/forum/#password-storage) | Essential · L3 | OWASP · [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#hashing-vs-encryption) | Hashing vs Encryption, Salting and Password Hashing Algorithms |
| [BE-08](http://127.0.0.1:4321/projects/forum/#session-lifetime) | Essential · L3 | OWASP · [Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#session-id-life-cycle) | Session ID Life Cycle, Session Expiration and Cookies |
| [BE-06](http://127.0.0.1:4321/projects/forum/#input-rules) | Essential · L3 | OWASP · [Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html#input-validation-strategies) | Input Validation Strategies and Parse Safely, Then Validate |
| [FE-06](http://127.0.0.1:4321/projects/forum/#form-redirect) | Essential · L3 | MDN Web Docs · [303 See Other](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303#303_response_on_form_submission) | Examples · 303 response on form submission |
| [FE-06](http://127.0.0.1:4321/projects/forum/#output-context) | Essential · L3 | OWASP · [Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#output-encoding-for-html-contexts) | Output Encoding for HTML Contexts and HTML Attribute Contexts |
| [FE-06](http://127.0.0.1:4321/projects/forum/#form-origin) | Essential · L3 | OWASP · [Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern) | Synchronizer Token Pattern |
| [TD-07](http://127.0.0.1:4321/projects/forum/#go-races) | Essential · L3 | Go · [Data Race Detector](https://go.dev/doc/articles/race_detector#How_To_Use) | How To Use and Usage |
| [SD-05](http://127.0.0.1:4321/projects/forum/#docker-data) | Essential · L3 | Docker Learn · [Keep data with volumes and bind mounts](https://docs.docker.com/learn/content/keep-data-with-volumes-and-bind-mounts/#step-2-keep-the-data-in-a-named-volume) | Step 2 · Keep the data in a named volume |
| [DB-09](http://127.0.0.1:4321/projects/forum/#plan-detail) | Recommended · Optional · explain trade-offs | SQLite · [Query Planning](https://sqlite.org/queryplanner.html#_covering_indexes) | §1.7 Covering Indexes |
