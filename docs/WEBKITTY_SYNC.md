# WebKitty upstream synchronization record

Review date: 2026-12-23

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Pinned upstream commit: `05f142e8074d23ce10bfa1ce9427a9251c200d16`
- Previous XP pin: `2d6d92a2e4d67b3ec81c4ae82205bc2bf7b7cdaf`
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes since the previous pin

The upstream comparison reports two commits ahead and no divergence. The latest snapshot:

- Replaces the prior GoldHEN v2.4b19.2 selection with GoldHEN v2.4b19.3 and updates the default version selector.
- Adds the v2.4b19.3 payload and removes the superseded v2.4b19.2 payload.
- Refreshes firmware cache manifests, including the 14.04 cache manifest entry.
- Retains the existing modular exploit-chain selection and full WebKitty host interface.

## Published layout

The GitHub Pages workflow copies the pinned `vendor/webkitty/` contents to the site root, so https://xpangwan.github.io/XP-WOBKOT/ opens the full WebKitty interface with the XP black-and-pink theme and XPWOBKOT title. The former XP dashboard is preserved under `/xp-dashboard/`.

The workflow keeps the published host on the XP GitHub Pages domain and disables the upstream demo-host redirect. It also preserves the upstream runtime file layout and cache manifests.

## Firmware distinction

WebKitty supports several different exploit chains. In the inspected upstream README, Wobkot (Slopkit) + Afterglow is listed for 9.00–14.02, while Slopkit + Blackpool is listed for 14.04. The latter is not a Wobkot 14.04 chain. Always use WebKitty's exact firmware routing and compatibility table; do not generalize one chain's range to another.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

This synchronization updates the WebKitty submodule pointer; it does not claim that XP has independently hardware-tested every firmware/chain combination. GitHub Actions must pass the repository validation and Pages deployment before the update is considered published.
