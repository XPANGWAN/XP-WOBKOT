# XP WOBKOT firmware compatibility matrix

This document separates the upstream Wobkot source range, a separate third-party host's routing architecture, and XP WOBKOT's own readiness. These are not interchangeable.

## Vendored Wobkot source

The [ufm42/wobkot](https://github.com/ufm42/wobkot) README declares PS4 firmware **9.00–14.02**. Its PS4 implementation requests:

`vendor/wobkot/src/ps4/payload.bin`

That file is not present in the upstream tracked source and is not included in XP WOBKOT. The original Wobkot source tree is preserved, but XP has not connected it to the dashboard.

| Firmware range | Upstream Wobkot source statement | XP status |
|---|---|---|
| 9.00–14.02 | Wobkot README declares this overall PS4 range | Source preserved; runtime not connected; no XP hardware verification |

The upstream range does not mean one identical payload works across all firmware versions.

## Separate Wobkot + Afterglow host reference

The independently maintained [odiecay/pwn](https://github.com/odiecay/pwn) repository documents a more specific architecture for its own host:

| Firmware range | Third-party reference route | Payload note |
|---|---|---|
| 9.00–11.52 | Wobkot legacy path | Firmware-compatible raw `src/ps4/payload.bin` required; not bundled by that project |
| 12.00–13.52 | Afterglow full chain | That project's distribution includes its own payloads |
| 14.00–14.02 | Wobkot WebKit primitive + Afterglow kernel path, with Afterglow fallback | That project's own Afterglow payload and patch set |

This is a **reference architecture only**. It is not the same distribution as the Afterglow module bundled in upstream Wobkot, and it is not implemented or verified by XP WOBKOT. Do not transplant its firmware claims, binaries, offsets, or patch sets into XP without a separate review.

See [RUNTIME_INTEGRATION_AUDIT.md](RUNTIME_INTEGRATION_AUDIT.md) and [REFERENCE_HOST_AUDIT.md](REFERENCE_HOST_AUDIT.md).

## Licensing and provenance

- Vendored Wobkot source is MIT-licensed; its original notice is retained.
- The separate reference host identifies its Afterglow component as AGPL-3.0 and identifies GoldHEN as a separate GPL-3.0 project.
- The reference project's legacy raw payload is not bundled; any payload added to XP must have its own verified origin and license.
- No binaries, Afterglow patch sets, or exploit source from the separate host were copied into XP in this review.

Different licenses can coexist, but every imported component needs its own origin, exact version, license, notice requirements, and source-distribution review.

## XP readiness rules

1. Unknown, malformed, non-PS4, and out-of-range browser versions are rejected.
2. A firmware being within an upstream advertised range does not mean XP has a complete runtime or a matching payload.
3. Third-party routing and test claims remain attributed to their authors.
4. `canLaunch` remains `false` until the selected path has verified provenance, licensing, complete asset checks, and end-to-end testing on owned hardware.
