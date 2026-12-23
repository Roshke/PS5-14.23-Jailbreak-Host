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
    'IF THE CONSOLE SHOWS ERRORS (normal):\n' +
    '"System Software Error" → press OK.\n' +
    '"There is not enough free system memory"\n' +
    '  → press OK, then PS button → Home.\n\n';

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
        'PS5 14.23 — CHAIN COMPLETE\n(manual mode)\n\n' +
          DIALOGS +
          'ELF loader is now on TCP 9021.\n' +
          'Send payloads from PC / phone:\n' +
          '  http://150.40.96.96/control.html\n\n' +
          '1. kstuff 14.23\n' +
          '   wait 1–2 min for\n' +
          '   "FPKG patch installed successfully"\n' +
          '2. ShadowMountPlus\n' +
          '   → http://<console-ip>:10101\n' +
          '3. ftpsrv (optional)\n\n' +
          'Reopen User\'s Guide to see this again.\n' +
          '(This page may close itself — normal.)',
      );
    } else {
      status(
        'PS5 14.23 — CHAIN COMPLETE\n\n' +
          DIALOGS +
          'ELF loader is now on TCP 9021.\n\n' +
          'Open User\'s Guide again\n' +
          'to load kstuff.\n\n' +
          '(This page may close itself — normal.)',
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
