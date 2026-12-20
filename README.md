# XP WOBKOT

**XP WOBKOT** is an independent PS4 exploit-host project by **XPANGWAN**, built around the original [Wobkot](https://github.com/ufm42/wobkot) WebKit exploit.

> **Development status: firmware routing foundation added; execution remains intentionally blocked.**

## Target scope

- Target console: **PlayStation 4 only**.
- Documented upstream firmware range: **9.00–14.02**.
- Firmware is detected from the PlayStation browser user-agent and resolved through an explicit range gate.
- Unknown, malformed, non-PS4, and out-of-range firmware is rejected. The XP dashboard does not use a nearest-version fallback.
- The original Wobkot PS4 runtime contains firmware-specific implementation data and uses its bundled Afterglow kernel stage. The dashboard does not independently prove every firmware revision works.

## Current repository state

| Component | Status |
|---|---|
| XP WOBKOT dashboard | Added |
| Original Wobkot PS4 runtime | Vendored under `vendor/wobkot/` |
| Firmware detection and range resolver | Added with automated tests |
| Wobkot documented target range | 9.00–14.02 |
| Required PS4 `src/ps4/payload.bin` | **Not supplied by upstream** |
| XP dashboard execution | **Blocked** |
| End-to-end hardware verification | Not performed |

The original Wobkot README declares PS4 firmware 9.00–14.02 and requires a PS4 `payload.bin` in `src/ps4/`. The upstream repository does not include it. XP WOBKOT also keeps the separate Afterglow web-host firmware list informational only; that project is not the same source distribution as Wobkot's bundled PS4 module. See [docs/FIRMWARE_MATRIX.md](docs/FIRMWARE_MATRIX.md) for the distinction. Until a payload with verified provenance, compatibility, and licensing is available, XP WOBKOT will not launch the chain or display a jailbreak action.

## Firmware handling

`assets/firmware.js` provides a testable firmware strategy layer. It identifies the documented PS4 target range and the Wobkot source engine, while returning `canLaunch: false` because the required payload and hardware verification are still outstanding. This is a source-range classification, not a claim of tested support.

## Hosting

The dashboard is a static site and can be published over HTTPS with GitHub Pages. The vendored original runner is kept at `vendor/wobkot/index.html` for source preservation and review; it is not linked as a launch button because the required payload is absent.

## Sources

- [Wobkot by ufm42](https://github.com/ufm42/wobkot) — primary exploit source; MIT license.
- [Afterglow for PS4](https://github.com/Vaisah/ps4-14-afterglow) — technical reference only; its separate license and provenance must be reviewed before reusing files.
- [WebKitty by ArabPixel](https://github.com/ArabPixel/WebKitty) — feature and compatibility reference only; no WebKitty source is copied into this project.

## Validation

GitHub Actions checks the dashboard JavaScript, tests firmware parsing and range rejection, parses the vendored JavaScript files, and verifies required Wobkot source files. These checks validate repository integrity only; they do not simulate a PS4 or prove exploit success.

## Credits and licensing

The vendored Wobkot files retain the upstream MIT license in `vendor/wobkot/LICENSE.txt`. XP WOBKOT does not claim authorship of Wobkot or the underlying exploit research. See [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md), the detailed [third-party license inventory](docs/THIRD_PARTY_LICENSES.md), and the [upstream synchronization record](docs/UPSTREAM_SYNC.md).

**XP WOBKOT is an independent community project and is not affiliated with or endorsed by Sony.**


## Technical audits

- [Runtime integration audit](docs/RUNTIME_INTEGRATION_AUDIT.md)
- [External Wobkot + Afterglow reference audit](docs/REFERENCE_HOST_AUDIT.md)
- [Firmware compatibility matrix](docs/FIRMWARE_MATRIX.md)
- [Third-party licenses](docs/THIRD_PARTY_LICENSES.md)
