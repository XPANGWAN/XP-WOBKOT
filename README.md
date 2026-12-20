# XP WOBKOT

**XP WOBKOT** is an independent PS4 host project maintained by **XPANGWAN**.

## Ready host

The full host is supplied by the pinned [ArabPixel/WebKitty](https://github.com/ArabPixel/WebKitty) upstream project, included as a Git submodule at `vendor/webkitty/`.

- Upstream version: pinned commit `2d6d92a2e4d67b3ec81c4ae82205bc2bf7b7cdaf`.
- Upstream license: **AGPL-3.0**. Its license and copyright notices remain with the upstream source.
- The upstream compatibility table documents Wobkot (Slopkit) + Afterglow for PS4 firmware **9.00–14.02**.
- XP WOBKOT does not claim authorship of the upstream exploit code, payloads, or research.
- The Pages workflow checks out the submodule and publishes that host. The upstream CNAME is removed so it cannot take over this project's Pages domain.

## Open the host

GitHub Pages: https://xpangwan.github.io/XP-WOBKOT/

The upstream host may offer to redirect PS4 browsers to its HTTP host for compatibility with local payload-loader workflows. That redirect is controlled by the upstream host. Do not treat a successful page load as proof that jailbreak succeeded; the result must be confirmed on the console.

## Repository contents

| Path | Purpose |
|---|---|
| `vendor/webkitty/` | Complete pinned upstream WebKitty host (submodule) |
| `vendor/wobkot/` | Original Wobkot source retained for provenance and comparison |
| `assets/`, `index.html` | XP dashboard source retained in the repository |
| `docs/` | Compatibility, licensing, and integration notes |
| `.github/workflows/` | Validation and Pages deployment |

## Licensing

The top-level `LICENSE` applies only to original XP-authored files where stated. WebKitty remains under **AGPL-3.0** in its own submodule, and Wobkot retains its upstream **MIT** notice. Payloads and other third-party components keep their own licenses and attributions. See [CREDITS.md](CREDITS.md), [THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md), and [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md).

## Important limitations

- Firmware compatibility claims are attributed to the upstream WebKitty project; XPANGWAN has not independently hardware-tested every firmware in the range.
- Console state, firmware revision, browser behavior, and the selected HEN/payload matter. No website can guarantee a successful jailbreak on every console.
- Keep the console on the firmware you intend to use; do not update it merely to test this host.

## Credits

Thanks to ArabPixel, ufm42, and all researchers and contributors credited by the upstream projects. XP WOBKOT is an independent distribution and is not affiliated with or endorsed by Sony.
