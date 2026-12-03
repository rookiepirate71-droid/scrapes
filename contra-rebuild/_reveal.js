// _reveal.js — force-complete scroll-reveal initial states in static lifts.
// Targets inline styles only (SSR/GSAP/framer-motion initial states).
// Conservative: skips SVG shapes, aria-hidden decoration, hidden UI controls,
// and anything already hidden by an ancestor.
(function () {
  function isHiddenByAncestor(el) {
    var p = el.parentElement;
    while (p && p !== document.body) {
      var s = p.getAttribute && p.getAttribute("style");
      if (s && /display\s*:\s*none|visibility\s*:\s*hidden/.test(s)) return true;
      p = p.parentElement;
    }
    return false;
  }
  function fix() {
    document.querySelectorAll("[style]").forEach(function (el) {
      try {
        if (el instanceof SVGElement) return;
        if (el.closest && el.closest('[aria-hidden="true"]')) return;
        var st = el.getAttribute("style") || "";
        var hidden = /opacity\s*:\s*0(?:\.0+)?\s*(?:;|")/.test(st) ||
                     /matrix\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0/.test(st);
        var visHidden = /visibility\s*:\s*hidden/.test(st);
        if (!hidden && !visHidden) return;
        if (isHiddenByAncestor(el)) return;
        // skip hidden UI controls (off-canvas menus, carousel arrows)
        if (/pointer-events\s*:\s*none/.test(st) && /position\s*:\s*(absolute|fixed)/.test(st)) return;
        var r = el.getBoundingClientRect();
        if (r.width < 2 && r.height < 2) return;
        el.style.opacity = "1";
        if (visHidden) el.style.visibility = "visible";
        var t = el.style.transform || "";
        if (/matrix\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0|scale\(\s*0(?:\.0+)?\s*[,)]/.test(t)) {
          el.style.transform = "none";
        } else if (t && /^translate[XY]?\([^)]*\)$/.test(t.trim()) ||
                   (/^translate[XY]?[\s(]/.test(t.trim()) && !/scale|rotate|matrix|%/.test(t))) {
          var nums = (t.match(/-?\d+\.?\d*/g) || []).map(Number);
          if (nums.length && nums.every(function (n) { return Math.abs(n) < 120; })) el.style.transform = "none";
        }
        // linear scene cards: CSS-var driven reveal
        if (/--card-opacity\s*:\s*0/.test(st)) {
          el.style.setProperty("--card-opacity", "1");
          el.style.setProperty("--card-content-opacity", "1");
        }
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
  setTimeout(fix, 1200);
})();
