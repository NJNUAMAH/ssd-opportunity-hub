(function () {
  "use strict";
  const FALLBACK_IMAGE = "./images/campus-uesd.jpeg";
  const SUBMIT_FORM_URL = "https://forms.gle/i3Zi9vHBMrDKo7V17";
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
      subtitle: "Combined scholarships, innovation challenges, and funded conferences & workshops curated for UESD.",
      tracks: "Interdisciplinary Sustainable Development, Environmental Management, Climate Policy, Water & Agribusiness.",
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
      tracks: "Environmental Governance, Climate Adaptation, Water Resources, Energy Transitions, Agribusiness.",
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
      subtitle: "Hackathons, policy sprints, climate ventures, and sustainability grants.",
      tracks: "Circular Economy, Clean Tech, Youth Entrepreneurship, Agri-Food Resilience.",
      checklist: [
        "Define a measurable local problem grounded in field evidence.",
        "Validate team roles, pitch deck limits, and prototype criteria.",
        "Check IP/ownership rules and submission time zones."
      ],
      templateId: "res-proposal-draft"
    },
    "Conferences and Workshops": {
      badge: "Forums",
      title: "Conferences, Summits & Workshops",
      subtitle: "International research forums, summer schools, and funded training clinics.",
      tracks: "Applied Sustainability Research, Policy Dialogue, Youth Leadership, Technical Workshops.",
      checklist: [
        "Confirm abstract/paper guidelines and travel grant eligibility.",
        "Prepare a concise 2-minute summary of your UESD work.",
        "Budget visa, insurance, and accommodation contingencies early."
      ],
      templateId: "res-email-draft"
    }
  };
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

  // Exposed hook so external scripts (e.g. liquid-water / canvas helpers) can trigger ripples
  window.ssdTriggerWaterRipple = function (clientX, clientY, strength = 1) {
    const canvas = document.getElementById("ssdWaterCanvas");
    if (!canvas || typeof canvas.__ssdRipple !== "function") return;
    canvas.__ssdRipple(clientX, clientY, strength);
  };

  function toggleMobileNav() {
    const menu = document.getElementById("navLinksMenu");
    const btn = document.getElementById("mobileMenuBtn");
    if (!menu) return;
    const isOpen = menu.classList.toggle("mobile-open");
    if (btn) btn.setAttribute("aria-expanded", String(isOpen));
  }
  function closeMobileNav() {
    const menu = document.getElementById("navLinksMenu");
    const btn = document.getElementById("mobileMenuBtn");
    if (menu) menu.classList.remove("mobile-open");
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
    const ids = [
      "opportunitiesDisclosure",
      "eventsDisclosure",
      "resourceDisclosure",
      "aboutDisclosure"
    ];
    return ids
      .map((id) => document.getElementById(id))
      .filter((el) => el && el.classList.contains("revealed"));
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
  function scrollToActiveHideButton() {
    const target = getActiveHideTarget();
    if (!target) return;
    const focusEl = target.button || target.panel;
    focusEl.scrollIntoView({ behavior: "smooth", block: "center" });
    if (target.button && typeof target.button.focus === "function") {
      setTimeout(() => {
        target.button.focus({ preventScroll: true });
        target.button.classList.add("hide-btn-pulse");
        setTimeout(() => target.button.classList.remove("hide-btn-pulse"), 1100);
      }, 260);
    }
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
    if (document.getElementById("vaporDraftsStyles")) return;
    const style = document.createElement("style");
    style.id = "vaporDraftsStyles";
    style.textContent = `
      #oppGrid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
        align-items: stretch;
        padding-bottom: 84px;
      }
      @media (max-width: 1024px) {
        #oppGrid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 640px) {
        #oppGrid {
          grid-template-columns: 1fr;
        }
      }
      #oppGrid .opp-card {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      #oppGrid .opp-body {
        display: flex;
        flex-direction: column;
        flex: 1 1 auto;
      }
      #oppGrid .opp-body p {
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin: 0;
        line-height: 1.5;
      }
      #oppGrid .opp-footer {
        margin-top: auto;
        padding-top: 12px;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
      }
      #oppGrid .opp-meta-stack {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        flex: 1 1 auto;
      }
      #oppGrid .opp-meta-stack span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #oppGrid .opp-footer .btn-details {
        flex-shrink: 0;
        white-space: nowrap;
      }
      .category-dock .liquid-dock-lens {
        opacity: 0;
        transition: opacity 0.22s ease;
      }
      .category-dock.lens-engaged .liquid-dock-lens {
        opacity: 1;
      }
      .vapor-shelf-wrap {
        position: relative;
        padding: 22px;
        border-radius: 28px;
        overflow: hidden;
        background:
          radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.22), transparent 44%),
          radial-gradient(circle at 86% 14%, rgba(56, 189, 248, 0.18), transparent 42%),
          radial-gradient(circle at 72% 88%, rgba(251, 191, 36, 0.18), transparent 46%),
          linear-gradient(145deg, rgba(244, 251, 248, 0.72), rgba(232, 244, 250, 0.58));
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.85),
          0 24px 60px rgba(8, 35, 28, 0.08);
      }
      .vapor-shelf-wrap::before,
      .vapor-shelf-wrap::after {
        content: "";
        position: absolute;
        border-radius: 999px;
        filter: blur(48px);
        pointer-events: none;
        z-index: 0;
      }
      .vapor-shelf-wrap::before {
        width: 280px;
        height: 280px;
        top: -80px;
        left: -60px;
        background: conic-gradient(from 120deg, rgba(52, 211, 153, 0.45), rgba(34, 211, 238, 0.32), rgba(251, 191, 36, 0.25));
        animation: vaporDriftA 14s ease-in-out infinite alternate;
      }
      .vapor-shelf-wrap::after {
        width: 300px;
        height: 300px;
        bottom: -100px;
        right: -60px;
        background: conic-gradient(from 240deg, rgba(251, 191, 36, 0.34), rgba(16, 185, 129, 0.34), rgba(99, 102, 241, 0.18));
        animation: vaporDriftB 17s ease-in-out infinite alternate;
      }
      @keyframes vaporDriftA {
        0% { transform: translate(0, 0) scale(1); }
        100% { transform: translate(42px, 28px) scale(1.12); }
      }
      @keyframes vaporDriftB {
        0% { transform: translate(0, 0) scale(1); }
        100% { transform: translate(-38px, -24px) scale(1.08); }
      }
      #resourceGrid.vapor-glass-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
      }
      #eventsGrid.vapor-events-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 22px;
      }
      #eventsGrid.vapor-events-grid.single-result {
        grid-template-columns: minmax(0, 520px);
        justify-content: center;
      }
      @media (max-width: 820px) {
        #resourceGrid.vapor-glass-grid,
        #eventsGrid.vapor-events-grid,
        #eventsGrid.vapor-events-grid.single-result {
          grid-template-columns: 1fr;
        }
        .vapor-shelf-wrap {
          padding: 14px;
          border-radius: 22px;
        }
      }
      .vapor-pane {
        --mx: 50%;
        --my: 50%;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 18px;
        padding: 24px;
        border-radius: 24px;
        cursor: pointer;
        overflow: hidden;
        color: #0b241d;
        background:
          radial-gradient(420px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0.12) 48%, transparent 72%),
          linear-gradient(160deg, rgba(255, 255, 255, 0.62), rgba(235, 250, 245, 0.34));
        backdrop-filter: blur(26px) saturate(175%);
        -webkit-backdrop-filter: blur(26px) saturate(175%);
        border: 1px solid rgba(255, 255, 255, 0.78);
        box-shadow:
          inset 0 1.5px 1px rgba(255, 255, 255, 0.95),
          inset 0 -1px 1px rgba(15, 118, 110, 0.14),
          0 18px 44px rgba(11, 46, 36, 0.12);
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
      }
      .vapor-pane::before {
        content: "";
        position: absolute;
        inset: -1px;
        border-radius: 25px;
        padding: 1.5px;
        background: linear-gradient(
          125deg,
          rgba(255, 255, 255, 0.95),
          rgba(52, 211, 153, 0.55) 28%,
          rgba(56, 189, 248, 0.52) 58%,
          rgba(251, 191, 36, 0.65) 85%,
          rgba(255, 255, 255, 0.9)
        );
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0.55;
        pointer-events: none;
        transition: opacity 0.28s ease;
      }
      .vapor-pane:hover {
        transform: translateY(-6px) scale(1.008);
        box-shadow:
          inset 0 1.5px 1px rgba(255, 255, 255, 1),
          0 28px 64px rgba(10, 56, 44, 0.18),
          0 0 36px rgba(52, 211, 153, 0.2);
      }
      .vapor-pane:hover::before {
        opacity: 1;
      }
      .vapor-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      .vapor-chip {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #064e3b;
        background: rgba(255, 255, 255, 0.65);
        border: 1px solid rgba(16, 185, 129, 0.35);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      .vapor-chip::before {
        content: "";
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: linear-gradient(135deg, #10b981, #f59e0b);
      }
      .vapor-meta {
        font-size: 0.75rem;
        font-weight: 600;
        color: rgba(11, 36, 29, 0.68);
        font-variant-numeric: tabular-nums;
      }
      .vapor-title {
        margin: 14px 0 6px;
        font-size: 1.14rem;
        font-weight: 800;
        letter-spacing: -0.015em;
        line-height: 1.25;
        color: #072920;
      }
      .vapor-desc {
        margin: 0;
        font-size: 0.89rem;
        line-height: 1.55;
        color: rgba(7, 41, 32, 0.78);
      }
      .vapor-excerpt {
        position: relative;
        padding: 13px 15px;
        border-radius: 16px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.76rem;
        line-height: 1.5;
        color: #0c3b2e;
        background: rgba(255, 255, 255, 0.48);
        border: 1px solid rgba(255, 255, 255, 0.7);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .vapor-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .vapor-open-btn {
        flex: 1;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.85);
        background: linear-gradient(135deg, rgba(6, 95, 70, 0.88), rgba(15, 118, 110, 0.82));
        color: #f0fdf9;
        font-size: 0.84rem;
        font-weight: 700;
        letter-spacing: 0.01em;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(6, 95, 70, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.45);
        transition: transform 0.18s ease, filter 0.18s ease;
      }
      .vapor-open-btn:hover {
        transform: translateY(-1px);
        filter: brightness(1.08);
      }
      .vapor-photo-event {
        --mx: 50%;
        --my: 50%;
        position: relative;
        height: 465px;
        border-radius: 26px;
        overflow: hidden;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 16px;
        color: #ffffff;
        border: none;
        outline: none;
        background:
          radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.22), transparent 44%),
          radial-gradient(circle at 86% 14%, rgba(56, 189, 248, 0.18), transparent 42%),
          radial-gradient(circle at 72% 88%, rgba(251, 191, 36, 0.18), transparent 46%),
          linear-gradient(145deg, rgba(244, 251, 248, 0.85), rgba(232, 244, 250, 0.72));
        box-shadow: 0 16px 38px rgba(8, 35, 28, 0.12);
        transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease;
      }
      .vapor-photo-event:hover {
        transform: translateY(-6px);
        box-shadow: 0 24px 52px rgba(8, 35, 28, 0.18);
      }
      .vapor-photo-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
        image-rendering: auto;
        opacity: 1;
        filter: contrast(1.04) saturate(1.05);
        transform: translateZ(0);
        backface-visibility: hidden;
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: 0;
      }
      .vapor-photo-event:hover .vapor-photo-bg {
        transform: translateZ(0) scale(1.03);
      }
      .vapor-photo-scrim {
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        background:
          radial-gradient(380px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.16), transparent 58%),
          linear-gradient(
            180deg,
            rgba(6, 46, 36, 0.14) 0%,
            rgba(6, 46, 36, 0.0) 46%,
            rgba(6, 46, 36, 0.42) 70%,
            rgba(4, 24, 17, 0.78) 100%
          );
      }
      .vapor-photo-top {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .vapor-photo-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 0.66rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #ffffff;
        background: rgba(6, 78, 59, 0.64);
        backdrop-filter: blur(14px) saturate(185%);
        -webkit-backdrop-filter: blur(14px) saturate(185%);
        border: none;
        box-shadow: 0 6px 16px rgba(6, 43, 30, 0.22);
      }
      .vapor-photo-pill::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #fbbf24;
        box-shadow: 0 0 8px #fbbf24;
      }
      .vapor-photo-status {
        padding: 4px 11px;
        border-radius: 999px;
        font-size: 0.68rem;
        font-weight: 800;
        color: #fef3c7;
        background: rgba(180, 83, 9, 0.66);
        backdrop-filter: blur(14px) saturate(180%);
        -webkit-backdrop-filter: blur(14px) saturate(180%);
        border: none;
        box-shadow: 0 6px 16px rgba(6, 43, 30, 0.2);
      }
      .vapor-photo-glass-dock {
        position: relative;
        z-index: 2;
        margin-top: auto;
        padding: 14px 16px;
        border-radius: 20px;
        background: linear-gradient(
          155deg,
          rgba(220, 252, 231, 0.20) 0%,
          rgba(6, 78, 59, 0.62) 100%
        );
        backdrop-filter: blur(16px) saturate(190%) brightness(0.95);
        -webkit-backdrop-filter: blur(16px) saturate(190%) brightness(0.95);
        border: none;
        box-shadow: 0 12px 30px rgba(6, 43, 30, 0.28);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .vapor-photo-title {
        font-family: 'Outfit', sans-serif;
        font-size: 1.04rem;
        font-weight: 800;
        line-height: 1.22;
        color: #ffffff;
        text-shadow: 0 1px 6px rgba(4, 24, 17, 0.72);
      }
      .vapor-photo-desc {
        font-size: 0.79rem;
        line-height: 1.42;
        color: rgba(255, 255, 255, 0.96);
        text-shadow: 0 1px 4px rgba(4, 24, 17, 0.68);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .vapor-photo-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        padding: 7px 10px;
        border-radius: 12px;
        background: rgba(6, 78, 59, 0.45);
        border: none;
        font-size: 0.73rem;
        color: #ecfdf5;
        text-shadow: 0 1px 3px rgba(4, 24, 17, 0.65);
      }
      .vapor-photo-btn {
        width: 100%;
        padding: 9px 14px;
        border-radius: 999px;
        border: none;
        background: linear-gradient(135deg, #16a34a, #064e3b);
        color: #ffffff;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.01em;
        cursor: pointer;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        box-shadow: 0 8px 20px rgba(6, 43, 30, 0.26);
        transition: transform 0.2s ease, filter 0.2s ease;
      }
      .vapor-photo-btn:hover {
        transform: translateY(-1px);
        filter: brightness(1.08);
      }
      .event-pill-btn {
        padding: 7px 14px;
        border-radius: 999px;
        border: 1px solid rgba(6, 78, 59, 0.2);
        background: rgba(255, 255, 255, 0.78);
        color: #064e3b;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.18s ease;
      }
      .event-pill-btn.active,
      .event-pill-btn:hover {
        background: #065f46;
        color: #ffffff;
        border-color: #065f46;
      }
      #mNotes {
        max-height: none;
        overflow: visible;
      }
      #mNotes .notes-section + .notes-section {
        margin-top: 14px;
      }
      #mNotes .notes-subtitle {
        margin: 0 0 6px;
        font-size: 0.9rem;
        font-weight: 800;
        color: #064e3b;
        letter-spacing: 0.01em;
      }
      #mNotes p {
        margin: 0;
        line-height: 1.55;
      }
      #mNotes ul,
      #mNotes ol.notes-steps {
        margin: 0;
        padding-left: 20px;
        line-height: 1.55;
      }
      #mNotes li + li {
        margin-top: 5px;
      }
      #mNotes a {
        color: #0f766e;
        font-weight: 600;
        word-break: break-word;
      }
    `;
    document.head.appendChild(style);
  }
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function getCardSummary(item) {
    const raw = String(item?.shortDescription || item?.summary || item?.description || "").trim();
    if (!raw) return "Verified opportunity curated for UESD SSD students.";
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
    const candidates = document.querySelectorAll("header button, header a, nav button, nav a");
    candidates.forEach((el) => {
      const label = (el.textContent || "").trim();
      if (/explore\s+all\s+\d*\s*calls/i.test(label) || /explore\s+all/i.test(label)) {
        el.textContent = "+ Submit an Opportunity";
        el.setAttribute("title", "Want to share an opportunity? Request contributor access here");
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
  }
  function closeSubmitOpportunityModal() {
    document.getElementById("submitOpportunityModal")?.classList.remove("open", "monarch-side-by-side");
  }
  function copySubmitFormLink() {
    const btn = document.getElementById("copySubmitFormBtn");
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(SUBMIT_FORM_URL).then(() => {
      if (!btn) return;
      btn.textContent = "Copied ✓";
      setTimeout(() => {
        btn.textContent = "Copy Link";
      }, 1600);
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
    if (raw.includes("comp") || raw.includes("challenge") || raw.includes("hackathon")) {
      return "Competitions";
    }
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
    const fallback = tagged.length
      ? tagged
      : pickArray(["OPPORTUNITIES_DATA", "OPPORTUNITIES", "ALL_OPPORTUNITIES", "DATA"]).map((x) => ({
          ...x,
          _cat: normalizeCategory(x, "Scholarship")
        }));
    const source = fallback.length
      ? fallback
      : Object.keys(window)
          .filter((k) => /opp|scholar|comp|conf/i.test(k) && Array.isArray(window[k]))
          .flatMap((k) =>
            window[k]
              .filter((x) => x && typeof x === "object" && (x.title || x.name))
              .map((x) => ({ ...x, _cat: normalizeCategory(x, k) }))
          );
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
    const all = getAllOpportunities();
    return all.filter((item, idx) => {
      const cat = item._cat || normalizeCategory(item);
      const matchesCat = selectedCategory === "ALL" || cat === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = [
        item.title,
        item.name,
        item.organization,
        item.school,
        item.host,
        item.country,
        item.region,
        item.deadline,
        item.funding,
        item.level,
        item.description,
        item.summary,
        item.notes,
        item.eligibility,
        cat,
        getItemId(item, idx)
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }
  function clearDockSelection() {
    const dock = document.querySelector(".category-dock");
    const tiles = Array.from(document.querySelectorAll(".category-dock .cat-tile"));
    tiles.forEach((tile) => tile.classList.remove("active", "lens-near"));
    if (dock) {
      dock.classList.remove("lens-engaged", "is-scrubbing");
    }
    if (typeof dockClearFn === "function") {
      dockClearFn();
    }
  }
  function setActiveDockTile(cat, explicitEl, engage = true) {
    const dock = document.querySelector(".category-dock");
    const tiles = Array.from(document.querySelectorAll(".category-dock .cat-tile"));
    tiles.forEach((tile) => tile.classList.remove("active"));
    let targetTile = explicitEl || null;
    if (!targetTile && cat) {
      targetTile =
        document.querySelector(`.category-dock .cat-tile[data-cat="${CSS.escape(cat)}"]`) ||
        null;
    }
    if (targetTile) {
      targetTile.classList.add("active");
      if (dock && engage) dock.classList.add("lens-engaged");
      if (dock && typeof dockSyncFn === "function") {
        dockSyncFn(targetTile, engage);
      }
    }
  }
  function initLiquidCategoryDock() {
    const dock = document.querySelector(".category-dock");
    if (!dock) return;
    const tiles = Array.from(dock.querySelectorAll(".cat-tile"));
    if (!tiles.length) return;
    let lens = dock.querySelector(".liquid-dock-lens");
    if (!lens) {
      lens = document.createElement("div");
      lens.className = "liquid-dock-lens";
      lens.setAttribute("aria-hidden", "true");
      dock.insertBefore(lens, dock.firstChild);
    }
    lens.style.opacity = "0";
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isStackedGrid = () =>
      window.getComputedStyle(dock).gridTemplateColumns.split(" ").filter(Boolean).length <= 2;
    let currentX = 0;
    let currentY = 0;
    let currentW = 0;
    let currentH = 0;
    let targetX = 0;
    let targetY = 0;
    let targetW = 0;
    let targetH = 0;
    let scaleX = 1;
    let scaleY = 1;
    let rafId = null;
    let initialized = false;
    let activePointerId = null;
    let isScrubbing = false;
    let lastClientX = 0;
    let lastTime = 0;
    let velocityX = 0;
    let pointerDownTime = 0;
    let movedDistance = 0;
    let suppressClickTile = null;
    function measureTile(tile) {
      const dockRect = dock.getBoundingClientRect();
      const tileRect = tile.getBoundingClientRect();
      return {
        x: tileRect.left - dockRect.left,
        y: tileRect.top - dockRect.top,
        w: tileRect.width,
        h: tileRect.height
      };
    }
    function applyLensTransform() {
      const stacked = isStackedGrid();
      lens.style.width = `${Math.max(48, currentW)}px`;
      lens.style.height = stacked ? `${Math.max(40, currentH)}px` : "";
      lens.style.top = stacked ? "0px" : "";
      lens.style.borderRadius = stacked ? "22px" : "";
      lens.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
    }
    function updateNeighborMagnification(centerX) {
      tiles.forEach((tile) => {
        if (!isScrubbing || reduceMotion || isStackedGrid()) {
          tile.classList.remove("lens-near");
          return;
        }
        const rect = tile.getBoundingClientRect();
        const dockRect = dock.getBoundingClientRect();
        const tileCenter = rect.left - dockRect.left + rect.width / 2;
        const dist = Math.abs(tileCenter - centerX);
        tile.classList.toggle("lens-near", dist < rect.width * 0.68);
      });
    }
    function tick() {
      const stiffness = isScrubbing ? 0.34 : 0.22;
      currentX += (targetX - currentX) * stiffness;
      currentY += (targetY - currentY) * stiffness;
      currentW += (targetW - currentW) * stiffness;
      currentH += (targetH - currentH) * stiffness;
      const absVx = Math.min(Math.abs(velocityX), 2.4);
      const desiredScaleX = isScrubbing && !reduceMotion ? 1 + absVx * 0.14 : 1;
      const desiredScaleY = isScrubbing && !reduceMotion ? Math.max(0.88, 1 - absVx * 0.05) : 1;
      scaleX += (desiredScaleX - scaleX) * 0.25;
      scaleY += (desiredScaleY - scaleY) * 0.25;
      velocityX *= 0.82;
      applyLensTransform();
      updateNeighborMagnification(currentX + currentW / 2);
      const settled =
        Math.abs(targetX - currentX) < 0.35 &&
        Math.abs(targetY - currentY) < 0.35 &&
        Math.abs(targetW - currentW) < 0.35 &&
        Math.abs(targetH - currentH) < 0.35 &&
        Math.abs(desiredScaleX - scaleX) < 0.015 &&
        !isScrubbing;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
        currentW = targetW;
        currentH = targetH;
        scaleX = 1;
        scaleY = 1;
        applyLensTransform();
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
    }
    function scheduleTick() {
      if (rafId == null) rafId = requestAnimationFrame(tick);
    }
    function syncToTile(tile, animate) {
      if (!tile) return;
      const m = measureTile(tile);
      targetX = m.x;
      targetY = m.y;
      targetW = m.w;
      targetH = m.h;
      dock.classList.add("lens-engaged");
      lens.style.opacity = "1";
      if (!initialized || !animate || reduceMotion) {
        currentX = targetX;
        currentY = targetY;
        currentW = targetW;
        currentH = targetH;
        scaleX = 1;
        scaleY = 1;
        initialized = true;
        applyLensTransform();
      } else {
        scheduleTick();
      }
    }
    function clearLens() {
      if (rafId != null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      initialized = false;
      isScrubbing = false;
      dock.classList.remove("lens-engaged", "is-scrubbing");
      lens.style.opacity = "0";
    }
    function findClosestTile(clientX, clientY) {
      let best = tiles[0];
      let bestDist = Infinity;
      tiles.forEach((tile) => {
        const r = tile.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const d = Math.hypot(clientX - cx, clientY - cy);
        if (d < bestDist) {
          bestDist = d;
          best = tile;
        }
      });
      return best;
    }
    dockSyncFn = (tile, animate = true) => syncToTile(tile, animate);
    dockClearFn = clearLens;
    dock.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const tile = e.target.closest(".cat-tile");
      if (!tile) return;
      activePointerId = e.pointerId;
      isScrubbing = true;
      pointerDownTime = performance.now();
      lastClientX = e.clientX;
      lastTime = pointerDownTime;
      movedDistance = 0;
      velocityX = 0;
      dock.classList.add("is-scrubbing", "lens-engaged");
      lens.style.opacity = "1";
      try {
        dock.setPointerCapture(e.pointerId);
      } catch (_) {}
      const m = measureTile(tile);
      targetX = m.x;
      targetY = m.y;
      targetW = m.w;
      targetH = m.h;
      scheduleTick();
      window.ssdTriggerWaterRipple(e.clientX, e.clientY, 1.1);
    });
    dock.addEventListener("pointermove", (e) => {
      if (!isScrubbing || e.pointerId !== activePointerId) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastTime);
      const dx = e.clientX - lastClientX;
      movedDistance += Math.abs(dx);
      velocityX = dx / dt;
      lastClientX = e.clientX;
      lastTime = now;
      const dockRect = dock.getBoundingClientRect();
      const hoverTile = findClosestTile(e.clientX, e.clientY);
      const m = measureTile(hoverTile);
      const clampedCenter = Math.max(
        m.w / 2,
        Math.min(dockRect.width - m.w / 2, e.clientX - dockRect.left)
      );
      targetX = clampedCenter - m.w / 2;
      targetY = m.y;
      targetW = m.w;
      targetH = m.h;
      scheduleTick();
    });
    function finishScrub(e) {
      if (!isScrubbing || (e && e.pointerId !== activePointerId)) return;
      const elapsed = performance.now() - pointerDownTime;
      const wasDrag = movedDistance > 10 || elapsed > 260;
      const targetTile = e
        ? findClosestTile(e.clientX, e.clientY)
        : dock.querySelector(".cat-tile.active") || tiles[0];
      isScrubbing = false;
      activePointerId = null;
      dock.classList.remove("is-scrubbing");
      tiles.forEach((t) => t.classList.remove("lens-near"));
      if (wasDrag && targetTile) {
        suppressClickTile = targetTile;
        targetTile.click();
        setTimeout(() => {
          if (suppressClickTile === targetTile) suppressClickTile = null;
        }, 120);
      }
      syncToTile(targetTile, true);
    }
    dock.addEventListener("pointerup", finishScrub);
    dock.addEventListener("pointercancel", finishScrub);
    dock.addEventListener(
      "click",
      (e) => {
        const tile = e.target.closest(".cat-tile");
        if (tile && suppressClickTile === tile) {
          e.preventDefault();
          e.stopPropagation();
          suppressClickTile = null;
        }
      },
      true
    );
    window.addEventListener(
      "resize",
      () => {
        const currentTile = dock.querySelector(".cat-tile.active");
        if (currentTile && dock.classList.contains("lens-engaged")) {
          syncToTile(currentTile, false);
        }
      },
      { passive: true }
    );
  }
  function renderGrid(items) {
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
      grid.innerHTML = `
        <div style="grid-column:1/-1;background:rgba(255,255,255,0.78);border-radius:18px;padding:24px;text-align:center;color:var(--muted);">
          No matching calls found. Verify your data scripts expose arrays on <code>window</code> (such as <code>window.SCHOLARSHIP_ITEMS</code>) and load before <code>app.js</code>.
        </div>
      `;
      return;
    }
    grid.innerHTML = list
      .map((item, idx) => {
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
              <div class="opp-floating-label">
                <span>${org}</span>
                <span>${fundingTag}</span>
              </div>
            </div>
            <div class="opp-body">
              <div>
                <h3>${title}</h3>
                <p>${desc}</p>
              </div>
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
      })
      .join("");
  }
  function revealCategory(cat, el) {
    selectedCategory = cat || "ALL";
    const search = document.getElementById("searchInput");
    if (search) search.value = "";
    setActiveDockTile(selectedCategory, el, true);
    const panel = document.getElementById("opportunitiesDisclosure");
    if (panel) panel.classList.add("revealed");
    renderGrid(getFilteredOpportunities(true));
    panel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function hideOpportunities() {
    document.getElementById("opportunitiesDisclosure")?.classList.remove("revealed");
  }
  function collapseAllSections() {
    selectedCategory = "ALL";
    clearDockSelection();
    const search = document.getElementById("searchInput");
    if (search) search.value = "";
    document.getElementById("opportunitiesDisclosure")?.classList.remove("revealed");
    document.getElementById("eventsDisclosure")?.classList.remove("revealed");
    document.getElementById("resourceDisclosure")?.classList.remove("revealed");
    document.getElementById("aboutDisclosure")?.classList.remove("revealed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function handleSearchInput() {
    const panel = document.getElementById("opportunitiesDisclosure");
    if (panel && !panel.classList.contains("revealed")) {
      panel.classList.add("revealed");
    }
    renderGrid();
  }
  function toggleDisclosure(id, forceState, el) {
    const panel = document.getElementById(id);
    if (!panel) return;
    const shouldOpen = typeof forceState === "boolean"
      ? forceState
      : !panel.classList.contains("revealed");
    panel.classList.toggle("revealed", shouldOpen);
    if (id === "resourceDisclosure" && shouldOpen) {
      renderResourceCenter();
      setActiveDockTile("Resource Center", el, true);
    }
    if (id === "eventsDisclosure" && shouldOpen) {
      renderEventsSection();
      initEventsSlider();
    }
    const resBtn = document.getElementById("resourceToggleBtn");
    if (resBtn && id === "resourceDisclosure") {
      resBtn.textContent = shouldOpen ? "Hide Resource Center ↑" : "Open Resource Center ↓";
    }
    const aboutBtn = document.getElementById("aboutToggleBtn");
    if (aboutBtn && id === "aboutDisclosure") {
      aboutBtn.textContent = shouldOpen ? "Hide About Hub ↑" : "Read About the Hub ↓";
    }
    const eventsBtn = document.getElementById("eventsToggleBtn");
    if (eventsBtn && id === "eventsDisclosure") {
      eventsBtn.textContent = shouldOpen ? "Hide Events ↑" : "Open Events ↓";
    }
    if (shouldOpen) {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  function syncModalWithMonarch(modalId) {
    const modal = document.getElementById(modalId);
    const panel = document.getElementById("chatPanel");
    if (!modal) return;
    const isMonarchOpen = Boolean(panel?.classList.contains("open"));
    modal.classList.toggle("monarch-side-by-side", isMonarchOpen);
  }
  function sanitizeExternalUrl(raw) {
    const str = String(raw || "").trim().replace(/[.,;]+$/, "");
    if (!str) return "";
    if (/^#[A-Za-z][\w-]*$/.test(str)) return str;
    if (/^(?:https?:\/\/|mailto:)/i.test(str)) return str;
    if (/^www\./i.test(str)) return `https://${str}`;
    return "";
  }
  function extractUrlFromText(text) {
    const match = String(text || "").match(/(?:https?:\/\/|www\.)[^\s<>"')]+/i);
    return match ? sanitizeExternalUrl(match[0]) : "";
  }
  function collectNestedUrls(obj, depth) {
    if (!obj || typeof obj !== "object" || depth > 2) return [];
    const found = [];
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === "string" && /(url|link|portal|website|apply|register|source|official|href)/i.test(k)) {
        const clean = sanitizeExternalUrl(v);
        if (clean) found.push(clean);
      } else if (v && typeof v === "object" && !Array.isArray(v)) {
        found.push(...collectNestedUrls(v, depth + 1));
      }
    }
    return found;
  }
  function resolveOpportunityUrl(item) {
    const directKeys = [
      item?.officialLink,
      item?.official_url,
      item?.officialUrl,
      item?.url,
      item?.link,
      item?.portal,
      item?.website,
      item?.applyUrl,
      item?.apply_url,
      item?.registrationUrl,
      item?.registration_url,
      item?.eventUrl,
      item?.event_url,
      item?.sourceUrl,
      item?.source_url,
      item?.externalLink,
      item?.external_link,
      item?.href
    ];
    for (const val of directKeys) {
      const clean = sanitizeExternalUrl(val);
      if (clean) return clean;
    }
    const nested = collectNestedUrls(item, 0);
    if (nested.length) return nested[0];
    const fromText = extractUrlFromText(
      `${item?.notes || ""} ${item?.eligibility || ""} ${item?.requirements || ""} ${item?.howToApply || ""} ${item?.description || ""}`
    );
    return fromText || "";
  }
  function buildNotesSourceText(item) {
    const base = String(item?.notes || item?.eligibility || "").trim();
    const extraParts = [];
    if (item?.requirements && !/requirements/i.test(base)) {
      extraParts.push(`Requirements\n- ${String(item.requirements).trim()}`);
    }
    if (item?.prize && !/budget|prize/i.test(base)) {
      extraParts.push(`Budget\n- ${String(item.prize).trim()}`);
    }
    if (item?.howToApply && !/how to apply/i.test(base)) {
      extraParts.push(`How to Apply\n1. ${String(item.howToApply).trim()}`);
    }
    const resolvedUrl = resolveOpportunityUrl(item);
    if (resolvedUrl && !resolvedUrl.startsWith("#") && !base.includes(resolvedUrl) && !/for more information/i.test(base)) {
      extraParts.push(`For More Information\nVisit the Official Webpage: ${resolvedUrl}`);
    }
    return [base, ...extraParts].filter(Boolean).join("\n");
  }
  function cleanSectionHeadingLine(line) {
    const trimmed = String(line || "").trim();
    if (/^(?:requirements|eligibility(?:\s*&\s*requirements)?)\s*[:\-–—]?$/i.test(trimmed)) {
      return "Requirements";
    }
    if (/^(?:budget(?:\s*&\s*coverage)?|prizes?(?:\s*&\s*awards)?|funding|stipend)\s*[:\-–—]?$/i.test(trimmed)) {
      return "Budget";
    }
    if (/^(?:how\s+to\s+apply|application\s+process|registration|submission(?:\s+steps)?)\s*[:\-–—]?$/i.test(trimmed)) {
      return "How to Apply";
    }
    if (/^(?:for\s+more\s+information|official\s+information|official\s+portal)\s*[:\-–—]?$/i.test(trimmed)) {
      return "For More Information";
    }
    return null;
  }
  function linkifyEscapedText(raw) {
    return escapeHtml(raw).replace(/(?:https?:\/\/|www\.)[^\s<>"')]+/gi, (url) => {
      const cleanUrl = url.replace(/[.,;]+$/, "");
      const href = /^www\./i.test(cleanUrl) ? `https://${cleanUrl}` : cleanUrl;
      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${cleanUrl}</a>`;
    });
  }
  function formatStructuredNotesHtml(rawText) {
    const text = String(rawText || "").replace(/\r\n?/g, "\n").trim();
    if (!text) {
      return "<p>Review official call requirements before submitting.</p>";
    }
    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const sections = [];
    let current = { heading: "", bullets: [], steps: [], paragraphs: [] };
    const flushCurrent = () => {
      if (
        current.heading ||
        current.bullets.length ||
        current.steps.length ||
        current.paragraphs.length
      ) {
        sections.push(current);
      }
      current = { heading: "", bullets: [], steps: [], paragraphs: [] };
    };
    for (const line of lines) {
      const heading = cleanSectionHeadingLine(line);
      if (heading) {
        flushCurrent();
        current.heading = heading;
        continue;
      }
      const infoInlineMatch = line.match(
        /^(?:For\s+More\s+Information|Official\s+Information)\s*[:\-–—]\s*(.+)$/i
      );
      if (infoInlineMatch) {
        flushCurrent();
        current.heading = "For More Information";
        current.paragraphs.push(infoInlineMatch[1].trim());
        flushCurrent();
        continue;
      }
      const stepMatch = line.match(/^\d+\.\s+(.+)$/);
      if (stepMatch) {
        if (!current.heading) current.heading = "How to Apply";
        current.steps.push(stepMatch[1].trim());
        continue;
      }
      const bulletMatch = line.match(/^(?:[-•*])\s+(.+)$/);
      if (bulletMatch) {
        current.bullets.push(bulletMatch[1].trim());
        continue;
      }
      if (current.heading === "Budget" || current.heading === "For More Information") {
        current.paragraphs.push(line);
      } else if (!current.heading) {
        current.paragraphs.push(line);
      } else {
        current.bullets.push(line);
      }
    }
    flushCurrent();
    return sections
      .map((sec) => {
        const headingHtml = sec.heading
          ? `<h4 class="notes-subtitle">${escapeHtml(sec.heading)}</h4>`
          : "";
        const bulletsHtml = sec.bullets.length
          ? `<ul>${sec.bullets.map((b) => `<li>${linkifyEscapedText(b)}</li>`).join("")}</ul>`
          : "";
        const stepsHtml = sec.steps.length
          ? `<ol class="notes-steps">${sec.steps.map((s) => `<li>${linkifyEscapedText(s)}</li>`).join("")}</ol>`
          : "";
        const paraHtml = sec.paragraphs.length
          ? sec.paragraphs.map((p) => `<p>${linkifyEscapedText(p)}</p>`).join("")
          : "";
        return `<div class="notes-section">${headingHtml}${bulletsHtml}${stepsHtml}${paraHtml}</div>`;
      })
      .join("");
  }
  function openOpportunityModal(id) {
    const all = getAllOpportunities();
    const found = all.find((item, idx) => getItemId(item, idx) === String(id));
    if (!found) return;
    activeOpportunity = found;
    const modal = document.getElementById("detailModal");
    const imgEl = document.getElementById("mImg");
    const schoolEl = document.getElementById("mSchool");
    const titleEl = document.getElementById("mTitle");
    const descEl = document.getElementById("mDesc");
    const countryEl = document.getElementById("mCountry");
    const deadlineEl = document.getElementById("mDeadline");
    const notesEl = document.getElementById("mNotes");
    const linkEl = document.getElementById("mOfficialLink");
    const officialUrl = resolveOpportunityUrl(found);
    const fallbackImg = found.fallback || FALLBACK_IMAGE;
    if (imgEl) {
      imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = fallbackImg;
      };
      imgEl.src = found.image || found.img || fallbackImg;
    }
    if (schoolEl) schoolEl.textContent = found.organization || found.school || found.host || found._cat || normalizeCategory(found);
    if (titleEl) titleEl.textContent = found.title || found.name || "Opportunity Details";
    if (descEl) descEl.textContent = found.description || found.summary || "";
    if (countryEl) countryEl.textContent = found.country || found.region || "Global";
    if (deadlineEl) deadlineEl.textContent = found.deadline || "Check official portal";
    if (notesEl) {
      notesEl.innerHTML = formatStructuredNotesHtml(buildNotesSourceText(found));
    }
    if (linkEl) {
      if (officialUrl && officialUrl.startsWith("#")) {
        const targetId = officialUrl.slice(1);
        linkEl.href = officialUrl;
        linkEl.removeAttribute("target");
        linkEl.removeAttribute("rel");
        linkEl.textContent = "Open Resource Center";
        linkEl.removeAttribute("aria-disabled");
        linkEl.style.opacity = "1";
        linkEl.style.pointerEvents = "auto";
        linkEl.onclick = (e) => {
          e.preventDefault();
          closeModal();
          toggleDisclosure(targetId, true);
        };
      } else if (officialUrl) {
        linkEl.href = officialUrl;
        linkEl.target = "_blank";
        linkEl.rel = "noopener noreferrer";
        linkEl.textContent = "Visit Official Portal";
        linkEl.removeAttribute("aria-disabled");
        linkEl.style.opacity = "1";
        linkEl.style.pointerEvents = "auto";
        linkEl.onclick = (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          const popup = window.open(officialUrl, "_blank", "noopener,noreferrer");
          if (popup) e.preventDefault();
        };
      } else {
        linkEl.href = "#";
        linkEl.setAttribute("aria-disabled", "true");
        linkEl.style.opacity = "0.55";
        linkEl.style.pointerEvents = "auto";
        linkEl.onclick = (e) => e.preventDefault();
      }
    }
    syncModalWithMonarch("detailModal");
    modal?.classList.add("open");
  }
  function closeModal() {
    document.getElementById("detailModal")?.classList.remove("open", "monarch-side-by-side");
    activeOpportunity = null;
  }
  function openCategoryBriefing(cat) {
    const key = CATEGORY_META[cat] ? cat : "ALL";
    const meta = CATEGORY_META[key];
    const modal = document.getElementById("categoryBriefingModal");
    if (!modal) return;
    const badge = document.getElementById("cbBadge");
    const title = document.getElementById("cbTitle");
    const subtitle = document.getElementById("cbSubtitle");
    const tracks = document.getElementById("cbTracks");
    const checklist = document.getElementById("cbChecklist");
    const listWrap = document.getElementById("cbDeadlineList");
    const browseBtn = document.getElementById("cbBrowseBtn");
    const templateBtn = document.getElementById("cbTemplateBtn");
    const monarchBtn = document.getElementById("cbMonarchBtn");
    if (badge) badge.textContent = meta.badge;
    if (title) title.textContent = meta.title;
    if (subtitle) subtitle.textContent = meta.subtitle;
    if (tracks) tracks.textContent = meta.tracks;
    if (checklist) {
      checklist.innerHTML = meta.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("");
    }
    const matching = getAllOpportunities()
      .filter((item) => key === "ALL" || (item._cat || normalizeCategory(item)) === key)
      .slice(0, 5);
    if (listWrap) {
      listWrap.innerHTML = matching.length
        ? matching
            .map((item, i) => {
              const id = escapeHtml(getItemId(item, i));
              const itemTitle = escapeHtml(item.title || item.name || "Call");
              const dl = escapeHtml(item.deadline || "See portal");
              return `
                <button type="button" onclick="closeCategoryBriefing(); openOpportunityModal('${id}');"
                  style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:9px 12px;cursor:pointer;font-size:0.84rem;">
                  <strong style="color:var(--ink);">${itemTitle}</strong>
                  <span style="color:var(--uesd-green);font-weight:700;white-space:nowrap;">${dl}</span>
                </button>
              `;
            })
            .join("")
        : `<div style="font-size:0.84rem;color:var(--muted);">Browse the directory to view all calls in this category.</div>`;
    }
    if (browseBtn) {
      browseBtn.onclick = () => {
        closeCategoryBriefing();
        revealCategory(key);
      };
    }
    if (templateBtn) {
      templateBtn.onclick = () => {
        closeCategoryBriefing();
        toggleDisclosure("resourceDisclosure", true);
        openResourceModal(meta.templateId);
      };
    }
    if (monarchBtn) {
      monarchBtn.onclick = () => {
        closeCategoryBriefing();
        const input = document.getElementById("chatInput");
        const panel = document.getElementById("chatPanel");
        const bubble = document.getElementById("toggleBubbleBtn");
        if (panel && !panel.classList.contains("open")) {
          bubble?.click();
        }
        if (input) {
          input.value = key === "ALL"
            ? "Show top SSD opportunities and deadlines"
            : `Help me prepare for ${key} calls`;
          input.focus();
        }
      };
    }
    modal.classList.add("open");
  }
  function closeCategoryBriefing() {
    document.getElementById("categoryBriefingModal")?.classList.remove("open");
  }
  function bindVaporRefraction(container) {
    container.querySelectorAll(".vapor-pane, .vapor-photo-event").forEach((pane) => {
      pane.addEventListener("pointermove", (e) => {
        const rect = pane.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        pane.style.setProperty("--mx", `${x.toFixed(1)}%`);
        pane.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
      pane.addEventListener("pointerleave", () => {
        pane.style.setProperty("--mx", "50%");
        pane.style.setProperty("--my", "50%");
      });
    });
  }
  function filterEvents(filterKey) {
    selectedEventFilter = filterKey || "ALL";
    renderEventsSection();
  }
  function isCampusOrPhysicalEvent(ev) {
    const hay = `${ev?.category || ""} ${ev?.type || ""} ${ev?.tag || ""} ${ev?.title || ""}`.toLowerCase();
    return hay.includes("campus") || hay.includes("physical") || hay.includes("meetup");
  }
  function renderEventsSection() {
    injectHubDynamicStyles();
    const filterBar = document.getElementById("eventsFilterBar");
    const grid = document.getElementById("eventsGrid");
    const rawEvents = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    const events = rawEvents.filter((ev) => !isCampusOrPhysicalEvent(ev));
    if (!grid) return;
    const filters = [
      { key: "ALL", label: "All Events" },
      { key: "Speaker", label: "Speaker Clinics & Webinars" },
      { key: "Alumni", label: "Alumni & Senior Stories" }
    ];
    if (filterBar) {
      filterBar.innerHTML = filters
        .map(
          (f) => `
            <button type="button" class="event-pill-btn ${selectedEventFilter === f.key ? "active" : ""}" onclick="filterEvents('${f.key}')">
              ${escapeHtml(f.label)}
            </button>
          `
        )
        .join("");
    }
    const filtered = events.filter((ev) => {
      if (selectedEventFilter === "ALL") return true;
      if (ev.filterGroup) return ev.filterGroup === selectedEventFilter;
      const typeOnly = String(ev.type || "").toLowerCase();
      if (selectedEventFilter === "Speaker") {
        return typeOnly.includes("speaker") || typeOnly.includes("clinic") || typeOnly.includes("webinar");
      }
      if (selectedEventFilter === "Alumni") {
        return typeOnly.includes("alumni") || typeOnly.includes("senior") || typeOnly.includes("spotlight");
      }
      return true;
    });
    let wrap = grid.parentElement?.classList.contains("vapor-shelf-wrap")
      ? grid.parentElement
      : null;
    if (!wrap && grid.parentElement) {
      wrap = document.createElement("div");
      wrap.className = "vapor-shelf-wrap";
      grid.parentElement.insertBefore(wrap, grid);
      wrap.appendChild(grid);
    }
    grid.className = "vapor-events-grid";
    grid.classList.toggle("single-result", filtered.length === 1);
    if (!filtered.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;background:rgba(255,255,255,0.78);border-radius:18px;padding:24px;text-align:center;color:var(--muted);">
          No events found in this category. Add entries to <code>window.EVENTS_DATA</code> in <code>events.js</code>.
        </div>
      `;
      return;
    }
    grid.innerHTML = filtered
      .map((ev, i) => {
        const id = escapeHtml(ev.id || `event-${i}`);
        const type = escapeHtml(ev.type || "SSD Event");
        const status = escapeHtml(ev.status || "Upcoming");
        const title = escapeHtml(ev.title || `Event ${i + 1}`);
        const summary = escapeHtml(ev.summary || "");
        const date = escapeHtml(ev.date || "TBA");
        const location = escapeHtml(ev.location || "UESD, Somanya");
        const rawCardImg = ev.cardImage || ev.image || FALLBACK_IMAGE;
        const fallbackImg = escapeHtml(ev.fallbackImage || FALLBACK_IMAGE);
        const cardImg = escapeHtml(rawCardImg);
        const [pathPart, queryPart] = rawCardImg.split("?");
        const querySuffix = queryPart ? `?${queryPart}` : "";
        const altPath = /\.jpeg$/i.test(pathPart)
          ? pathPart.replace(/\.jpeg$/i, ".jpg")
          : pathPart.replace(/\.jpg$/i, ".jpeg");
        const altExtImg = escapeHtml(`${altPath}${querySuffix}`);
        return `
          <article class="vapor-photo-event" data-event-id="${id}" onclick="openEventModal('${id}')">
            <img class="vapor-photo-bg" src="${cardImg}" alt="${title}" loading="lazy" decoding="async" onerror="if(this.dataset.triedAlt!=='1'&&this.src!=='${altExtImg}'){this.dataset.triedAlt='1';this.src='${altExtImg}';return;}this.onerror=null;this.src='${fallbackImg}';" />
            <div class="vapor-photo-scrim"></div>
            <div class="vapor-photo-top">
              <span class="vapor-photo-pill">${type}</span>
              <span class="vapor-photo-status">${status}</span>
            </div>
            <div class="vapor-photo-glass-dock">
              <h4 class="vapor-photo-title">${title}</h4>
              <p class="vapor-photo-desc">${summary}</p>
              <div class="vapor-photo-meta">
                <span>📅 <strong>Schedule:</strong> ${date}</span>
                <span>📍 <strong>Venue:</strong> ${location}</span>
              </div>
              <button type="button" class="vapor-photo-btn" onclick="event.stopPropagation(); openEventModal('${id}');">
                View Event Details
              </button>
            </div>
          </article>
        `;
      })
      .join("");
    bindVaporRefraction(grid);
  }
  function openEventModal(id) {
    const events = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    const ev = events.find((item, i) => String(item.id || `event-${i}`) === String(id));
    if (!ev) return;
    const modal = document.getElementById("eventModal");
    const imgEl = document.getElementById("evImg");
    const typeEl = document.getElementById("evType");
    const titleEl = document.getElementById("evTitle");
    const summaryEl = document.getElementById("evSummary");
    const dateEl = document.getElementById("evDate");
    const locEl = document.getElementById("evLocation");
    const speakerEl = document.getElementById("evSpeaker");
    const highlightsWrap = document.getElementById("evHighlightsWrap");
    const highlightsEl = document.getElementById("evHighlights");
    const actionLink = document.getElementById("evActionLink");
    if (imgEl) {
      const primaryImg = ev.image || ev.cardImage || FALLBACK_IMAGE;
      const fallbackImg = ev.fallbackImage || FALLBACK_IMAGE;
      imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = fallbackImg;
      };
      imgEl.src = primaryImg;
      imgEl.alt = `${ev.title || "Event"} preview`;
    }
    if (typeEl) typeEl.textContent = ev.type || "SSD Event";
    if (titleEl) titleEl.textContent = ev.title || "Event Details";
    if (summaryEl) summaryEl.textContent = ev.summary || "";
    if (dateEl) dateEl.textContent = ev.date || "TBA";
    if (locEl) locEl.textContent = ev.location || "UESD, Somanya";
    if (speakerEl) speakerEl.textContent = ev.speaker || "SSD Community";
    if (highlightsWrap && highlightsEl) {
      const list = Array.isArray(ev.highlights) ? ev.highlights : [];
      highlightsWrap.style.display = list.length ? "block" : "none";
      highlightsEl.innerHTML = list.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    }
    if (actionLink) {
      const isComingSoon = Boolean(ev.comingSoon) || !ev.link;
      if (isComingSoon) {
        actionLink.removeAttribute("href");
        actionLink.removeAttribute("target");
        actionLink.removeAttribute("rel");
        actionLink.textContent = "Coming Soon";
        actionLink.setAttribute("aria-disabled", "true");
        actionLink.style.opacity = "0.84";
        actionLink.style.cursor = "default";
        actionLink.style.background = "linear-gradient(135deg, #334155, #1e293b)";
        actionLink.style.color = "#ffffff";
        actionLink.onclick = (e) => e.preventDefault();
      } else {
        const isMailto = /^mailto:/i.test(String(ev.link || ""));
        actionLink.href = ev.link;
        if (isMailto) {
          actionLink.removeAttribute("target");
          actionLink.removeAttribute("rel");
        } else {
          actionLink.target = "_blank";
          actionLink.rel = "noopener noreferrer";
        }
        actionLink.textContent = ev.linkLabel || "Share Your Story / Nominate an Alumnus ✉";
        actionLink.removeAttribute("aria-disabled");
        actionLink.style.opacity = "1";
        actionLink.style.cursor = "pointer";
        actionLink.style.background = "linear-gradient(135deg, #0b6e4f, #065f46)";
        actionLink.style.color = "#ffffff";
        actionLink.onclick = null;
      }
    }
    syncModalWithMonarch("eventModal");
    modal?.classList.add("open");
  }
  function closeEventModal() {
    document.getElementById("eventModal")?.classList.remove("open", "monarch-side-by-side");
  }
  function renderResourceCenter() {
    injectHubDynamicStyles();
    const guidesGrid = document.getElementById("guidesGrid");
    const draftsGrid = document.getElementById("resourceGrid");
    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    const drafts = Array.isArray(window.RESOURCE_ITEMS) ? window.RESOURCE_ITEMS : [];
    if (guidesGrid) {
      if (!guides.length) {
        guidesGrid.innerHTML = `
          <div style="grid-column:1/-1;background:#fffbeb;border:1px solid #f59e0b;border-radius:14px;padding:14px;font-size:0.86rem;color:#78350f;">
            <strong>window.GUIDE_ITEMS is empty or missing.</strong> Verify <code>resources.js</code> loads before <code>app.js</code> with no syntax errors.
          </div>
        `;
      } else {
        guidesGrid.innerHTML = guides
          .map((guide, i) => {
            const id = escapeHtml(guide.id || `guide-${i}`);
            const title = escapeHtml(guide.tileTitle || guide.title || `Guide ${i + 1}`);
            const img = escapeHtml(guide.image || FALLBACK_IMAGE);
            return `
              <button type="button" class="guide-glass-tile" onclick="openResourceModal('${id}')">
                <img src="${img}" alt="${title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                <span class="guide-glass-scrim">
                  <span class="guide-glass-title">${title}</span>
                </span>
              </button>
            `;
          })
          .join("");
      }
    }
    if (draftsGrid) {
      let wrap = draftsGrid.parentElement?.classList.contains("vapor-shelf-wrap")
        ? draftsGrid.parentElement
        : null;
      if (!wrap && draftsGrid.parentElement) {
        wrap = document.createElement("div");
        wrap.className = "vapor-shelf-wrap";
        draftsGrid.parentElement.insertBefore(wrap, draftsGrid);
        wrap.appendChild(draftsGrid);
      }
      draftsGrid.className = "vapor-glass-grid";
      draftsGrid.innerHTML = drafts
        .map((draft, i) => {
          const id = escapeHtml(draft.id || `draft-${i}`);
          const badge = escapeHtml(draft.badge || "Sample Draft");
          const title = escapeHtml(draft.title || `Draft ${i + 1}`);
          const summary = escapeHtml(draft.summary || "");
          const words = String(draft.content || "").trim().split(/\s+/).filter(Boolean).length;
          const firstLine = String(draft.content || "")
            .split("\n")
            .map((line) => line.trim())
            .find(Boolean) || "Editable template snippet";
          return `
            <article class="vapor-pane" onclick="openResourceModal('${id}')">
              <div>
                <div class="vapor-head">
                  <span class="vapor-chip">${badge}</span>
                  <span class="vapor-meta">${words} words</span>
                </div>
                <h4 class="vapor-title">${title}</h4>
                <p class="vapor-desc">${summary}</p>
              </div>
              <div class="vapor-excerpt">${escapeHtml(firstLine)}</div>
              <div class="vapor-actions" onclick="event.stopPropagation();">
                <button type="button" class="vapor-open-btn" onclick="openResourceModal('${id}')">Open</button>
              </div>
            </article>
          `;
        })
        .join("");
      bindVaporRefraction(draftsGrid);
    }
  }
  function openResourceModal(id) {
    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    const drafts = Array.isArray(window.RESOURCE_ITEMS) ? window.RESOURCE_ITEMS : [];
    const guide = guides.find((g) => g.id === id);
    const draft = drafts.find((r) => r.id === id);
    const entry = guide || draft;
    if (!entry) return;
    const modal = document.getElementById("resourceModal");
    const badgeEl = document.getElementById("rBadge");
    const titleEl = document.getElementById("rTitle");
    const summaryEl = document.getElementById("rSummary");
    const contentEl = document.getElementById("rContent");
    const copyBtn = document.getElementById("copyResourceBtn");
    if (badgeEl) {
      badgeEl.textContent = entry.badge || (guide ? "Application Guide" : "Sample Draft");
      badgeEl.className = guide ? "res-badge" : "res-badge draft";
    }
    if (titleEl) titleEl.textContent = guide ? (entry.tileTitle || entry.title) : entry.title;
    if (summaryEl) summaryEl.textContent = entry.summary || "";
    if (contentEl) {
      if (guide && Array.isArray(guide.sections) && guide.sections.length) {
        contentEl.className = "guide-sections-view";
        contentEl.innerHTML = guide.sections
          .map(
            (sec) => `
              <section class="guide-section-card">
                <h4>${escapeHtml(sec.heading)}</h4>
                <ul>${(sec.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
              </section>
            `
          )
          .join("");
      } else {
        contentEl.className = "draft-pre";
        contentEl.textContent = entry.content || "";
      }
    }
    activeResourceText = entry.content || "";
    if (copyBtn) copyBtn.textContent = "Copy Text";
    syncModalWithMonarch("resourceModal");
    modal?.classList.add("open");
  }
  function closeResourceModal() {
    document.getElementById("resourceModal")?.classList.remove("open", "monarch-side-by-side");
  }
  function copyResourceText() {
    const text = activeResourceText || document.getElementById("rContent")?.innerText || "";
    const btn = document.getElementById("copyResourceBtn");
    if (!text) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          if (btn) btn.textContent = "Copied ✓";
        })
        .catch(() => {
          if (btn) btn.textContent = "Copy failed";
        });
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
  async function resolveHeroBackgrounds() {
    const resolved = [];
    for (const base of HERO_BACKGROUND_BASES) {
      let found = null;
      for (const ext of HERO_EXTENSIONS) {
        const candidate = `./images/${base}${ext}`;
        const ok = await probeImageUrl(candidate);
        if (ok) {
          found = ok;
          break;
        }
      }
      if (found) resolved.push(found);
    }
    if (!resolved.length) {
      const fallbackOk = await probeImageUrl(FALLBACK_IMAGE);
      if (fallbackOk) resolved.push(fallbackOk);
    }
    return resolved;
  }
  function applyHeroBackground(url) {
    const heroBg = document.getElementById("heroBg");
    if (!heroBg || !url) return;
    heroBg.style.backgroundImage = `url('${url}')`;
  }
  async function startHeroRotation() {
    const heroBg = document.getElementById("heroBg");
    if (!heroBg) return;
    const validImages = await resolveHeroBackgrounds();
    if (!validImages.length) return;
    heroBgIndex = 0;
    applyHeroBackground(validImages[0]);
    if (heroRotationTimer) clearInterval(heroRotationTimer);
    if (validImages.length < 2) return;
    heroRotationTimer = setInterval(() => {
      heroBgIndex = (heroBgIndex + 1) % validImages.length;
      applyHeroBackground(validImages[heroBgIndex]);
    }, 9000);
  }
  function initWaterRippleCanvas() {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    let canvas = document.getElementById("ssdWaterCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "ssdWaterCanvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ripples = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addRipple(x, y, strength = 1) {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: 150 * strength,
        alpha: 0.34 * strength,
        speed: 3.1 * strength
      });
      if (ripples.length > 24) ripples.shift();
    }

    canvas.__ssdRipple = addRipple;
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let lastMoveRipple = 0;
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target.closest("#chatPanel, .modal-backdrop.open")) return;
        addRipple(e.clientX, e.clientY, 1.05);
      },
      { passive: true }
    );
    document.addEventListener(
      "pointermove",
      (e) => {
        const now = performance.now();
        if (now - lastMoveRipple < 140) return;
        if (e.target.closest(".category-dock, .vapor-pane, .vapor-photo-event, .opp-card")) {
          lastMoveRipple = now;
          addRipple(e.clientX, e.clientY, 0.42);
        }
      },
      { passive: true }
    );

    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;
        const currentAlpha = r.alpha * (1 - progress);
        if (progress >= 1 || currentAlpha <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(110, 231, 183, ${currentAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeResourceModal();
      closeCategoryBriefing();
      closeSubmitOpportunityModal();
      closeEventModal();
      closeMobileNav();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    injectHubDynamicStyles();
    upgradeNavbarSubmitCta();
    startHeroRotation();
    initWaterRippleCanvas();
    initLiquidCategoryDock();
    setActiveDockTile("ALL", null, false);
    clearDockSelection();
    const search = document.getElementById("searchInput");
    if (search) search.addEventListener("input", handleSearchInput);
    renderGrid(getFilteredOpportunities(true));
    renderResourceCenter();
    renderEventsSection();
    initEventsSlider();
    initBackToTopButton();
  });
  window.toggleMobileNav = toggleMobileNav;
  window.closeMobileNav = closeMobileNav;
  window.focusMobileSearch = focusMobileSearch;
  window.revealCategory = revealCategory;
  window.hideOpportunities = hideOpportunities;
  window.collapseAllSections = collapseAllSections;
  window.handleSearchInput = handleSearchInput;
  window.toggleDisclosure = toggleDisclosure;
  window.openCategoryBriefing = openCategoryBriefing;
  window.closeCategoryBriefing = closeCategoryBriefing;
  window.openOpportunityModal = openOpportunityModal;
  window.closeModal = closeModal;
  window.renderResourceCenter = renderResourceCenter;
  window.openResourceModal = openResourceModal;
  window.closeResourceModal = closeResourceModal;
  window.copyResourceText = copyResourceText;
  window.openSubmitOpportunityModal = openSubmitOpportunityModal;
  window.closeSubmitOpportunityModal = closeSubmitOpportunityModal;
  window.copySubmitFormLink = copySubmitFormLink;
  window.renderEventsSection = renderEventsSection;
  window.filterEvents = filterEvents;
  window.openEventModal = openEventModal;
  window.closeEventModal = closeEventModal;
  window.scrollToTopInstant = scrollToActiveHideButton;
  window.scrollToActiveHideButton = scrollToActiveHideButton;
})();
