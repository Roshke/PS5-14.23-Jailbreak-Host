# PS5 14.23 WebKit Chain

A tethered WebKit exploit chain and ELF loader for retail PlayStation 5 consoles on firmware **14.23**.

The chain starts in the User's Guide browser (WebKit), gets userland read/write, then kernel read/write, root, a sandbox escape and executable `jitshm` mappings, and finally loads an ELF loader that spawns `socksrv` on TCP **9021**. A reboot clears everything.

## Status

- **Verified end-to-end on a retail PS5 Pro, firmware 14.23, on 2026-12-22.** Three consecutive runs: the chain loaded `elfldr.elf` and opened port 9021; a second ELF payload ran and passed its kernel read/write self-test; a kernel dump payload transferred 51,912,768 bytes with 0 failed chunks.
- Tethered: all changes are in memory only.
- Other PS5 models on 14.23 and all other firmware versions are untested. The bundle is built for 14.23 only.
- This bundle does not include kstuff or FPKG patches. It gives you the ELF loader on 9021.

## Layout

```
web/                     static bundle served for manuals.playstation.net
  index.html             loader page (served for /document/<lang>/ps5/... paths)
  rc.js                  static heap geometry / stage configuration
  agent/
    compat.js            environment shim (logging, beacon transport, globals)
    arw23.js             FontFace UAF -> userland arbitrary read/write (14.23 build)
    phases/08_krecon.js  FontSeg ARW stage, SROP/native stage hand-off
    dq12_extra.js        kernel R/W, root, sandbox escape, jitshm, ELF load
    elfldr.elf           stock elfldr (sha256 414b0860...; fetched by the chain)
elfldr-src/              matching elfldr source, GPL-3.0 (see its LICENSE)
evidence/VERIFIED_RUN.md timings and key beacon output from the verified runs
LICENSE                  MIT (our code; see THIRD_PARTY_NOTICES.md for bundled third-party parts)
THIRD_PARTY_NOTICES.md   attribution and third-party license notes
```

## Quick start (public host)

1. On the PS5: **Settings -> Network -> Settings -> Set Up Internet Connection -> your network -> Advanced Settings -> DNS Settings -> Manual**.
   Set **Primary DNS** to `150.40.96.96` and **Secondary DNS** to `0.0.0.0`.
2. Open **Settings -> Guide & Tips, Health & Safety, and Other Information -> User's Guide**.
3. Accept the self-signed certificate warning for `manuals.playstation.net` (press Cross; sometimes it needs a second press).
4. The page stays dark while the chain runs (about 20-60 seconds). Wait for the system notification **"Serving ELF loader on &lt;console-ip&gt;:9021"**.
5. From a PC on the same network, send payloads to port 9021 (see below). You can switch DNS back to Automatic once the notification appears.

The public host answers only `manuals.playstation.net` and `ps5.np.playstation.net`; every other DNS query is refused, so other console network features will not resolve while it is the configured DNS.

## Sending payloads after the chain

The loader on TCP 9021 accepts a raw ELF, a console path, or an `http(s)://` URL to fetch:

```sh
# raw ELF upload
nc -N <ps5-ip> 9021 < payload.elf        # older netcat: nc -q0 <ps5-ip> 9021 < payload.elf

# or let the console fetch it from a URL
echo "http://<pc-ip>:8000/payload.elf" | nc -N <ps5-ip> 9021
```

TCP 9021 is an unauthenticated root-level payload server on the console's LAN interface. Keep it on a trusted network and reboot when you are done.

### Recommended payloads for 14.23

