# Third-party notices

This repository contains or derives from the following third-party work.
Keep these notices and licenses with any copy or redistribution.

## WebKit ARW and research base

- **Work:** `ZigZagBoi1/V14.00-v14.23-Research` — <https://github.com/ZigZagBoi1/V14.00-v14.23-Research>
- **Files affected:** `web/agent/arw23.js` (derived from `exploit/webkit/arw.js` with 14.23 observation hooks); parts of `web/agent/phases/08_krecon.js` and `web/agent/dq12_extra.js` follow the repository's research and conventions.
- **License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0), Copyright (c) 2026 Marwan Mohamed (@ZiggyVall). Full text: <https://creativecommons.org/licenses/by-nc/4.0/legalcode>
- **Changes:** firmware 14.23 gadget offsets and heap geometry, FontSeg spray/reclaim variant, recon logging hooks, 14.23 kernel stages and ELF loader stage.

## PS5 14.20 full WebKit chain (PR #415)

- **Work:** Unkown607, `PS5-14.20-WebKit-Chain`, merged as PR #415 into the research repository.
- **Reference:** <https://github.com/Unkown607/PS5-14.20-WebKit-Chain>
- **License:** MIT License, Copyright (c) 2026 Andrew-dll.
- **Use:** the kernel-stage design (GPU stale-PTE / fd-table reclaim, fake pipe kernel read/write, root / security_flags / sandbox escape, jitshm ELF load sequence) was used as the reference for the 14.23 implementation.

## PS5 14.23 port (PR #417)

- **Work:** nyck511, "payloads: PS5 14.23 PR #415-derived kernel R/W and ELF entry proof", PR #417 of the research repository.
- **Use:** 14.23 candidate offsets/calibration and the three-site `elfldr` firmware-selector patch (`0x22` -> `0x23`).

## Kernel offsets

- **Work:** `blitzedzz-3/ps5-14.23-kernel-rw`, <https://github.com/blitzedzz-3>
- **Use:** live-verified 14.23 kernel offsets and payload tooling (not bundled).

## ps5-payload-elfldr

- **Work:** `ps5-payload-dev/elfldr` (John Tornblom and contributors), <https://github.com/ps5-payload-dev/elfldr>
- **Files:** `web/agent/elfldr.elf` and `elfldr-src/`
- **License:** GNU General Public License v3.0 or later (see `elfldr-src/LICENSE`).
- **Notes:** `elfldr.elf` is the stock 394,480-byte build (SHA-256 `414b08604a058c6a464b13bdbc43b1cc200096bdbd1b16412b31c360e3856b84`). The matching source is included in `elfldr-src/`. The chain patches the firmware-selector compare in memory at load time; the file on disk is unmodified.

## kstuff-ng / ElKerninoStuff (not bundled)

- **Work:** `Fenix46/kstuff-ng-14.23` (ElKerninoStuff 0.1.0), maintainers Fenix46 and BreadJS; upstream kstuff-ng maintainers include sleirsgoevy, EchoStretch, drakmor and others.
- **Fixed build:** `PoxiiTV/kstuff-14.23-fixed` (v0.1.0-fixedcrt).
- **Use:** recommended follow-up payload; not included in this repository.

## ShadowMountPlus / ShadowMountPlus-14.23 (hosted on the project host, not bundled here)

- **Work:** `Fenix46/ShadowMountPlus-14.23` (1.7beta11-14.23), based on `drakmor/shadowMountPlus`.
- **License:** GPL-3.0-or-later.
- **Use:** hosted binary payload at `http://150.40.96.96/payloads/shadowmountplus.elf` (extracted from the unmodified upstream release zip) with license and source links in `http://150.40.96.96/payloads/README.txt`.

## ftpsrv (hosted on the project host, not bundled here)

- **Work:** `ps5-payload-dev/ftpsrv` v0.23, <https://github.com/ps5-payload-dev/ftpsrv>.
- **License:** GPL-3.0-or-later.
- **Use:** hosted optional payload at `http://150.40.96.96/payloads/ftpsrv-ps5.elf`.

## License of this repository

Files authored for this project are MIT licensed (see `LICENSE`).
`web/agent/arw23.js` remains subject to CC BY-NC 4.0 (non-commercial, attribution).
`web/agent/elfldr.elf` and `elfldr-src/` remain subject to GPL-3.0-or-later.
Because of the CC BY-NC component, redistribution of this bundle as a whole is
non-commercial only; the MIT-licensed parts may also be reused separately
under MIT.
