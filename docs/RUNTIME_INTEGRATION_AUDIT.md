# Wobkot runtime integration audit

Review date: 2026-12-20

## Result

The upstream runner is a self-contained page rooted at `vendor/wobkot/`.
Its entry document loads `src/main.js`; the runner then loads its own
relative scripts. Keep this directory structure intact and do not rewrite
upstream paths to point at dashboard assets.

The current path chain observed in the vendored source is:

1. `vendor/wobkot/index.html` loads `src/main.js`.
2. `src/main.js` loads `src/misc.js`.
3. On a PS4 user agent, it loads `src/ps4/impl.js`, then
   `src/userland.js`, then `src/kernel.js`.
4. The PS4 implementation loads `src/ps4/afterglow.js` for versions
   through 14.02.
5. After the kernel stage, the PS4 implementation requests
   `src/ps4/payload.bin`.

All these relative URLs resolve against the runner document or the worker
script location, so the upstream directory layout is part of its runtime
contract. A GitHub Pages project-site deployment adds the repository prefix
before `vendor/wobkot/`; using root-absolute `/src/...` URLs or moving the
runner to the site root would break this contract.

## Blocking requirements

- `vendor/wobkot/src/ps4/payload.bin` is absent from the upstream tracked
  source and from XP WOBKOT.
- No payload is synthesized, silently substituted, or fetched from an
  unverified release.
- The dashboard does not embed, iframe, import, or navigate to the upstream
  runner. The original runner remains source-only.
- The runtime's firmware range check is not a substitute for payload
  provenance, exact build compatibility, or real-console verification.
- The worker implementation contains a separate script-loading path and
  must be audited independently before any worker-based integration.

## Safe integration sequence

1. Keep the upstream runner isolated under `vendor/wobkot/`.
2. Verify every referenced static file and URL layout in CI.
3. Establish the payload's exact origin, hash, license, firmware mapping, and
   redistribution permissions before adding it.
4. Review the complete browser/worker execution path and error handling.
5. Only after those checks, design a clearly labeled opt-in integration
   boundary and perform controlled hardware validation.
6. Keep the XP dashboard launch gate closed until the complete chain has
   passed verification.

## Current status

This audit is static source inspection only. It does not execute the exploit,
validate a payload, or prove compatibility on any PS4 firmware.
