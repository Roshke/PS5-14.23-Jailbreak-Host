/*
 * Post-chain hook (end of dq12_extra.js -> window.__autoChainDone, with the
 * settle wrapper as fallback).
 *
 * The WebContent process usually dies right after the chain (the console then
 * shows the "System Software Error" dialog), so we must NOT rely on timers
 * here. We only mark this boot with a session cookie (s2) and show what to do.
 * The kstuff request is done by the fresh stage-2 page (stage.js) when the
 * user opens User's Guide again.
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
    beacon('/beacon/AUTO_CHAIN');
    status(
      'PS5 14.23 — CHAIN COMPLETE\n\n' +
        'If the console shows "System Software Error" (CE-108262-9), press OK.\n' +
        'If "There is not enough free system memory" appears, press OK,\n' +
        'then press the PS button and go to the Home screen.\n\n' +
        'Then open User\'s Guide again to load kstuff.\n' +
        '(This page may close by itself — that is normal.)',
    );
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
