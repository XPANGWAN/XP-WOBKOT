# Wobkot upstream synchronization record

Review date: 2026-12-20

Upstream repository: https://github.com/ufm42/wobkot
Upstream branch inspected: main
Inspected upstream Git tree: `728f9889e9ebf65fb2f010494fab36f10f4413e6`
Upstream license: MIT (`LICENSE.txt`)

## Files retained

The following upstream runtime files are present in `vendor/wobkot/`:

- `index.html`
- `src/main.js`
- `src/misc.js`
- `src/userland.js`
- `src/kernel.js`
- `src/lapse.js`
- `src/thread.js`
- `src/worker.js`
- `src/ps4/impl.js`
- `src/ps4/afterglow.js`

Their content was checked against the inspected upstream tree; the imported source files match the upstream tree blob identities for this snapshot. The upstream MIT license and README are retained.

## Deliberately excluded upstream files

- `localhost.pem`: excluded because inspection confirmed it begins with a `PRIVATE KEY` PEM block. It is a development TLS key and must not be distributed as a project asset.
- `host.py`: excluded because the upstream helper loads `localhost.pem` and binds a local HTTPS server. XP WOBKOT uses GitHub Pages HTTPS instead; the helper is not used by the static deployment.
- `src/ps5/impl.js` and `src/ps5/relapse.js`: excluded because XP WOBKOT's scope is PS4 only.
- `src/ps4/payload.bin`: not present in upstream's tracked tree. The upstream `.gitignore` excludes it and its README instructs users to supply it separately. No payload is fabricated or downloaded from an unverified source.
- PS5 payload files `src/ps5/elfldr.elf` and `src/ps5/kexp.bin`: excluded; outside project scope and not supplied as tracked source.

## Integration boundary

The XP dashboard currently performs firmware classification and reports payload availability. It does **not** load or execute the vendored Wobkot runtime. The original runner remains in the vendor folder for source preservation and review. Connecting the runtime is a separate integration step and must not be presented as complete until its required files, HTTPS paths, compatibility, and hardware behavior have been verified.

## Resynchronization rule

When updating Wobkot, record the new upstream commit/tree, compare every changed file, preserve the MIT notice, re-check any newly added helper or binary, and update this document. Never copy a private key, payload, or other generated binary merely because it appears in a third-party release.
