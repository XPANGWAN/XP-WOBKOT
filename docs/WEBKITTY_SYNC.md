# WebKitty upstream synchronization record

Review date: 2026-12-24

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Pinned upstream commit: `d442aa9be94b4aa0ee64aad426102311ad97c6b3`
- Previous XP pin: `05f142e8074d23ce10bfa1ce9427a9251c200d16`
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes since the previous pin

The upstream comparison reports two commits ahead and no divergence. The synchronized snapshot includes:

- Retains GoldHEN v2.4b19.3 and the refreshed firmware cache manifests from the previous XP update.
- Re-enables automatic PS4 cache detection on page load. When a PS4 browser has no application cache and devMode is off, it redirects to the dedicated `cache.html` flow. Other platforms and devMode are not redirected by this check.
- Adds Polish language support, including the language resource, language selector entry and cache-manifest references.
- Preserves upstream firmware routing, exploit-chain selection, payload handling and cache page implementation.

## Published layout

The GitHub Pages workflow copies the pinned `vendor/webkitty/` contents to the site root, then applies XP's existing branding and integration patches. The host remains at the XP GitHub Pages URL, with the upstream demo-host redirect disabled. The published interface keeps the XPWOBKOT title, black-and-pink appearance and XP CACHE / ABOUT XP labels. The extra footer attribution block and the standalone 14.04 promotional note are no longer injected into the visible homepage; legal notices remain in repository documentation and upstream license files.

The separate `XPANGWAN/XPANGWAN.github.io` deployment workflow checks out the latest `XP-WOBKOT` main branch with recursive submodules and publishes that source at the root domain. It does not require a direct change to the root repository for this upstream synchronization.

## Firmware distinction

WebKitty supports several different exploit chains. In the inspected upstream README, Wobkot (Slopkit) + Afterglow is listed for 9.00–14.02, while Slopkit + Blackpool is listed for 14.04. The latter is not a Wobkot 14.04 chain. The technical distinction remains documented here for accuracy, but the standalone 14.04 notice is not displayed on the homepage. Always use WebKitty's exact firmware routing and compatibility table; do not generalize one chain's range to another.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

This synchronization updates the WebKitty submodule pointer and records the upstream changes. It does not claim that XP has independently hardware-tested every firmware/chain combination or the PS4 auto-cache flow. GitHub Actions must pass repository validation and Pages deployment; the auto-cache behavior should also be confirmed on an actual PS4 browser.
