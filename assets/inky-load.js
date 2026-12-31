/* Inky's voice widget is large and comes from another company, so it waits until the page has shown.
   It starts 4 seconds after the page finishes loading, never in the middle of a scroll (that made
   the page stutter). Tapping "Ask Inky" starts it right away. */
(function () {
  "use strict";
  if (!document.querySelector("elevenlabs-convai")) return;
  var started = false, ready = false, moved = 0;
  function start() {
    if (started) return;
    started = true;
    var s = document.createElement("script");
    s.src = "https://unpkg.com/@elevenlabs/convai-widget-embed@0.20.0/dist/index.js";
    s.async = true;
    document.body.appendChild(s);
  }
  function whenStill() {
    if (started) return;
    var left = 700 - (Date.now() - moved);
    if (ready && left <= 0) start(); else setTimeout(whenStill, Math.max(left, 200));
  }
  window.addEventListener("scroll", function () { moved = Date.now(); }, { passive: true });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".inky-pill")) start();
  }, true);
  function later() { setTimeout(function () { ready = true; whenStill(); }, 4000); }
  if (document.readyState === "complete") later(); else window.addEventListener("load", later);
})();
