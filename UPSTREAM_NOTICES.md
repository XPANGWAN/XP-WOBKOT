# Upstream notices

## WebKitty
- Project: https://github.com/ArabPixel/WebKitty
- Included at: `vendor/webkitty/` (Git submodule)
- Previous XP pin: `191e89994121edba74a747f7ba8bc31ded2e1ec4` (2026-12-29)
- Updated pin: `dca53fd56be9fee76b3596b84f8184c4526b0ca9` (2026-12-31)
- Difference: three upstream commits ahead; no commits behind.
- License: AGPL-3.0-or-later; upstream LICENSE, credits and copyright notices remain in the submodule.
- Included changes: French translation/cache resources, PS4 Debug NG 1.3.5, VAF Install Slop, app-update block/unblock payloads, Bad Hoist Barebone enforcement, Wobkot getter-spray adjustment, Exlpo userland-failure guard/cleanup, PS4-Kstuff and payload-loading adjustments.
- Offline cache note: permanent UART was removed from upstream offline cache manifests; its payload catalog entry remains marked as requiring internet.
- XP theme policy: upstream theme choices are not integrated or exposed. XP's fixed black-and-pink interface and existing layout remain unchanged.
- **14.05 route:** upstream now identifies the route as FontFace + Exlpo (DCE ctx UAF). This does not imply independent hardware validation by XP WOBKOT.
- See [docs/WEBKITTY_SYNC.md](docs/WEBKITTY_SYNC.md) for the commit-by-commit record.

## Wobkot
- Project: https://github.com/ufm42/wobkot
- Retained at: `vendor/wobkot/`
- License: MIT; original notice remains at `vendor/wobkot/LICENSE.txt`.
- Wobkot's documented route ends at PS4 firmware 14.02; do not label WebKitty's separate 14.04 or 14.05 routes as Wobkot.

## Separate 14.04 project
- Project: https://github.com/saudid0s/1404hen
- Purpose: separate PS4 firmware 14.04 HEN project; it is not the route used by the pinned WebKitty host.
- No exploit source, payload or binary from this project is copied into XP WOBKOT.
- Consult its repository for current license, authorship notices, requirements and model compatibility before any future integration.

The top-level XP license does not replace third-party licenses. XPANGWAN does not claim authorship of WebKitty, Wobkot, 1404hen, their exploit research or payloads. XP WOBKOT is not affiliated with or endorsed by Sony.
