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
    { label: "Fully Funded", query: "Fully Funded" }
  ];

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
        background: linear-gradient(180deg, rgba(244, 251, 248, 0.96) 0%, rgba(232, 245, 239, 0.95) 100%) !important;
        backdrop-filter: blur(20px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(165%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.92) !important;
        border-radius: 24px !important;
        box-shadow:
          0 22px 55px rgba(6, 28, 20, 0.24),
          0 4px 14px rgba(6, 28, 20, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
        padding: 12px 14px 14px !important;
        color: #0b241d !important;
        font-family: 'Plus Jakarta Sans', sans-serif !important;
        max-height: min(68vh, 490px);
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
      #${POPUP_ID} .ssd-sp-hint-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 2px 4px 9px;
        margin-bottom: 9px;
        border-bottom: 1px solid rgba(16, 138, 92, 0.14);
        font-size: 0.78rem;
        color: #065f46;
      }
      #${POPUP_ID} .ssd-sp-hint-text {
        font-weight: 600;
        line-height: 1.35;
      }
      #${POPUP_ID} .ssd-sp-close {
        border: none;
        background: rgba(16, 138, 92, 0.12);
        color: #065f46;
        width: 26px;
        height: 26px;
        border-radius: 999px;
        font-weight: 800;
        cursor: pointer;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-close:hover {
        background: rgba(16, 138, 92, 0.22);
      }
      #${POPUP_ID} .ssd-sp-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 10px;
        padding: 0 2px;
      }
      #${POPUP_ID} .ssd-sp-chip {
        border: 1px solid rgba(16, 138, 92, 0.24);
        background: rgba(255, 255, 255, 0.85);
        color: #065f46;
        border-radius: 999px;
        padding: 4px 11px;
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 140ms ease, color 140ms ease, transform 140ms ease;
      }
      #${POPUP_ID} .ssd-sp-chip:hover {
        background: #065f46;
        color: #ffffff;
        transform: translateY(-1px);
      }
      #${POPUP_ID} .ssd-sp-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      #${POPUP_ID} .ssd-sp-item {
        width: 100%;
        text-align: left;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(226, 245, 236, 0.88) 100%);
        border: 1px solid rgba(16, 138, 92, 0.16);
        border-radius: 16px;
        padding: 10px 14px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 13px;
        box-shadow: 0 2px 8px rgba(6, 28, 20, 0.04);
        transition: border-color 150ms ease, background 150ms ease, transform 150ms ease, box-shadow 150ms ease;
      }
      #${POPUP_ID} .ssd-sp-item:hover,
      #${POPUP_ID} .ssd-sp-item:focus-visible {
        border-color: #108a5c;
        background: linear-gradient(135deg, #ffffff 0%, #d1fae5 100%);
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(6, 28, 20, 0.1);
        outline: none;
      }
      #${POPUP_ID} .ssd-sp-thumb {
        width: 52px;
        height: 52px;
        border-radius: 12px;
        object-fit: cover;
        flex-shrink: 0;
        background: #d1fae5;
        border: 1px solid rgba(16, 138, 92, 0.15);
      }
      #${POPUP_ID} .ssd-sp-item-main {
        min-width: 0;
        flex: 1;
      }
      #${POPUP_ID} .ssd-sp-item-title {
        font-family: 'Outfit', sans-serif;
        font-weight: 800;
        font-size: 0.98rem;
        color: #0b241d;
        margin-bottom: 5px;
        line-height: 1.28;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${POPUP_ID} .ssd-sp-item-meta {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 0.8rem;
        color: #374151;
      }
      #${POPUP_ID} .ssd-sp-badge {
        background: #dcfce7;
        color: #047857;
        font-weight: 800;
        font-size: 0.74rem;
        padding: 3px 10px;
        border-radius: 999px;
        white-space: nowrap;
      }
      #${POPUP_ID} .ssd-sp-funding {
        color: #374151;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${POPUP_ID} .ssd-sp-empty {
        padding: 16px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.8);
        border: 1px dashed rgba(16, 138, 92, 0.3);
        font-size: 0.84rem;
        color: #374151;
        text-align: center;
      }
      @media (max-width: 600px) {
        #${POPUP_ID} .ssd-sp-thumb {
          width: 44px;
          height: 44px;
        }
        #${POPUP_ID} .ssd-sp-item-title {
          font-size: 0.9rem;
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
    const maxWidth = Math.min(680, window.innerWidth - margin * 2);
    const width = Math.max(Math.min(rect.width + 40, maxWidth), Math.min(340, window.innerWidth - margin * 2));
    const left = Math.max(
      margin,
      Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - margin)
    );
    const top = Math.min(rect.bottom + 8, window.innerHeight - 180);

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
      ? `Showing ${matches.length} matching call${matches.length === 1 ? "" : "s"} for "${escapeHtml(query)}" — click to open details`
      : `💡 Hint: Search by university, country, or keyword (Oxford, Erasmus, climate, water) or tap a prompt below`;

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
                ? "Competition"
                : entry.category === "Conferences and Workshops"
                ? "Conference"
                : "Opportunity";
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
      : `<div class="ssd-sp-empty">No opportunities matched "<strong>${escapeHtml(query)}</strong>". Try tapping one of the quick topic prompts above.</div>`;

    popup.innerHTML = `
      <div class="ssd-sp-hint-bar">
        <span class="ssd-sp-hint-text">${hintMessage}</span>
        <button type="button" class="ssd-sp-close" aria-label="Close search suggestions">✕</button>
      </div>
      <div class="ssd-sp-chips">${chipsHtml}</div>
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
