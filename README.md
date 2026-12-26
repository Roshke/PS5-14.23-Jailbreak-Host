# PS5 14.xx Jailbreak Host — ElNino

> **Notice (2026-12-25):** The custom PS5 14.23 WebKit chain that used to live in this
> repository is **retired**. It is preserved in git history on the
> `legacy-14.23-chain` branch and the `pre-elnino` tag. This repository is now only
> a notice and credits page; the public host runs **ElNino** instead.

Want to host it yourself? See **[SELF_HOSTING.md](SELF_HOSTING.md)** for a basic
LAN (PC) and VPS setup guide.

The host at **`150.40.96.96`** now serves the **ElNino** WebKit jailbreak by
**BreadJS**, **Ascend** & **GK1899** for PS5 firmware:

**14.00, 14.10, 14.20, 14.22, 14.23, 14.40 and 14.42.**

| | |
| --- | --- |
| **DNS** | `150.40.96.96` |
| **Web / instructions** | <https://150.40.96.96/> (Let's Encrypt IP certificate) or <http://150.40.96.96/> |
| **Guide (chain)** | `https://manuals.playstation.net` (accept the self-signed certificate warning) |
| **Supported** | Firmware 14.00, 14.10, 14.20, 14.22, 14.23, 14.40, 14.42 |
| **Verified** | Retail PS5 Pro on 14.23; other listed firmwares are covered by the upstream release notes |

## What the host does

1. Set the console DNS to `150.40.96.96` and open **User's Guide**; the ElNino chain
   runs there and starts the ELF loader on port 9021.
2. ElNino automatically loads a self-hosted copy of **Payload Manager v0.6.6**.
3. Open Payload Manager (`http://<console-ip>:8084`), upload the hosted 14.xx payloads
   from **Get Payloads → Upload ELF Payload**, then either load them from the
   **Dashboard** or add them to **Autoload**:
   `kstuff` → Add Delay (~90–120 s) → `ShadowMountPlus` → optional `ftpsrv`.
4. Everything is tethered to memory; re-run the chain after a reboot.

Step-by-step instructions, payload downloads and SHA-256 hashes are on the live host:
**<http://150.40.96.96/>**.

The DNS server hijacks the User's Guide hosts, blocks Sony/PlayStation
update/telemetry/PSN domains, and resolves the rest of the internet normally. Turn
Automatic Downloads off as a second layer. No PSN account is required.

## What the host serves

All files are **prebuilt upstream releases**; nothing is compiled by this host.

| Component | Credit / source | Hosted file and SHA-256 |
| --- | --- | --- |
| **ElNino chain** | [BreadJS/elnino](https://github.com/BreadJS/elnino) — BreadJS, Ascend & GK1899. Pinned commit `8f31ebde107afa98dbda9a8f5ab47c6e0e87f42e`; GPL-3.0. Host copy changes only: removed the upstream GitHub Pages fallback and pointed `pmUrl` at the self-hosted Payload Manager. | `/elnino/` (JS/HTML), `elfldr.elf` 394,480 B `64f883bd4270f5d265df0761913db550dbe9e8910169e2e637033ed954bebea5` |
| **Payload Manager v0.6.6** | [itsPLK/ps5-payload-manager](https://github.com/itsPLK/ps5-payload-manager), [ElNino's patched build](https://github.com/BreadJS/elnino) (commit `6047542`, 14.40 firmware check); GPL-3.0. | `pldmgr_v0.6.6.elf` — 2,845,144 B — `a8034055d6f9beaf4dffa4601d6505172579ab0c5f16874966f3bae89efce39f` |
| **ElKerninoStuff 0.1.5 (kstuff)** | [Fenix46/kstuff-ng-14.23](https://github.com/Fenix46/kstuff-ng-14.23) — Fenix46, BreadJS and contributors; GPL-3.0. | `kstuff.elf` — 2,031,528 B — `0c6c39e512a52aba6f5075dbb699a60aa76f9848e13e4f323e7f4115c577a7c2` (0.1.4 fallback: `kstuff-0.1.4.elf`, `f8bcdcb34d06631cdc307df6a4b5aab83c09bb1fc6eb839470f4ddfbea02f4d9`) |
| **ShadowMountPlus 1.7beta11-14.23.2** | [Fenix46/ShadowMountPlus-14.23](https://github.com/Fenix46/ShadowMountPlus-14.23), based on [drakmor](https://github.com/drakmor); GPL-3.0. | `shadowmountplus.elf` — 3,614,944 B — `daa33717855bfb01d3ba25142472e7840c1c6e56946015364bb8b107e210c63e` |
| **ftpsrv v0.23** (optional) | [ps5-payload-dev/ftpsrv](https://github.com/ps5-payload-dev/ftpsrv); GPL-3.0. | `ftpsrv-ps5.elf` — 192,728 B — `93a20d6279e41af4a3d7c5d19edfa7954711a30e6dee921f7a33f3e447ef2ab9` |

Payloads are served uncompressed at **`http://150.40.96.96/payloads/`** with GPL-3.0
license text and a README. Release notes coverage: ElNino, ElKerninoStuff 0.1.5 and
ShadowMountPlus 1.7beta11-14.23.2 list all seven firmwares above; Payload Manager is
ElNino's patched build; ftpsrv v0.23 is a generic optional payload verified on 14.23.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license details.

## Credits

- **BreadJS**, **Ascend** & **GK1899** — ElNino.
- **itsPLK** — PS5 Payload Manager.
- **Fenix46**, **BreadJS** and the kstuff-ng maintainers — ElKerninoStuff / kstuff.
  0.1.5 rest-mode wake fix by **Pyro1992** and **Zha0yuE**; 0.1.4 fast-race change
  by **eymenhuda** (PR #17).
- **drakmor** — original ShadowMountPlus; **Fenix46** — 14.xx fork.
- **ps5-payload-dev** (John Törnblom and contributors) — elfldr and ftpsrv.
- ElNino credits: SSN (Jaden Miller) for userland R/W; TFujiwara; discodrew;
  UnknownLabs community; n13ldo (14.00 fixes); siddhi ^^ (14.40 & 14.42 support).

Credits and license notices for the retired 14.23 chain remain in the archived tag
`pre-elnino`.

## Archive

- **Old in-house 14.23 chain:** tag `pre-elnino` and branch `legacy-14.23-chain`
  (commit `6864910`). It is no longer served or developed.
- **This repository:** notice and credits only.

## License

The notice and documentation in this repository are MIT licensed (see [LICENSE](LICENSE)).
Third-party components remain under their own licenses (GPL-3.0 for ElNino, Payload
Manager, kstuff, ShadowMountPlus, elfldr and ftpsrv). This host is not affiliated with
Sony Interactive Entertainment. For use on your own console only. No game dumps or
piracy files are hosted or linked.
