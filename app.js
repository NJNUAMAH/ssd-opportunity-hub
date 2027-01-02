(function () {
  "use strict";
  (function guardDuplicatePdfWindowOpen() {
    if (window.__ssdPdfOpenGuarded) return;
    window.__ssdPdfOpenGuarded = true;
    const origOpen = window.open.bind(window);
    let lastUrl = "";
    let lastTs = 0;
    window.open = function (url, target, features) {
      const href = String(url || "");
      const now = Date.now();
      if (/\.pdf(\?|#|$)/i.test(href) && href === lastUrl && now - lastTs < 2000) {
        return null;
      }
      if (/\.pdf(\?|#|$)/i.test(href)) {
        lastUrl = href;
        lastTs = now;
      }
      return origOpen(url, target, features);
    };
  })();
  const FALLBACK_IMAGE = "./images/campus-uesd.jpeg";
  const SUBMIT_FORM_URL = "https://forms.gle/i3Zi9vHBMrDKo7V17";
  const ALUMNI_STORY_EMAIL = "njnuamah@gmail.com";
  const HERO_BACKGROUND_BASES = [
    "ssd-grad-celebrate",
    "ssd-grad-garden",
    "campus-uesd",
    "ssd-scholar-guide"
  ];
  const HERO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
  const CATEGORY_META = {
    ALL: {
      badge: "All Verified Calls",
      title: "All SSD Opportunities Directory",
      subtitle: "Combined scholarships, innovation challenges, and funded conferences & workshops open to students across disciplines.",
      tracks: "Environmental Studies, Informatics & Data, Engineering, Public Policy, Health, Economics & Agribusiness.",
      checklist: [
        "Verify nationality, degree-level, and deadline cutoffs on the official portal.",
        "Align CV, transcript, and statement with the specific host mandate.",
        "Request referee letters at least 3–4 weeks ahead of submission."
      ],
      templateId: "res-scholarship-draft"
    },
    Scholarship: {
      badge: "Scholarships",
      title: "Scholarships & Fellowships Spotlight",
      subtitle: "Fully and partially funded Master's, PhD, and research mobility opportunities.",
      tracks: "Interdisciplinary Research, Climate & Environment, Computing, Governance, Sciences & Development.",
      checklist: [
        "Prepare official or certified transcripts and degree certificates.",
        "Draft a tailored Statement of Purpose or Research Concept Note.",
        "Confirm tuition, stipend, health insurance, and travel coverage."
      ],
      templateId: "res-scholarship-draft"
    },
    Competitions: {
      badge: "Challenges",
      title: "Competitions & Innovation Challenges",
      subtitle: "Hackathons, policy sprints, ventures, and grants open to diverse student teams.",
      tracks: "Applied Innovation, Civic Tech, Clean Energy, Social Enterprise, Agri-Food Systems.",
      checklist: [
        "Define a measurable real-world problem grounded in evidence.",
        "Validate team roles, pitch deck limits, and prototype criteria.",
        "Check IP/ownership rules and submission time zones."
      ],
      templateId: "res-proposal-draft"
    },
    "Conferences and Workshops": {
      badge: "Forums",
      title: "Conferences, Summits & Workshops",
      subtitle: "International research forums, summer schools, and funded training clinics.",
      tracks: "Academic Panels, Policy Dialogues, Leadership Labs, Technical & Methods Workshops.",
      checklist: [
        "Confirm abstract/paper guidelines and travel grant eligibility.",
        "Prepare a concise 2-minute summary of your academic work.",
        "Budget visa, insurance, and accommodation contingencies early."
      ],
      templateId: "res-email-draft"
    }
  };
  const DEFAULT_PDF_DRAFTS = [
    {
      id: "res-scholarship-draft",
      title: "Scholarship Application Draft",
      subtitle: "Motivation Letter Structure",
      summary: "Adaptable motivation letter guide for any degree program, fellowship, or grant call.",
      image: "./images/scholarship-application-draft.png",
      objectPosition: "50% 20%",
      pdfUrl: "./pdfs/scholarship-application-draft.pdf",
      downloadName: "scholarship-application-draft.pdf"
    },
    {
      id: "res-proposal-draft",
      title: "Short Research Proposal & Personal Statement",
      subtitle: "Concept Note & Statement",
      summary: "Example structure showing how to frame a research question, methods, and goals across fields.",
      image: "./images/research-proposal-personal-statement.jpg",
      objectPosition: "50% 45%",
      pdfUrl: "./pdfs/research-proposal-personal-statement.pdf",
      downloadName: "research-proposal-personal-statement.pdf"
    },
    {
      id: "res-cv-draft",
      title: "Drafted Academic CV",
      subtitle: "CV Layout & Sections",
      summary: "Clean academic CV layout highlighting education, projects, publications, and leadership for any major.",
      image: "./images/drafted-academic-cv.png",
      objectPosition: "50% 35%",
      pdfUrl: "./pdfs/drafted-academic-cv.pdf",
      downloadName: "drafted-academic-cv.pdf"
    }
  ];
  const PANEL_IDS = [
    "opportunitiesDisclosure",
    "eventsDisclosure",
    "resourceDisclosure",
    "aboutDisclosure"
  ];
  let selectedCategory = "ALL";
  let selectedEventFilter = "ALL";
  let activeOpportunity = null;
  let activeResourceText = "";
  let heroBgIndex = 0;
  let heroRotationTimer = null;
  let s3dIndex = 0;
  let s3dTimer = null;
  let dockSyncFn = null;
  let dockClearFn = null;
  let lastPdfOpenAt = 0;
  let lastPdfOpenUrl = "";
  let pdfOpenLockTimer = null;
  let isPdfViewerOpen = false;
  let lastDownloadAt = 0;
  let lastDownloadUrl = "";
  let isRestoringState = false;
  let hideChainTimer = null;

  function normalizePdfUrl(rawUrl) {
    const str = String(rawUrl || "").trim();
    if (!str) return "";
    try {
      return new URL(str, window.location.href).href;
    } catch (_) {
      return str;
    }
  }
  function isPdfHref(rawUrl) {
    return /\.pdf(\?|#|$)/i.test(String(rawUrl || "").trim());
  }
  async function triggerSinglePdfDownload(pdfUrl, downloadName) {
    if (!pdfUrl) return;
    const normalized = normalizePdfUrl(pdfUrl);
    const now = Date.now();
    if (normalized === lastDownloadUrl && now - lastDownloadAt < 2000) return;
    lastDownloadUrl = normalized;
    lastDownloadAt = now;
    const filename = (downloadName || normalized.split("/").pop() || "document.pdf").split("?")[0];
    try {
      const res = await fetch(normalized, { credentials: "same-origin" });
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    } catch (_) {
      const a = document.createElement("a");
      a.href = normalized;
      a.download = filename;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }
  function ensurePrimaryWaterCanvas() {
    const canvases = Array.from(document.querySelectorAll("#ssdWaterCanvas"));
    let canvas = canvases[0] || null;
    if (canvases.length > 1) {
      canvases.slice(1).forEach((el) => el.remove());
    }
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "ssdWaterCanvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }
    return canvas;
  }
  window.ssdTriggerWaterRipple = function (clientX, clientY, strength = 1) {
    const canvas = ensurePrimaryWaterCanvas();
    if (typeof canvas.__ssdRipple === "function") {
      canvas.__ssdRipple(clientX, clientY, strength);
      return;
    }
    const dot = document.createElement("span");
    dot.className = "ssd-tap-ripple";
    dot.style.left = `${clientX}px`;
    dot.style.top = `${clientY}px`;
    dot.style.transform = `translate(-50%, -50%) scale(${Math.min(2, Math.max(0.6, strength))})`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  };
  function syncPanelClasses(panelId, isOpen) {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    panel.classList.toggle("revealed", isOpen);
    panel.classList.toggle("is-open", isOpen);
    panel.classList.toggle("is-closed", !isOpen);
    panel.style.setProperty("display", isOpen ? "block" : "none", "important");
  }
  function saveHubState(extra = {}) {
    if (isRestoringState) return;
    const openPanels = PANEL_IDS.filter((id) => {
      const el = document.getElementById(id);
      return el && (el.classList.contains("revealed") || el.classList.contains("is-open"));
    });
    const state = {
      cat: selectedCategory,
      panels: openPanels,
      scrollY: Math.round(window.scrollY || 0),
      ...extra
    };
    try {
      const compactHash = `#hub=${encodeURIComponent(JSON.stringify({ c: state.cat, p: state.panels }))}`;
      history.replaceState(state, "", compactHash);
    } catch (_) {}
  }
  function restoreHubState() {
    let parsed = null;
    try {
      const match = (location.hash || "").match(/^#hub=(.+)$/);
      if (match) parsed = JSON.parse(decodeURIComponent(match[1]));
    } catch (_) {}
    const st = history.state || parsed;
    if (!st) return;
    isRestoringState = true;
    try {
      if (st.cat) selectedCategory = st.cat;
      const panels = Array.isArray(st.panels || st.p) ? (st.panels || st.p) : [];
      PANEL_IDS.forEach((id) => syncPanelClasses(id, panels.includes(id)));
      if (panels.includes("opportunitiesDisclosure")) {
        setActiveDockTile(selectedCategory, null, true);
        renderGrid(getFilteredOpportunities(true));
      }
      if (panels.includes("resourceDisclosure")) {
        renderResourceCenter();
        setActiveDockTile("Resource Center", null, true);
      }
      if (panels.includes("eventsDisclosure")) {
        renderEventsSection();
        initEventsSlider();
      }
      if (typeof st.scrollY === "number" && st.scrollY > 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: st.scrollY, behavior: "instant" });
        });
      }
    } finally {
      isRestoringState = false;
    }
  }
  function toggleMobileNav() {
    const menu = document.getElementById("navLinksMenu");
    const btn = document.getElementById("mobileMenuBtn");
    if (!menu) return;
    const isOpen = menu.classList.toggle("mobile-open");
    menu.classList.toggle("open", isOpen);
    if (btn) btn.setAttribute("aria-expanded", String(isOpen));
  }
  function closeMobileNav() {
    const menu = document.getElementById("navLinksMenu");
    const btn = document.getElementById("mobileMenuBtn");
    if (menu) menu.classList.remove("mobile-open", "open", "active", "is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function focusMobileSearch() {
    closeMobileNav();
    const input = document.getElementById("searchInput");
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => input.focus(), 250);
  }
  function getOpenDisclosurePanels() {
    return PANEL_IDS
      .map((id) => document.getElementById(id))
      .filter((el) => el && (el.classList.contains("revealed") || el.classList.contains("is-open")));
  }
  function findHideButtonForPanel(panel) {
    if (!panel) return null;
    const selectors = [
      ".hide-panel-btn",
      "[data-hide-panel]",
      "#resourceToggleBtn",
      "#aboutToggleBtn",
      "#eventsToggleBtn"
    ];
    for (const sel of selectors) {
      const btn = panel.querySelector(sel);
      if (btn && btn.offsetParent !== null) return btn;
    }
    const id = panel.id;
    if (id === "resourceDisclosure") return document.getElementById("resourceToggleBtn");
    if (id === "aboutDisclosure") return document.getElementById("aboutToggleBtn");
    if (id === "eventsDisclosure") return document.getElementById("eventsToggleBtn");
    return null;
  }
  function getActiveHideTarget() {
    const openPanels = getOpenDisclosurePanels();
    if (!openPanels.length) return null;
    const viewportMid = window.scrollY + window.innerHeight * 0.45;
    let bestPanel = openPanels[openPanels.length - 1];
    let bestDist = Infinity;
    for (const panel of openPanels) {
      const rect = panel.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const bottom = rect.bottom + window.scrollY;
      if (viewportMid >= top && viewportMid <= bottom) {
        bestPanel = panel;
        bestDist = 0;
        break;
      }
      const dist = Math.min(Math.abs(top - viewportMid), Math.abs(bottom - viewportMid));
      if (dist < bestDist) {
        bestDist = dist;
        bestPanel = panel;
      }
    }
    const button = findHideButtonForPanel(bestPanel);
    return { panel: bestPanel, button };
  }
  function blinkHideButton(btn) {
    if (!btn) return;
    btn.classList.remove("hide-btn-pulse");
    void btn.offsetWidth;
    btn.classList.add("hide-btn-pulse");
    if (typeof btn.focus === "function") {
      btn.focus({ preventScroll: true });
    }
    clearTimeout(btn.__ssdBlinkTimer);
    btn.__ssdBlinkTimer = setTimeout(() => {
      btn.classList.remove("hide-btn-pulse");
    }, 1750);
  }
  function scrollToActiveHideButton() {
    const target = getActiveHideTarget();
    if (!target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const focusEl = target.button || target.panel;
    focusEl.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => blinkHideButton(target.button), 260);
  }
  function advanceHideChain(delayMs = 160) {
    if (hideChainTimer) clearTimeout(hideChainTimer);
    hideChainTimer = setTimeout(() => {
      const remaining = getOpenDisclosurePanels();
      if (!remaining.length) {
        selectedCategory = "ALL";
        clearDockSelection();
        saveHubState({ scrollY: 0 });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const nextTarget = getActiveHideTarget() || {
        panel: remaining[remaining.length - 1],
        button: findHideButtonForPanel(remaining[remaining.length - 1])
      };
      const focusEl = nextTarget.button || nextTarget.panel;
      if (focusEl) {
        focusEl.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => blinkHideButton(nextTarget.button), 240);
      }
    }, delayMs);
  }
  function initBackToTopButton() {
    if (document.getElementById("backToTopBtn")) return;
    const btn = document.createElement("button");
    btn.id = "backToTopBtn";
    btn.type = "button";
    btn.className = "back-to-top-btn";
    btn.setAttribute("aria-label", "Go to hide button for current open section");
    btn.title = "Go to Hide button";
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="M6.5 10.5L12 5l5.5 5.5" />
      </svg>
    `;
    btn.addEventListener("click", scrollToActiveHideButton);
    document.body.appendChild(btn);
    const updateVisibility = () => {
      const target = getActiveHideTarget();
      const shouldShow = Boolean(target && window.scrollY > 260);
      btn.classList.toggle("visible", shouldShow);
      if (target?.panel?.id === "opportunitiesDisclosure") {
        btn.title = "Jump to Hide Opportunities";
        btn.setAttribute("aria-label", "Jump to Hide Opportunities button");
      } else if (target?.panel?.id === "eventsDisclosure") {
        btn.title = "Jump to Hide Events";
        btn.setAttribute("aria-label", "Jump to Hide Events button");
      } else if (target?.panel?.id === "resourceDisclosure") {
        btn.title = "Jump to Hide Resource Center";
        btn.setAttribute("aria-label", "Jump to Hide Resource Center button");
      } else if (target?.panel?.id === "aboutDisclosure") {
        btn.title = "Jump to Hide About Hub";
        btn.setAttribute("aria-label", "Jump to Hide About Hub button");
      }
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    document.addEventListener("click", () => setTimeout(updateVisibility, 60));
    updateVisibility();
  }
  function initEventsSlider() {
    const box = document.getElementById("uesd3dSlider");
    if (!box) return;
    const slides = Array.from(box.querySelectorAll(".s3d-slide"));
    const dots = Array.from(box.querySelectorAll(".s3d-dot"));
    const progress = document.getElementById("s3dProgressLine");
    if (!slides.length) return;
    function restartProgress() {
      if (!progress) return;
      progress.classList.remove("running");
      void progress.offsetWidth;
      progress.classList.add("running");
    }
    function renderSlide(idx) {
      s3dIndex = ((idx % slides.length) + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === s3dIndex));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === s3dIndex));
      restartProgress();
    }
    function scheduleNext() {
      if (s3dTimer) clearInterval(s3dTimer);
      s3dTimer = setInterval(() => renderSlide(s3dIndex + 1), 5500);
    }
    window.goS3d = function (idx) {
      renderSlide(idx);
      scheduleNext();
    };
    window.stepS3d = function (delta) {
      renderSlide(s3dIndex + delta);
      scheduleNext();
    };
    if (!box.dataset.s3dBound) {
      box.dataset.s3dBound = "1";
      box.addEventListener("mouseenter", () => {
        if (s3dTimer) clearInterval(s3dTimer);
        if (progress) progress.classList.remove("running");
      });
      box.addEventListener("mouseleave", () => {
        restartProgress();
        scheduleNext();
      });
    }
    renderSlide(s3dIndex);
    scheduleNext();
  }
  function injectHubDynamicStyles() {
    const oldStyle = document.getElementById("draftsGlassStyles");
    if (oldStyle) oldStyle.remove();
    let style = document.getElementById("vaporDraftsStyles");
    if (!style) {
      style = document.createElement("style");
      style.id = "vaporDraftsStyles";
      document.head.appendChild(style);
    }
    style.textContent = `
      @keyframes ssdHideBlink {
        0%, 100% {
          transform: scale(1);
          box-shadow: 0 0 0 0 rgba(250, 204, 21, 0.95), 0 0 22px rgba(168, 249, 228, 0.75);
          filter: brightness(1);
        }
        25%, 75% {
          transform: scale(1.07);
          box-shadow: 0 0 0 9px rgba(250, 204, 21, 0), 0 0 30px rgba(250, 204, 21, 0.95);
          filter: brightness(1.28);
        }
        50% {
          transform: scale(0.97);
          box-shadow: 0 0 0 4px rgba(168, 249, 228, 0.85), 0 0 18px rgba(168, 249, 228, 0.7);
          filter: brightness(1.1);
        }
      }
      .hide-btn-pulse {
        animation: ssdHideBlink 0.55s ease-in-out 3 !important;
        outline: 2px solid #facc15 !important;
        outline-offset: 3px !important;
      }
      #oppGrid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
        align-items: stretch;
        padding-bottom: 84px;
      }
      @media (max-width: 1024px) { #oppGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (max-width: 640px) { #oppGrid { grid-template-columns: 1fr; } }
      #oppGrid .opp-card {
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 0 !important;
        margin: 0 !important;
        overflow: hidden !important;
        border-radius: 28px !important;
      }
      #oppGrid .opp-thumb {
        position: relative !important;
        width: 100% !important;
        max-width: 100% !important;
        min-width: 100% !important;
        height: 225px !important;
        flex: 0 0 225px !important;
        margin: 0 !important;
        padding: 0 !important;
        border-radius: 0 !important;
        overflow: hidden !important;
      }
      #oppGrid .opp-thumb > img {
        display: block !important;
        width: 100% !important;
        max-width: none !important;
        min-width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        border-radius: 0 !important;
        object-fit: cover !important;
        object-position: center !important;
      }
      #oppGrid .opp-body {
        display: flex;
        flex-direction: column;
        flex: 1 1 auto;
        padding: 16px 22px 22px !important;
      }
      #oppGrid .opp-body p {
        display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical;
        overflow: hidden; margin: 0; line-height: 1.5;
      }
      #oppGrid .opp-footer {
        margin-top: auto; padding-top: 12px; display: flex;
        align-items: flex-end; justify-content: space-between; gap: 12px;
      }
      #oppGrid .opp-meta-stack { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 auto; }
      #oppGrid .opp-meta-stack span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      #oppGrid .opp-footer .btn-details { flex-shrink: 0; white-space: nowrap; }
      .category-dock .ssd-liquid-lens, .category-dock .liquid-dock-lens {
        opacity: 0; transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .category-dock.lens-engaged .ssd-liquid-lens, .category-dock.lens-engaged .liquid-dock-lens { opacity: 1; }
      .vapor-shelf-wrap {
        position: relative; padding: 22px; border-radius: 28px; overflow: hidden;
        background:
          radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.22), transparent 44%),
          radial-gradient(circle at 86% 14%, rgba(56, 189, 248, 0.18), transparent 42%),
          radial-gradient(circle at 72% 88%, rgba(251, 191, 36, 0.18), transparent 46%),
          linear-gradient(145deg, rgba(244, 251, 248, 0.72), rgba(232, 244, 250, 0.58));
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 24px 60px rgba(8, 35, 28, 0.08);
      }
      #resourceGrid.draft-showcase-grid {
        position: relative; z-index: 1; display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; width: 100%;
      }
      @media (max-width: 960px) { #resourceGrid.draft-showcase-grid { grid-template-columns: 1fr; } }
      .draft-hero-card {
        position: relative; display: flex; flex-direction: column; justify-content: flex-end;
        min-height: 360px; border-radius: 22px; overflow: hidden; cursor: pointer; border: none;
        box-shadow: 0 18px 40px rgba(6, 78, 59, 0.16);
        transition: transform 0.28s ease, box-shadow 0.28s ease;
        background: linear-gradient(160deg, #0f766e 0%, #0b2e26 100%); text-align: left;
      }
      .draft-hero-card:hover { transform: translateY(-6px); box-shadow: 0 26px 52px rgba(6, 78, 59, 0.26); }
      .draft-hero-media { position: absolute; inset: 0; overflow: hidden; z-index: 0; }
      .draft-hero-media img {
        display: block; width: 100%; height: 100%; object-fit: cover;
        transition: transform 0.42s ease; filter: saturate(1.15) contrast(1.05);
      }
      .draft-hero-card:hover .draft-hero-media img { transform: scale(1.04); }
      .draft-hero-scrim {
        position: absolute; inset: 0; z-index: 1;
        background: linear-gradient(180deg, rgba(4, 18, 24, 0.02) 0%, rgba(4, 18, 24, 0.12) 55%, rgba(4, 24, 32, 0.58) 100%);
      }
      .draft-hero-footer {
        position: relative; z-index: 2; padding: 18px;
        background: linear-gradient(180deg, rgba(6, 44, 52, 0.44) 0%, rgba(4, 24, 32, 0.72) 100%);
        backdrop-filter: blur(18px) saturate(165%); -webkit-backdrop-filter: blur(18px) saturate(165%);
      }
      .draft-hero-subtitle {
        margin: 0 0 4px; font-size: 0.74rem; font-weight: 700; font-style: italic;
        letter-spacing: 0.06em; text-transform: uppercase; color: #bae6fd;
      }
      .draft-hero-title {
        margin: 0 0 6px; font-size: 1.04rem; font-weight: 900; line-height: 1.25;
        letter-spacing: 0.02em; text-transform: uppercase; color: #ffffff;
      }
      .draft-hero-summary { margin: 0 0 14px; font-size: 0.83rem; line-height: 1.48; color: rgba(248, 250, 252, 0.96); }
      .draft-hero-actions { display: grid; grid-template-columns: 1.25fr 1fr; gap: 10px; align-items: center; }
      .draft-hero-btn {
        display: inline-flex; align-items: center; justify-content: center; padding: 10px 14px;
        border-radius: 12px; font-size: 0.83rem; font-weight: 800; text-decoration: none; border: none; cursor: pointer;
      }
      .draft-hero-btn--primary { color: #042f2e; background: linear-gradient(135deg, #a7f3d0 0%, #7dd3fc 55%, #fde68a 100%); }
      .draft-hero-btn--download { color: #ffffff; background: rgba(255, 255, 255, 0.18); backdrop-filter: blur(8px); }
      .pdf-viewer-overlay {
        position: fixed; inset: 0; z-index: 99999; display: none; flex-direction: column;
        background: rgba(4, 15, 20, 0.94); backdrop-filter: blur(14px);
      }
      .pdf-viewer-overlay.open { display: flex; }
      .pdf-viewer-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 12px 18px; background: rgba(6, 36, 32, 0.96);
        border-bottom: 1px solid rgba(255, 255, 255, 0.16); color: #ffffff;
      }
      .pdf-viewer-title { font-size: 0.95rem; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .pdf-viewer-actions { display: flex; gap: 8px; flex-shrink: 0; }
      .pdf-viewer-btn {
        display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px;
        font-size: 0.83rem; font-weight: 800; text-decoration: none; cursor: pointer; border: none;
        background: rgba(255, 255, 255, 0.16); color: #ffffff;
      }
      .pdf-viewer-btn--back { background: linear-gradient(135deg, #a7f3d0 0%, #7dd3fc 100%); color: #042f2e; }
      .pdf-viewer-frame { flex: 1 1 auto; width: 100%; height: 100%; border: none; background: #0f172a; }
      #eventsGrid.vapor-events-grid { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
      #eventsGrid.vapor-events-grid.single-result { grid-template-columns: minmax(0, 520px); justify-content: center; }
      @media (max-width: 820px) {
        #eventsGrid.vapor-events-grid, #eventsGrid.vapor-events-grid.single-result { grid-template-columns: 1fr; }
        .vapor-shelf-wrap { padding: 14px; border-radius: 22px; }
      }
      .vapor-photo-event {
        position: relative; height: 465px; border-radius: 26px; overflow: hidden; cursor: pointer;
        display: flex; flex-direction: column; justify-content: space-between; padding: 16px; color: #ffffff;
        background: linear-gradient(145deg, rgba(244, 251, 248, 0.85), rgba(232, 244, 250, 0.72));
        box-shadow: 0 16px 38px rgba(8, 35, 28, 0.12);
      }
      .vapor-photo-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top center; z-index: 0; }
      .vapor-photo-scrim { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(180deg, rgba(6, 46, 36, 0.14) 0%, rgba(4, 24, 17, 0.78) 100%); }
      .vapor-photo-top, .vapor-photo-glass-dock { position: relative; z-index: 2; }
      .vapor-photo-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .vapor-photo-pill, .vapor-photo-status { padding: 5px 11px; border-radius: 999px; font-size: 0.68rem; font-weight: 800; color: #ffffff; background: rgba(6, 78, 59, 0.72); }
      .vapor-photo-glass-dock { margin-top: auto; padding: 14px 16px; border-radius: 20px; background: rgba(6, 78, 59, 0.72); backdrop-filter: blur(16px); display: flex; flex-direction: column; gap: 9px; }
      .vapor-photo-title { font-family: "Outfit", sans-serif; font-size: 1.04rem; font-weight: 800; line-height: 1.22; color: #ffffff; }
      .vapor-photo-desc { font-size: 0.79rem; line-height: 1.42; color: rgba(255, 255, 255, 0.96); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      .vapor-photo-meta { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 0.73rem; color: #ecfdf5; }
      .vapor-photo-btn { width: 100%; padding: 9px 14px; border-radius: 999px; border: none; background: linear-gradient(135deg, #16a34a, #064e3b); color: #ffffff; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .event-pill-btn {
        padding: 7px 14px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background: rgba(6, 46, 36, 0.78);
        color: #ecfdf5;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
      }
      .event-pill-btn:hover {
        background: rgba(16, 185, 129, 0.35);
        color: #ffffff;
      }
      .event-pill-btn.active,
      .event-pill-btn[aria-pressed="true"] {
        background: linear-gradient(135deg, #facc15 0%, #a7f3d0 100%) !important;
        color: #042f2e !important;
        border-color: transparent !important;
        box-shadow: 0 6px 18px rgba(250, 204, 21, 0.35);
      }
      .ev-coming-soon-btn {
        flex: 1 1 auto;
        padding: 13px 18px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.16);
        color: rgba(255, 255, 255, 0.85);
        font-weight: 800;
        cursor: not-allowed;
        pointer-events: none;
      }
      .ev-alumni-mail-btn {
        flex: 1 1 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 13px 18px;
        border-radius: 999px;
        text-decoration: none;
        font-weight: 800;
        color: #042f2e;
        background: linear-gradient(135deg, #a7f3d0 0%, #fde68a 100%);
      }
      .ev-copy-email-btn {
        padding: 13px 16px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background: rgba(6, 46, 36, 0.75);
        color: #ffffff;
        font-weight: 700;
        cursor: pointer;
      }
      #mNotes .notes-section + .notes-section { margin-top: 14px; }
      #mNotes .notes-subtitle { margin: 0 0 6px; font-size: 0.9rem; font-weight: 800; color: #064e3b; }
      #mNotes p, #mNotes ul, #mNotes ol.notes-steps { margin: 0; line-height: 1.55; }
      #mNotes ul, #mNotes ol.notes-steps { padding-left: 20px; }
      #mNotes li + li { margin-top: 5px; }
      #mNotes a { color: #0f766e; font-weight: 600; word-break: break-word; }
    `;
  }
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function cleanDraftTitle(title, fallback) {
    const raw = String(title || fallback || "Draft");
    return raw.replace(/^\s*1\.\s*/, "").replace(/\s*\(CV1\s*→\s*CV3\)\s*$/i, "").trim();
  }
  function makeInclusiveSummary(summary, fallback) {
    const text = String(summary || fallback || "");
    return text
      .replace(/postgraduate study in sustainable development policy\.?/i, "any degree program, fellowship, or grant call.")
      .replace(/Illustrative WASH research concept note and personal statement PDF\.?/i, "Example structure showing how to frame a research question, methods, and goals across fields.")
      .replace(/WASH\s+concept\s*&\s*statement/i, "Concept Note & Statement")
      .trim();
  }
  function syncDraftsHeadingCount(count) {
    const allEls = document.querySelectorAll("h1, h2, h3, h4, h5, h6, .section-title, label, div, span, p");
    allEls.forEach((el) => {
      if (el.children.length > 0) return;
      const txt = (el.textContent || "").trim();
      if (/^Sample Drafts\s*&\s*Templates\s*\(\d+\)$/i.test(txt)) {
        el.textContent = txt.replace(/\(\d+\)/, `(${count})`);
      }
    });
  }
  function ensurePdfViewerModal() {
    let overlay = document.getElementById("ssdPdfViewerModal");
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "ssdPdfViewerModal";
    overlay.className = "pdf-viewer-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
      <div class="pdf-viewer-bar">
        <button type="button" class="pdf-viewer-btn pdf-viewer-btn--back" id="pdfBackBtn">← Back to Hub</button>
        <div class="pdf-viewer-title" id="pdfViewerTitle">PDF Preview</div>
        <div class="pdf-viewer-actions">
          <button type="button" class="pdf-viewer-btn" id="pdfDownloadBtn">Download</button>
        </div>
      </div>
      <iframe class="pdf-viewer-frame" id="pdfViewerFrame" title="PDF Document Viewer"></iframe>
    `;
    overlay.querySelector("#pdfBackBtn").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      closePdfViewerModal();
    });
    overlay.querySelector("#pdfDownloadBtn").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const url = overlay.dataset.pdfUrl || "";
      const dl = overlay.dataset.pdfDl || "document.pdf";
      triggerSinglePdfDownload(url, dl);
    });
    document.body.appendChild(overlay);
    return overlay;
  }
  function openPdfInViewer(pdfUrl, title, downloadName) {
    if (!pdfUrl) return;
    const normalizedUrl = normalizePdfUrl(pdfUrl);
    const now = Date.now();
    if (isPdfViewerOpen && normalizedUrl === lastPdfOpenUrl && now - lastPdfOpenAt < 2500) {
      return;
    }
    if (!isPdfViewerOpen && normalizedUrl === lastPdfOpenUrl && now - lastPdfOpenAt < 2000) {
      return;
    }
    lastPdfOpenAt = now;
    lastPdfOpenUrl = normalizedUrl;
    if (pdfOpenLockTimer) clearTimeout(pdfOpenLockTimer);
    pdfOpenLockTimer = setTimeout(() => {
      lastPdfOpenUrl = "";
    }, 2000);
    saveHubState({ pdf: pdfUrl });
    const overlay = ensurePdfViewerModal();
    overlay.dataset.pdfUrl = normalizedUrl;
    overlay.dataset.pdfDl = downloadName || "document.pdf";
    const frame = document.getElementById("pdfViewerFrame");
    const titleEl = document.getElementById("pdfViewerTitle");
    if (titleEl) titleEl.textContent = title || "PDF Preview";
    if (frame) {
      const targetSrc = `${pdfUrl}#view=FitH`;
      if (frame.getAttribute("data-loaded-src") !== targetSrc) {
        frame.setAttribute("data-loaded-src", targetSrc);
        frame.src = targetSrc;
      }
    }
    overlay.classList.add("open");
    isPdfViewerOpen = true;
    document.body.style.overflow = "hidden";
  }
  function closePdfViewerModal() {
    const overlay = document.getElementById("ssdPdfViewerModal");
    const frame = document.getElementById("pdfViewerFrame");
    if (overlay) overlay.classList.remove("open");
    if (frame) {
      frame.removeAttribute("data-loaded-src");
      frame.src = "about:blank";
    }
    document.body.style.overflow = "";
    isPdfViewerOpen = false;
    lastPdfOpenUrl = "";
    saveHubState({ pdf: null });
  }
  window.handleDraftImageError = function (img) {
    const rawSrc = img.getAttribute("src") || "";
    const base = rawSrc.replace(/\.(png|jpe?g|webp)$/i, "");
    const tried = (img.dataset.triedExt || "").split(",").filter(Boolean);
    const candidates = [".png", ".jpg", ".jpeg", ".webp"].map((ext) => `${base}${ext}`);
    const next = candidates.find((c) => c !== rawSrc && !tried.includes(c));
    if (next && base.includes("/images/")) {
      tried.push(rawSrc);
      img.dataset.triedExt = tried.join(",");
      img.src = next;
      return;
    }
    img.onerror = null;
    img.src = FALLBACK_IMAGE;
  };
  function getDraftItems() {
    const source = Array.isArray(window.RESOURCE_ITEMS) && window.RESOURCE_ITEMS.length
      ? window.RESOURCE_ITEMS.slice(0, 3)
      : DEFAULT_PDF_DRAFTS;
    return source.map((item, idx) => {
      const fallback = DEFAULT_PDF_DRAFTS[idx] || DEFAULT_PDF_DRAFTS[0];
      return {
        id: item.id || fallback.id,
        title: cleanDraftTitle(item.title, fallback.title),
        subtitle: makeInclusiveSummary(item.subtitle, fallback.subtitle),
        summary: makeInclusiveSummary(item.summary, fallback.summary),
        image: item.image || fallback.image,
        objectPosition: item.objectPosition || fallback.objectPosition,
        pdfUrl: item.pdfUrl || fallback.pdfUrl,
        downloadName: item.downloadName || fallback.downloadName
      };
    });
  }
  function getCardSummary(item) {
    const raw = String(item?.shortDescription || item?.summary || item?.description || "").trim();
    if (!raw) return "Verified opportunity open to students across disciplines.";
    const sentences = raw.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [raw];
    const concise = sentences.slice(0, 2).join(" ").trim();
    return concise.length > 220 ? concise.slice(0, 217).trimEnd() + "..." : concise;
  }
  function getCompactLocation(item) {
    const raw = String(item?.country || item?.region || item?.location || "Global").trim();
    const cleaned = raw.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s{2,}/g, " ").trim();
    return cleaned || "Global";
  }
  function upgradeNavbarSubmitCta() {
    document.querySelectorAll("header button, header a, nav button, nav a").forEach((el) => {
      const label = (el.textContent || "").trim();
      if (/explore\s+all\s+\d*\s*calls/i.test(label) || /explore\s+all/i.test(label)) {
        el.textContent = "+ Submit an Opportunity";
        el.onclick = (e) => {
          e.preventDefault();
          openSubmitOpportunityModal();
        };
      }
    });
  }
  function openSubmitOpportunityModal() {
    const modal = document.getElementById("submitOpportunityModal");
    if (!modal) {
      window.open(SUBMIT_FORM_URL, "_blank", "noopener,noreferrer");
      return;
    }
    syncModalWithMonarch("submitOpportunityModal");
    modal.classList.add("open");
    modal.style.setProperty("display", "flex", "important");
  }
  function closeSubmitOpportunityModal() {
    const modal = document.getElementById("submitOpportunityModal");
    if (!modal) return;
    modal.classList.remove("open", "monarch-side-by-side");
    modal.style.setProperty("display", "none", "important");
  }
  function copySubmitFormLink() {
    const btn = document.getElementById("copySubmitFormBtn");
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(SUBMIT_FORM_URL).then(() => {
      if (!btn) return;
      btn.textContent = "Copied ✓";
      setTimeout(() => { btn.textContent = "Copy Link"; }, 1600);
    });
  }
  function extractArrayCandidate(val) {
    if (Array.isArray(val) && val.length > 0) return val;
    if (val && typeof val === "object") {
      for (const k of ["items", "data", "list", "scholarships", "competitions", "conferences"]) {
        if (Array.isArray(val[k]) && val[k].length > 0) return val[k];
      }
    }
    return [];
  }
  function pickArray(candidates) {
    for (const name of candidates) {
      const arr = extractArrayCandidate(window[name]);
      if (arr.length > 0) return arr;
    }
    return [];
  }
  function normalizeCategory(item, fallbackCategory) {
    const raw = String(
      item?.category || item?.type || item?.tab || item?.section || item?.group || fallbackCategory || ""
    ).toLowerCase();
    if (raw.includes("comp") || raw.includes("challenge") || raw.includes("hackathon")) return "Competitions";
    if (raw.includes("conf") || raw.includes("workshop") || raw.includes("forum") || raw.includes("summit")) {
      return "Conferences and Workshops";
    }
    return "Scholarship";
  }
  function getAllOpportunities() {
    const scholarships = pickArray(["SCHOLARSHIP_ITEMS", "SCHOLARSHIPS_DATA", "SCHOLARSHIPS"]);
    const competitions = pickArray(["COMPETITION_ITEMS", "COMPETITIONS_DATA", "COMPETITIONS"]);
    const conferences = pickArray(["CONFERENCE_ITEMS", "CONFERENCES_DATA", "CONFERENCES"]);
    const tagged = [
      ...scholarships.map((x) => ({ ...x, _cat: normalizeCategory(x, "Scholarship") })),
      ...competitions.map((x) => ({ ...x, _cat: normalizeCategory(x, "Competitions") })),
      ...conferences.map((x) => ({ ...x, _cat: normalizeCategory(x, "Conferences and Workshops") }))
    ];
    const source = tagged.length
      ? tagged
      : pickArray(["OPPORTUNITIES_DATA", "OPPORTUNITIES", "ALL_OPPORTUNITIES", "DATA"]).map((x) => ({
          ...x,
          _cat: normalizeCategory(x, "Scholarship")
        }));
    const seen = new Set();
    return source.filter((item, idx) => {
      if (!item || typeof item !== "object") return false;
      const cat = item._cat || normalizeCategory(item);
      const baseId = String(item.id || item.slug || item.title || item.name || "item").toLowerCase();
      const key = `${cat}::${baseId}::${idx}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  function getItemId(item, idx) {
    const cat = item._cat || normalizeCategory(item);
    const rawId = item.id || item.slug || `${cat}-${idx}`;
    return `${cat}__${String(rawId)}__${idx}`;
  }
  function getFilteredOpportunities(ignoreSearch = false) {
    const query = ignoreSearch
      ? ""
      : (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    return getAllOpportunities().filter((item, idx) => {
      const cat = item._cat || normalizeCategory(item);
      if (selectedCategory !== "ALL" && cat !== selectedCategory) return false;
      if (!query) return true;
      const haystack = [
        item.title, item.name, item.organization, item.school, item.host,
        item.country, item.region, item.deadline, item.funding, item.level,
        item.description, item.summary, item.notes, item.eligibility, cat, getItemId(item, idx)
      ].filter(Boolean).join(" ").toLowerCase();
      return haystack.includes(query);
    });
  }
  function clearDockSelection() {
    const dock = document.querySelector(".category-dock");
    document.querySelectorAll(".category-dock .cat-tile").forEach((tile) => {
      tile.classList.remove("active", "is-active", "lens-near");
    });
    if (dock) dock.classList.remove("lens-engaged", "is-scrubbing");
    if (typeof dockClearFn === "function") dockClearFn();
  }
  function setActiveDockTile(cat, explicitEl, engage = true) {
    const dock = document.querySelector(".category-dock");
    document.querySelectorAll(".category-dock .cat-tile").forEach((tile) => {
      tile.classList.remove("active", "is-active");
    });
    const targetTile =
      explicitEl ||
      (cat ? document.querySelector(`.category-dock .cat-tile[data-cat="${CSS.escape(cat)}"]`) : null);
    if (targetTile) {
      targetTile.classList.add("active", "is-active");
      if (dock && engage) dock.classList.add("lens-engaged");
      if (dock && typeof dockSyncFn === "function") dockSyncFn(targetTile, engage);
    }
  }
  function initLiquidCategoryDock() {
    const dock = document.querySelector(".category-dock");
    if (!dock) return;
    const tiles = Array.from(dock.querySelectorAll(".cat-tile"));
    if (!tiles.length) return;
    let lens = dock.querySelector(".ssd-liquid-lens") || dock.querySelector(".liquid-dock-lens");
    if (!lens) {
      lens = document.createElement("div");
      lens.className = "ssd-liquid-lens";
      lens.setAttribute("aria-hidden", "true");
      dock.insertBefore(lens, dock.firstChild);
    }
    lens.style.opacity = "0";
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let currentX = 0, currentY = 0, currentW = 0, currentH = 0;
    let targetX = 0, targetY = 0, targetW = 0, targetH = 0;
    let rafId = null, initialized = false;
    function measureTile(tile) {
      const d = dock.getBoundingClientRect();
      const t = tile.getBoundingClientRect();
      return { x: t.left - d.left, y: t.top - d.top, w: t.width, h: t.height };
    }
    function applyLens() {
      lens.style.width = `${Math.max(48, currentW)}px`;
      lens.style.height = `${Math.max(40, currentH)}px`;
      lens.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
    }
    function tick() {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      currentW += (targetW - currentW) * 0.24;
      currentH += (targetH - currentH) * 0.24;
      applyLens();
      const settled =
        Math.abs(targetX - currentX) < 0.4 &&
        Math.abs(targetY - currentY) < 0.4 &&
        Math.abs(targetW - currentW) < 0.4;
      if (settled) {
        currentX = targetX; currentY = targetY; currentW = targetW; currentH = targetH;
        applyLens();
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
    }
    function syncToTile(tile, animate) {
      if (!tile) return;
      const m = measureTile(tile);
      targetX = m.x; targetY = m.y; targetW = m.w; targetH = m.h;
      dock.classList.add("lens-engaged");
      lens.style.opacity = "1";
      if (!initialized || !animate || reduceMotion) {
        currentX = targetX; currentY = targetY; currentW = targetW; currentH = targetH;
        initialized = true;
        applyLens();
      } else if (rafId == null) {
        rafId = requestAnimationFrame(tick);
      }
    }
    function clearLens() {
      if (rafId != null) { cancelAnimationFrame(rafId); rafId = null; }
      initialized = false;
      dock.classList.remove("lens-engaged");
      lens.style.opacity = "0";
    }
    dockSyncFn = (tile, animate = true) => syncToTile(tile, animate);
    dockClearFn = clearLens;
    tiles.forEach((tile) => {
      tile.addEventListener("pointerenter", () => syncToTile(tile, true));
      tile.addEventListener("focus", () => syncToTile(tile, true));
      tile.addEventListener("click", (e) => {
        e.preventDefault();
        const cat = tile.getAttribute("data-cat") || "ALL";
        if (cat === "Resource Center") {
          toggleDisclosure("resourceDisclosure", true, tile);
        } else {
          revealCategory(cat, tile);
        }
      });
    });
    dock.addEventListener("pointerleave", () => {
      const active = dock.querySelector(".cat-tile.active");
      if (active && dock.classList.contains("lens-engaged")) syncToTile(active, true);
      else clearLens();
    });
  }
  function enforceFullBleedGridThumbs(grid) {
    if (!grid) return;
    grid.querySelectorAll(".opp-card").forEach((card) => {
      card.style.setProperty("padding", "0", "important");
      card.style.setProperty("overflow", "hidden", "important");
      card.style.setProperty("border-radius", "28px", "important");
      const thumb = card.querySelector(".opp-thumb");
      if (thumb) {
        thumb.style.setProperty("width", "100%", "important");
        thumb.style.setProperty("max-width", "100%", "important");
        thumb.style.setProperty("min-width", "100%", "important");
        thumb.style.setProperty("height", "225px", "important");
        thumb.style.setProperty("margin", "0", "important");
        thumb.style.setProperty("padding", "0", "important");
        thumb.style.setProperty("border-radius", "0", "important");
        thumb.style.setProperty("overflow", "hidden", "important");
      }
      const img = card.querySelector(".opp-thumb > img");
      if (img) {
        img.style.setProperty("display", "block", "important");
        img.style.setProperty("width", "100%", "important");
        img.style.setProperty("max-width", "none", "important");
        img.style.setProperty("min-width", "100%", "important");
        img.style.setProperty("height", "100%", "important");
        img.style.setProperty("margin", "0", "important");
        img.style.setProperty("padding", "0", "important");
        img.style.setProperty("border-radius", "0", "important");
        img.style.setProperty("object-fit", "cover", "important");
        img.style.setProperty("object-position", "center", "important");
      }
    });
  }
  function renderGrid(items) {
    injectHubDynamicStyles();
    const grid = document.getElementById("oppGrid");
    const heading = document.getElementById("gridHeading");
    const summary = document.getElementById("resultsSummary");
    if (!grid) return;
    const list = Array.isArray(items) ? items : getFilteredOpportunities();
    const labelMap = {
      ALL: "All Verified SSD Opportunities",
      Scholarship: "Scholarships & Fellowships",
      Competitions: "Competitions & Challenges",
      "Conferences and Workshops": "Conferences & Workshops"
    };
    if (heading) heading.textContent = labelMap[selectedCategory] || "Verified Opportunities";
    if (summary) {
      summary.textContent = list.length
        ? `Showing ${list.length} verified call${list.length === 1 ? "" : "s"}, click Details for deadlines and official portals.`
        : "No opportunities matched your current filter or search query.";
    }
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;background:rgba(255,255,255,0.78);border-radius:18px;padding:24px;text-align:center;color:var(--muted);">No matching calls found.</div>`;
      return;
    }
    grid.innerHTML = list.map((item, idx) => {
      const id = escapeHtml(getItemId(item, idx));
      const cat = item._cat || normalizeCategory(item);
      const title = escapeHtml(item.title || item.name || "Untitled Opportunity");
      const org = escapeHtml(item.organization || item.school || item.host || cat);
      const desc = escapeHtml(getCardSummary(item));
      const deadline = escapeHtml(item.deadline || "Check official portal");
      const country = escapeHtml(getCompactLocation(item));
      const fullCountry = escapeHtml(item.country || item.region || "Global");
      const img = escapeHtml(item.image || item.img || item.fallback || FALLBACK_IMAGE);
      const fallbackImg = escapeHtml(item.fallback || FALLBACK_IMAGE);
      const fundingTag = escapeHtml(item.funding || item.badge || cat);
      return `
        <article class="opp-card" data-opp-id="${id}">
          <div class="opp-thumb">
            <img src="${img}" alt="${title}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';" />
            <span class="opp-school-chip">${org}</span>
            <div class="opp-floating-label"><span>${org}</span><span>${fundingTag}</span></div>
          </div>
          <div class="opp-body">
            <div><h3>${title}</h3><p>${desc}</p></div>
            <div class="opp-footer">
              <div class="opp-meta-stack">
                <span class="opp-location-inline" title="${fullCountry}">📍 ${country}</span>
                <span title="${deadline}">⏳ ${deadline}</span>
              </div>
              <button type="button" class="btn-details" onclick="openOpportunityModal('${id}')">Details</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
    enforceFullBleedGridThumbs(grid);
  }
  function revealCategory(cat, el) {
    selectedCategory = cat || "ALL";
    const search = document.getElementById("searchInput");
    if (search) search.value = "";
    setActiveDockTile(selectedCategory, el, true);
    syncPanelClasses("opportunitiesDisclosure", true);
    renderGrid(getFilteredOpportunities(true));
    saveHubState();
    document.getElementById("opportunitiesDisclosure")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function hideOpportunities() {
    syncPanelClasses("opportunitiesDisclosure", false);
    saveHubState();
    advanceHideChain(160);
  }
  function collapseAllSections() {
    selectedCategory = "ALL";
    clearDockSelection();
    const search = document.getElementById("searchInput");
    if (search) search.value = "";
    PANEL_IDS.forEach((id) => syncPanelClasses(id, false));
    saveHubState({ scrollY: 0 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function handleSearchInput() {
    syncPanelClasses("opportunitiesDisclosure", true);
    renderGrid();
  }
  function toggleDisclosure(id, forceState, el) {
    const panel = document.getElementById(id);
    if (!panel) return;
    const isCurrentlyOpen = panel.classList.contains("revealed") || panel.classList.contains("is-open");
    const shouldOpen = typeof forceState === "boolean" ? forceState : !isCurrentlyOpen;
    syncPanelClasses(id, shouldOpen);
    if (id === "resourceDisclosure" && shouldOpen) {
      renderResourceCenter();
      setActiveDockTile("Resource Center", el, true);
    }
    if (id === "eventsDisclosure" && shouldOpen) {
      renderEventsSection();
      initEventsSlider();
    }
    saveHubState();
    if (shouldOpen) {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      advanceHideChain(160);
    }
  }
  function syncModalWithMonarch(modalId) {
    const modal = document.getElementById(modalId);
    const panel = document.getElementById("chatPanel");
    if (!modal) return;
    modal.classList.toggle("monarch-side-by-side", Boolean(panel?.classList.contains("open")));
  }
  function sanitizeExternalUrl(raw) {
    const str = String(raw || "").trim().replace(/[.,;]+$/, "");
    if (!str) return "";
    if (/^#[A-Za-z][\w-]*$/.test(str)) return str;
    if (/^(?:https?:\/\/|mailto:)/i.test(str)) return str;
    if (/^www\./i.test(str)) return `https://${str}`;
    return "";
  }
  function resolveOpportunityUrl(item) {
    for (const v of [item?.officialLink, item?.official_url, item?.url, item?.link, item?.website, item?.applyUrl]) {
      const clean = sanitizeExternalUrl(v);
      if (clean) return clean;
    }
    return "";
  }
  function formatStructuredNotesHtml(rawText) {
    const text = String(rawText || "").replace(/\r\n?/g, "\n").trim();
    if (!text) return "<p>Review official call requirements before submitting.</p>";
    return text.split(/\n{2,}/).map((block) => `<p>${escapeHtml(block)}</p>`).join("");
  }
  function openOpportunityModal(id) {
    const all = getAllOpportunities();
    const found = all.find((item, idx) => getItemId(item, idx) === String(id));
    if (!found) return;
    activeOpportunity = found;
    const modal = document.getElementById("detailModal");
    const imgEl = document.getElementById("mImg");
    const fallbackImg = found.fallback || FALLBACK_IMAGE;
    if (imgEl) {
      imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = fallbackImg; };
      imgEl.src = found.image || found.img || fallbackImg;
    }
    document.getElementById("mSchool").textContent = found.organization || found.school || found.host || found._cat || "SSD";
    document.getElementById("mTitle").textContent = found.title || found.name || "Opportunity Details";
    document.getElementById("mDesc").textContent = found.description || found.summary || "";
    document.getElementById("mCountry").textContent = found.country || found.region || "Global";
    document.getElementById("mDeadline").textContent = found.deadline || "Check official portal";
    document.getElementById("mNotes").innerHTML = formatStructuredNotesHtml(found.notes || found.eligibility || "");
    const linkEl = document.getElementById("mOfficialLink");
    const officialUrl = resolveOpportunityUrl(found);
    if (linkEl) {
      if (officialUrl) {
        linkEl.href = officialUrl;
        linkEl.style.opacity = "1";
        linkEl.style.pointerEvents = "auto";
      } else {
        linkEl.href = "#";
        linkEl.style.opacity = "0.55";
        linkEl.style.pointerEvents = "none";
      }
    }
    syncModalWithMonarch("detailModal");
    modal?.classList.add("open");
    modal?.style.setProperty("display", "flex", "important");
  }
  function closeModal() {
    const modal = document.getElementById("detailModal");
    if (modal) {
      modal.classList.remove("open", "monarch-side-by-side");
      modal.style.setProperty("display", "none", "important");
    }
    activeOpportunity = null;
  }
  function openCategoryBriefing(cat) {
    const key = CATEGORY_META[cat] ? cat : "ALL";
    const meta = CATEGORY_META[key];
    const modal = document.getElementById("categoryBriefingModal");
    if (!modal) return;
    document.getElementById("cbBadge").textContent = meta.badge;
    document.getElementById("cbTitle").textContent = meta.title;
    document.getElementById("cbSubtitle").textContent = meta.subtitle;
    document.getElementById("cbTracks").textContent = meta.tracks;
    document.getElementById("cbChecklist").innerHTML = meta.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("");
    modal.classList.add("open");
    modal.style.setProperty("display", "flex", "important");
  }
  function closeCategoryBriefing() {
    const modal = document.getElementById("categoryBriefingModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.style.setProperty("display", "none", "important");
  }
  function normalizeEventFilterKey(raw) {
    const s = String(raw || "").trim().toUpperCase();
    if (s === "CLINICS" || /SPEAKER|CLINIC|WEBINAR/.test(s)) return "CLINICS";
    if (s === "ALUMNI" || /ALUMNI|SENIOR|STOR/.test(s)) return "ALUMNI";
    return "ALL";
  }
  function filterEvents(filterKey) {
    selectedEventFilter = normalizeEventFilterKey(filterKey);
    renderEventsSection();
  }
  function getEventModalMeta(ev) {
    const hay = `${ev?.id || ""} ${ev?.filterGroup || ""} ${ev?.type || ""} ${ev?.title || ""}`.toLowerCase();
    const isAlumni = hay.includes("alumni") || hay.includes("senior") || hay.includes("stor");
    return { isAlumni };
  }
  function buildAlumniStoryMailto(ev) {
    if (typeof ev?.link === "string" && /^mailto:/i.test(ev.link.trim())) {
      return ev.link.trim();
    }
    const title = ev?.title || "From UESD to Global Fellowships: Stories from SSD Seniors";
    const subject = encodeURIComponent(`SSD Alumni Spotlight – Share My Story or Nominate a Speaker (${title})`);
    const body = encodeURIComponent(
      [
        "Hello SSD Opportunity Hub Team,",
        "",
        "I would like to share my fellowship/scholarship story or nominate someone to speak with students:",
        "",
        "- Type (Story / Speaker Nomination):",
        "- Full Name:",
        "- Graduation Year & Track:",
        "- Award / Role / Institution:",
        "- Summary & Contact Details:"
      ].join("\n")
    );
    return `mailto:${ALUMNI_STORY_EMAIL}?subject=${subject}&body=${body}`;
  }
  function renderEventsSection() {
    injectHubDynamicStyles();
    const grid = document.getElementById("eventsGrid");
    const rawEvents = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    const disclosure = document.getElementById("eventsDisclosure");
    const filterBar =
      document.getElementById("eventsFilterBar") ||
      disclosure?.querySelector(".events-filter-bar, .event-filters") ||
      disclosure;

    if (filterBar) {
      filterBar.querySelectorAll("[data-event-filter], .event-pill-btn").forEach((btn) => {
        const rawKey =
          btn.getAttribute("data-event-filter") ||
          btn.dataset.filter ||
          (btn.textContent || "").trim();
        const key = normalizeEventFilterKey(rawKey);
        const isActive = key === selectedEventFilter;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }

    if (!grid) return;
    const filtered = rawEvents.filter((ev) => {
      if (selectedEventFilter === "ALL") return true;
      const group = String(ev.filterGroup || "").toUpperCase();
      const hay = `${group} ${ev.type || ""} ${ev.title || ""}`.toLowerCase();
      if (selectedEventFilter === "CLINICS") {
        return group === "CLINICS" || hay.includes("clinic") || hay.includes("webinar") || hay.includes("speaker");
      }
      if (selectedEventFilter === "ALUMNI") {
        return group === "ALUMNI" || hay.includes("alumni") || hay.includes("senior") || hay.includes("stor");
      }
      return true;
    });

    grid.className = filtered.length === 1 ? "vapor-events-grid single-result" : "vapor-events-grid";
    grid.innerHTML = filtered.map((ev, i) => {
      const id = escapeHtml(ev.id || `event-${i}`);
      const title = escapeHtml(ev.title || `Event ${i + 1}`);
      const img = escapeHtml(ev.cardImage || ev.image || FALLBACK_IMAGE);
      return `
        <article class="vapor-photo-event" onclick="openEventModal('${id}')">
          <img class="vapor-photo-bg" src="${img}" alt="${title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="vapor-photo-scrim"></div>
          <div class="vapor-photo-top">
            <span class="vapor-photo-pill">${escapeHtml(ev.type || "SSD Event")}</span>
            <span class="vapor-photo-status">${escapeHtml(ev.status || "Upcoming")}</span>
          </div>
          <div class="vapor-photo-glass-dock">
            <h4 class="vapor-photo-title">${title}</h4>
            <p class="vapor-photo-desc">${escapeHtml(ev.summary || "")}</p>
            <div class="vapor-photo-meta">
              <span>📅 ${escapeHtml(ev.date || "TBA")}</span>
              <span>📍 ${escapeHtml(ev.location || "UESD, Somanya")}</span>
            </div>
            <button type="button" class="vapor-photo-btn" onclick="event.stopPropagation(); openEventModal('${id}');">View Event Details</button>
          </div>
        </article>
      `;
    }).join("");
  }
  function openEventModal(id) {
    const events = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    const ev = events.find((item, i) => String(item.id || `event-${i}`) === String(id));
    if (!ev) return;
    const modal = document.getElementById("eventModal");
    document.getElementById("evImg").src = ev.image || ev.cardImage || FALLBACK_IMAGE;
    document.getElementById("evType").textContent = ev.type || "SSD Event";
    document.getElementById("evTitle").textContent = ev.title || "Event Details";
    document.getElementById("evSummary").textContent = ev.summary || "";
    document.getElementById("evDate").textContent = ev.date || "TBA";
    document.getElementById("evLocation").textContent = ev.location || "UESD, Somanya";
    document.getElementById("evSpeaker").textContent = ev.speaker || "SSD Community";

    const { isAlumni } = getEventModalMeta(ev);
    const actionHost =
      modal?.querySelector("#evJoinLink, #evActionBtn, .ev-action-btn, [data-event-action]") ||
      document.getElementById("evJoinLink");
    const modalActions = modal?.querySelector(".modal-actions, .modal-footer, .event-modal-actions");
    const ctaCandidates = modal
      ? Array.from(modal.querySelectorAll("a, button")).filter((el) =>
          /join\s*\/\s*inquire|request\s*clinic/i.test((el.textContent || "").trim())
        )
      : [];
    const primaryHost = actionHost || ctaCandidates[0] || null;
    modal?.querySelector("#evCopyEmailBtn")?.remove();

    if (isAlumni) {
      const mailHref = buildAlumniStoryMailto(ev);
      const label = ev.linkLabel || "Share Story or Nominate a Speaker ✉";
      if (primaryHost) {
        const mailLink = document.createElement("a");
        mailLink.id = "evJoinLink";
        mailLink.className = "ev-alumni-mail-btn";
        mailLink.href = mailHref;
        mailLink.textContent = label;
        primaryHost.replaceWith(mailLink);

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.id = "evCopyEmailBtn";
        copyBtn.className = "ev-copy-email-btn";
        copyBtn.textContent = "Copy Email";
        copyBtn.onclick = () => {
          navigator.clipboard?.writeText(ALUMNI_STORY_EMAIL).then(() => {
            copyBtn.textContent = "Copied ✓";
            setTimeout(() => { copyBtn.textContent = "Copy Email"; }, 1600);
          });
        };
        mailLink.insertAdjacentElement("afterend", copyBtn);
      } else if (modalActions) {
        modalActions.insertAdjacentHTML(
          "afterbegin",
          `<a id="evJoinLink" class="ev-alumni-mail-btn" href="${escapeHtml(mailHref)}">${escapeHtml(label)}</a>`
        );
      }
    } else if (primaryHost) {
      const disabledBtn = document.createElement("button");
      disabledBtn.type = "button";
      disabledBtn.id = "evJoinLink";
      disabledBtn.className = "ev-coming-soon-btn";
      disabledBtn.disabled = true;
      disabledBtn.setAttribute("aria-disabled", "true");
      disabledBtn.textContent = "Coming Soon";
      primaryHost.replaceWith(disabledBtn);
    }

    syncModalWithMonarch("eventModal");
    modal?.classList.add("open");
    modal?.style.setProperty("display", "flex", "important");
  }
  function closeEventModal() {
    const modal = document.getElementById("eventModal");
    if (modal) {
      modal.classList.remove("open", "monarch-side-by-side");
      modal.style.setProperty("display", "none", "important");
    }
  }
  function sanitizeDraftNodes(draftsGrid) {
    draftsGrid.querySelectorAll("a").forEach((a) => {
      a.removeAttribute("target");
      a.removeAttribute("onclick");
      a.rel = "noopener";
    });
    draftsGrid.querySelectorAll("button, article").forEach((el) => {
      el.removeAttribute("onclick");
    });
  }
  function installGlobalPdfGuards() {
    if (window.__ssdGlobalPdfGuardsInstalled) return;
    window.__ssdGlobalPdfGuardsInstalled = true;
    const blockMiddleClickPdf = (e) => {
      if (e.button !== 1) return;
      const anchor = e.target?.closest?.("a[href]");
      const card = e.target?.closest?.("#resourceGrid [data-pdf-url]");
      if ((anchor && isPdfHref(anchor.getAttribute("href"))) || card) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    document.addEventListener("pointerdown", blockMiddleClickPdf, true);
    document.addEventListener("auxclick", blockMiddleClickPdf, true);
    document.addEventListener("click", (e) => {
      const grid = e.target?.closest?.("#resourceGrid");
      if (!grid) return;
      const dlTarget = e.target.closest("[data-pdf-download], a[download]");
      const anchor = e.target.closest("a[href]");
      const card = e.target.closest("[data-pdf-url]");
      const previewBtn = e.target.closest("[data-pdf-preview]");
      if (anchor && isPdfHref(anchor.getAttribute("href"))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        const url = anchor.getAttribute("href");
        const dlName = anchor.getAttribute("download") || card?.getAttribute("data-pdf-dl") || "document.pdf";
        if (anchor.hasAttribute("download")) {
          triggerSinglePdfDownload(url, dlName);
        } else {
          openPdfInViewer(url, card?.getAttribute("data-pdf-title") || "PDF Preview", dlName);
        }
        return;
      }
      if (dlTarget) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        const url = dlTarget.getAttribute("data-pdf-download") || card?.getAttribute("data-pdf-url") || "";
        const dlName = dlTarget.getAttribute("data-pdf-dl") || card?.getAttribute("data-pdf-dl") || "document.pdf";
        triggerSinglePdfDownload(url, dlName);
        return;
      }
      const target = previewBtn || card;
      if (!target) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      e.stopPropagation();
      const pdfUrl = target.getAttribute("data-pdf-preview") || target.getAttribute("data-pdf-url");
      const title = target.getAttribute("data-pdf-title") || card?.getAttribute("data-pdf-title") || "PDF Preview";
      const dlName = target.getAttribute("data-pdf-dl") || card?.getAttribute("data-pdf-dl") || "document.pdf";
      openPdfInViewer(pdfUrl, title, dlName);
    }, true);
  }
  function bindDraftsDelegation(draftsGrid) {
    installGlobalPdfGuards();
    if (!draftsGrid || draftsGrid.dataset.draftBound === "1") return;
    draftsGrid.dataset.draftBound = "1";
    draftsGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-pdf-url]");
      if (!card) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      openPdfInViewer(
        card.getAttribute("data-pdf-url"),
        card.getAttribute("data-pdf-title") || "PDF Preview",
        card.getAttribute("data-pdf-dl") || "document.pdf"
      );
    });
  }
  function renderResourceCenter() {
    injectHubDynamicStyles();
    const guidesGrid = document.getElementById("guidesGrid");
    const draftsGrid = document.getElementById("resourceGrid");
    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    const drafts = getDraftItems();
    if (guidesGrid && guides.length) {
      guidesGrid.innerHTML = guides.map((g, i) => {
        const id = escapeHtml(g.id || `guide-${i}`);
        const title = escapeHtml(g.tileTitle || g.title || `Guide ${i + 1}`);
        return `<button type="button" class="guide-glass-tile" onclick="openResourceModal('${id}')"><img src="${escapeHtml(g.image || FALLBACK_IMAGE)}" alt="${title}" loading="lazy" onerror="handleDraftImageError(this)" /><span class="guide-glass-scrim"><span class="guide-glass-title">${title}</span></span></button>`;
      }).join("");
    }
    if (draftsGrid) {
      draftsGrid.className = "draft-showcase-grid";
      draftsGrid.innerHTML = drafts.map((d) => {
        const title = escapeHtml(d.title);
        const pdfUrl = escapeHtml(d.pdfUrl);
        const dlName = escapeHtml(d.downloadName);
        const img = escapeHtml(d.image);
        const pos = escapeHtml(d.objectPosition || "center center");
        return `
          <article class="draft-hero-card" role="button" tabindex="0" data-pdf-url="${pdfUrl}" data-pdf-title="${title}" data-pdf-dl="${dlName}">
            <div class="draft-hero-media">
              <img src="${img}" alt="${title}" style="object-position:${pos};" loading="lazy" onerror="handleDraftImageError(this)" />
              <div class="draft-hero-scrim"></div>
            </div>
            <div class="draft-hero-footer">
              <p class="draft-hero-subtitle">${escapeHtml(d.subtitle)}</p>
              <h3 class="draft-hero-title">${title}</h3>
              <p class="draft-hero-summary">${escapeHtml(d.summary)}</p>
              <div class="draft-hero-actions">
                <button type="button" class="draft-hero-btn draft-hero-btn--primary" data-pdf-preview="${pdfUrl}" data-pdf-title="${title}" data-pdf-dl="${dlName}">Preview PDF</button>
                <button type="button" class="draft-hero-btn draft-hero-btn--download" data-pdf-download="${pdfUrl}" data-pdf-dl="${dlName}">Download</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
      sanitizeDraftNodes(draftsGrid);
      bindDraftsDelegation(draftsGrid);
      syncDraftsHeadingCount(drafts.length);
    }
  }
  function openResourceModal(id) {
    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    const drafts = getDraftItems();
    const draft = drafts.find((r) => r.id === id);
    if (draft && draft.pdfUrl) {
      openPdfInViewer(draft.pdfUrl, draft.title, draft.downloadName);
      return;
    }
    const entry = guides.find((g) => g.id === id);
    if (!entry) return;
    if (entry.pdfUrl) {
      openPdfInViewer(entry.pdfUrl, entry.tileTitle || entry.title, entry.downloadName);
      return;
    }
    const modal = document.getElementById("resourceModal");
    document.getElementById("rBadge").textContent = entry.badge || "Resource";
    document.getElementById("rTitle").textContent = entry.tileTitle || entry.title;
    document.getElementById("rSummary").textContent = entry.summary || "";
    const contentEl = document.getElementById("rContent");
    if (Array.isArray(entry.sections) && entry.sections.length) {
      contentEl.className = "guide-sections-view";
      contentEl.innerHTML = entry.sections.map((sec) => `<section class="guide-section-card"><h4>${escapeHtml(sec.heading)}</h4><ul>${(sec.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`).join("");
    } else {
      contentEl.className = "draft-pre";
      contentEl.textContent = entry.content || "";
    }
    activeResourceText = entry.content || "";
    const copyBtn = document.getElementById("copyResourceBtn");
    if (copyBtn) copyBtn.textContent = "Copy Text";
    syncModalWithMonarch("resourceModal");
    modal?.classList.add("open");
    modal?.style.setProperty("display", "flex", "important");
  }
  function closeResourceModal() {
    const modal = document.getElementById("resourceModal");
    if (modal) {
      modal.classList.remove("open", "monarch-side-by-side");
      modal.style.setProperty("display", "none", "important");
    }
  }
  function copyResourceText() {
    const text = activeResourceText || document.getElementById("rContent")?.innerText || "";
    const btn = document.getElementById("copyResourceBtn");
    if (text && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => { if (btn) btn.textContent = "Copied ✓"; });
    }
  }
  function probeImageUrl(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(url);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  async function startHeroRotation() {
    const heroBg = document.getElementById("heroBg");
    if (!heroBg) return;
    const valid = [];
    for (const base of HERO_BACKGROUND_BASES) {
      for (const ext of HERO_EXTENSIONS) {
        const candidate = `./images/${base}${ext}`;
        if (await probeImageUrl(candidate)) { valid.push(candidate); break; }
      }
    }
    if (!valid.length) valid.push(FALLBACK_IMAGE);
    heroBg.style.backgroundImage = `url('${valid[0]}')`;
    if (heroRotationTimer) clearInterval(heroRotationTimer);
    if (valid.length > 1) {
      heroRotationTimer = setInterval(() => {
        heroBgIndex = (heroBgIndex + 1) % valid.length;
        heroBg.style.backgroundImage = `url('${valid[heroBgIndex]}')`;
      }, 9000);
    }
  }
  function initWaterRippleCanvas() {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ensurePrimaryWaterCanvas();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const ripples = [];
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function addRipple(x, y, strength = 1) {
      ripples.push({ x, y, radius: 6, maxRadius: 150 * strength, alpha: 0.34 * strength, speed: 3.1 * strength });
      if (ripples.length > 24) ripples.shift();
    }
    canvas.__ssdRipple = addRipple;
    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("pointerdown", (e) => {
      if (!e.target.closest("#chatPanel, .modal-backdrop.open, #ssdPdfViewerModal.open")) {
        addRipple(e.clientX, e.clientY, 1.05);
      }
    }, { passive: true });
    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        const alpha = r.alpha * (1 - r.radius / r.maxRadius);
        if (r.radius >= r.maxRadius || alpha <= 0.005) { ripples.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(110, 231, 183, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener("popstate", () => {
    closePdfViewerModal();
    restoreHubState();
  });
  window.addEventListener("pagehide", () => {
    saveHubState();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePdfViewerModal();
      closeModal(); closeResourceModal(); closeCategoryBriefing();
      closeSubmitOpportunityModal(); closeEventModal(); closeMobileNav();
    }
  });
  document.addEventListener("click", (event) => {
    const hideBtn = event.target?.closest?.(".hide-panel-btn, [data-hide-panel]");
    if (!hideBtn) return;
    const panel = hideBtn.closest(".disclosure-panel");
    if (!panel || !PANEL_IDS.includes(panel.id)) return;
    setTimeout(() => {
      const stillOpen = panel.classList.contains("revealed") || panel.classList.contains("is-open");
      if (!stillOpen) advanceHideChain(80);
    }, 60);
  });
  document.addEventListener("DOMContentLoaded", () => {
    installGlobalPdfGuards();
    injectHubDynamicStyles();
    upgradeNavbarSubmitCta();
    startHeroRotation();
    initWaterRippleCanvas();
    initLiquidCategoryDock();
    clearDockSelection();
    const search = document.getElementById("searchInput");
    if (search) search.addEventListener("input", handleSearchInput);
    renderGrid(getFilteredOpportunities(true));
    renderResourceCenter();
    renderEventsSection();
    initEventsSlider();
    initBackToTopButton();
    restoreHubState();
  });
  Object.assign(window, {
    toggleMobileNav, closeMobileNav, focusMobileSearch,
    revealCategory, hideOpportunities, collapseAllSections,
    handleSearchInput, toggleDisclosure,
    openCategoryBriefing, closeCategoryBriefing,
    openOpportunityModal, openDetailModal: openOpportunityModal, closeModal,
    renderResourceCenter, openResourceModal, closeResourceModal, copyResourceText,
    openPdfInViewer, closePdfViewerModal,
    openSubmitOpportunityModal, closeSubmitOpportunityModal, copySubmitFormLink,
    renderEventsSection, filterEvents, openEventModal, closeEventModal,
    scrollToTopInstant: scrollToActiveHideButton, scrollToActiveHideButton
  });
})();
