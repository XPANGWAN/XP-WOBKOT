# Upstream notices

## WebKitty
- Project: https://github.com/ArabPixel/WebKitty
- Included at: `vendor/webkitty/` (Git submodule)
- Previous XP pin: `4fc48bcae30f19520f05753b0cdf296d6893d1c9` (2026-12-27)
- Updated pin: `191e89994121edba74a747f7ba8bc31ded2e1ec4` (2026-12-29)
- Difference: six upstream commits ahead; no commits behind.
- License: AGPL-3.0-or-later; upstream LICENSE, credits and copyright notices remain in the submodule.
- This sync adds the upstream color-theme assets and showcase images, Italian language resources, the internet-connection status indicator, updated firmware cache manifests for the additional language resources, and symlink support with refreshed Linux loader payloads. The XP deployment continues to lock the published host to its existing black-and-pink appearance and XP branding.
- **14.05 route:** WebKitty continues to include the `Exlpo` browser-exploit route. The upstream tested-chain table still leaves its userland/kernel pair unnamed, so keep it distinct from Wobkot/Afterglow and Slopkit/Blackpool rather than assigning it an inaccurate chain label.
- See [docs/WEBKITTY_SYNC.md](docs/WEBKITTY_SYNC.md) for the commit-by-commit record.

## Wobkot
- Project: https://github.com/ufm42/wobkot
- Retained at: `vendor/wobkot/`
- License: MIT; original notice remains at `vendor/wobkot/LICENSE.txt`.
- Wobkot's documented route ends at PS4 firmware 14.02; do not label WebKitty's separate 14.04 Slopkit/Blackpool route as Wobkot.

## Separate 14.04 project
- Project: https://github.com/saudid0s/1404hen
- Purpose: separate PS4 firmware 14.04 HEN project; it is not the route used by the pinned WebKitty host.
- No exploit source, payload or binary from this project is copied into XP WOBKOT.
- Consult its repository for current license, authorship notices, requirements and model compatibility before any future integration.

The top-level XP license does not replace third-party licenses. XPANGWAN does not claim authorship of WebKitty, Wobkot, 1404hen, their exploit research or payloads. XP WOBKOT is not affiliated with or endorsed by Sony.
