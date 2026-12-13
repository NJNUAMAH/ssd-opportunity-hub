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
    { label: "Fully Funded", query: "Fully Funded" },
    { label: "2026 Deadlines", query: "2026" }
  ];

  function getAllOpportunities() {
    const pools = [
      {
        category: "Scholarship",
        badge: "🎓 Scholarship",
        items:
          (typeof SCHOLARSHIP_ITEMS !== "undefined" && Array.isArray(SCHOLARSHIP_ITEMS) && SCHOLARSHIP_ITEMS) ||
          (Array.isArray(window.SCHOLARSHIP_ITEMS) && window.SCHOLARSHIP_ITEMS) ||
          (Array.isArray(window.SCHOLARSHIPS_DATA) && window.SCHOLARSHIPS_DATA) ||
          []
      },
      {
        category: "Competitions",
        badge: "🏆 Competition",
        items:
          (typeof COMPETITION_ITEMS !== "undefined" && Array.isArray(COMPETITION_ITEMS) && COMPETITION_ITEMS) ||
          (typeof COMPETITIONS_ITEMS !== "undefined" && Array.isArray(COMPETITIONS_ITEMS) && COMPETITIONS_ITEMS) ||
          (Array.isArray(window.COMPETITION_ITEMS) && window.COMPETITION_ITEMS) ||
          (Array.isArray(window.COMPETITIONS_DATA) && window.COMPETITIONS_DATA) ||
          []
      },
      {
        category: "Conferences and Workshops",
        badge: "🎤 Conference / Workshop",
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
          category: item.category || pool.category,
          badge: pool.badge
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
        background:
          radial-gradient(130% 110% at 15% 0%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(16, 138, 92, 0.18) 100%),
          rgba(12, 34, 26, 0.62) !important;
        backdrop-filter: blur(24px) saturate(175%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(175%) !important;
        border: 1px solid rgba(255, 255, 255, 0.34) !important;
        border-radius: 24px !important;
        box-shadow:
          inset 0 1px 1px rgba(255, 255, 255, 0.55),
          0 24px 60px rgba(4, 20, 14, 0.42),
          0 6px 18px rgba(4, 20, 14, 0.22) !important;
        padding: 15px 17px 17px !important;
        color: #ffffff !important;
        font-family: 'Plus Jakarta Sans', sans-serif !important;
        max-height: min(72vh, 520px);
        overflow-y: auto;
        overscroll-behavior: contain;
        box-sizing: border-box;
      }
      #${POPUP_ID}::-webkit-scrollbar {
        width: 6px;
      }
      #${POPUP_ID}::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.3);
        border-radius: 999px;
      }
      #${POPUP_ID} .ssd-sp-hint-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-bottom: 10px;
        margin-bottom: 10px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.18);
        font-size: 0.79rem;
        color: rgba(236, 253, 245, 0.95);
      }
      #${POPUP_ID} .ssd-sp-hint-text {
        font-weight: 600;
        line-height: 1.38;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
      }
      #${POPUP_ID} .ssd-sp-close {
        border: 1px solid rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        width: 28px;
        height: 28px;
        border-radius: 999px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-close:hover {
        background: rgba(255, 255, 255, 0.3);
      }
      #${POPUP_ID} .ssd-sp-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      #${POPUP_ID} .ssd-sp-chip {
        border: 1px solid rgba(255, 255, 255, 0.32);
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #ffffff;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-chip:hover {
        background: rgba(245, 158, 11, 0.88);
        border-color: rgba(254, 243, 199, 0.85);
        color: #ffffff;
        transform: translateY(-1px);
      }
      #${POPUP_ID} .ssd-sp-section-label {
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: rgba(209, 250, 229, 0.88);
        margin-bottom: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      #${POPUP_ID} .ssd-sp-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      #${POPUP_ID} .ssd-sp-item {
        width: 100%;
        text-align: left;
        background: rgba(255, 255, 255, 0.13);
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 15px;
        padding: 10px 14px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        color: #ffffff;
        transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;
      }
      #${POPUP_ID} .ssd-sp-item:hover,
      #${POPUP_ID} .ssd-sp-item:focus-visible {
        border-color: rgba(255, 255, 255, 0.65);
        background: rgba(255, 255, 255, 0.24);
        transform: translateY(-1px);
        outline: none;
      }
      #${POPUP_ID} .ssd-sp-item-main {
        min-width: 0;
        flex: 1;
      }
      #${POPUP_ID} .ssd-sp-item-title {
        font-family: 'Outfit', sans-serif;
        font-weight: 700;
        font-size: 0.93rem;
        color: #ffffff;
        margin-bottom: 4px;
        line-height: 1.3;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
      }
      #${POPUP_ID} .ssd-sp-item-meta {
        font-size: 0.76rem;
        color: rgba(240, 253, 244, 0.9);
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      #${POPUP_ID} .ssd-sp-badge {
        background: rgba(16, 185, 129, 0.34);
        border: 1px solid rgba(167, 243, 208, 0.45);
        color: #ecfdf5;
        font-weight: 700;
        padding: 2px 9px;
        border-radius: 999px;
      }
      #${POPUP_ID} .ssd-sp-arrow {
        font-size: 0.78rem;
        font-weight: 800;
        color: #fde68a;
        white-space: nowrap;
        flex-shrink: 0;
      }
      #${POPUP_ID} .ssd-sp-empty {
        padding: 14px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.12);
        border: 1px dashed rgba(255, 255, 255, 0.32);
        font-size: 0.84rem;
        color: rgba(255, 255, 255, 0.92);
        text-align: center;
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
    const maxWidth = Math.min(720, window.innerWidth - margin * 2);
    const width = Math.max(Math.min(rect.width, maxWidth), Math.min(340, window.innerWidth - margin * 2));
    const left = Math.max(
      margin,
      Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - margin)
    );
    const top = Math.min(rect.bottom + 10, window.innerHeight - 180);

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
    const scholarships = all.filter((e) => e.category === "Scholarship").slice(0, 4);
    const competitions = all.filter((e) => e.category === "Competitions").slice(0, 2);
    const conferences = all.filter((e) => e.category === "Conferences and Workshops").slice(0, 2);
    const combined = [...scholarships, ...competitions, ...conferences];
    return combined.length ? combined : all.slice(0, 8);
  }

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

    const hintMessage = query
      ? `Showing ${matches.length} matching call${matches.length === 1 ? "" : "s"} for "${escapeHtml(query)}" — click any item to open full details`
      : `💡 Hint: Type a university, country, or topic (e.g. Oxford, Erasmus, climate, water) or tap a quick prompt below`;

    const sectionTitle = query
      ? `Matching Opportunities (${matches.length})`
      : `Suggested SSD Opportunities (${all.length} Total Verified)`;

    const chipsHtml = HINT_CHIPS.map(
      (chip) =>
        `<button type="button" class="ssd-sp-chip" data-sp-chip="${escapeHtml(chip.query)}">${escapeHtml(chip.label)}</button>`
    ).join("");

    const listHtml = matches.length
      ? matches
          .map((entry) => {
            const it = entry.item;
            const title = it.title || it.name || "Opportunity";
            const country = it.country || it.region || "Global";
            const deadline = it.deadline || "Check official portal";
            const safeTitle = escapeHtml(title);
            return `
              <button type="button" class="ssd-sp-item" data-opp-title="${safeTitle}">
                <div class="ssd-sp-item-main">
                  <div class="ssd-sp-item-title">${safeTitle}</div>
                  <div class="ssd-sp-item-meta">
                    <span class="ssd-sp-badge">${escapeHtml(entry.badge)}</span>
                    <span>📍 ${escapeHtml(country)}</span>
                    <span>⏳ ${escapeHtml(deadline)}</span>
                  </div>
                </div>
                <span class="ssd-sp-arrow">View Details →</span>
              </button>
            `;
          })
          .join("")
      : `<div class="ssd-sp-empty">No opportunities matched "<strong>${escapeHtml(query)}</strong>". Try tapping one of the quick topic chips above (Oxford, Erasmus, Climate, Water).</div>`;

    popup.innerHTML = `
      <div class="ssd-sp-hint-bar">
        <span class="ssd-sp-hint-text">${hintMessage}</span>
        <button type="button" class="ssd-sp-close" aria-label="Close search suggestions">✕</button>
      </div>
      <div class="ssd-sp-chips">${chipsHtml}</div>
      <div class="ssd-sp-section-label">
        <span>${sectionTitle}</span>
      </div>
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

  function initSearchPopup() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    ["focus", "click", "pointerdown"].forEach((evtName) => {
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
      "click",
      function (e) {
        const popup = document.getElementById(POPUP_ID);
        if (!popup || popup.style.display === "none") return;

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
      },
      true
    );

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
