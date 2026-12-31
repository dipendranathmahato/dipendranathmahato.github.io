/* Interactive course pages on phones and tablets (screens up to 900px wide).
   Loaded for every course by site-template.js; styles are at the end of
   assets/css/interactive-course.css. Computers never run any of this. */
(() => {
  "use strict";
  const narrow = matchMedia("(max-width: 900px)");
  let started = false;
  function start() {
    if (started || !narrow.matches) return;
    started = true;
    readableGraphs();
    foldCourseMap();
    sectionsSheet();
    sliderSteps(document);
    swipeHints();
    // Some activities rebuild their controls; give new sliders their buttons too.
    const content = document.querySelector(".ca");
    if (content) new MutationObserver(changes => {
      for (const change of changes) for (const node of change.addedNodes) {
        if (node instanceof HTMLElement && (node.matches("input[type=range]") || node.querySelector("input[type=range]"))) sliderSteps(node.parentElement || node);
      }
    }).observe(content, { childList: true, subtree: true });
  }

  /* ---- Graph labels keep a readable size when the graph shrinks ---- */
  function readableGraphs() {
    const plots = document.querySelectorAll("svg.ca-plot");
    const Plane = window.CA && window.CA.Plane;
    if (Plane && Plane.prototype.axes && !Plane.prototype.axes.isMobileVersion) {
      const drawAxes = Plane.prototype.axes;
      Plane.prototype.axes = function () {
        const markup = drawAxes.call(this);
        const k = this.svg._textScale || 1;
        return k > 1.02 ? thinLabels(markup, this, 11.5 * k) : markup;
      };
      Plane.prototype.axes.isMobileVersion = true;
      // A long label near the edge moves inward instead of being cut off.
      const drawLabel = Plane.prototype._label;
      if (drawLabel) Plane.prototype._label = function (...args) {
        const before = this.over.length;
        drawLabel.apply(this, args);
        const k = (this.svg._textScale || 1) * 0.93;
        if (k <= 1.02 || this.over.length !== before + 1) return;
        const width = this.o.w;
        this.over[before] = this.over[before].replace(/^<text x="([^"]+)"([^>]*font-size="([^"]+)"[^>]*text-anchor="(start|end)"[^>]*)>(.*)<\/text>$/s, (whole, x, rest, size, anchor, text) => {
          const length = text.replace(/<[^>]+>/g, "").length * size * k * 0.6;
          const place = anchor === "start" ? Math.max(3, Math.min(+x, width - 5 - length)) : Math.min(width - 3, Math.max(+x, length + 5));
          return `<text x="${place}"${rest}>${text}</text>`;
        });
      };
    }
    const measure = svg => {
      const box = svg.viewBox.baseVal, width = svg.getBoundingClientRect().width;
      if (!box || !box.width || !width) return;
      const k = narrow.matches && innerWidth <= 700 ? Math.min(1.5, Math.max(1, 0.9 / (width / box.width))) : 1;
      if (Math.abs(k - (svg._textScale || 0)) < 0.02) return;
      svg._textScale = k;
      svg.style.setProperty("--svg-k", k.toFixed(3));
      if (svg._caRedraw) try { svg._caRedraw(); } catch (_) {}
    };
    const watcher = new ResizeObserver(entries => entries.forEach(entry => measure(entry.target)));
    plots.forEach(svg => watcher.observe(svg));
  }
  /* Larger numbers need more room: drop every second (or fourth ...) one instead of overlapping. */
  function thinLabels(markup, plane, size) {
    const pattern = /<text x="([^"]+)" y="([^"]+)" font-size="11\.5" text-anchor="(middle|end)"[^>]*>([^<]*)<\/text>/g;
    const across = [], up = [];
    for (const m of markup.matchAll(pattern)) (m[3] === "middle" ? across : up).push({ at: m[3] === "middle" ? +m[1] : +m[2], text: m[4] });
    const every = (labels, room) => {
      const places = labels.map(l => l.at).sort((a, b) => a - b);
      let gap = Infinity;
      for (let i = 1; i < places.length; i++) gap = Math.min(gap, places[i] - places[i - 1]);
      const n = [1, 2, 4, 5, 10, 20].find(step => step * gap >= room) || 40;
      return { gap, n };
    };
    const widest = across.reduce((w, l) => Math.max(w, l.text.length), 0) * size * 0.58;
    const x = every(across, widest + 7), y = every(up, size * 1.35);
    const keep = (at, origin, rule) => !Number.isFinite(rule.gap) || Math.round((at - origin) / rule.gap) % rule.n === 0;
    return markup.replace(pattern, (whole, px, py, anchor, text) => {
      if (anchor === "middle") return keep(+px, plane.tx(0), x) ? whole : "";
      if (!keep(+py - 4, plane.ty(0), y)) return "";
      const fits = (+px - 1) / (text.length * 0.58); // long numbers at the left edge
      return fits < size ? whole.replace("<text ", `<text style="font-size:${Math.max(11.5, fits).toFixed(1)}px" `) : whole;
    });
  }

  /* ---- Course map: one button that opens the full list ---- */
  function foldCourseMap() {
    const map = document.querySelector(".ca-toc");
    if (!map) return;
    const here = map.querySelector(".ca-toc-current");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ca-map-toggle";
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<i class="fa-solid fa-list-ul" aria-hidden="true"></i><span>Course map <small></small></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
    if (here) button.querySelector("small").textContent = "· you are in " + here.textContent.split("·")[0].trim();
    button.addEventListener("click", () => button.setAttribute("aria-expanded", String(map.classList.toggle("is-open"))));
    map.prepend(button);
  }

  /* ---- "Sections" button: jump to any activity on this page ---- */
  function sectionsSheet() {
    const links = [...document.querySelectorAll('.ca-toc .ca-toc-sub a[href^="#"]')];
    const hero = document.querySelector(".ca-hero");
    if (links.length < 2 || !hero || typeof HTMLDialogElement === "undefined") return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ca-sections-button";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML = '<i class="fa-solid fa-list-ul" aria-hidden="true"></i> Sections';
    const sheet = document.createElement("dialog");
    sheet.className = "ca-sections-sheet";
    sheet.setAttribute("aria-label", "Sections on this page");
    sheet.innerHTML = '<div class="ca-sections-head"><span>On this page</span><button type="button" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>';
    const copies = links.map(link => {
      const copy = document.createElement("a");
      copy.href = link.getAttribute("href");
      copy.textContent = link.textContent;
      sheet.append(copy);
      return copy;
    });
    const nextPages = document.querySelectorAll(".ca-pager a");
    if (nextPages.length) sheet.append(document.createElement("hr"));
    nextPages.forEach(link => {
      const copy = document.createElement("a");
      copy.href = link.href;
      copy.textContent = link.textContent;
      sheet.append(copy);
    });
    document.querySelector(".ca").append(button, sheet);
    const unlock = () => document.documentElement.classList.remove("drawer-open");
    button.addEventListener("click", () => {
      let current = null;
      links.forEach((link, i) => {
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (target && target.getBoundingClientRect().top < innerHeight * 0.4) current = copies[i];
      });
      copies.forEach(copy => copy === current ? copy.setAttribute("aria-current", "true") : copy.removeAttribute("aria-current"));
      sheet.showModal();
      document.documentElement.classList.add("drawer-open"); // the page behind stays still
      sheet.scrollTop = 0;
    });
    sheet.addEventListener("close", unlock);
    sheet.addEventListener("click", event => {
      if (event.target === sheet || event.target.closest("button, a")) { sheet.close(); unlock(); }
    });
    // Appears once the title is off the screen.
    new IntersectionObserver(([entry]) => button.classList.toggle("is-shown", !entry.isIntersecting), { rootMargin: "-60px 0px 0px" }).observe(hero);
  }

  /* ---- − and + beside every slider, for exact values ---- */
  function sliderSteps(root) {
    root.querySelectorAll(".ca input[type=range]").forEach(slider => {
      if (slider.parentElement.classList.contains("ca-range-row")) return;
      const row = document.createElement("span");
      row.className = "ca-range-row";
      slider.replaceWith(row);
      row.append(stepButton(slider, -1), slider, stepButton(slider, 1));
    });
  }
  function stepButton(slider, direction) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ca-step";
    button.textContent = direction < 0 ? "−" : "+";
    button.tabIndex = -1; // keyboards and screen readers use the slider itself
    button.setAttribute("aria-hidden", "true");
    const step = () => {
      if (slider.disabled) return;
      const before = slider.value;
      try { direction < 0 ? slider.stepDown() : slider.stepUp(); } catch (_) { return; }
      if (slider.value === before) return;
      slider.dispatchEvent(new Event("input", { bubbles: true }));
      slider.dispatchEvent(new Event("change", { bubbles: true }));
    };
    // Tap for one step, hold to keep going.
    let wait = 0, repeat = 0, held = false;
    const stop = () => { clearTimeout(wait); clearInterval(repeat); };
    button.addEventListener("pointerdown", () => {
      held = false;
      stop();
      wait = setTimeout(() => { held = true; repeat = setInterval(step, 90); }, 420);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(type => button.addEventListener(type, stop));
    button.addEventListener("contextmenu", event => event.preventDefault());
    button.addEventListener("click", event => { event.preventDefault(); if (!held) step(); held = false; });
    return button;
  }

  /* ---- Tell readers when a table or formula continues to the right ---- */
  function swipeHints() {
    const check = box => {
      const wide = box.scrollWidth > box.clientWidth + 12;
      let hint = box.previousElementSibling;
      if (!hint || !hint.classList.contains("ca-swipe-hint")) hint = null;
      if (wide && !hint) {
        hint = document.createElement("div");
        hint.className = "ca-swipe-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "↔ Swipe sideways to see the rest";
        box.before(hint);
      } else if (!wide && hint) hint.remove();
    };
    const watcher = new ResizeObserver(entries => entries.forEach(entry => check(entry.target)));
    document.querySelectorAll(".ca-scroll-x").forEach(box => watcher.observe(box));
  }

  start();
  narrow.addEventListener("change", start);
})();
