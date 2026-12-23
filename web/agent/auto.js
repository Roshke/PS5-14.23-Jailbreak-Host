/*
 * Post-chain autopilot.
 *
 * After the WebKit chain finishes and elfldr is up on 127.0.0.1:9021, ask the
 * local loader to fetch and start the payloads configured in RC.auto.
 * elfldr accepts HTTP GET /?uri=<url-encoded payload URL>.
 *
 * This file only hooks window.settle; it does nothing if RC.auto is absent.
 */
(function () {
  'use strict';

  var cfg = (window.RC && window.RC.auto) || null;
  if (!cfg || !cfg.payloads || !cfg.payloads.length) return;

  var origSettle = window.settle;
  if (typeof origSettle !== 'function') return;

  window.settle = function (value, ok) {
    try {
      origSettle(value, ok);
    } catch (e) {}
    if (ok && String(value).indexOf('FONTSEG_DONE') >= 0) {
      try {
        start(cfg);
      } catch (e) {}
    }
  };

  var logEl = null;
  function log(line) {
    try {
      if (!logEl) {
        logEl = document.createElement('div');
        logEl.id = 'auto-status';
        logEl.style.cssText =
          'position:fixed;left:16px;top:16px;right:16px;font:13px/1.6 Menlo,Consolas,monospace;' +
          'color:#8f8;white-space:pre-wrap;z-index:2147483647';
        (document.body || document.documentElement).appendChild(logEl);
      }
      logEl.textContent += line + '\n';
    } catch (e) {}
    try {
      console.log('[auto] ' + line);
    } catch (e2) {}
  }

  function push(p, done) {
    // Target gets its own ?pipe=0 so the spawned payload does not keep the
    // HTTP socket open. The trailing & terminates elfldr's uri= parameter.
    var target = p.url + (p.url.indexOf('?') < 0 ? '?pipe=0' : '&pipe=0');
    var req = 'http://127.0.0.1:9021/?uri=' + encodeURIComponent(target) + '&x=1';
    var tries = 0;
    var maxTries = p.retries || 15;
    var gapMs = p.retryMs || 1000;

    function attempt() {
      tries++;
      var failed = function (err) {
        if (tries < maxTries) {
          setTimeout(attempt, gapMs);
        } else {
          log('  FAILED: could not reach the local loader on 9021 (' + err + ')');
          done(false);
        }
      };
      try {
        fetch(req, { cache: 'no-store', credentials: 'omit' }).then(
          function (r) {
            log('  requested via 9021 (HTTP ' + r.status + ')');
            done(true);
          },
          function (e) {
            failed(e);
          },
        );
      } catch (e) {
        failed(e);
      }
    }
    attempt();
  }

  function start(c) {
    if (window.__autoStarted) return;
    window.__autoStarted = true;
    log('PS5 14.23 chain finished. ELF loader is starting on TCP 9021...');
    setTimeout(function () {
      run(0);
    }, c.startDelayMs || 3000);

    function run(i) {
      if (i >= c.payloads.length) {
        log('All payloads requested. You can close this page.');
        return;
      }
      var p = c.payloads[i];
      log('[' + (i + 1) + '/' + c.payloads.length + '] ' + p.name);
      push(p, function (ok) {
        if (!ok) {
          log('Stopped. You can still send payloads manually to port 9021.');
          return;
        }
        var wait = p.waitMs || 3000;
        if (wait > 5000) {
          log('  waiting ' + Math.round(wait / 1000) + ' s for it to finish...');
        }
        setTimeout(function () {
          run(i + 1);
        }, wait);
      });
    }
  }
})();
