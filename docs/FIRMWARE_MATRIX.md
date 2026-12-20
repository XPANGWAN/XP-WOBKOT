# XP WOBKOT firmware compatibility matrix

This document separates an upstream source's advertised firmware range from
firmware-specific evidence and from XP WOBKOT's own readiness. These are not
interchangeable.

## XP WOBKOT engine

The vendored [Wobkot source](https://github.com/ufm42/wobkot) README declares
PS4 firmware **9.00–14.02**. Its PS4 implementation loads the PS4 Afterglow
module bundled inside Wobkot and then attempts to load:

`vendor/wobkot/src/ps4/payload.bin`

That payload is not present in the upstream Wobkot repository and is not
included in XP WOBKOT. Consequently, XP WOBKOT cannot complete its current
PS4 path on any firmware in the declared range.

| Firmware range | XP engine path | Required external file | XP status |
|---|---|---|---|
| 9.00–11.52 | Wobkot PS4 path | Firmware-compatible `src/ps4/payload.bin` | Source range declared; payload absent; not hardware-tested by XP |
| 12.00–14.02 | Wobkot PS4 path, including Wobkot's own bundled PS4 Afterglow module | Firmware-compatible `src/ps4/payload.bin` | Source range declared; payload absent; not hardware-tested by XP |

The range above is the upstream README's stated range. It is not a claim that
XP has tested every intermediate firmware revision. The XP launch gate stays
closed until the payload source, exact compatibility, licensing, and hardware
verification are established.

## Separate Afterglow web-host reference

The separate [odiecay/pwn Afterglow documentation](https://github.com/odiecay/pwn)
lists these exact firmware labels for its own Afterglow web-host build:

`12.00, 12.02, 12.50, 12.52, 13.00, 13.02, 13.04, 13.50, 13.52, 14.00, 14.02`

This is a reference project, **not the same distribution as the Afterglow
module bundled in Wobkot**. Its own README and technical notes contain
firmware-specific qualifications; do not infer that every listed revision has
the same evidence level or that its binaries can be transplanted into Wobkot.

XP records the exact labels in `assets/firmware.js` only to prevent accidental
overstatement when comparing reference material. They do not activate a
second engine or make a firmware launchable.

## Source and license review

- Wobkot is MIT-licensed; its original license is retained at
  `vendor/wobkot/LICENSE.txt`.
- The separate Afterglow web distribution declares AGPL-3.0-or-later for its
  Afterglow and patch-set components and includes additional provenance notes
  for raw13g and slopkit-derived files.
- The separate project's own third-party notes flag components whose
  licensing/provenance needs care. A repository-level AGPL notice does not
  automatically establish redistribution rights for every embedded upstream
  component or binary.
- XP WOBKOT therefore does not copy the separate project's exploit files,
  patch sets, or payload binaries in this integration step.

## Readiness rules

1. Unknown, malformed, non-PS4, and out-of-range browser versions are rejected.
2. Being inside Wobkot's advertised range does not mean the required payload is
   present.
3. A reference project's firmware list is informational only.
4. `canLaunch` remains `false` until a compatible payload with clear
   provenance and licensing is available and end-to-end testing is completed.
