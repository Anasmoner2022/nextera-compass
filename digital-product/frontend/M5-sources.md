# M5 · Source and compatibility review

23 December 2026 · Draft. Public subjects and audits were checked separately on the 01Edu public master branch. These mutable links identify the reviewed public documents. Each campus copy, revision and its applicability remain unconfirmed. Editorial suitability and study time are pending for every section.

Compare the [source summaries](M5-sources.csv), [reading sections](M5-resources.csv) and [requirement traceability](M5-traceability.csv). Any local answers are private self-reports. A public source or reading provides no official clearance.

## Technology decisions

Phase 1 student work excludes JavaScript. Keep the full subject intact. If an applicable requirement needs JavaScript, defer that elective until after the JavaScript piscine. Keep unresolved cases out of personalized recommendations. Browsing remains available.

- **OPT-11 · Groupie Tracker Geolocalization** · Wait for confirmation of the permitted provider and map display. If the applicable requirement needs JavaScript, defer until after the JavaScript piscine.
- **OPT-13 · Groupie Tracker Search Bar** · Wait for campus confirmation that the full suggestion behaviour can be met without JavaScript. If JavaScript is required, defer until after the JavaScript piscine.
- **OPT-16 · Forum Security** · Resolve the password wording with the campus first. Postpone this work if basic Forum security or a safe local test setup is missing.

## Electives

The official classification and NextEra role are separate. All elective estimates exclude the variable peer audit and are additional to the core schedule.

### OPT-01 · Git

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/git/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/git/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/Git/)

**Compatible** · The public exercises use Git and shell scripts. No student JavaScript is required.

- Essential · [Git · 3.2 · Basic Branching and Merging, especially Basic Merge Conflicts](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- Reference · [Git · 2.5 · Fetching and Pulling from Your Remotes and Pushing to Your Remotes](https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes)

### OPT-02 · Push Swap

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/push-swap/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/push-swap/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/push-swap/)

**Compatible** · The public subject requires Go and standard packages. The Open classification does not remove those restrictions.

