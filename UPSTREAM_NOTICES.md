# Upstream notices

## WebKitty

- Project: https://github.com/ArabPixel/WebKitty
- Included at: `vendor/webkitty/` (Git submodule)
- Pinned upstream commit: `2d6d92a2e4d67b3ec81c4ae82205bc2bf7b7cdaf`
- License: AGPL-3.0
- The upstream LICENSE, credits, and copyright notices are retained in the submodule.
- The Pages workflow copies the submodule into the deployment artifact, removes the upstream CNAME so it cannot claim the XP Pages domain, and changes only the HTML document title to identify the XP distribution. The deployment workflow is part of the corresponding source.

## Wobkot

- Project: https://github.com/ufm42/wobkot
- Retained location: `vendor/wobkot/`
- License supplied by upstream: MIT
- The original MIT notice remains at `vendor/wobkot/LICENSE.txt`.
- Wobkot's own README credits the researchers and projects on which its implementation builds.

## License boundaries

The top-level XP license does not replace the AGPL-3.0 terms for WebKitty or the MIT terms for Wobkot. Payloads and other third-party files retain their individual notices and terms. See [docs/THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md).

XPANGWAN does not claim authorship of WebKitty, Wobkot, their exploit research, or their payloads. This independent project is not affiliated with or endorsed by Sony.
