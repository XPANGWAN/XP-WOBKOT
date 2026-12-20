# XP WOBKOT

**XP WOBKOT** is an independent PS4 exploit-host project by **XPANGWAN**, built around the original [Wobkot](https://github.com/ufm42/wobkot) WebKit exploit.

> **Development status: integration in progress. The dashboard is not yet an operational jailbreak host.**

## Project direction

- Original Wobkot is the primary exploit engine; it is not being replaced by another exploit.
- Upstream Wobkot documents PS4 firmware **9.00–14.02**. This is an upstream target range, not a claim that XP WOBKOT has been tested on every firmware.
- Black / silver interface with Arabic and English language support.
- Preserve upstream source, copyright and license notices.
- No fake “Jailbreak” action or unsupported compatibility claims.

## Current repository state

| Component | Status |
|---|---|
| XP WOBKOT dashboard | Added |
| Original Wobkot PS4 runtime | Vendored under `vendor/wobkot/` |
| Wobkot userland, worker, kernel and PS4 stages | Present |
| Required PS4 `src/ps4/payload.bin` | **Not supplied by upstream; required for execution** |
| Firmware detection in XP dashboard | Not wired yet |
| End-to-end hardware verification | Not performed |

The original Wobkot README explicitly requires a PS4 `payload.bin` in `src/ps4/`. The upstream repository does not include it. Wobkot's PS4 implementation loads that file after its kernel stage. Until a payload with verified provenance and compatible licensing is obtained, the runner remains intentionally disabled from the XP dashboard.

## Hosting

The XP dashboard is a static site and can be published over HTTPS with GitHub Pages. The vendored original runner is kept at `vendor/wobkot/index.html` for source preservation and review; it is not linked as a launch button because the required payload is absent.

The upstream `host.py` helper expects a local `localhost.pem` certificate. XP WOBKOT does not bundle that certificate or its private key. GitHub Pages provides HTTPS hosting and avoids shipping a development certificate.

## Sources

- [Wobkot by ufm42](https://github.com/ufm42/wobkot) — primary exploit source; MIT license.
- [Afterglow for PS4](https://github.com/Vaisah/ps4-14-afterglow) — technical reference only; its separate license and provenance must be reviewed before reusing files.
- [WebKitty by ArabPixel](https://github.com/ArabPixel/WebKitty) — feature and compatibility reference only; no WebKitty source is copied into this project.

## Validation

GitHub Actions checks the XP dashboard JavaScript, parses the vendored JavaScript files, and verifies the required Wobkot PS4 runtime files. These checks validate repository integrity only; they do not simulate a PS4 or prove exploit success.

## Credits and licensing

The vendored Wobkot files retain the upstream MIT license in `vendor/wobkot/LICENSE.txt`. XP WOBKOT does not claim authorship of Wobkot or the underlying exploit research. See [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md).

**XP WOBKOT is an independent community project and is not affiliated with or endorsed by Sony.**
