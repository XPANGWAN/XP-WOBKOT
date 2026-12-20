# Third-party license inventory

This inventory distinguishes code included as a pinned dependency from projects consulted only as references.

## Included source

| Component | Source | License | Treatment |
|---|---|---|---|
| WebKitty PS4 host | [ArabPixel/WebKitty](https://github.com/ArabPixel/WebKitty) | AGPL-3.0 | Included as submodule at `vendor/webkitty/`, pinned to commit `2d6d92a2e4d67b3ec81c4ae82205bc2bf7b7cdaf`; upstream LICENSE and notices retained |
| Wobkot PS4/WebKit source | [ufm42/wobkot](https://github.com/ufm42/wobkot) | MIT, per upstream LICENSE.txt | Retained under `vendor/wobkot/`; original notice retained |

WebKitty itself credits multiple exploit researchers and projects. Those credits remain with the upstream source. The XP project does not claim authorship of their code or payloads.

## References checked

| Project | License observed | Copied separately into XP WOBKOT? |
|---|---|---|
| [CSSFontFace-Exploit](https://github.com/ntfargo/CSSFontFace-Exploit) | MIT | No separate copy |
| [Relapse-Exploit](https://github.com/ntfargo/Relapse-Exploit) | MIT | No separate copy |
| [psfree-lapse](https://github.com/Al-Azif/psfree-lapse) | AGPL-3.0 | No separate copy |
| [vue-after-free](https://github.com/Vuemony/vue-after-free) | GPL-3.0 | No separate copy |
| [PS4 14 Afterglow](https://github.com/Vaisah/ps4-14-afterglow) | AGPL-3.0 | No separate copy |
| [afterglow-web](https://github.com/well0nez/afterglow-web) | AGPL-3.0 | No separate copy |

## License boundaries

- The root `LICENSE` applies only to XP-authored files as described in that file.
- WebKitty remains AGPL-3.0. Its source is available through the pinned submodule; the deployment workflow and any deployment-time transformation are also published in this repository.
- Wobkot remains under its upstream MIT license.
- Every third-party payload, patch, or binary keeps its own provenance, copyright, and license. No project-level license silently overrides them.

This inventory is a development record, not legal advice. Update it whenever the pinned upstream revision changes or another component is added.
