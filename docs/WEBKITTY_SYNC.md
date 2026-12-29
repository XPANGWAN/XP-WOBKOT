# WebKitty upstream synchronization record

Review date: 2026-12-29

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Previous XP submodule pin: `4fc48bcae30f19520f05753b0cdf296d6893d1c9`
- Updated upstream pin: `191e89994121edba74a747f7ba8bc31ded2e1ec4`
- Difference: six upstream commits ahead; no commits behind.
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes included

The six upstream commits after the previous XP pin add:

1. **New theme assets:** four additional color-theme stylesheets and their showcase images. XP's published build continues to use its fixed black-and-pink theme; these upstream assets do not replace the XP palette or expose a theme picker.
2. **Internet connection indicator:** a lightweight status indicator in the header, separate from firmware-based offline caching.
3. **Italian language:** Italian translation resources and the language selector entry.
4. **Cache manifest refresh:** updated firmware manifests to include the newer language resources, including Polish and Slovak.
5. **Linux loader symlink support:** upstream payload-loader changes for symlink handling.
6. **Linux payload refresh:** updated Linux loader payload binaries.

The earlier 14.05 path and its follow-up fixes remain included from the previous pin; this synchronization does not claim a newly verified 14.05 kernel chain.

## Firmware accuracy and validation boundary

WebKitty continues to expose the `Exlpo` browser-exploit route for 14.05. The upstream tested-chain table still leaves the userland/kernel pair unnamed, so XP WOBKOT deliberately keeps `Exlpo` separate from Wobkot/Afterglow (documented through 14.02) and Slopkit/Blackpool (14.04). Reliability can vary with console state and hardware testing remains necessary. Do not infer a tested exploit route from Linux payload metadata or a cache-manifest entry.

## XP integration and deployment safeguards

The existing GitHub Pages workflow copies the pinned `vendor/webkitty/` contents to the site root and applies XP's integration patches. The published host remains on the XP GitHub Pages URL; the upstream demo-host redirect remains disabled. The XPWOBKOT title, black-and-pink visual identity, XP CACHE / ABOUT XP labels, and separate XP dashboard path are preserved.

The workflow continues to validate the expected upstream source anchors before applying XP branding. GitHub Actions validation and Pages deployment must pass before considering the update published. The actual PS4 browser cache flow, the new connection indicator, and 14.05 behavior still require device-side confirmation.

The separate `XPANGWAN/XPANGWAN.github.io` repository deploys the latest `XP-WOBKOT` main branch with recursive submodules; its root-domain deployment must be run after this synchronization.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

This synchronization advances the WebKitty submodule pointer and updates the synchronization records. It does not redesign XP's dashboard, branding, Wobkot source, or deployment integration. GitHub Actions validation and Pages deployment must pass before considering the update complete. No claim is made that every firmware/chain combination has been independently hardware-tested.
