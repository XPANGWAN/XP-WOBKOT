# WebKitty upstream synchronization record

Review date: 2026-12-26

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Previous XP submodule pin (verified from Git tree): `71232aafc76bcc6c4a67ce212724f576b5221206`
- Updated upstream pin: `f56338176389a51b748a31c6e16c7588c55cab86`
- Difference: six upstream commits ahead; no commits behind.
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes included

The six upstream commits after XP's actual submodule pin include:

- Refreshes to firmware-specific cache manifests, including the new 14.05 manifest references.
- Updates to HEN selection and firmware metadata.
- Changes to the modern and legacy jailbreak flows, including a substantial legacy-flow revision.
- Payload catalog and payload binary refreshes.
- Adds Slovak language resources.
- Updates Linux loader payload metadata to state support through 14.05.

**Firmware accuracy:** the 14.05 change updates Linux payload compatibility metadata. It does not add or prove a new 14.05 jailbreak exploit chain. The upstream compatibility table continues to distinguish the Wobkot/Afterglow route through 14.02 from the separate Slopkit/Blackpool route for 14.04. Do not infer console jailbreak compatibility from a cache manifest or Linux payload label.

## XP integration and deployment safeguards

The existing GitHub Pages workflow remains responsible for copying the pinned `vendor/webkitty/` contents to the site root and applying XP's branding/integration patches. The published host remains at the XP GitHub Pages URL; the upstream demo-host redirect is intentionally disabled. The XPWOBKOT title, black-and-pink appearance, XP CACHE / ABOUT XP labels, and separate XP dashboard path are preserved.

Before publishing, the workflow checks for the upstream title and cache source files it patches, verifies the expected redirect block, and applies the XP cache-page branding. The workflow must pass after this submodule update; the actual PS4 browser cache flow still needs hardware confirmation.

The separate `XPANGWAN/XPANGWAN.github.io` deployment workflow checks out the latest `XP-WOBKOT` main branch with recursive submodules and publishes that source at the root domain.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

The update changes the WebKitty submodule pointer and synchronization records only; XP's own dashboard, branding, deployment workflow, and Wobkot source are not intentionally redesigned. GitHub Actions validation and Pages deployment must pass before considering the published update complete. No claim is made that every firmware/chain combination has been independently hardware-tested.
