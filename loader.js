/* ================================================================
   ExcelTechPlus — Premium Startup Loader Controller  (v2)
   - Locks scroll during display
   - Drives a live % counter that matches the CSS bar animation
   - Fades out after 2.5 s and removes overlay from DOM
================================================================ */
(function () {
  'use strict';

  /* ── Config ─────────────────────────────────────────────── */
  var HOLD_MS = 2500;   /* visible duration before fade starts  */
  var FADE_MS = 750;    /* must match CSS transition duration    */

  /* ── Lock scroll ─────────────────────────────────────────── */
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  /* ── Percentage counter ──────────────────────────────────── */
  /* Mirrors the CSS bar keyframes so the number tracks the bar */
  var percentEl = document.getElementById('loaderPercent');

  /* Keyframe checkpoints: [time-ms-after-bar-starts, percent] */
  /* Bar starts at 1150ms into page load                       */
  var BAR_START = 1150;
  var BAR_DUR   = 1500;
  var checkpoints = [
    [0,    0],
    [150,  8],
    [420,  32],
    [780,  58],
    [1140, 80],
    [1365, 94],
    [1500, 100]
  ];

  var rafId = null;
  var startTime = null;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function interpolate(t) {
    /* find surrounding checkpoints and lerp */
    var elapsed = t * BAR_DUR;
    for (var i = 0; i < checkpoints.length - 1; i++) {
      var c0 = checkpoints[i];
      var c1 = checkpoints[i + 1];
      if (elapsed >= c0[0] && elapsed <= c1[0]) {
        var seg = (elapsed - c0[0]) / (c1[0] - c0[0]);
        return Math.round(c0[1] + (c1[1] - c0[1]) * seg);
      }
    }
    return 100;
  }

  function tickPercent(timestamp) {
    if (!startTime) startTime = timestamp;
    var elapsed = timestamp - startTime;
    var t = Math.min(elapsed / BAR_DUR, 1);
    var pct = interpolate(t);
    if (percentEl) percentEl.textContent = pct + '%';
    if (t < 1) {
      rafId = requestAnimationFrame(tickPercent);
    } else {
      if (percentEl) percentEl.textContent = '100%';
    }
  }

  /* Start counter when the bar animation begins */
  setTimeout(function () {
    rafId = requestAnimationFrame(tickPercent);
  }, BAR_START);

  /* ── Dismiss ─────────────────────────────────────────────── */
  function dismissLoader() {
    if (rafId) cancelAnimationFrame(rafId);

    var overlay = document.getElementById('loader-overlay');
    if (!overlay) return;

    overlay.classList.add('loader-hidden');

    setTimeout(function () {
      overlay.style.display = 'none';
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }, FADE_MS);
  }

  setTimeout(dismissLoader, HOLD_MS);

}());