- Essential · [NIST · Stack · Definition and Formal Definition](https://xlinux.nist.gov/dads/HTML/stack.html)
- Essential · [Princeton University · 1.4 · Mathematical models and Memory usage](https://algs4.cs.princeton.edu/14analysis/)

### OPT-03 · ATM Management

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/atm-management-system/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/atm-management-system/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/atm-management-system/)

**Compatible** · C is the approved language exception for this Open elective. Confirm the supplied starter version and permitted storage with your campus.

- Essential · [Linux man-pages · Examples · parent and child communication](https://man7.org/linux/man-pages/man2/pipe.2.html#EXAMPLES)
- Essential · [Linux man-pages · Description · malloc() and free()](https://man7.org/linux/man-pages/man3/malloc.3.html#DESCRIPTION)

### OPT-04 · ASCII Art Color

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/color/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/color/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-color/)

**Compatible** · The public subject allows a choice of color notation. NextEra focuses on ANSI terminal styling within the Go implementation.

- Essential · [Microsoft Learn · Text Formatting · Set Graphics Rendition, foreground colors and default style](https://learn.microsoft.com/en-us/windows/console/console-virtual-terminal-sequences#text-formatting)
- Reference · [Go · Index · first occurrence and missing substring](https://pkg.go.dev/strings#Index)

### OPT-05 · ASCII Art Output

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/output/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/output/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-output/)

**Compatible** · The public Go exercise uses local file output and permits standard packages.

- Essential · [Go · WriteFile · creation, truncation and partial writes](https://pkg.go.dev/os#WriteFile)
- Reference · [Go · Cut · split around the first separator](https://pkg.go.dev/strings#Cut)

### OPT-06 · ASCII Art FS

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/fs/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/fs/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-fs/)

**Compatible** · The public subject uses Go and supplied banner files with no browser scripting.

- Essential · [Go · ReadFile · returned bytes and read errors](https://pkg.go.dev/os#ReadFile)
- Reference · [Go · Split · separator behavior and examples](https://pkg.go.dev/strings#Split)

### OPT-07 · ASCII Art Justify

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/justify/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/justify/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-justify/)

**Compatible** · This is a Go terminal exercise. Confirm the available terminal environment and package rules before choosing a width source.

- Essential · [Debian Manpages · Description · size](https://manpages.debian.org/stable/coreutils/stty.1.en.html#size)
- Reference · [Go · Repeat](https://pkg.go.dev/strings#Repeat)

### OPT-08 · ASCII Art Reverse

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/reverse/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art/reverse/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-reverse/)

**Compatible** · The public work uses standard Go and text files. Confirm which banners apply to the campus examples.

- Essential · [Go · HasPrefix](https://pkg.go.dev/strings#HasPrefix)
- Recommended · [Go · The TestHelloName and TestHelloEmpty examples](https://go.dev/doc/tutorial/add-a-test)

### OPT-09 · ASCII Art Web Export File

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/export-file/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/ascii-art-web/export-file/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/ascii-art-web-export-file/)

**Compatible** · A normal HTML download link or form and a Go response can meet the public scope. Check campus format and permission expectations.

- Essential · [MDN · As a response header for the main body](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition#as_a_response_header_for_the_main_body)
- Recommended · [Go · ResponseRecorder.Result](https://pkg.go.dev/net/http/httptest#ResponseRecorder.Result)

### OPT-10 · Groupie Tracker Filters

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/filters/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/filters/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/groupie-tracker-filters/)

**Compatible** · Native HTML controls can submit to a Go handler. The public functional checks allow a submit-and-render flow without student JavaScript.

- Essential · [Go · Values](https://pkg.go.dev/net/url#Values)
- Reference · [MDN · Handling multiple checkboxes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox#handling_multiple_checkboxes)

### OPT-11 · Groupie Tracker Geolocalization

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/geolocalization/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/groupie-tracker-geolocalization/)

**Check first** · The public subject links a JavaScript events tutorial but leaves the map API open. Confirm that a map without student JavaScript satisfies the campus requirements. Defer any JavaScript-dependent version until after the JavaScript piscine.

- Essential · [Google for Developers · Geocode response](https://developers.google.com/maps/documentation/geocoding/geocoding#geocode_response)
- Reference · [Google for Developers · Marker locations](https://developers.google.com/maps/documentation/maps-static/start#MarkerLocations)

### OPT-12 · Groupie Tracker Visualizations

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/visualizations/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/visualizations/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/groupie-tracker-vizualisations/)

**Compatible** · HTML, CSS and existing server-rendered navigation can support this work without student JavaScript. The outside-user evidence comes from NextEra.

- Essential · [Interaction Design Foundation · 8 Golden Rules of Interface Design](https://ixdf.org/literature/article/shneiderman-s-eight-golden-rules-will-help-you-design-better-interfaces)
- Recommended · [W3C WAI · Basics](https://www.w3.org/WAI/test-evaluate/involving-users/#basics)

### OPT-13 · Groupie Tracker Search Bar

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/groupie-tracker/search-bar/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/groupie-tracker-search-bar/)

**Check first** · The subject links to JavaScript event guidance without explicitly requiring the language. Browser support for native suggestions varies. Confirm that the full interaction satisfies the audit.

- Essential · [Go · ToLower](https://pkg.go.dev/strings#ToLower)
- Reference · [MDN Web Docs · Usage notes and Accessibility](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist#usage_notes)

### OPT-14 · Forum Authentication

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/authentication/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/authentication/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/forum-authentication/)

**Compatible** · Both providers document server-side redirect flows. No student JavaScript is specified. Confirm campus dependencies and provider setup before implementation.

- Essential · [Google for Developers · Server flow · steps 1–6](https://developers.google.com/identity/openid-connect/openid-connect#server-flow)
- Essential · [GitHub Docs · Web application flow](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#web-application-flow)

### OPT-15 · Forum Image Upload

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/image-upload/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/image-upload/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/forum-image-upload/)

**Compatible** · The Go backend can receive multipart forms and render stored images through HTML. No student JavaScript is specified.

- Essential · [OWASP · Content-Type Validation and File Signature Validation](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html#content-type-validation)
- Reference · [Go · Request.ParseMultipartForm](https://pkg.go.dev/net/http#Request.ParseMultipartForm)

### OPT-16 · Forum Security

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/security/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/forum-security/)

**Check first** · The password wording needs campus clarification. Preserve the approved one-way password hashing policy. Never replace it with reversible password storage. No student JavaScript is specified.

- Essential · [OWASP · Hashing vs Encryption](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#hashing-vs-encryption)
- Essential · [OWASP · Session Expiration · automatic and manual expiry](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#session-expiration)

### OPT-17 · Forum Moderation

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/moderation/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/moderation/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/forum-moderation/)

**Compatible** · The workflow supports Go handlers and server-rendered forms. Neither public document requires student JavaScript.

- Essential · [OWASP · Validate the Permissions on Every Request](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#validate-the-permissions-on-every-request)

### OPT-18 · Forum Advanced Features

[Public subject](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/advanced-features/README.md) · [Public audit](https://raw.githubusercontent.com/01-edu/public/master/subjects/forum/advanced-features/audit/README.md) · [Draft guide](http://127.0.0.1:4321/projects/forum-advanced-features/)

**Compatible** · The brief mentions real-time notifications as a learning topic. The public audit checks receipt on return and specifies no transport. If the campus requires JavaScript, defer until after the JavaScript piscine.

- Essential · [SQLite · 2.1 · Determination of input data · FROM clause processing](https://www.sqlite.org/lang_select.html#determination_of_input_data_from_clause_processing_)
- Reference · [Go · Best practices and Example](https://go.dev/doc/database/execute-transactions#best_practices)

## Career extension readings

The optional backend selection of CE-01 through CE-04 plus CE-06 adds 46–66 h. CE-05 is separate at 12–18 h. Consider optional extensions only after reporting Forum completion and the required foundation evidence. Protect the next phase.

Each section supports the named activity. The group links apply to the extension as a whole. No extension is required for graduation or progression.

### CE-01 · Professional Git workflow

[Extension activity](http://127.0.0.1:4321/career/CE-01/) · 6–8 h

- Reference · [GitHub Docs · Following GitHub flow · Create a branch through Create a pull request](https://docs.github.com/en/get-started/using-github/github-flow)

### CE-02 · REST API engineering

[Extension activity](http://127.0.0.1:4321/career/CE-02/) · 12–16 h

- Reference · [OpenAPI Initiative · §4.8.10 · Operation Object and example](https://spec.openapis.org/oas/v3.1.1.html#operation-object)

### CE-03 · PostgreSQL/database delivery

[Extension activity](http://127.0.0.1:4321/career/CE-03/) · 10–14 h

- Reference · [PostgreSQL · §14.1.1 · EXPLAIN Basics](https://www.postgresql.org/docs/current/using-explain.html)

### CE-04 · Production delivery basics

[Extension activity](http://127.0.0.1:4321/career/CE-04/) · 12–18 h

- Reference · [Docker Docs · Opening description of services, networks and volumes](https://docs.docker.com/compose/intro/compose-application-model/)

### CE-05 · Applied AI integration

[Extension activity](http://127.0.0.1:4321/career/CE-05/) · 12–18 h

- Reference · [Anthropic · 02 · The structure of an evaluation, focusing on task, trial and outcome](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### CE-06 · Portfolio/interview

[Extension activity](http://127.0.0.1:4321/career/CE-06/) · 6–10 h

- Reference · [GitHub Docs · About READMEs · project purpose, setup and help](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
