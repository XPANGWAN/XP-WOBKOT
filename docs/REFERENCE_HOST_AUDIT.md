# External Wobkot + Afterglow host review

Review date: 2026-12-20

## Reference examined

- Repository: https://github.com/odiecay/pwn
- Upstream Wobkot: https://github.com/ufm42/wobkot
- Separate Afterglow web host: https://github.com/well0nez/afterglow-web

The reference host documents this PS4 routing architecture:

| Firmware | Reference route |
|---|---|
| 9.00–11.52 | Wobkot legacy path; firmware-matched external raw payload required |
| 12.00–13.52 | Afterglow full chain |
| 14.00–14.02 | Wobkot WebKit primitive with Afterglow kernel path; Afterglow fallback documented |

This is a third-party project's routing table, not a tested XP WOBKOT route. The repository itself describes its own firmware coverage and validation. XP does not inherit its claims or test results.

## Payload and license findings

- The reference project's `PAYLOADS.md` says its legacy Wobkot raw `src/ps4/payload.bin` is deliberately not bundled because the correct file depends on firmware.
- It says the Afterglow host includes GoldHEN, ps4-hen and a 14.02 patch set for its own 12.00–14.02 route.
- The reference README identifies Wobkot as MIT, Afterglow as AGPL-3.0, and payloads as independently licensed third-party software.
- Its `THIRD_PARTY.md` identifies GoldHEN as a separate GPL-3.0 project and says any added legacy payload retains its author's license.
- A repository-level license is not enough to establish the redistribution terms of every payload, patch, or embedded dependency.

## XP WOBKOT decision

No files or binaries from this reference host were copied in this review. In particular, XP does not copy its GoldHEN/ps4-hen binaries, patch sets, or legacy payload.

The project remains source-only at the runtime boundary. Its current Wobkot upstream path and its external Afterglow reference are documented separately. The dashboard launch gate remains closed.

Before considering any component for import, record its exact upstream commit, file-level provenance, license, binary hash, firmware mapping, redistribution terms, and all required source/notices. Then review the full static asset path and validate on owned hardware. Never substitute one firmware's payload for another.

## Limitations

This is a repository/documentation audit, not an exploit execution or hardware test. The third-party host's claims are attributed to that project and have not been independently verified by XPANGWAN.
