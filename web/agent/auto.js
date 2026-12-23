/*
 * Post-chain autopilot, stage 1.
 *
 * Runs when the WebKit chain finishes (called from the end of dq12_extra.js
 * via window.__autoChainDone, with the settle wrapper as a fallback).
 * Marks this boot with a session cookie and navigates the guide page to the
 * local ELF loader on 127.0.0.1:9021 so it fetches and starts kstuff.
 *
 * The loader's HTTP endpoint is only reachable by top-level navigation from
 * the guide page (fetch/XHR to 127.0.0.1 fail as mixed content).
 */
(function () {
  'use strict';

  var cfg = (window.RC && window.RC.auto) || null;
  if (!cfg || !cfg.kstuff) return;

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

  function loaderUrl(u) {
    return (
      'http://127.0.0.1:9021/?uri=' +
      encodeURIComponent(u + (u.indexOf('?') < 0 ? '?pipe=0' : '&pipe=0')) +
      '&x=1'
    );
  }

  function start() {
    if (started) return;
    started = true;
    try {
      // Session cookie (no max-age): survives guide reloads in this boot,
      // cleared on reboot. s2s marks "ShadowMountPlus requested".
      document.cookie = 's2=' + Date.now() + '; path=/';
      document.cookie = 's2s=; path=/; max-age=0';
    } catch (e) {}
    beacon('/beacon/AUTO_START');
    var delay = cfg.kstuffDelayMs || 5000;
    status(
      'PS5 14.23 — CHAIN COMPLETE\n\n' +
        'ELF loader is starting on TCP 9021.\n' +
        'kstuff will be requested in ' + Math.round(delay / 1000) + ' s.\n\n' +
        'IMPORTANT: kstuff needs about 1–2 MINUTES to install the FPKG patch.\n' +
        'Wait for the PS5 notification "FPKG patch installed successfully",\n' +
        'then close and reopen User\'s Guide to load ShadowMountPlus.\n\n' +
        'Keep this page open.',
    );
    setTimeout(function () {
      status(
        'PS5 14.23 — requesting kstuff...\n\n' +
          'This page will turn into a blank loader page.\n' +
          'Wait about 1–2 minutes for the notification\n' +
          '"FPKG patch installed successfully".\n' +
          'Then close and reopen User\'s Guide.',
      );
      beacon('/beacon/AUTO_NAV_KSTUFF');
      location.href = loaderUrl(cfg.kstuff);
    }, delay);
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
