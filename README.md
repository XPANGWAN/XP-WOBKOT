# XP WOBKOT

**XP WOBKOT** is an independent PS4 browser-host project maintained by **XPANGWAN**, built around the original [Wobkot](https://github.com/ufm42/wobkot) source.

> **Current state: foundation and source validation. Runtime launch is not enabled.**

## Project goal

Create a clean, maintainable PS4 host with a dedicated XP interface, preserved upstream runtime, accurate firmware identification, and transparent readiness checks. The target range requested for the project is **PS4 firmware 9.00–14.02**. A target range is not proof that every revision is supported or tested.

## Repository structure

| Path | Responsibility |
|---|---|
| `index.html`, `assets/` | XP dashboard and presentation only |
| `vendor/wobkot/` | Unmodified upstream Wobkot source and its own license notice |
| `assets/firmware.js` | Browser firmware parsing and conservative range classification |
| `tests/` | Static contract and firmware tests; not exploit simulation |
| `docs/` | Architecture, provenance, firmware notes, and validation records |
| `.github/workflows/` | Automated repository checks and Pages publishing |

The XP dashboard and the upstream runtime are intentionally separate. The upstream runner must not be silently rewritten or mixed into dashboard scripts. Any future connection requires an explicit runtime boundary, asset-path validation, complete source provenance, and real-device verification.

## Current readiness

- Dashboard: available.
- Wobkot source: preserved under `vendor/wobkot/`.
- Firmware identification: implemented as a source-range check.
- Requested target scope: 9.00–14.02.
- Upstream-required PS4 `src/ps4/payload.bin`: not included in the upstream tracked source.
- XP launch state: disabled.
- Hardware verification by XP: not performed.

The upstream README instructs users to supply a PS4 payload file. The dashboard therefore does not claim a successful launch or expose a fake jailbreak button. A file's mere presence would not prove its origin, firmware match, redistribution rights, or safe operation.

## Development rules

1. Keep the upstream Wobkot tree and its MIT notice intact.
2. Keep XP-authored files under the XP project license described in `LICENSE`; third-party files retain their own terms.
3. Never infer compatibility for an unlisted firmware from a nearby version.
4. Never substitute a payload or binary from another firmware or project without verifying provenance, exact license, and compatibility.
5. Treat automated checks as repository checks, not proof of PS4 exploit success.
6. Keep changes scoped; do not add unrelated features or remove the existing backup history.

## Documentation

- [Project structure and rebuild plan](docs/PROJECT_STRUCTURE.md)
- [Firmware compatibility matrix](docs/FIRMWARE_MATRIX.md)
- [Runtime integration audit](docs/RUNTIME_INTEGRATION_AUDIT.md)
- [Reference host audit](docs/REFERENCE_HOST_AUDIT.md)
- [Third-party license inventory](docs/THIRD_PARTY_LICENSES.md)
- [Upstream notices](UPSTREAM_NOTICES.md)
- [Upstream synchronization record](docs/UPSTREAM_SYNC.md)

## Publishing

The dashboard is a static GitHub Pages site. Publishing the dashboard does not mean the exploit runtime is connected or operational.

## Credits

Wobkot is by its upstream authors at [ufm42/wobkot](https://github.com/ufm42/wobkot). XPANGWAN does not claim authorship of Wobkot or its exploit research. This independent project is not affiliated with or endorsed by Sony.
