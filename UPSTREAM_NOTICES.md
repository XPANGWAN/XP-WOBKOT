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

## License inventory and dependency boundaries

The only source tree intentionally vendored as code in the current integration is
Wobkot, retained under its supplied MIT license. Wobkot's README lists several
research projects and technical references; a mention in that README does not
by itself mean their source files are copied into this repository.

The following licenses were independently checked at the referenced
repositories' root license files during this review:

| Project | License observed | Use in XP WOBKOT |
|---|---|---|
| Wobkot | MIT (upstream-supplied LICENSE.txt) | Vendored source |
| CSSFontFace-Exploit | MIT | Upstream reference only |
| Relapse-Exploit | MIT | Upstream reference only |
| psfree-lapse | AGPL-3.0 | Upstream reference only |
| vue-after-free | GPL-3.0 | Upstream reference only |
| PS4 14 Afterglow | AGPL-3.0 | Separate technical reference only |
| afterglow-web | AGPL-3.0 | Upstream reference only |
| WebKitty | AGPL-3.0 | Feature/compatibility reference only |

Some links in Wobkot's README did not expose a root LICENSE file at the
checked path, so their exact license is not asserted here. No code or binaries
from those references are intentionally copied into XP WOBKOT.

Before copying any referenced implementation, patch, or binary, review its
exact file-level provenance, license, copyright notices, and any transitive
components. Where a component is AGPL/GPL, evaluate distribution and
corresponding-source obligations before integrating it. XP WOBKOT can
accommodate multiple licenses; it will not silently relicense third-party work.

## Upstream synchronization and excluded files

The source import was compared with the upstream Wobkot Git tree inspected on
2026-12-20. See [docs/UPSTREAM_SYNC.md](docs/UPSTREAM_SYNC.md) for the inspected
tree identity and the retained/excluded file list.

In particular, upstream `localhost.pem` was inspected and contains a
`PRIVATE KEY` PEM block. It is deliberately not copied into XP WOBKOT.
Upstream `host.py` depends on that local TLS certificate and is not used by
the GitHub Pages deployment. PS5-specific source files are also excluded
because this repository targets PS4 only. The PS4 payload is absent from the
upstream tracked tree and is listed in upstream's `.gitignore`; it must be
supplied separately with verified provenance before runtime integration.

## Important

A license on one repository does not automatically relicense code from a separate upstream dependency. Before adding any further exploit, payload, or kernel-stage files, verify the exact source, copyright, and license of those files and preserve all required notices.


## Separate Afterglow web-host reference

The project https://github.com/odiecay/pwn is used as a documentation and architecture reference only. Its Afterglow web-host folder is a separate distribution with AGPL-3.0-or-later components and additional raw13g/slopkit provenance and licensing caveats. XP WOBKOT does not copy its standalone exploit files, patch sets, or payload binaries. See `docs/FIRMWARE_MATRIX.md`.
