# Verified run — 2026-12-22, retail PS5 Pro, firmware 14.23

Three consecutive runs of the bundle in `web/` served from a local LAN host
with a DNS override for `manuals.playstation.net`. The console was already
on a fresh boot. The public bundle uses a static `rc.js` with the same
geometry/phase values the test host sent (only `run` and `nonce` differ).

## Run A — chain + stock elfldr (394,480 bytes)

Elapsed times are relative to beacon `RUN_START`:

```
 0.11 s  PHASE_START      phase=06_fontseg|variant=sread2|groom=0|spray=2048|sprayAt=4
16.99 s  KRECON_DQ115_PAYLOAD   root shell reached via kernel R/W
17.14 s  KRECON_DQ115_ROOT      uid=00000000:00000000|euid=00000000:00000000
24.58 s  KRECON_DQ115_ESC_ROOT  sandbox left (ShellUI dirs re-rooted)
30.05 s  KRECON_DQ115_FSJX      jitshm fd created
30.08 s  KRECON_DQ115_FSRX      rx mapping
30.10 s  KRECON_DQ115_FSRW      rw mapping
30.71 s  KRECON_DQ115_FETCH     status=200|len=394480
30.98 s  KRECON_DQ115_ELF       ELF image copied
31.17 s  KRECON_DQ115_TRIGGER   entry called
31.42 s  KRECON_DQ115_ELDR      out=0|raw=00000000:00000000|ret=1
31.44 s  KRECON_DQ115_SURV      alive=1
31.49 s  VERDICT                ok=1|value=RECON_FONTSEG_DONE
```

Result: `elfldr` started; TCP 9021 accepted payloads on the console LAN address.

## Run B — alternate ELF payload (99,656 bytes, kernel R/W tool)

`/agent/elfldr.elf` was replaced with a kernel read/write payload; the same
chain loaded it and called its entry point (30.5 s total). The tool's own
`status` and `selftest` commands reported OK / PASS (kernel read, write and
read-back verified).

## Run C — kernel dump payload (51,912,768 bytes)

The chain loaded a kernel dump payload (49.1 s total); 51,912,768 bytes were
received over TCP 9999 with 0 failed chunks (rodata 14,307,328 + data
19,778,600 + bss 17,826,840 bytes). The dump is not published here.

## Notes

- Verified on one retail PS5 Pro. Other models on 14.23 are untested.
- All state is in memory; the console returned to normal after reboot.
- Raw captures, addresses, LAN addresses and console identifiers are not
  included on purpose.
