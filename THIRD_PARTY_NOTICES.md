# Third-party notices

The retired custom 14.23 chain (archived at tag `pre-elnino` / branch
`legacy-14.23-chain`) is no longer served. The live host at `150.40.96.96` runs the
third-party works below. Keep these notices and licenses with any copy or
redistribution.

## ElNino

- **Work:** `BreadJS/elnino` — <https://github.com/BreadJS/elnino>
- **Authors:** BreadJS, Ascend & GK1899; PR credits n13ldo (14.00), siddhi ^^ (14.40 & 14.42).
- **License:** GNU General Public License v3.0 (see the upstream `LICENSE`).
- **Pinned commit:** `8f31ebde107afa98dbda9a8f5ab47c6e0e87f42e` (2026-12-24).
- **Hosted files:** `elnino/index.html`, `elnino/styles.css`, `elnino/project-logo.png`,
  `elnino/elfldr.elf`, `elnino/src/**`, and `elnino/LICENSE`.
- **Changes made for this host:** `index.html` title updated and the GitHub Pages
  fallback removed (loads local `src/main.js` only, shows the restart banner on load
  failure); `src/main.js` `pmUrl` changed to the self-hosted Payload Manager ELF
  `http://150.40.96.96/payloads/pldmgr_v0.6.6.elf` (comments updated accordingly).
  No exploit logic was changed.
- **Bundled `elfldr.elf`:** 394,480 bytes, SHA-256
  `64f883bd4270f5d265df0761913db550dbe9e8910169e2e637033ed954bebea5` (ElNino's build
  of ps5-payload-dev/elfldr). Upstream source:
  <https://github.com/ps5-payload-dev/elfldr>, GPL-3.0.

## PS5 Payload Manager

- **Work:** `itsPLK/ps5-payload-manager` v0.6.6 —
  <https://github.com/itsPLK/ps5-payload-manager>
- **License:** GNU General Public License v3.0.
- **Hosted file:** `payloads/pldmgr_v0.6.6.elf` — 2,845,144 bytes, SHA-256
  `a8034055d6f9beaf4dffa4601d6505172579ab0c5f16874966f3bae89efce39f`.
- **Notes:** This is ElNino's bundled build (patch commit
  `6047542d898e69f6f885607045421191e2ef3f04`, "loader: Patch elfldr and Payload Manager
  for 14.40"), not the unpatched upstream release asset (SHA-256
  `43817f3d8bc7ab7fde0d38b042b16bd5593999ffca00cbcceef0d9efde087e43`).
  Source: upstream repository above and ElNino commit `6047542`.

## ElKerninoStuff / kstuff-ng

- **Work:** `Fenix46/kstuff-ng-14.23` releases v0.1.5 and v0.1.4 —
  <https://github.com/Fenix46/kstuff-ng-14.23>
- **Authors:** Fenix46, BreadJS and contributors; 0.1.5 rest-mode wake fix by
  Pyro1992 and Zha0yuE; 0.1.4 fast-race change by eymenhuda (PR #17).
- **License:** GNU General Public License v3.0.
- **Hosted files:**
  - `payloads/kstuff.elf` (0.1.5) — 2,031,528 bytes, SHA-256
    `0c6c39e512a52aba6f5075dbb699a60aa76f9848e13e4f323e7f4115c577a7c2`
  - `payloads/kstuff-0.1.4.elf` (0.1.4 fallback) — 2,031,528 bytes, SHA-256
    `f8bcdcb34d06631cdc307df6a4b5aab83c09bb1fc6eb839470f4ddfbea02f4d9`
- **Notes:** Unmodified upstream release binaries. Supported profiles listed by the
  release notes: 14.00, 14.10, 14.20, 14.22, 14.23, 14.40, 14.42.

## ShadowMountPlus

- **Work:** `Fenix46/ShadowMountPlus-14.23`, based on `drakmor/ShadowMountPlus`.
- **Source:** <https://github.com/Fenix46/ShadowMountPlus-14.23>
- **License:** GNU General Public License v3.0.
- **Hosted files:**
  - `payloads/shadowmountplus.elf` (1.7beta11-14.23.2) — 3,614,944 bytes, SHA-256
    `daa33717855bfb01d3ba25142472e7840c1c6e56946015364bb8b107e210c63e`
  - `payloads/ShadowMountPlus_1.7beta11-14.23.2.zip` — 1,901,831 bytes, unmodified
    upstream archive.
- **Notes:** Extracted unmodified from the upstream release archive. Release notes
  list SceShellCore offsets for 14.00, 14.10, 14.20, 14.22, 14.23, 14.40 and 14.42.

## ftpsrv

- **Work:** `ps5-payload-dev/ftpsrv` v0.23 —
  <https://github.com/ps5-payload-dev/ftpsrv>
- **License:** GNU General Public License v3.0.
- **Hosted file:** `payloads/ftpsrv-ps5.elf` — 192,728 bytes, SHA-256
  `93a20d6279e41af4a3d7c5d19edfa7954711a30e6dee921f7a33f3e447ef2ab9`.
- **Notes:** Unmodified upstream release binary; optional generic payload. v0.23
  release notes add SELF decryption on firmware 14.23.

## License text

The GPL-3.0 license text is hosted at
<http://150.40.96.96/payloads/LICENSE-GPL-3.0.txt>. All binaries belong to their
respective authors; the upstream repositories above are authoritative.

## Archived work

The retired in-house 14.23 chain (including its CC BY-NC 4.0 WebKit research base,
elfldr source, portal and evidence files) is not served from this host or included in
the current tree. It remains available at the `pre-elnino` tag and
`legacy-14.23-chain` branch for historical reference, with the original license and
credits notices from commit `6864910`.

## Repository license

The notice and documentation in this repository are MIT licensed (see `LICENSE`).
This project is not affiliated with Sony Interactive Entertainment. No game dumps or
piracy files are hosted or linked.
