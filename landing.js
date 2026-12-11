// Keep sticky offsets honest on pages without app.js: measure the top nav.
(function () {
  var nav = document.querySelector(".topnav");
  if (!nav) return;
  function setH() { document.documentElement.style.setProperty("--topnav-h", nav.offsetHeight + "px"); }
  setH();
  window.addEventListener("resize", setH);
})();

/* Landing page (2026-12-11 page split): flood-model cursor reveal,
   marquee, live listing count. Guarded like the board motion layer. */
(function landing() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduce) document.documentElement.classList.add("js-motion");

  const hero = document.getElementById("hero");
  const reveal = document.getElementById("heroReveal");
  if (!reduce && fine && hero && reveal) {
    reveal.classList.add("armed");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const target = { x: -9999, y: -9999 }, smooth = { x: -9999, y: -9999 };
    const R = 320;
    function resize() { canvas.width = hero.clientWidth; canvas.height = hero.clientHeight; }
    resize(); window.addEventListener("resize", resize);
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      target.x = e.clientX - r.left; target.y = e.clientY - r.top;
      if (smooth.x < -9000) { smooth.x = target.x; smooth.y = target.y; }
    });
    hero.addEventListener("pointerleave", () => { target.x = -9999; target.y = -9999; });
    (function frame() {
      smooth.x += (target.x - smooth.x) * 0.09;
      smooth.y += (target.y - smooth.y) * 0.09;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (smooth.x > -9000) {
        const g = ctx.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, R);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,1)");
        g.addColorStop(0.6, "rgba(255,255,255,0.75)"); g.addColorStop(0.75, "rgba(255,255,255,0.4)");
        g.addColorStop(0.88, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(smooth.x, smooth.y, R, 0, Math.PI * 2); ctx.fill();
      }
      const url = canvas.toDataURL();
      reveal.style.webkitMaskImage = 'url("' + url + '")';
      reveal.style.maskImage = 'url("' + url + '")';
      requestAnimationFrame(frame);
    })();
  }

  const track = document.getElementById("marqueeTrack");
  if (track) {
    const words = ["Internships", "Scholarships", "Fellowships", "Graduate trainee", "Jobs", "Free courses", "Checked daily"];
    track.innerHTML = words.concat(words).concat(words).concat(words).map((w) => "<span>" + w + "</span>").join("");
  }

  const lastUpdated = document.getElementById("last-updated");
  const count = document.getElementById("listing-count");
  function setCount(total) {
    if (!count || !total) return;
    if (reduce) { count.textContent = " — " + total + " listings"; return; }
    const start = performance.now(), dur = 750;
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      count.textContent = " — " + Math.round(total * eased) + " listings";
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  async function loadMeta() {
    try {
      const res = await fetch("data/opportunities.json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const items = Array.isArray(data) ? data : (data.opportunities || data.items || []);
      setCount(items.length);
    } catch (err) {
      if (count) count.textContent = "";
    }
    try {
      const metaRes = await fetch("data/last_update.json");
      if (metaRes.ok) {
        const meta = await metaRes.json();
        const when = new Date(meta.updated_at);
        if (lastUpdated) lastUpdated.textContent = Number.isNaN(when.getTime())
          ? meta.updated_at : when.toLocaleString();
      } else if (lastUpdated) {
        lastUpdated.textContent = "unknown";
      }
    } catch (err) {
      if (lastUpdated) lastUpdated.textContent = "unknown";
    }
  }
  loadMeta();
})();
