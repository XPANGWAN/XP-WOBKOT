# Third-party license inventory

## Included source

| Component | Source | License | Treatment |
|---|---|---|---|
| WebKitty PS4 host | [ArabPixel/WebKitty](https://github.com/ArabPixel/WebKitty) | AGPL-3.0 | Pinned submodule at `vendor/webkitty/`; upstream license and notices retained |
| Wobkot PS4/WebKit source | [ufm42/wobkot](https://github.com/ufm42/wobkot) | MIT, per upstream LICENSE.txt | Retained at `vendor/wobkot/`; original notice retained |

## Separate firmware reference — 14.04

[SaudiDos/1404hen](https://github.com/saudid0s/1404hen) is documented as a separate upstream project for PS4 firmware 14.04. Its exploit source, stages and binaries are **not copied** into XP WOBKOT by this change. Its README describes a Python server/runner workflow. Check its current repository for license terms, notices, model compatibility and usage requirements before redistribution or integration.

## Other references checked

| Project | License observed | Copied separately into XP WOBKOT? |
|---|---|---|
| [CSSFontFace-Exploit](https://github.com/ntfargo/CSSFontFace-Exploit) | MIT | No |
| [Relapse-Exploit](https://github.com/ntfargo/Relapse-Exploit) | MIT | No |
| [psfree-lapse](https://github.com/Al-Azif/psfree-lapse) | AGPL-3.0 | No |
| [vue-after-free](https://github.com/Vuemony/vue-after-free) | GPL-3.0 | No |
| [PS4 14 Afterglow](https://github.com/Vaisah/ps4-14-afterglow) | AGPL-3.0 | No |
| [afterglow-web](https://github.com/well0nez/afterglow-web) | AGPL-3.0 | No |

## License boundaries

The root `LICENSE` applies only to XP-authored files as described there. WebKitty remains AGPL-3.0 and Wobkot remains MIT. 1404hen remains a separate upstream project; no license is inferred or overridden here. Every third-party payload, patch or binary keeps its own provenance, copyright and license.

This inventory is a development record, not legal advice.
