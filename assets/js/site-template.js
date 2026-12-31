/* Shared site template. Edit HEADER, SIDEBAR and FOOTER here to update every page.
   Page files contain placeholders only; all shared markup lives here. */
(() => {
  "use strict";
  const script = document.currentScript;
  const siteRoot = new URL("../../", script.src);
  const HEADER = `
<header class="top-nav">
      <div class="brand">
        <img src="/assets/images/utrgv-logo.svg"
             class="nav-logo"
             alt="University of Texas Rio Grande Valley logo" style="width:110px;height:auto;object-fit:contain" />
        <a href="/index.html" class="brand-name-link">
          <span>Dipendranath Mahato</span>
        </a>
      </div>

      <!-- Mobile menu button -->
      <button class="nav-toggle" aria-label="Toggle navigation">
        <i class="fa-solid fa-bars"></i>
      </button>

      <nav class="top-nav-links">
        <a href="/index.html">Home</a>
        <a href="/about.html">About</a>
        <a href="/research.html">Research</a>
        <a href="/teaching.html">Teaching</a>
        <a href="/presentations.html">Presentations</a>

        <div class="dropdown">
          <button class="dropbtn">
            More <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="dropdown-content">
            <a href="/outreach-services.html">Outreach &amp; Services</a>
            <a href="/blogs.html">Blogs</a>
            <a href="/resources.html">Resources</a>
          </div>
        </div>
      </nav>

      <div class="controls">
        <button class="pill-button secondary theme-toggle" type="button" aria-label="Toggle dark mode">
          <i class="fa-solid fa-moon"></i>
          <span>Dark</span>
        </button>

        <a href="/cv.html" class="pill-button primary cv-button">
          <i class="fa-solid fa-file-lines"></i>
          <span>CV</span>
        </a>
      </div>
    </header>
`;
  const SIDEBAR = `
<aside class="sidebar">
        <div class="avatar">
          <img src="/assets/images/PXL_20250330_220427523-1575x2800-compressed.jpg" alt="Dipendranath Mahato" />
          <!--<div class="status-chip">
            IN JOB MARKET
          </div>-->
        </div>

        <div class="name">Dipendranath Mahato</div>
        <div class="title">Lecturer in Mathematics</div>
        <div class="affiliation">
          <strong>University of Texas Rio Grande Valley</strong><br />
          School of Mathematical and Statistical Sciences
        </div>

        <!-- Research area padded block -->
        <div class="research-area-block">
          <div class="research-area-title">
            <i class="ai ai-academic-cap"></i>
            <span>Research Areas</span>
          </div>

          <div class="research-chips">
            <a href="research.html#commutative" class="chip">Commutative Algebra</a>
            <a href="research.html#algebraic-geometry" class="chip">Algebraic Geometry</a>
            <a href="research.html#combinatorial" class="chip">Combinatorial Algebra</a>
          </div>
        </div>

        <div class="sidebar-section">
          <h3>Contact</h3>
          <ul class="info-list">
            <li>
              <i class="fa-regular fa-envelope"></i>
              <span><a href="mailto:dipendranath.mahato@utrgv.edu">dipendranath.mahato@utrgv.edu</a></span>
            </li>
            <li>
              <i class="fa-regular fa-envelope"></i>
              <span><a href="mailto:dipendranathmahato13@gmail.com">dipendranathmahato13@gmail.com</a></span>
            </li>
            <li>
              <i class="fa-regular fa-building"></i>
              <span>School of Mathematical and Statistical Sciences</span>
            </li>
            <li>
              <i class="fa-solid fa-location-dot"></i>
              <span>Edinburg, Texas, USA</span>
            </li>
          </ul>
        </div>

        <div class="sidebar-section">
          <h3>Online</h3>
          <div class="social-links">
            <a href="https://github.com/dipendranathmahato" aria-label="GitHub">
              <i class="fa-brands fa-github"></i>
            </a>
            <a href="https://scholar.google.com/citations?hl=en&authuser=1&user=dRoXm28AAAAJ" aria-label="Google Scholar">
              <i class="ai ai-google-scholar"></i>
            </a>
            <a href="https://orcid.org/0000-0003-4122-2622" aria-label="ORCID">
              <i class="fa-brands fa-orcid"></i>
            </a>
            <a href="https://www.linkedin.com/in/dipendranathmahato" aria-label="LinkedIn">
              <i class="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="https://www.researchgate.net/profile/Dipendranath-Mahato-2" aria-label="ResearchGate">
              <i class="fa-brands fa-researchgate"></i>
            </a>
            <a href="https://arxiv.org/search/?query=Mahato%2C+Dipendranath&searchtype=author&abstracts=show&order=-announced_date_first&size=50" aria-label="arXiv">
              <i class="ai ai-arxiv"></i>
            </a>
            <a href="https://tulane.academia.edu/DipendranathMahato" aria-label="Academia">
              <i class="ai ai-academia"></i>
            </a>
          </div>
        </div>
      </aside>
`;
  const FOOTER = `
<div class="footer">
          © <span id="year"></span> Copyright @ Dipendranath Mahato —
          Made with <a href="https://pages.github.com/">GitHub Pages</a> · Enhanced with <a href="https://chatgpt.com/">ChatGPT</a> and <a href="https://claude.ai/">Claude</a>.
        </div>
`;
  function mount(selector, markup) {
    const target = document.querySelector(selector);
    if (!target) return;
    const template = document.createElement("template");
    template.innerHTML = markup;
    const element = template.content.firstElementChild;
    element.querySelectorAll("[href], [src]").forEach(node => {
      ["href", "src"].forEach(attribute => {
        const value = node.getAttribute(attribute);
        if (!value || /^(?:[a-z]+:|#|\/\/)/i.test(value)) return;
        node.setAttribute(attribute, new URL(value.replace(/^\//, ""), siteRoot).href);
      });
    });
    target.replaceWith(element);
  }
  mount("header.top-nav", HEADER);
  mount("aside.sidebar", SIDEBAR);
  mount(".footer", FOOTER);
  const footerYear = document.getElementById("year");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
  /* ==================== PHONES AND TABLETS (up to 900px wide) ====================
     - The menu slides in from the left over a dimmed page.
     - The header is one slim row that stays at the top while scrolling.
     - Except on the homepage, the profile card is short, with a "Contact & links" button.
     To bring back the full profile card on every page, set COMPACT_PROFILE to false. */
  const COMPACT_PROFILE = true;
  const MOBILE_CSS = `
.site-drawer, .profile-more { display: none; }
@media (max-width: 900px) {
  html { scroll-padding-top: 76px; -webkit-tap-highlight-color: transparent; }
  html.drawer-open { overflow: hidden; }
  body .page { margin-top: 0; }

  /* Header: one row, always visible */
  html body .top-nav {
    position: sticky; top: 0; z-index: 1000;
    flex-wrap: nowrap; justify-content: flex-start; gap: 6px;
    min-height: 58px; padding: 6px clamp(9px, 2vw, 18px);
    margin: 0 calc(-1 * clamp(9px, 2vw, 18px)) 14px; max-width: none;
    background: rgba(240, 246, 255, .92) !important;
    -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
    border: 0; border-bottom: 1px solid rgba(148, 163, 184, .35);
  }
  html[data-theme="dark"] body .top-nav { background: rgba(8, 15, 32, .92) !important; border-bottom-color: rgba(148, 163, 184, .2); }
  html body .top-nav .top-nav-links { display: none !important; }
  html body .top-nav .nav-toggle {
    order: -1; display: inline-flex; align-items: center; justify-content: center;
    flex: 0 0 44px; width: 44px; height: 44px; margin: 0; padding: 0;
    font-size: 1.3rem; border-radius: 12px; touch-action: manipulation;
  }
  html body .top-nav .nav-toggle:active { background: rgba(37, 99, 235, .14) !important; }
  html body .top-nav .brand { flex: 1 1 auto; min-width: 0; }
  html body .top-nav .brand-name-link { overflow: hidden; text-overflow: ellipsis; padding: 10px 0; }
  html body .top-nav .controls { flex: 0 0 auto; margin: 0; gap: 6px; }
  html body .top-nav .controls .pill-button { min-height: 40px; touch-action: manipulation; }

  /* Slide-in menu */
  .site-drawer { display: block; position: fixed; inset: 0; z-index: 3000; visibility: hidden; transition: visibility 0s linear .28s; }
  .site-drawer.is-open { visibility: visible; transition-delay: 0s; }
  .site-drawer-shade { position: absolute; inset: 0; background: rgba(15, 23, 42, .3); opacity: 0; transition: opacity .28s ease; touch-action: none; }
  .site-drawer.is-open .site-drawer-shade { opacity: 1; }
  .site-drawer-panel {
    position: absolute; top: 0; bottom: 0; left: 0; width: min(82vw, 310px);
    display: flex; flex-direction: column; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y;
    padding: calc(8px + env(safe-area-inset-top)) 12px calc(20px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));
    background: rgba(255, 255, 255, .8); color: #111827; box-shadow: 12px 0 40px rgba(2, 6, 23, .22);
    -webkit-backdrop-filter: blur(22px) saturate(1.5); backdrop-filter: blur(22px) saturate(1.5);
    transform: translate3d(-105%, 0, 0); transition: transform .28s cubic-bezier(.22, .8, .3, 1); will-change: transform;
  }
  .site-drawer.is-open .site-drawer-panel { transform: none; }
  .site-drawer.is-dragging .site-drawer-panel, .site-drawer.is-dragging .site-drawer-shade { transition: none; }
  .site-drawer-top { display: flex; align-items: center; gap: 12px; padding-bottom: 10px; margin-bottom: 8px; border-bottom: 1px solid rgba(148, 163, 184, .35); }
  .site-drawer-top img { width: 118px; height: auto; }
  .site-drawer-close {
    display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0;
    border: 0; border-radius: 12px; background: transparent; color: inherit; font-size: 1.35rem; cursor: pointer; touch-action: manipulation;
  }
  .site-drawer-close:active { background: rgba(148, 163, 184, .25); }
  .site-drawer-panel a {
    display: flex; align-items: center; min-height: 48px; padding: 0 14px; margin: 1px 0; border-radius: 12px;
    color: inherit; font-size: 1.02rem; font-weight: 550; text-decoration: none; touch-action: manipulation;
  }
  .site-drawer-panel a:active { background: rgba(37, 99, 235, .1); }
  .site-drawer-panel a.active { background: rgba(37, 99, 235, .14); color: #1e40af; font-weight: 700; }
  .site-drawer-panel hr { width: 100%; margin: 8px 0; border: 0; border-top: 1px solid rgba(148, 163, 184, .35); }
  html[data-theme="dark"] .site-drawer-shade { background: rgba(2, 6, 23, .58); }
  html[data-theme="dark"] .site-drawer-panel { background: #0f172a; color: #e2e8f0; -webkit-backdrop-filter: none; backdrop-filter: none; }
  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { html:not([data-theme="dark"]) .site-drawer-panel { background: rgba(255, 255, 255, .96); } }
  html[data-theme="dark"] .site-drawer-panel a.active { background: rgba(96, 165, 250, .16); color: #93c5fd; }
  html[data-theme="dark"] .site-drawer-top img { background: #fff; border-radius: 8px; padding: 5px 7px; }

  /* CV page: keep its section bar just under the header */
  .cvx-page .cvx-nav { top: 64px; }

  /* Short profile card */
  .sidebar.is-compact { display: grid; grid-template-columns: 74px minmax(0, 1fr); column-gap: 14px; align-items: center; padding: 14px; }
  .sidebar.is-compact > * { grid-column: 1 / -1; }
  .sidebar.is-compact > .avatar { grid-column: 1; grid-row: 1 / span 3; width: 74px; margin: 0; border-radius: 22px; box-shadow: 0 4px 12px rgba(15, 23, 42, .25); }
  .sidebar.is-compact > .avatar img { border-radius: 22px; }
  .sidebar.is-compact > .name { grid-column: 2; margin: 0; font-size: 1.12rem; line-height: 1.25; }
  .sidebar.is-compact > .title { grid-column: 2; margin: 0; }
  .sidebar.is-compact > .affiliation { grid-column: 2; margin: 2px 0 0; font-size: .8rem; line-height: 1.35; }
  .sidebar.is-compact:not(.is-expanded) > .affiliation { font-size: 0; }
  .sidebar.is-compact:not(.is-expanded) > .affiliation strong { font-size: .8rem; }
  .sidebar.is-compact:not(.is-expanded) > :is(.research-area-block, .sidebar-section) { display: none; }
  .sidebar.is-compact > .profile-more {
    display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; margin-top: 12px;
    border: 1px solid rgba(148, 163, 184, .4); border-radius: 12px; background: rgba(37, 99, 235, .06); color: var(--accent);
    font: 600 .88rem Inter, system-ui, sans-serif; cursor: pointer; touch-action: manipulation;
  }
  .profile-more i { transition: transform .2s ease; }
  .sidebar.is-expanded > .profile-more i { transform: rotate(180deg); }
}
@media (max-width: 560px) {
  /* The logo moves into the menu, and the theme button shows only its icon */
  html body .top-nav .nav-logo { display: none; }
  html body .top-nav .theme-toggle { width: 40px; padding: 0; justify-content: center; }
  html body .top-nav .theme-toggle span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
@media (max-width: 355px) {
  html body .top-nav { gap: 3px; }
  html body .top-nav .brand-name-link { font-size: .86rem; letter-spacing: 0; }
  html body .top-nav .controls .cv-button { padding-inline: 10px; }
}
@media (max-width: 900px) and (prefers-reduced-motion: reduce) {
  .site-drawer, .site-drawer-shade, .site-drawer-panel, .profile-more i { transition: none !important; }
}
@media print { .site-drawer { display: none !important; } }
`;
  function setUpMobile() {
    const style = document.createElement("style");
    style.id = "mobile-experience";
    style.textContent = MOBILE_CSS;
    document.head.append(style);

    // ---- Short profile card ----
    const sidebar = document.querySelector("aside.sidebar");
    const onHomepage = /^(?:index\.html)?$/.test(location.pathname.replace(siteRoot.pathname, ""));
    if (COMPACT_PROFILE && sidebar && !onHomepage) {
      const more = document.createElement("button");
      more.type = "button";
      more.className = "profile-more";
      more.innerHTML = '<span>Contact &amp; links</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("click", () => {
        const open = sidebar.classList.toggle("is-expanded");
        more.setAttribute("aria-expanded", String(open));
      });
      sidebar.classList.add("is-compact");
      sidebar.querySelector(".affiliation").after(more);
    }

    // ---- Slide-in menu, built from the links in HEADER above ----
    const header = document.querySelector("header.top-nav");
    const toggle = header && header.querySelector(".nav-toggle");
    if (!toggle) return;
    const drawer = document.createElement("div");
    drawer.className = "site-drawer";
    drawer.id = "site-drawer";
    drawer.innerHTML = `<div class="site-drawer-shade"></div>
      <nav class="site-drawer-panel" aria-label="Site menu">
        <div class="site-drawer-top"><button class="site-drawer-close" type="button" aria-label="Close menu"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>
      </nav>`;
    const panel = drawer.querySelector(".site-drawer-panel");
    const shade = drawer.querySelector(".site-drawer-shade");
    const closeButton = drawer.querySelector(".site-drawer-close");
    const logo = header.querySelector(".nav-logo").cloneNode();
    logo.removeAttribute("class");
    logo.removeAttribute("style");
    closeButton.after(logo);
    const addLinks = links => links.forEach(link => {
      const copy = link.cloneNode(false);
      copy.removeAttribute("class");
      copy.textContent = link.textContent.trim();
      panel.append(copy);
    });
    addLinks(header.querySelectorAll(".top-nav-links > a"));
    panel.append(document.createElement("hr"));
    addLinks(header.querySelectorAll(".dropdown-content a"));
    document.body.append(drawer);

    const narrow = matchMedia("(max-width: 900px)");
    const isOpen = () => drawer.classList.contains("is-open");
    function setOpen(open, returnFocus = true) {
      if (open === isOpen()) return;
      drawer.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("drawer-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      panel.style.transform = shade.style.opacity = "";
      if (open) closeButton.focus({ preventScroll: true });
      else if (returnFocus) toggle.focus({ preventScroll: true });
    }
    toggle.setAttribute("aria-controls", "site-drawer");
    toggle.setAttribute("aria-label", "Open menu");
    toggle.setAttribute("aria-expanded", "false");
    // Runs before the older per-page menu scripts and replaces them.
    toggle.addEventListener("click", event => {
      event.stopImmediatePropagation();
      setOpen(!isOpen());
    }, true);
    closeButton.addEventListener("click", () => setOpen(false));
    shade.addEventListener("click", () => setOpen(false));
    panel.addEventListener("click", event => {
      const link = event.target.closest("a");
      // A normal link loads a new page; only links within this page need closing by hand.
      if (link && link.pathname === location.pathname) setOpen(false, false);
    });
    document.addEventListener("keydown", event => {
      if (!isOpen()) return;
      if (event.key === "Escape") { setOpen(false); return; }
      if (event.key !== "Tab") return;
      const stops = panel.querySelectorAll("a, button");
      const first = stops[0], last = stops[stops.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    narrow.addEventListener("change", () => { if (!narrow.matches) setOpen(false, false); });
    // Coming back with the browser's Back button should not show an open menu.
    addEventListener("pageshow", event => { if (event.persisted) setOpen(false, false); });

    // Swipe left to close; the menu follows the finger.
    let startX = 0, startY = 0, startTime = 0, moved = 0, dragging = false;
    drawer.addEventListener("touchstart", event => {
      startX = event.touches[0].clientX; startY = event.touches[0].clientY;
      startTime = event.timeStamp; moved = 0; dragging = false;
    }, { passive: true });
    drawer.addEventListener("touchmove", event => {
      const x = event.touches[0].clientX - startX, y = event.touches[0].clientY - startY;
      if (!dragging && (x > -8 || Math.abs(x) < Math.abs(y) * 1.3)) return;
      dragging = true;
      moved = Math.min(0, x);
      drawer.classList.add("is-dragging");
      panel.style.transform = `translate3d(${moved}px, 0, 0)`;
      shade.style.opacity = String(Math.max(0, 1 + moved / panel.offsetWidth));
    }, { passive: true });
    const endSwipe = event => {
      if (!dragging) return;
      dragging = false;
      drawer.classList.remove("is-dragging");
      const fast = -moved / Math.max(1, event.timeStamp - startTime) > 0.45;
      if (event.type === "touchend" && (fast || -moved > panel.offsetWidth * 0.3)) setOpen(false);
      else panel.style.transform = shade.style.opacity = "";
    };
    drawer.addEventListener("touchend", endSwipe);
    drawer.addEventListener("touchcancel", endSwipe);
  }
  setUpMobile();

  // All-page public visit counter for this static GitHub Pages site.
  // The same hits.sh ID is used on every page, INCLUDING nested course pages.
  // hits.sh increments on each fresh image request and persists the sum on its server.
  // No browser-local count is shown or claimed to be the all-time total.
  function addSiteVisitsCounter() {
    const sidebar = document.querySelector("aside.sidebar");
    if (!sidebar) return;
    const block = document.createElement("section");
    block.className = "sidebar-section sitewide-visit-counter";
    block.setAttribute("aria-label", "All-time site visits");
    block.innerHTML = `<h3><i class="fa-solid fa-chart-simple" aria-hidden="true"></i> All-time site visits</h3>
      <div class="sitewide-count" aria-live="polite"><span class="sitewide-placeholder">Loading…</span></div>`;
    sidebar.append(block);

    const placeholder = block.querySelector(".sitewide-placeholder");
    // Prevent local/test previews from accidentally increasing the real public total.
    const isPublicSite = /^(?:www\.)?dipendranathmahato\.com$|^dipendranathmahato\.github\.io$/i.test(location.hostname);
    if (!isPublicSite) {
      placeholder.textContent = "Displayed on the live website";
      return;
    }

    const badge = document.createElement("img");
    badge.className = "sitewide-count-badge";
    badge.alt = "Total page visits across the entire website";
    badge.decoding = "async";
    badge.loading = "eager";
    badge.referrerPolicy = "no-referrer";
    badge.addEventListener("load", () => {
      block.querySelector(".sitewide-count").classList.add("has-image");
      placeholder.remove();
    }, { once: true });
    badge.addEventListener("error", () => {
      badge.remove();
      placeholder.textContent = "Visit count temporarily unavailable";
    }, { once: true });

    // Deliberately one *shared* counter ID, not a URL-based counter per page.
    // Cache-buster ensures each actual page load requests the badge anew rather
    // than displaying a browser-cached image without recording a visit.
    const url = new URL("https://hits.sh/dipendranathmahato.com/all-pages.svg");
    url.searchParams.set("view", "total");
    url.searchParams.set("style", "flat-square");
    url.searchParams.set("label", "visits");
    url.searchParams.set("color", "12684b");
    url.searchParams.set("labelColor", "24463c");
    url.searchParams.set("_visit", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    block.querySelector(".sitewide-count").append(badge);
    badge.src = url.href;
  }
  addSiteVisitsCounter();

  // One shared responsive layer applies to homepage, teaching, research and
  // all course pages, including those that load a different base stylesheet.
  if (!document.querySelector('link[data-adaptive-site]')) {
    const adaptive = document.createElement('link');
    adaptive.rel = 'stylesheet';
    adaptive.dataset.adaptiveSite = 'true';
    adaptive.href = new URL('assets/css/adaptive-layout.css?v=20261030fix2', siteRoot).href;
    document.head.append(adaptive);
  }

  // Interactive course pages: graphs, sliders and navigation for small screens.
  if (location.pathname.includes("/courses/")) {
    const courseScript = document.createElement("script");
    courseScript.src = new URL("assets/js/course-mobile.js?v=20261231", siteRoot).href;
    document.body.append(courseScript);
  }

  const current = new URL(location.href);
  const isCourse = current.pathname.includes("/courses/");
  const isBlogPost = current.pathname.includes("/blog/");
  const page = isCourse ? "teaching.html" : isBlogPost ? "blogs.html" : (current.pathname.split("/").pop() || "index.html");
  document.querySelectorAll("header.top-nav nav a, header.top-nav .cv-button, .site-drawer a").forEach(link => {
    if (new URL(link.href).pathname.split("/").pop() === page) {
      link.classList.add("active"); link.setAttribute("aria-current", "page");
    }
  });
})();
