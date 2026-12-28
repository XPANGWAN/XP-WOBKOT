# XP WOBKOT

**XP WOBKOT** is an independent PlayStation 4 host distribution maintained by **XPANGWAN**, built around the upstream [WebKitty](https://github.com/ArabPixel/WebKitty) host with XP black-and-pink branding.

## Open XP WOBKOT

**Main host (WebKitty interface):** https://xpangwan.github.io/XP-WOBKOT/

The main Pages URL opens the full WebKitty host. The XP dashboard and its diagnostics remain available separately at [XP dashboard](https://xpangwan.github.io/XP-WOBKOT/xp-dashboard/).

## Included WebKitty capabilities

- Automatic console and firmware detection.
- Firmware-specific WebKit and kernel exploit-chain selection.
- HEN flavor selection, including GoldHEN, nexHEN and HEN, with GoldHEN version selection.
- Payload browser and custom payload delivery to a PS4 payload listener on port 9020.
- Firmware-based offline caching, with cache manifests selected for the detected firmware.
- Automatic jailbreak, retry and reload options, plus the barebone jailbreak experience.
- Payload descriptions and unsupported-payload protections.
- Multiple languages, layouts and themes; XP's published build keeps the black-and-pink visual identity.
- Advanced payload visibility controls.
- Optional local network scanning and remote payload delivery when hosted locally with [PS4-Websrv](https://github.com/ArabPixel/ps4-websrv).

## Firmware compatibility

XP WOBKOT tracks the firmware compatibility declared by the pinned WebKitty upstream snapshot. WebKitty contains multiple exploit chains; a firmware being listed does **not** mean every chain or payload supports it.

| WebKitty route | Firmware range in upstream README |
|---|---|
| Have A Bad Time / Stack Uninitialized Read + BPF Double Free | 4.50–5.07 |
| Bad Hoist + sleirsgoevy's kexploit | 6.70–6.72 |
| CSSFontFace + Afterglow | 6.00–6.72 |
| PSFree + Lapse | 7.00–9.60 |
| CSSFontFace + Lapse | 7.00–11.02 |
| CSSFontFace + Netctrl | 9.00–11.02 |
| Wobkot (Slopkit) + Lapse | 9.00–12.02 |
| Wobkot (Slopkit) + Afterglow | 9.00–14.02 |
| Slopkit + Lapse | 10.00–12.02 |
| Slopkit + Netctrl | 12.50–13.00 |
| Slopkit + Relapse | 12.50–13.52 |
| Slopkit + Afterglow | 14.00–14.02 |
| Slopkit + Blackpool | 14.04 |
| HEN payload loader | 5.05 and later |

**14.05 status:** The pinned upstream source now contains an early 14.05 browser-exploit path and related fixes, but upstream's tested compatibility table still does not name a userland/kernel exploit pair for 14.05. Treat this path as experimental, not as a universally verified jailbreak. Reports indicate it may require retries and must be run again after a reboot. Do not update console firmware solely to use this host.

**Important distinction:** Wobkot's own route is documented through 14.02. WebKitty's 14.04 route is Slopkit + Blackpool, not Wobkot. Consult the [upstream WebKitty compatibility notes](https://github.com/ArabPixel/WebKitty#supported-by-this-repository) for exact chain limitations.

## Upstream synchronization

The vendored WebKitty submodule is pinned to commit `4fc48bcae30f19520f05753b0cdf296d6893d1c9` (2026-12-27). This sync advances seven commits beyond XP's previous pin, including 14.05 exploit-flow fixes, corrected worker paths, a missing font asset and cache-manifest entry, a 14.05 call-argument workaround, Linux payload compatibility updates, and exploit cleanup.

The original Wobkot source remains preserved under `vendor/wobkot/`; its standalone XP dashboard diagnostics are not a substitute for WebKitty's firmware-specific routing.

## Repository structure

| Path | Purpose |
|---|---|
| `vendor/webkitty/` | Pinned upstream WebKitty host (Git submodule) |
| `vendor/wobkot/` | Original Wobkot source and provenance |
| `assets/`, `index.html` | Preserved XP dashboard, firmware routing and diagnostics |
| `docs/` | Compatibility, synchronization and license records |
| `.github/workflows/` | Validation and GitHub Pages deployment |

## Licensing and credits

WebKitty remains **AGPL-3.0-or-later** and retains its upstream license and contributor credits. Wobkot remains **MIT** with its original notice. Other payloads, binaries, libraries and assets retain their respective authorship and license terms. The root XP MIT license applies only to original XP-authored files as described in `LICENSE`.

See [CREDITS.md](CREDITS.md), [third-party license inventory](docs/THIRD_PARTY_LICENSES.md), [upstream notices](UPSTREAM_NOTICES.md) and [WebKitty sync record](docs/WEBKITTY_SYNC.md).

XP WOBKOT is an independent project and is not affiliated with or endorsed by Sony Interactive Entertainment.
