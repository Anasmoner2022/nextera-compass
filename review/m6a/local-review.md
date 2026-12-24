# Local candidate, reproduction and rollback

**Internal M6A review only.** [Open the running candidate](http://127.0.0.1:4321/). Keep the server on loopback. Neither candidate nor rollback has educational clearance. Do not send either archive to learners. No account, integration, service credentials or backend are involved.

| Identity | Value |
|---|---|
| Candidate | M6A-RC1-9737341423d6 |
| Content | groups-6606e9decd94 |
| Application source | 979667330913cb27b207c192b25e2d2f04a4cde7305503d80801b9ea6f745e95 |
| Rollback | M5-accepted.zip · f630795467ac1e47e9e52fc8afd6379166bb2ed2b439addbe4011541eced3e18 |
| Environment | Windows 10.0.26300, Node 24.22.1, npm 12.2.0, Python 3.15.0, Playwright 1.62.1. Locked packages in package-lock.json. |

The [manifest](manifest.json) lists the SHA-256 of every build artifact, authored content file and product source input. Build and content identifiers use the first twelve hex characters of each tree digest. The tree is the hash of sorted UTF-8 lines, each consisting of the file digest, two spaces, slash-separated relative path and LF. Content covers the 28 files in src/content. Template wording and TypeScript rules are covered by the source and build digests. Use the **pair** of identifiers in any review. The npm package version is independent. Prompt IDs, progress keys and local data versions did not change.

## Inspect the candidate

Use a disposable browser profile for synthetic exercises. If this browser already contains personal Compass history, avoid changing it. The archive does not contain local storage or a learner export.

- [Projects](http://127.0.0.1:4321/projects/?role=Elective) shows the optional inventory. Compare official and NextEra labels. Inspect [P06 source guidance](http://127.0.0.1:4321/projects/groupie-tracker/#official) and [individual defense](http://127.0.0.1:4321/projects/push-swap/#practice).
- [P03](http://127.0.0.1:4321/projects/ascii-art-web/) supports Tab to Skip to content, Enter, Tab to Start learning, Enter, Tab, right arrow to Need practice, Tab to Undo and Enter. Try Ctrl+K, NW-04 and Enter. Check the [group explanation](http://127.0.0.1:4321/knowledge/NW-04/) and return.
- [Journey](http://127.0.0.1:4321/journey/#compare) compares routes. Switch back after inspecting a branch. Use [CP12](http://127.0.0.1:4321/checkpoints/CP12/#topic-1) to try a removable practice reminder, then [Home](http://127.0.0.1:4321/).
- [Compare optional work](http://127.0.0.1:4321/career/options/?item=OPT-11). Inspect the hold, decline and re-enable. No comparison can establish academic progress. Inspect [Career](http://127.0.0.1:4321/career/) and consider the separate time costs.

## Start or reproduce locally

Keep the supplied archive, rollback archive and SHA256SUMS.txt side by side in a private folder. From there compare the first two outputs with that file. Extract to a **new** folder. Do not overwrite a working copy.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\NextEra-Compass-M6A-RC1.zip
Get-FileHash -Algorithm SHA256 -LiteralPath .\M5-accepted.zip
Expand-Archive -LiteralPath .\NextEra-Compass-M6A-RC1.zip -DestinationPath .\Compass-RC1
Set-Location .\Compass-RC1
python scripts/m6a-package.py check
```

The local package includes the built site, source, locked dependency metadata, tests, M6A evidence and prior technical notes. Prior screenshot galleries belong to the historical workspace. The rollback archive and checksum list remain separate. To check rollback as well, copy the validated M5-accepted.zip into the extracted review/m6a folder. The manifest verifier checks it when present. Python alone can serve a static inspection copy without package installation. Use only one preview on port 4321. If the preview is already running, use the existing link.

```powershell
python -m http.server 4321 --bind 127.0.0.1 --directory dist
```

For reproducibility use a fresh copy with the tool versions above. Installation may retrieve locked dependencies and test browsers. The running workspace already has its dependencies. Avoid building in the directory of an active review. Astro rebuilds dist. For the lab measurements use the gzip-enabled Astro preview. A plain Python server serves different transfer sizes.

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'
npm.cmd ci
npm.cmd run check
npm.cmd test
npm.cmd run build
python scripts/m6a-package.py check
npm.cmd run preview -- --host 127.0.0.1 --port 4321
```

In a second PowerShell session at the same root, install Playwright browsers only when missing with `npx.cmd playwright install chromium firefox webkit`. The following reproduce checks in a **disposable copy**. Some commands rewrite audit results. Keep the original evidence intact. For zoom, use full Chromium, with COMPASS_CHROMIUM set to an alternate local Chromium executable only if needed. Run the performance check last with no parallel tests.

```powershell
node scripts/m6a-education.mjs --check
node scripts/m6a-calendar.mjs --check
python scripts/m6a-resources.py
npm.cmd run test:e2e -- --workers=2
node scripts/m6a-rollback.mjs
node scripts/m6a-routes.mjs
node scripts/m6a-access.mjs
node scripts/m6a-zoom.mjs
node scripts/m6a-performance.mjs
```

[Education](education.md) explains the optional direct Master comparison. The [resource review](resources.md) distinguishes offline regeneration from a new external check. The packaged hashes identify what was tested. Browser timing and log timestamps vary. Do not replace the original manifest to make a mismatch pass.

## Compatibility and privacy

- The P03 v1 record owns the path and P03 answers. Other guides, including electives, have independent v1 keys. History v1 owns the current project, week, work, audit and gate reports. Preparation v1 owns practice reminders. Optional v1 stores only a decline. Re-enabling removes that preference. Time and confirmation fields are transient. The revision metadata is separate from the candidate ID.
- The same scheme, host, port, browser profile and device are required. A different port, localhost versus 127.0.0.1, or private browsing can appear empty. No sync. Anyone using the same profile may read these records. Do not enter names, grades, tokens or personal information in search. Catalog filters and option identifiers can appear in browser history.
- Compatible records persist without conversion. Unknown schemas, malformed data and obsolete prompts are kept for export and excluded from accepted state. There is **no automatic migration** of unsupported records. Memory-only changes are per page and can be lost on reload or navigation. Avoid simultaneous edits. On a stale-write or quota warning, export from the affected page before leaving it.
- **Local progress → Export JSON** downloads private reports, potentially including preserved unreadable strings. Keep the file private. It is for inspection. There is no import or automatic restore. **Reset local data** asks for confirmation and removes only recognized Compass keys. It cannot delete downloads, unrelated browser data or another profile. Verify any partial-clear warning before retrying. Reset is never required for rollback.

## Roll back without erasing evidence

1. Stop edits, save any transient reports by private export and close Compass tabs. Preserve the same browser profile. Do not clear site data. Export is not a substitute for the original profile.
2. Verify the M5 hash above, then extract the original archive into another new directory. Keep the current files intact. Stop only the Compass preview occupying 4321. Use Ctrl+C in its original terminal when foregrounded. For a background preview, first identify its process and confirm the working copy and command before stopping only that preview.
3. From the parent of the extracted directory, use the same loopback origin.

```powershell
Expand-Archive -LiteralPath .\M5-accepted.zip -DestinationPath .\Compass-M5
python -m http.server 4321 --bind 127.0.0.1 --directory .\Compass-M5\dist
```

4. Reopen the same browser profile, hard-refresh and compare path, current project, reports, reminders and decline. If a warning appears, stop writing and keep the raw data. Never edit the version number to force acceptance. The retained M5 build predates the five corrections listed in the manifest. It has the same storage schemas.
5. To return, stop only that preview and start the verified RC from its own folder at the same origin. Check again. The [isolated replay](logs/rollback.log) records the scope of the synthetic test. No real learner profile was recovered or reset.
