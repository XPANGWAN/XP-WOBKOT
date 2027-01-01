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
- Multiple languages and layouts; XP's published build keeps a fixed black-and-pink identity and does not expose upstream theme options.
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
| FontFace + Exlpo (DCE ctx UAF) | 14.05 |
| HEN payload loader | 5.05 and later |

**14.05 status:** The latest upstream compatibility table identifies the route as **FontFace + Exlpo (DCE ctx UAF)**. Keep it distinct from Wobkot/Afterglow and Slopkit/Blackpool. This upstream classification is not a claim of independent hardware validation by XP WOBKOT; reliability may vary by console state. Do not update console firmware solely to use this host.

**Important distinction:** Wobkot's own route is documented through 14.02. WebKitty's 14.04 route is Slopkit + Blackpool, not Wobkot. Consult the [upstream WebKitty compatibility notes](https://github.com/ArabPixel/WebKitty#supported-by-this-repository) for exact chain limitations.

## Upstream synchronization

The vendored WebKitty submodule is updated to commit `dca53fd56be9fee76b3596b84f8184c4526b0ca9` (2026-12-31), three upstream commits beyond the previous XP pin. This sync restores French language resources, updates PS4 Debug NG to 1.3.5, adds VAF Install Slop and app-update block/unblock payloads, forces Bad Hoist into Barebone mode, increases Wobkot getter spray, adds a userland-failure guard and PS4-Kstuff, and adjusts payload loading. Upstream theme changes are deliberately not integrated into XP's interface: the existing black-and-pink design remains fixed and the theme selector stays disabled.

**Payload/cache note:** upstream removes the permanent-UART payload from offline cache manifests; the payload catalog entry remains and is marked as requiring internet. PS4-Kstuff requires an active payload server and internet access.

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
