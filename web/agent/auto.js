/*
 * Post-chain autopilot, stage 1.
 *
 * Runs after the WebKit chain finishes (window.settle -> RECON_FONTSEG_DONE).
 * Marks this boot with a session cookie and navigates the guide page to the
 * local ELF loader on 127.0.0.1:9021 so it fetches and starts kstuff.
 *
 * The loader's HTTP endpoint is only reachable by top-level navigation from
 * the guide page (fetch/XHR to 127.0.0.1 are blocked as mixed content).
 */
(function () {
  'use strict';

  var cfg = (window.RC && window.RC.auto) || null;
  if (!cfg || !cfg.kstuff) return;

  var origSettle = window.settle;
  if (typeof origSettle !== 'function') return;

  var started = false;
  var statusEl = null;
  function status(text) {
    try {
      if (!statusEl) statusEl = document.getElementById('status');
      if (statusEl) statusEl.textContent = text;
    } catch (e) {}
  }

  function loaderUrl(u) {
    return (
      'http://127.0.0.1:9021/?uri=' +
      encodeURIComponent(u + (u.indexOf('?') < 0 ? '?pipe=0' : '&pipe=0')) +
      '&x=1'
    );
  }

  window.settle = function (value, ok) {
    try {
      origSettle(value, ok);
    } catch (e) {}
    if (!ok || started || String(value).indexOf('FONTSEG_DONE') < 0) return;
    started = true;
    try {
      // Session cookie (no max-age): survives guide reloads in this boot,
      // cleared on reboot. s2s marks "ShadowMountPlus requested".
      document.cookie = 's2=' + Date.now() + '; path=/';
      document.cookie = 's2s=; path=/; max-age=0';
    } catch (e) {}
    var delay = cfg.kstuffDelayMs || 4000;
    status(
      'PS5 14.23 — chain complete\n\n' +
        'ELF loader is starting on TCP 9021.\n' +
        'Requesting kstuff in ' + Math.round(delay / 1000) + ' s... keep this page open.',
    );
    setTimeout(function () {
      status('PS5 14.23 — requesting kstuff...');
      location.href = loaderUrl(cfg.kstuff);
    }, delay);
  };
})();
