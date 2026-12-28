# WebKitty upstream synchronization record

Review date: 2026-12-28

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Previous XP submodule pin: `f56338176389a51b748a31c6e16c7588c55cab86`
- Updated upstream pin: `4fc48bcae30f19520f05753b0cdf296d6893d1c9`
- Difference: seven upstream commits ahead; no commits behind.
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes included

The seven upstream commits after the previous XP pin include:

1. **Worker path correction:** the 14.05 exploit now loads `src/exlpo/rpc_worker.js` from its actual location.
2. **Exploit cleanup:** removes the temporary debug alert and the prior automatic-start wrapper from the 14.05 exploit page.
3. **Hanging-behavior adjustment:** adopts a loopback connection behavior intended to avoid waiting on an external network connection.
4. **Linux payload updates:** refreshes Linux payload binaries and updates the stated compatibility metadata to include firmware 6.00 and 14.05.
5. **14.05 font asset:** adds `src/exlpo/f.ttf` to the 14.05 cache manifest.
6. **Font URL correction:** points the 14.05 exploit's font requests to `src/exlpo/f.ttf`.
7. **14.05 call-argument workaround:** skips missing call entries and only adds available spray calls, avoiding invalid entries in the generated call sequence.

The update also includes the existing upstream 14.05 exploit path and payload catalog changes already present in the previous pin.

## Firmware accuracy and validation boundary

WebKitty now exposes the `Exlpo` browser-exploit route for 14.05, and current WebKitty/ConsoleMods guidance includes 14.05. PS4 Developer Wiki records the underlying WebKit font-related userland vulnerabilities as working on PS4 firmware 14.05. This makes 14.05 a supported route in the synchronized host. The upstream tested-chain table still leaves the userland/kernel pair unnamed, so XP WOBKOT deliberately keeps `Exlpo` separate from Wobkot/Afterglow (documented through 14.02) and Slopkit/Blackpool (14.04). Reliability can still vary with console state and may require retries; after reboot, run the host again.

Linux payload metadata extending to 14.05 is separate from jailbreak-chain compatibility. Do not infer a tested exploit route from a Linux payload label or a cache-manifest entry.

## XP integration and deployment safeguards

The existing GitHub Pages workflow copies the pinned `vendor/webkitty/` contents to the site root and applies XP's integration patches. The published host remains on the XP GitHub Pages URL; the upstream demo-host redirect remains disabled. The XPWOBKOT title, black-and-pink visual identity, XP CACHE / ABOUT XP labels, and separate XP dashboard path are preserved.

The workflow checks for the upstream title and cache source files it patches, verifies the expected redirect block, and applies the XP cache-page branding. GitHub Actions validation and Pages deployment must pass before considering the published update complete. The actual PS4 browser cache flow and 14.05 behavior still require hardware confirmation.

The separate `XPANGWAN/XPANGWAN.github.io` repository deploys the latest `XP-WOBKOT` main branch with recursive submodules, so its root-domain workflow must also be run after this synchronization.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

This synchronization updates the WebKitty submodule pointer and records the upstream changes. It does not redesign XP's dashboard, branding, Wobkot source, or existing deployment integration. GitHub Actions validation and Pages deployment must pass before considering the update complete. No claim is made that every firmware/chain combination has been independently hardware-tested.
