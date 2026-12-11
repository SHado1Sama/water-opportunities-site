// Keep sticky offsets honest on pages without app.js: measure the top nav.
(function () {
  var nav = document.querySelector(".topnav");
  if (!nav) return;
  function setH() { document.documentElement.style.setProperty("--topnav-h", nav.offsetHeight + "px"); }
  setH();
  window.addEventListener("resize", setH);
})();

/* Flood layer page (2026-12-11 page split): scroll-scrubbed catchment
   clip. Reduced-motion visitors get normal video controls instead. */
(function floodScrub() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wrap = document.getElementById("scrubWrap");
  const video = document.getElementById("scrubVideo");
  const meter = document.getElementById("meterFill");
  if (!video) return;
  if (reduce || !wrap) {
    video.setAttribute("controls", "");
    return;
  }
  let ticking = false;
  function scrub() {
    const r = wrap.getBoundingClientRect();
    const total = wrap.offsetHeight - window.innerHeight;
    const done = Math.min(Math.max(-r.top, 0), total);
    const p = total > 0 ? done / total : 0;
    if (video.duration && Number.isFinite(video.duration)) {
      video.currentTime = p * video.duration;
    }
    if (meter) meter.style.width = (p * 100).toFixed(1) + "%";
    ticking = false;
  }
  function requestScrub() {
    if (!ticking) { ticking = true; requestAnimationFrame(scrub); }
  }
  window.addEventListener("scroll", requestScrub, { passive: true });
  window.addEventListener("resize", requestScrub);
  video.addEventListener("loadedmetadata", scrub);
  scrub();
})();