1. **kstuff for 14.23** (ElKerninoStuff 0.1.0). The official v0.1.0 `kstuff.elf` crashes with SIGILL on 14.23: it was built with a payload SDK whose startup code does not know firmware 14.23. Use the fixed build from [PoxiiTV/kstuff-14.23-fixed](https://github.com/PoxiiTV/kstuff-14.23-fixed) (release `v0.1.0-fixedcrt`), or relink with the current SDK. Wait for the separate **"FPKG patch installed successfully"** notification before installing anything.
2. **ShadowMountPlus 14.23** ([Fenix46/ShadowMountPlus-14.23](https://github.com/Fenix46/ShadowMountPlus-14.23)) for fPKG mounting and the installer web UI on port 10101.
3. Optional: **ftpsrv** ([ps5-payload-dev/ftpsrv](https://github.com/ps5-payload-dev/ftpsrv)), `nanodns`, and so on.

Native PS5 fPKGs (e.g. `PPSA17221`) install and launch. PS4 fPKGs do not launch with the 14.23 no-TF build yet. Payload order: kstuff -> ShadowMountPlus -> extras.

## How it works

1. **WebKit userland.** `CSSSegmentedFontFace::fontRanges()` reentrancy UAF. The upstream fix (`425cd4e565`) is not present in Sony's WebKit-1400 build: a `FontFace.prototype.then` getter re-enters `fontRanges()` at different sizes and frees the bucket array the outer frame is still writing through. `ArrayBuffer(192)` carriers reclaim the overlap (2048 sprays starting at step 4 on 14.23). `arw23.js` turns this into arbitrary read/write and native call primitives.
2. **SROP.** The 14.23 `ucontext`/`mcontext` layout is shifted by `+0x10` compared with 14.20/14.22 (`rip` at `0xf0`, `rsp` at `0x108`, `cs`/`ss` at `0xf8`/`0x110`, ...). `sigreturn` works with the genuine gate fields left untouched.
3. **Kernel read/write.** GPU stale-PTE and fd-table reclaim leaves a forged descriptor entry pointing at a freed `struct file` we control. A fake pipe gives kernel read/write; the KASLR slide is recovered from a leaked ops pointer.
4. **Root and escape.** `ucred` is patched to root. `security_flags` is written through GPU DMA (it is not CPU-writable). The ShellUI process directories are re-rooted to `rootvnode` to leave the sandbox.
5. **Exec.** `jitshm` alias mappings give RWX memory; a small native stage sets up a stack and calls the ELF loader image. Note: the `ucred` capability bit at `+0x6f` (`0x20`) gates execute permission for newly created `jitshm` mappings, so the ELF mapping is created before the bit is cleared and the bit is cleared again before the ELF entry is called.
6. **ELF load.** The chain fetches `/agent/elfldr.elf` over HTTPS, patches the firmware-selector compare in memory (`81 fb 00 00 22 14` -> `... 23 ...`) so the loader accepts 14.23, copies the `PT_LOAD` segments into the mapping, applies `R_X86_64_RELATIVE` relocations and calls the entry point with `payload_args`. `elfldr` then listens on TCP 9021.

Interesting details for other firmware ports: the 14.23 `ucontext` shift, the `fastStages` (0, 2048, 4) FontSeg spray geometry, and the cred-bit ordering rule above. Earlier 14.23 work (offsets, kernel dump, tooling) is in the notes linked from the research repositories below.

## Hashes (SHA-256)

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `web/index.html` | 1,931 | `add926ccacddf9cfed13ea35f49d81a7c604ded175935ee790f07006bfd3f4bb` |
| `web/rc.js` | 505 | `41788244ba3170dae4f02df4bd3188fb6405c4b891cc92a11addad18dc0182a5` |
| `web/agent/compat.js` | 5,350 | `82267577aa53d150411922c846b3e027c9bebe46332b41e8a3093646e7cb736f` |
| `web/agent/arw23.js` | 66,751 | `c2a6b85478ba1476425683440e0525c7153500d0f1196a7308b0f35b2db0e82b` |
| `web/agent/phases/08_krecon.js` | 190,684 | `56a754bc4192b71e7f33720576c6e65fd75298eed1d8c91c0dab621de803f384` |
| `web/agent/dq12_extra.js` | 128,993 | `931455ac67174ac89ccc660632c3d35b340bbb8dba7e90e4b3425db6ae25e190` |
| `web/agent/elfldr.elf` | 394,480 | `414b08604a058c6a464b13bdbc43b1cc200096bdbd1b16412b31c360e3856b84` |

## Self-hosting

`web/` is fully static; all URLs inside the scripts are absolute (`/rc.js`, `/agent/...`). To host it yourself:

- Run a DNS responder that answers `manuals.playstation.net` (and `ps5.np.playstation.net`) with your host's IP, returns NODATA for AAAA, and does not act as an open resolver.
- Serve `web/` over HTTPS on port 443 for those names with a certificate valid for `manuals.playstation.net` (self-signed is fine; the console shows a warning). Rewrite any `/document/<lang>/ps5/...` request to `/index.html`.

## Credits

This release builds directly on public work from the PS5 homebrew community:

- **[ZigZagBoi1/V14.00-v14.23-Research](https://github.com/ZigZagBoi1/V14.00-v14.23-Research)** and its contributors: research repository, the WebKit ARW code (`arw23.js` is derived from `exploit/webkit/arw.js`), calibration data and 14.x analysis. Licensed CC BY-NC 4.0.
- **[Unkown607](https://github.com/Unkown607)**: PS5 14.20 full WebKit chain (PR #415), the reference for the kernel stages and host layout.
- **[Andrew-dll](https://github.com/Andrew-dll)**: galberik userland (MIT; the PR #415 license carries this copyright).
- **[nyck511](https://github.com/nyck511)**: the 14.23 port of the full chain (PR #417) and the 3-byte `elfldr` selector patch.
- **[blitzedzz-3](https://github.com/blitzedzz-3)**: live-verified 14.23 kernel offsets and payload tooling.
- **[ps5-payload-dev/elfldr](https://github.com/ps5-payload-dev/elfldr)** (John Tornblom): the ELF loader, GPL-3.0; source and license are in `elfldr-src/`.
- **[Fenix46](https://github.com/Fenix46), [BreadJS](https://github.com/BreadJS)** and the kstuff-ng maintainers (sleirsgoevy, EchoStretch, drakmor and others): kstuff-ng / ElKerninoStuff.
- **[PoxiiTV](https://github.com/PoxiiTV)**: fixed-CRT kstuff build for 14.23.

Thank you to everyone in the PS5 scene who published their findings and tools.

## License

Our code in this repository is released under the MIT License (see `LICENSE`). Bundled third-party files keep their own licenses; see `THIRD_PARTY_NOTICES.md`.

Use on your own console only. This software modifies kernel memory, can crash the console, and comes with no warranty. Not affiliated with Sony Interactive Entertainment.
