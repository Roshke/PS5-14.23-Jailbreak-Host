/*
 * Post-chain hook (end of dq12_extra.js -> window.__autoChainDone, with the
 * settle wrapper as fallback).
 *
 * The WebContent process usually dies right after the chain (the console then
 * shows the "System Software Error" dialog), so we must NOT rely on timers
 * here. We only mark this boot with a session cookie (s2) and show what to do.
 *
 * Mode (cookie "mode", chosen on the guide start screen):
 *   auto   -> the fresh stage-2 page requests kstuff and ShadowMountPlus
 *   manual -> the fresh stage-2 page only shows a reminder; payloads are sent
 *             from the PC / phone control page (http://150.40.96.96/control.html)
 */
(function () {
  'use strict';

  var cfg = window.RC && window.RC.auto;
  if (!cfg) return;

  var started = false;
  var statusEl = null;

  function status(text) {
    try {
      if (!statusEl) statusEl = document.getElementById('status');
      if (statusEl) statusEl.textContent = text;
    } catch (e) {}
  }

  function beacon(url) {
    try {
      navigator.sendBeacon(url, '1');
    } catch (e) {}
  }

  function readMode() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)mode=([^;]*)/);
      return m && decodeURIComponent(m[1]) === 'manual' ? 'manual' : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  var DIALOGS =
    'If the console shows "System Software Error" (CE-108262-9), press OK.\n' +
    'If "There is not enough free system memory" appears, press OK,\n' +
    'then press the PS button and go to the Home screen.\n\n';

  function start() {
    if (started) return;
    started = true;
    try {
      // Session cookies (no max-age): survive guide reloads in this boot,
      // cleared on reboot. s2 = chain done, k2 = kstuff requested, s2s = SMP requested.
      document.cookie = 's2=' + Date.now() + '; path=/';
      document.cookie = 'k2=; path=/; max-age=0';
      document.cookie = 's2s=; path=/; max-age=0';
    } catch (e) {}
    var mode = readMode();
    beacon('/beacon/AUTO_CHAIN_' + mode);
    if (mode === 'manual') {
      status(
        'PS5 14.23 — CHAIN COMPLETE (manual mode)\n\n' +
          DIALOGS +
          'ELF loader is running on TCP 9021.\n' +
          'Send payloads from your PC or phone:\n' +
          '  http://150.40.96.96/control.html\n\n' +
          '1. Load kstuff 14.23  -> wait 1–2 minutes for\n' +
          '   "FPKG patch installed successfully"\n' +
          '2. Load ShadowMountPlus  -> web UI http://<console-ip>:10101\n' +
          '3. Load ftpsrv (optional)\n\n' +
          'Reopening User\'s Guide shows this reminder again.\n' +
          '(This page may close by itself — that is normal.)',
      );
    } else {
      status(
        'PS5 14.23 — CHAIN COMPLETE\n\n' +
          DIALOGS +
          'ELF loader is running on TCP 9021.\n' +
          'Then open User\'s Guide again to load kstuff.\n' +
          '(This page may close by itself — that is normal.)',
      );
    }
  }

  window.__autoChainDone = start;

  var origSettle = window.settle;
  if (typeof origSettle === 'function') {
    window.settle = function (value, ok) {
      try {
        origSettle(value, ok);
      } catch (e) {}
      if (ok && String(value).indexOf('FONTSEG_DONE') >= 0) start();
    };
  }
})();
