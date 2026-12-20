# XP WOBKOT — clean architecture and rebuild plan

## 1. Separation of responsibilities

The project is organized into independent layers so that a UI change cannot silently alter upstream runtime behavior.

- **XP dashboard:** language, styling, firmware display, source status, and diagnostics.
- **Upstream runtime:** the preserved Wobkot tree under `vendor/wobkot/`, including its own entry page and original relative paths.
- **Firmware metadata:** conservative parsing and range classification only. It must not infer that a firmware is operational merely because it falls between two numbers.
- **Validation:** static tests, required-file checks, license/provenance checks, and Pages path checks.
- **Documentation:** records exactly what is upstream, what XP authored, what remains missing, and what has actually been tested.

## 2. Rebuild sequence

1. Establish the clean repository baseline and retain the existing backup branch.
2. Fix CI and ensure all static checks pass.
3. Keep upstream Wobkot source isolated and compare it against its upstream license and source tree.
4. Verify that GitHub Pages serves every referenced static asset under the repository subpath.
5. Add a non-invasive diagnostics view that reports missing files, HTTP status, and hosting/path errors without executing the exploit.
6. Keep the dashboard's launch state disabled until all required components have verified provenance, redistribution permission, and device-level validation.
7. Record test results by exact PS4 firmware revision; do not generalize one successful test to the full target range.

## 3. Runtime boundary

The upstream runner is not loaded by the XP dashboard at present. This is intentional: its required PS4 payload is absent from the upstream tracked tree, and a dashboard-level file check cannot validate a firmware-specific payload. The project must not fabricate a payload, borrow an unverified binary, or report "ready" based only on an HTTP 200 response.

## 4. Verification levels

| Level | What it proves | What it does not prove |
|---|---|---|
| Syntax checks | JavaScript parses | Runtime behavior |
| Unit tests | Firmware parser and guard behavior | Console compatibility |
| Static asset checks | Expected files exist | Correct payload contents |
| HTTP diagnostics | Hosting serves expected paths and MIME types | Exploit success |
| PS4 hardware test | Behavior on the exact tested console and firmware | Other firmware revisions |

## 5. Acceptance criteria

- CI passes on the current `main` commit.
- Dashboard and vendor source remain separated.
- No private key or unverified payload is committed.
- License notices and upstream attribution are intact.
- Firmware labels distinguish requested target scope from tested support.
- No launch-ready status is shown without complete verification.
