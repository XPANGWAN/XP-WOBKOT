# Third-party license inventory

This inventory distinguishes code actually vendored into XP WOBKOT from
projects cited by upstream documentation or consulted as references.

## Code currently vendored

| Component | Source | License | Treatment |
|---|---|---|---|
| Wobkot PS4/WebKit source | [ufm42/wobkot](https://github.com/ufm42/wobkot) | MIT, per upstream LICENSE.txt | Kept under vendor/wobkot/; original notice retained |

The Wobkot source tree's own README credits and links multiple research
projects. Those citations are not evidence that XP WOBKOT copied code from
each linked project.

## References checked

The following root license files were inspected as part of this review:

| Project | License observed | Copied into XP WOBKOT? |
|---|---|---|
| [CSSFontFace-Exploit](https://github.com/ntfargo/CSSFontFace-Exploit) | MIT | No |
| [Relapse-Exploit](https://github.com/ntfargo/Relapse-Exploit) | MIT | No |
| [psfree-lapse](https://github.com/Al-Azif/psfree-lapse) | AGPL-3.0 | No |
| [vue-after-free](https://github.com/Vuemony/vue-after-free) | GPL-3.0 | No |
| [PS4 14 Afterglow](https://github.com/Vaisah/ps4-14-afterglow) | AGPL-3.0 | No |
| [afterglow-web](https://github.com/well0nez/afterglow-web) | AGPL-3.0 | No |
| [WebKitty](https://github.com/ArabPixel/WebKitty) | AGPL-3.0 | No |

For some repositories referenced in Wobkot's README, a root LICENSE file
was not available at the path checked. Their exact license is therefore
unconfirmed here; no license is guessed and no code from those references is
intentionally included.

## Integration policy

XP WOBKOT can combine components under different licenses, but each copied
component must have a recorded origin, exact license/version, copyright and
notice requirements, and any applicable source-distribution obligations.
GPL/AGPL components require a separate distribution review before integration.
A project-level license does not automatically cover every dependency,
payload, patch, or binary in a repository.

This inventory is a development record, not legal advice. It must be updated
whenever new third-party files are added or their provenance changes.


## Additional reference reviewed

| Project | License/provenance observed | Copied into XP WOBKOT? |
|---|---|---|
| [odiecay/pwn](https://github.com/odiecay/pwn) | Repository contains MIT Wobkot notices and AGPL-3.0 Afterglow components; documents GoldHEN as GPL-3.0 and separately licensed payloads | No; reference only |

The reference host's `PAYLOADS.md` states that its legacy Wobkot `src/ps4/payload.bin` is not bundled because the correct payload depends on firmware. Its Afterglow binaries and patch sets are part of that separate distribution and have not been copied. See [REFERENCE_HOST_AUDIT.md](REFERENCE_HOST_AUDIT.md).
