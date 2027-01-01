# WebKitty upstream synchronization record

Review date: 2027-01-01

- Upstream: https://github.com/ArabPixel/WebKitty
- Branch inspected: `main`
- Previous XP submodule pin: `191e89994121edba74a747f7ba8bc31ded2e1ec4` (2026-12-29)
- Updated upstream pin: `dca53fd56be9fee76b3596b84f8184c4526b0ca9` (2026-12-31)
- Difference: three upstream commits ahead; no commits behind.
- Upstream license: AGPL-3.0-or-later (`vendor/webkitty/LICENSE`)

## Changes included

The three upstream commits after the previous XP pin include:

1. **Wobkot reliability adjustment:** increases the getter spray count from `0x20000` to `0x30000`.
2. **French language restored:** adds the French translation to the language selector and adds its file to the affected firmware cache manifests.
3. **PS4 Debug NG refresh:** updates the bundled PS4 Debug NG payload to version 1.3.5.
4. **VAF Install Slop:** adds the new VAF installation payload entry.
5. **App update controls:** adds payload entries to block and unblock app-patch modification. The block payload warns that patch installation/removal remains unavailable until unblocked.
6. **Bad Hoist stability:** forces the Bad Hoist chain to use Barebone mode, which upstream identifies as necessary to avoid crashes.
7. **Exlpo failure handling:** adds a guard for an unsuccessful 14.05 userland result, adjusts the success callback and cleans up the exploit flow.
8. **PS4-Kstuff:** adds the payload catalog entry. It requires an active payload server and internet access.
9. **Payload loading:** adjusts fallback behavior so an online payload fallback is offered only when running on a PS4 console.
10. **Offline cache manifests:** upstream removes the permanent-UART payload from the offline manifests. Its catalog entry remains and is marked as requiring internet.

## Explicit XP exclusions

- Do not import or expose upstream theme choices, theme stylesheets, or a theme picker as an XP feature.
- Keep the existing fixed black-and-pink XP WOBKOT appearance and its current layout.
- Preserve XP branding, XP CACHE / ABOUT XP labels, the root-domain behavior, and the separate XP dashboard.
- Do not copy upstream theme-related UI or replace the existing XP styling overrides.

## Firmware accuracy and validation boundary

The upstream compatibility table identifies firmware 14.05 as **FontFace + Exlpo (DCE ctx UAF)**. Keep this route distinct from Wobkot/Afterglow and Slopkit/Blackpool. This upstream classification is not independent hardware validation by XP WOBKOT. The actual 14.05 flow and each firmware-specific route still require device-side testing.

Bad Hoist is now forced into Barebone mode by upstream. Do not override this behavior in XP integration. The increased Wobkot getter spray is an upstream reliability adjustment, not a guarantee of success on every console.

## XP integration and deployment safeguards

The existing GitHub Pages workflow copies the pinned `vendor/webkitty/` contents to the site root and applies XP's integration patches. The published host remains on the XP GitHub Pages URL; the upstream demo-host redirect remains disabled. The XPWOBKOT title, black-and-pink visual identity, XP CACHE / ABOUT XP labels, and separate XP dashboard path must remain unchanged.

GitHub Actions validation and Pages deployment must pass before considering the update published. The actual PS4 browser cache flow, payload delivery, and exploit behavior still require device-side confirmation.

The separate `XPANGWAN/XPANGWAN.github.io` repository deploys the latest `XP-WOBKOT` main branch with recursive submodules; its root-domain deployment must also pass after this synchronization.

## Licensing and provenance

- WebKitty remains AGPL-3.0-or-later. Its license, source files, notices and contributor credits remain available in the submodule.
- Wobkot source remains MIT-licensed in `vendor/wobkot/`.
- Payload binaries retain upstream provenance and are not relabeled as XP-authored.
- No private key or standalone Wobkot `payload.bin` is synthesized or added by this synchronization.

## Validation boundary

This synchronization advances the WebKitty submodule pointer and updates the synchronization records. It does not redesign XP's dashboard, branding, Wobkot source, or deployment integration. GitHub Actions validation and Pages deployment must pass before considering the update complete. No claim is made that every firmware/chain combination has been independently hardware-tested.
