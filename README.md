# XP WOBKOT

**XP WOBKOT** is an independent PS4 exploit-host project by **XPANGWAN**, built around the original [Wobkot](https://github.com/ufm42/wobkot) WebKit exploit.

> **Development status: integration in progress. This repository is not ready to jailbreak a console yet.**

## Project direction

- Original Wobkot is the primary exploit engine — it is not being replaced by another exploit.
- Target range: PS4 firmware **9.00–14.02**, as documented by upstream Wobkot.
- Black / silver interface with Arabic and English language support.
- Keep upstream source and license notices visible.
- No unsupported firmware claims and no fake “Jailbreak” action.

## Current repository state

| Component | Status |
|---|---|
| XP WOBKOT interface | Initial dashboard added |
| Original Wobkot source | Staged under `vendor/wobkot/` |
| PS4 Wobkot / Afterglow code path | Present in vendored source |
| Required PS4 `payload.bin` | **Missing upstream; execution is blocked** |
| End-to-end hardware verification | Not performed |

The upstream Wobkot README instructs users to place `payload.bin` in `src/ps4/`, but the upstream repository currently does not contain that file. The XP WOBKOT interface therefore does not launch the exploit. We will only enable execution after the required payload is legitimately sourced, the integration is reviewed, and the complete chain is verified on compatible hardware.

## Sources

- [Wobkot by ufm42](https://github.com/ufm42/wobkot) — primary exploit source; MIT license.
- [Afterglow for PS4](https://github.com/Vaisah/ps4-14-afterglow) — technical reference for the kernel stage and compatibility; see its separate license and provenance notes before reusing any of its files.
- [WebKitty by ArabPixel](https://github.com/ArabPixel/WebKitty) — reviewed as a feature and firmware-compatibility reference only; its AGPL-3.0 code is not copied into this project.

## Development

The project dashboard is a static site. Open `index.html` in a browser or publish the repository with GitHub Pages after enabling Pages for the repository.

The original Wobkot source is preserved under `vendor/wobkot/` so its paths and provenance remain clear. Do not open `vendor/wobkot/index.html` on a console as a user-facing launch page; it is the unmodified upstream runner and is not wired to the XP dashboard.

## Credits and licensing

The vendored Wobkot files retain the upstream MIT license in `vendor/wobkot/LICENSE.txt`. This project does not claim authorship of Wobkot or the underlying exploit research. Other upstream components retain their own provenance and license obligations. See [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md).

**XP WOBKOT is an independent community project and is not affiliated with or endorsed by Sony.**
