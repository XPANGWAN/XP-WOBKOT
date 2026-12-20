# XP WOBKOT

**XP WOBKOT** is an independent PS4 host and integration project maintained by **XPANGWAN**.

## Firmware paths

| Firmware | Path | XP WOBKOT status |
|---|---|---|
| PS4 9.00–14.02 | [ArabPixel/WebKitty](https://github.com/ArabPixel/WebKitty), with the pinned Wobkot/Afterglow route | Upstream host included. XP launch remains disabled until required payload files and hardware checks are complete. |
| PS4 14.04 | [SaudiDos/1404hen](https://github.com/saudid0s/1404hen) | Separate upstream HEN project, now documented and linked by XP WOBKOT. It is not part of Wobkot and is not launched by the XP Pages host. |

**14.04 is not “Wobkot 14.04”.** It uses a separate exploit/HEN project and a different host workflow. The upstream README describes a Python server/runner; check its current instructions, model compatibility and issue tracker before use. XPANGWAN has not independently hardware-tested or integrated this route.

## Open the project

GitHub Pages: https://xpangwan.github.io/XP-WOBKOT/

The published WebKitty host covers the Wobkot path. Firmware 14.04 users must consult the [official 1404hen repository](https://github.com/saudid0s/1404hen); this Pages site does not proxy or execute its server workflow. A successful page load is not proof that jailbreak succeeded. Never update firmware merely to test a host.

## Repository contents

| Path | Purpose |
|---|---|
| `vendor/webkitty/` | Pinned upstream WebKitty host |
| `vendor/wobkot/` | Original Wobkot source and provenance |
| `assets/`, `index.html` | XP dashboard, firmware routing and diagnostics |
| `docs/` | Compatibility and license records |
| `.github/workflows/` | Validation and Pages deployment |

## Licensing

WebKitty remains AGPL-3.0, Wobkot remains MIT, and third-party files retain their own notices. 1404hen is referenced but no exploit code or binaries from it are copied into XP WOBKOT by this update. The top-level XP MIT license applies only to original XP-authored files as described in `LICENSE`.

See [CREDITS.md](CREDITS.md), [THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md) and [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md).

XP WOBKOT is independent and is not affiliated with or endorsed by Sony Interactive Entertainment.
