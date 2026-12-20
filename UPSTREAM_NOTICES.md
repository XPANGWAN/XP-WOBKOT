# Upstream notices

## Wobkot

- Project: https://github.com/ufm42/wobkot
- Vendored location: `vendor/wobkot/`
- License supplied by upstream: MIT
- Copyright: © 2026 ufm42
- The upstream MIT license is preserved at `vendor/wobkot/LICENSE.txt`.
- Wobkot's README credits the researchers and projects on which its implementation builds. Those credits remain part of the upstream documentation.

## Afterglow

The PS4 Wobkot source tree includes its own `src/ps4/afterglow.js` stage. XP WOBKOT vendors that file from the Wobkot repository, not from the separate Afterglow web-host repository. The separate project at https://github.com/Vaisah/ps4-14-afterglow is referenced for technical context only. Its AGPL-3.0 terms, the MIT terms for raw13g components, and the provenance caveat documented in its TECHNICAL.md must be reviewed before copying any of its standalone files.

## WebKitty

- Project: https://github.com/ArabPixel/WebKitty
- License: AGPL-3.0
- Use in XP WOBKOT: feature and compatibility reference only.
- No WebKitty source files are intentionally copied into this repository.

## Important

A license on one repository does not automatically relicense code from a separate upstream dependency. Before adding any further exploit, payload, or kernel-stage files, verify the exact source, copyright, and license of those files and preserve all required notices.


## Separate Afterglow web-host reference

The project https://github.com/odiecay/pwn is used as a documentation and architecture reference only. Its Afterglow web-host folder is a separate distribution with AGPL-3.0-or-later components and additional raw13g/slopkit provenance and licensing caveats. XP WOBKOT does not copy its standalone exploit files, patch sets, or payload binaries. See `docs/FIRMWARE_MATRIX.md`.
