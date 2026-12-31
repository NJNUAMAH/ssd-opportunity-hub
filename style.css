(function () {
  "use strict";

  const POPUP_ID = "searchPopup";

  const HINT_CHIPS = [
    { label: "Oxford", query: "Oxford" },
    { label: "Erasmus", query: "Erasmus" },
    { label: "Hult Prize", query: "Hult Prize" },
    { label: "ETH Zurich", query: "ETH Zurich" },
    { label: "Climate", query: "Climate" },
    { label: "Water", query: "Water" },
    { label: "Clear", query: "" }
  ];

  const DOCK_SELECTOR =
    ".category-dock, .category-bar, .dock-tabs, .filter-tabs, [role='tablist']";
  const DOCK_ITEM_SELECTOR =
    "button, a, [role='tab'], .dock-item, .category-item, .category-tile, .dock-tile";

  function getAllOpportunities() {
    const pools = [
      {
        category: "Scholarship",
        items:
          (typeof SCHOLARSHIP_ITEMS !== "undefined" && Array.isArray(SCHOLARSHIP_ITEMS) && SCHOLARSHIP_ITEMS) ||
          (Array.isArray(window.SCHOLARSHIP_ITEMS) && window.SCHOLARSHIP_ITEMS) ||
          (Array.isArray(window.SCHOLARSHIPS_DATA) && window.SCHOLARSHIPS_DATA) ||
          []
      },
      {
        category: "Competitions",
        items:
          (typeof COMPETITION_ITEMS !== "undefined" && Array.isArray(COMPETITION_ITEMS) && COMPETITION_ITEMS) ||
          (typeof COMPETITIONS_ITEMS !== "undefined" && Array.isArray(COMPETITIONS_ITEMS) && COMPETITIONS_ITEMS) ||
          (Array.isArray(window.COMPETITION_ITEMS) && window.COMPETITION_ITEMS) ||
          (Array.isArray(window.COMPETITIONS_DATA) && window.COMPETITIONS_DATA) ||
          []
      },
      {
        category: "Conferences and Workshops",
        items:
          (typeof CONFERENCE_ITEMS !== "undefined" && Array.isArray(CONFERENCE_ITEMS) && CONFERENCE_ITEMS) ||
          (Array.isArray(window.CONFERENCE_ITEMS) && window.CONFERENCE_ITEMS) ||
          (Array.isArray(window.CONFERENCES_DATA) && window.CONFERENCES_DATA) ||
          []
      }
    ];

    const merged = [];
    pools.forEach((pool) => {
      pool.items.forEach((item) => {
        if (!item || typeof item !== "object") return;
        merged.push({
          item,
          category: item.category || pool.category
        });
      });
    });
    return merged;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function injectStyles() {
    let style = document.getElementById("ssd-search-popup-styles");
    if (!style) {
      style = document.createElement("style");
      style.id = "ssd-search-popup-styles";
      document.head.appendChild(style);
    }
    style.textContent = `
      #${POPUP_ID} {
        position: fixed;
        z-index: 12700 !important;
        background: linear-gradient(180deg, rgba(167, 243, 208, 0.42) 0%, rgba(110, 231, 183, 0.28) 100%) !important;
        backdrop-filter: blur(22px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
        border: 1.5px solid rgba(167, 243, 208, 0.78) !important;
        border-radius: 26px !important;
        box-shadow:
          0 24px 60px rgba(6, 28, 20, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.65) !important;
        padding: 16px 16px 18px !important;
        color: #0f2922 !important;
        font-family: 'Plus Jakarta Sans', sans-serif !important;
        max-height: min(70vh, 540px);
        overflow-y: auto;
        overscroll-behavior: contain;
        box-sizing: border-box;
      }
      #${POPUP_ID}::-webkit-scrollbar {
        width: 6px;
      }
      #${POPUP_ID}::-webkit-scrollbar-thumb {
        background: rgba(16, 138, 92, 0.28);
        border-radius: 999px;
      }
      #${POPUP_ID} .ssd-sp-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
        padding: 0 4px;
      }
      #${POPUP_ID} .ssd-sp-heading {
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #065f46;
      }
      #${POPUP_ID} .ssd-sp-actions {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      #${POPUP_ID} .ssd-sp-toggle-chips {
        border: 1px solid rgba(16, 138, 92, 0.25);
        background: rgba(209, 250, 229, 0.72);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #047857;
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
      }
      #${POPUP_ID} .ssd-sp-close {
        border: none;
        background: rgba(6, 78, 59, 0.12);
        color: #064e3b;
        width: 24px;
        height: 24px;
        border-radius: 999px;
        font-weight: 800;
        font-size: 0.75rem;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      #${POPUP_ID} .ssd-sp-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-bottom: 10px;
        padding: 0 2px;
      }
      #${POPUP_ID} .ssd-sp-chips[hidden] {
        display: none;
      }
      #${POPUP_ID} .ssd-sp-chip {
        border: 1px solid rgba(167, 243, 208, 0.75);
        background: rgba(209, 250, 229, 0.58);
        color: #064e3b;
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 140ms ease, color 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-chip:hover {
        background: rgba(4, 120, 87, 0.88);
        color: #ecfdf5;
      }
      #${POPUP_ID} .ssd-sp-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      #${POPUP_ID} .ssd-sp-item {
        width: 100%;
        text-align: left;
        background: linear-gradient(90deg, rgba(209, 250, 229, 0.78) 0%, rgba(167, 243, 208, 0.68) 100%);
        border: 1px solid rgba(209, 250, 229, 0.92);
        border-radius: 18px;
        padding: 10px 14px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 14px;
        box-shadow: 0 2px 8px rgba(6, 28, 20, 0.06);
        transition: transform 140ms ease, box-shadow 140ms ease, border-color 140ms ease, background 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-item:hover,
      #${POPUP_ID} .ssd-sp-item:focus-visible {
        transform: translateY(-1px);
        background: linear-gradient(90deg, rgba(209, 250, 229, 0.94) 0%, rgba(110, 231, 183, 0.82) 100%);
        border-color: rgba(255, 255, 255, 0.95);
        box-shadow: 0 8px 18px rgba(6, 28, 20, 0.12);
        outline: none;
      }
      #${POPUP_ID} .ssd-sp-thumb {
        width: 50px;
        height: 50px;
        border-radius: 12px;
        object-fit: cover;
        flex-shrink: 0;
        background: rgba(209, 250, 229, 0.75);
      }
      #${POPUP_ID} .ssd-sp-item-main {
        min-width: 0;
        flex: 1;
      }
      #${POPUP_ID} .ssd-sp-item-title {
        font-family: 'Plus Jakarta Sans', 'Outfit', sans-serif;
        font-weight: 800;
        font-size: 0.96rem;
        color: #0f2922;
        margin-bottom: 5px;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${POPUP_ID} .ssd-sp-item-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      #${POPUP_ID} .ssd-sp-badge {
        background: rgba(167, 243, 208, 0.82);
        color: #047857;
        font-weight: 700;
        font-size: 0.74rem;
        padding: 2px 9px;
        border-radius: 999px;
        flex-shrink: 0;
      }
      #${POPUP_ID} .ssd-sp-funding {
        color: #374151;
        font-size: 0.79rem;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${POPUP_ID} .ssd-sp-empty {
        padding: 16px;
        border-radius: 14px;
        background: rgba(209, 250, 229, 0.65);
        border: 1px dashed rgba(16, 138, 92, 0.45);
        font-size: 0.84rem;
        color: #064e3b;
        text-align: center;
      }
      /* Stretch category dock tiles so the entire bubble is clickable */
      .category-dock,
      .category-bar,
      .dock-tabs,
      .filter-tabs,
      [role='tablist'] {
        align-items: stretch !important;
      }
      .category-dock > button,
      .category-dock > a,
      .category-dock > [role='tab'],
      .category-dock > .dock-item,
      .category-dock > .category-item,
      .category-bar > button,
      .category-bar > a,
      .category-bar > [role='tab'],
      .dock-tabs > button,
      .dock-tabs > a,
      .dock-tabs > [role='tab'] {
        flex: 1 1 0 !important;
        align-self: stretch !important;
        min-height: 100% !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        cursor: pointer !important;
      }
      .category-dock > * > *,
      .category-bar > * > *,
      .dock-tabs > * > * {
        pointer-events: none;
      }
      @media (max-width: 600px) {
        #${POPUP_ID} .ssd-sp-thumb {
          width: 44px;
          height: 44px;
        }
        #${POPUP_ID} .ssd-sp-item-title {
          font-size: 0.89rem;
        }
      }
    `;
  }

  function ensurePopupElement() {
    injectStyles();
    let popup = document.getElementById(POPUP_ID);
    if (!popup) {
      popup = document.createElement("div");
      popup.id = POPUP_ID;
      popup.className = "search-popup search-results-dropdown";
      popup.setAttribute("role", "region");
      popup.setAttribute("aria-label", "Opportunity search suggestions");
      document.body.appendChild(popup);
    } else if (popup.parentElement !== document.body) {
      document.body.appendChild(popup);
    }
    return popup;
  }

  function positionPopup(popup) {
    const bar = document.querySelector(".hero-search-bar") || document.getElementById("searchInput");
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const margin = 12;
    const maxWidth = Math.min(640, window.innerWidth - margin * 2);
    const width = Math.max(Math.min(rect.width + 24, maxWidth), Math.min(340, window.innerWidth - margin * 2));
    const left = Math.max(
      margin,
      Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - margin)
    );
    const top = Math.min(rect.bottom + 14, window.innerHeight - 180);

    popup.style.setProperty("position", "fixed", "important");
    popup.style.setProperty("top", `${Math.max(12, top)}px`, "important");
    popup.style.setProperty("left", `${left}px`, "important");
    popup.style.setProperty("width", `${width}px`, "important");
  }

  function showPopup(popup) {
    popup.style.removeProperty("display");
    popup.style.removeProperty("visibility");
    popup.style.removeProperty("opacity");
    popup.classList.add("open", "active", "show", "visible");
    popup.style.setProperty("display", "block", "important");
    popup.style.setProperty("visibility", "visible", "important");
    popup.style.setProperty("opacity", "1", "important");
    popup.style.setProperty("pointer-events", "auto", "important");
    popup.style.setProperty("z-index", "12700", "important");
    positionPopup(popup);
  }

  function hidePopup() {
    const popup = document.getElementById(POPUP_ID);
    if (!popup) return;
    popup.classList.remove("open", "active", "show", "visible");
    popup.style.setProperty("display", "none", "important");
  }

  function matchScore(entry, query) {
    const q = query.toLowerCase().trim();
    if (!q) return 1;
    const item = entry.item;
    const title = String(item.title || item.name || "").toLowerCase();
    const country = String(item.country || item.region || item.location || "").toLowerCase();
    const category = String(entry.category || "").toLowerCase();
    const desc = String(
      item.shortDescription || item.summary || item.description || item.funding || item.eligibility || ""
    ).toLowerCase();
    const haystack = `${title} ${country} ${category} ${desc}`;

    if (title.startsWith(q)) return 100;
    if (title.includes(q)) return 80;
    if (country.includes(q) || category.includes(q)) return 65;

    const words = q.split(/\s+/).filter(Boolean);
    if (words.length > 1 && words.every((w) => haystack.includes(w))) return 55;
    if (haystack.includes(q)) return 45;
    return 0;
  }

  function getFeaturedSelection(all) {
    const competitions = all.filter((e) => e.category === "Competitions").slice(0, 5);
    const scholarships = all.filter((e) => e.category === "Scholarship").slice(0, 2);
    const conferences = all.filter((e) => e.category === "Conferences and Workshops").slice(0, 1);
    const combined = [...competitions, ...scholarships, ...conferences];
    return combined.length ? combined : all.slice(0, 8);
  }

  let chipsExpanded = false;

  function renderPopup(rawQuery) {
    const popup = ensurePopupElement();
    const query = String(rawQuery || "").trim();
    const all = getAllOpportunities();

    let matches = [];
    if (!query) {
      matches = getFeaturedSelection(all);
    } else {
      matches = all
        .map((entry) => ({ entry, score: matchScore(entry, query) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((x) => x.entry);
    }

    const headingText = query
      ? `MATCHES FOR "${escapeHtml(query.toUpperCase())}" (${matches.length})`
      : `FEATURED CALLS (${matches.length} INDEXED)`;

    const chipsHtml = HINT_CHIPS.map(
      (chip) =>
        `<button type="button" class="ssd-sp-chip" data-sp-chip="${escapeHtml(chip.query)}">${escapeHtml(chip.label)}</button>`
    ).join("");

    const listHtml = matches.length
      ? matches
          .map((entry) => {
            const it = entry.item;
            const title = it.title || it.name || "Opportunity";
            const safeTitle = escapeHtml(title);
            const imgSrc = escapeHtml(it.image || it.img || "./images/campus-uesd.jpeg");
            const badgeText =
              entry.category === "Competitions"
                ? "Opportunity"
                : entry.category === "Conferences and Workshops"
                ? "Conference"
                : "Scholarship";
            const fundingSummary =
              it.funding || it.badge || it.award || it.prizes || it.country || "Verified SSD Call";

            return `
              <button type="button" class="ssd-sp-item" data-opp-title="${safeTitle}">
                <img class="ssd-sp-thumb" src="${imgSrc}" alt="" onerror="this.onerror=null;this.src='./images/campus-uesd.jpeg';" />
                <div class="ssd-sp-item-main">
                  <div class="ssd-sp-item-title">${safeTitle}</div>
                  <div class="ssd-sp-item-meta">
                    <span class="ssd-sp-badge">${escapeHtml(badgeText)}</span>
                    <span class="ssd-sp-funding">${escapeHtml(fundingSummary)}</span>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")
      : `<div class="ssd-sp-empty">No opportunities matched "<strong>${escapeHtml(query)}</strong>". Tap Prompts above to try Oxford, Erasmus, or Climate.</div>`;

    popup.innerHTML = `
      <div class="ssd-sp-top">
        <span class="ssd-sp-heading">${headingText}</span>
        <div class="ssd-sp-actions">
          <button type="button" class="ssd-sp-toggle-chips">${chipsExpanded ? "Hide Prompts" : "Prompts"}</button>
          <button type="button" class="ssd-sp-close" aria-label="Close search suggestions">✕</button>
        </div>
      </div>
      <div class="ssd-sp-chips"${chipsExpanded ? "" : " hidden"}>${chipsHtml}</div>
      <div class="ssd-sp-list">${listHtml}</div>
    `;

    showPopup(popup);
  }

  function openOpportunityFromSearch(title) {
    if (!title) return;
    hidePopup();
    if (typeof window.openDetailModal === "function") {
      window.openDetailModal(title);
    }
  }

  function findCategoryBarItem(target, event) {
    if (target && target.closest) {
      const dock = target.closest(DOCK_SELECTOR);
      if (dock) {
        const btn = target.closest(DOCK_ITEM_SELECTOR);
        if (btn && btn !== dock) return btn;
      }
    }

    if (event && typeof event.clientX === "number" && typeof event.clientY === "number") {
      const docks = Array.from(document.querySelectorAll(DOCK_SELECTOR));
      for (let d = 0; d < docks.length; d++) {
        const dock = docks[d];
        const dockRect = dock.getBoundingClientRect();
        const padY = 18;
        if (
          event.clientX >= dockRect.left - 8 &&
          event.clientX <= dockRect.right + 8 &&
          event.clientY >= dockRect.top - padY &&
          event.clientY <= dockRect.bottom + padY
        ) {
          const items = Array.from(dock.querySelectorAll(DOCK_ITEM_SELECTOR));
          let closest = null;
          let bestDist = Infinity;
          for (let i = 0; i < items.length; i++) {
            const rect = items[i].getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (
              event.clientX >= rect.left &&
              event.clientX <= rect.right &&
              event.clientY >= rect.top - padY &&
              event.clientY <= rect.bottom + padY
            ) {
              return items[i];
            }
            const centerX = rect.left + rect.width / 2;
            const dist = Math.abs(event.clientX - centerX);
            if (dist < bestDist) {
              bestDist = dist;
              closest = items[i];
            }
          }
          if (closest) return closest;
        }
      }
    }

    return null;
  }

  function resolveCategoryKey(btn) {
    const raw = (
      (btn && (btn.dataset.category || btn.dataset.tab || btn.dataset.filter || btn.dataset.section)) ||
      (btn && btn.textContent) ||
      ""
    ).toLowerCase();

    if (raw.includes("resource") || raw.includes("guide")) return "resources";
    if (raw.includes("conference") || raw.includes("workshop") || raw.includes("forum")) return "conferences";
    if (raw.includes("competition") || raw.includes("challenge")) return "competitions";
    if (raw.includes("scholarship") || raw.includes("award")) return "scholarships";
    return "all";
  }

  function ensureViewVisible(key) {
    const map = {
      all: ["home", "all", "overview"],
      scholarships: ["scholarships", "scholarship", "awards"],
      competitions: ["competitions", "competition", "challenges"],
      conferences: ["conferences", "conferences-workshops", "workshops", "forums"],
      resources: ["resources", "resource-center", "guides"]
    };
    const tokens = map[key] || map.all;

    const panels = Array.from(
      document.querySelectorAll(
        "[data-view], [data-page], [data-category-panel], .tab-panel, .category-section, section[id*='Section'], section[id*='View']"
      )
    );
    if (panels.length) {
      const matchedAny = panels.some((el) => {
        const idAndAttr = `${el.id || ""} ${el.className || ""} ${el.dataset.view || ""} ${el.dataset.page || ""} ${el.dataset.categoryPanel || ""}`.toLowerCase();
        return tokens.some((t) => idAndAttr.includes(t));
      });
      if (matchedAny) {
        panels.forEach((el) => {
          const idAndAttr = `${el.id || ""} ${el.className || ""} ${el.dataset.view || ""} ${el.dataset.page || ""} ${el.dataset.categoryPanel || ""}`.toLowerCase();
          const isMatch = tokens.some((t) => idAndAttr.includes(t));
          el.hidden = !isMatch;
          el.classList.toggle("active", isMatch);
          el.classList.toggle("hidden", !isMatch);
          el.style.display = isMatch ? "" : "none";
        });
      }
    }

    const fnNames = [
      "switchCategory",
      "selectCategory",
      "setCategory",
      "filterCategory",
      "switchTab",
      "selectTab",
      "showTab",
      "showSection",
      "renderCategory"
    ];
    for (let i = 0; i < fnNames.length; i++) {
      const fn = window[fnNames[i]];
      if (typeof fn === "function") {
        try {
          fn(key);
          break;
        } catch (_) {}
      }
    }
  }

  function initSearchPopup() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    ["focus", "click"].forEach((evtName) => {
      input.addEventListener(evtName, function () {
        renderPopup(input.value);
      });
    });

    input.addEventListener("input", function () {
      renderPopup(input.value);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        renderPopup(input.value);
      } else if (e.key === "Escape") {
        hidePopup();
      }
    });

    document.addEventListener(
      "pointerdown",
      function (e) {
        if (findCategoryBarItem(e.target, e)) {
          hidePopup();
        }
      },
      true
    );

    document.addEventListener("click", function (e) {
      const catBtn = findCategoryBarItem(e.target, e);
      if (catBtn) {
        hidePopup();
        if (!e.target.closest || !e.target.closest(DOCK_ITEM_SELECTOR)) {
          catBtn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        }
        const key = resolveCategoryKey(catBtn);
        requestAnimationFrame(() => ensureViewVisible(key));
        return;
      }

      const popup = document.getElementById(POPUP_ID);
      if (!popup || popup.style.display === "none") return;

      if (e.target.closest(`#${POPUP_ID} .ssd-sp-toggle-chips`)) {
        e.preventDefault();
        e.stopPropagation();
        chipsExpanded = !chipsExpanded;
        renderPopup(input.value);
        return;
      }

      if (e.target.closest(`#${POPUP_ID} .ssd-sp-close`)) {
        e.preventDefault();
        e.stopPropagation();
        hidePopup();
        return;
      }

      const chip = e.target.closest(`#${POPUP_ID} [data-sp-chip]`);
      if (chip) {
        e.preventDefault();
        e.stopPropagation();
        const q = chip.getAttribute("data-sp-chip") || "";
        input.value = q;
        input.focus();
        renderPopup(q);
        return;
      }

      const row = e.target.closest(`#${POPUP_ID} [data-opp-title]`);
      if (row) {
        e.preventDefault();
        e.stopPropagation();
        const title = row.getAttribute("data-opp-title");
        openOpportunityFromSearch(title);
        return;
      }

      if (!e.target.closest(`#${POPUP_ID}`) && !e.target.closest(".hero-search-bar")) {
        hidePopup();
      }
    });

    const repositionIfOpen = () => {
      const popup = document.getElementById(POPUP_ID);
      if (popup && popup.style.display !== "none" && popup.classList.contains("open")) {
        positionPopup(popup);
      }
    };
    window.addEventListener("resize", repositionIfOpen, { passive: true });
    window.addEventListener("scroll", repositionIfOpen, { passive: true });
  }

  window.openSearchPopup = function () {
    const input = document.getElementById("searchInput");
    if (input) input.focus();
    renderPopup(input ? input.value : "");
  };

  window.focusMobileSearch = function () {
    const input = document.getElementById("searchInput");
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      input.focus();
      renderPopup(input.value);
    }, 180);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearchPopup);
  } else {
    initSearchPopup();
  }
})();
