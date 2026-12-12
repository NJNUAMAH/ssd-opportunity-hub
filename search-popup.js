(function () {
  "use strict";

  const FALLBACK_IMAGE = "./images/campus-uesd.jpeg";
  const MAX_POPUP_RESULTS = 8;

  let activeIndex = -1;
  let currentResults = [];
  let isOpen = false;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function injectPopupStyles() {
    if (document.getElementById("ssdSearchPopupStyles")) return;
    const style = document.createElement("style");
    style.id = "ssdSearchPopupStyles";
    style.textContent = `
      .hero-search-bar {
        position: relative;
        z-index: 25;
      }
      .search-popup {
        position: absolute;
        top: calc(100% + 10px);
        left: 0;
        right: 0;
        display: none;
        flex-direction: column;
        max-height: 430px;
        overflow-y: auto;
        padding: 10px;
        border-radius: 22px;
        background: linear-gradient(
          160deg,
          rgba(255, 255, 255, 0.94) 0%,
          rgba(236, 253, 245, 0.92) 100%
        );
        backdrop-filter: blur(22px) saturate(185%);
        -webkit-backdrop-filter: blur(22px) saturate(185%);
        border: 1px solid rgba(255, 255, 255, 0.92);
        box-shadow:
          0 24px 60px rgba(6, 43, 30, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.95);
        color: #07241a;
        text-align: left;
        z-index: 900;
      }
      .search-popup.open {
        display: flex;
        animation: searchPopIn 0.18s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes searchPopIn {
        from { opacity: 0; transform: translateY(-6px) scale(0.985); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .search-popup-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 4px 10px 8px;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #064e3b;
        border-bottom: 1px solid rgba(6, 78, 59, 0.12);
        margin-bottom: 6px;
      }
      .search-popup-clear {
        border: none;
        background: rgba(6, 78, 59, 0.08);
        color: #064e3b;
        font-size: 0.72rem;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        cursor: pointer;
      }
      .search-popup-clear:hover {
        background: #064e3b;
        color: #ffffff;
      }
      .search-popup-item {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 9px 10px;
        border: 1px solid transparent;
        border-radius: 15px;
        background: transparent;
        color: inherit;
        text-align: left;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
      }
      .search-popup-item:hover,
      .search-popup-item.is-active {
        background: rgba(220, 252, 231, 0.78);
        border-color: rgba(11, 110, 67, 0.24);
        transform: translateX(2px);
      }
      .search-popup-thumb {
        width: 46px;
        height: 46px;
        border-radius: 12px;
        object-fit: cover;
        object-position: center 20%;
        flex-shrink: 0;
        background: #064e3b;
      }
      .search-popup-body {
        min-width: 0;
        flex: 1;
      }
      .search-popup-title {
        font-family: 'Outfit', sans-serif;
        font-size: 0.92rem;
        font-weight: 800;
        color: #07241a;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .search-popup-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 2px;
        font-size: 0.75rem;
        color: #29493d;
      }
      .search-popup-tag {
        font-size: 0.68rem;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(11, 110, 67, 0.12);
        color: #064e3b;
      }
      .search-popup-tag.guide {
        background: rgba(217, 119, 6, 0.16);
        color: #92400e;
      }
      .search-popup-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-top: 6px;
        padding: 8px 10px 4px;
        border-top: 1px solid rgba(6, 78, 59, 0.12);
      }
      .search-popup-all-btn {
        width: 100%;
        padding: 9px 14px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(135deg, #0b6e43, #064e3b);
        color: #ffffff;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
      }
      .search-popup-empty {
        padding: 18px 14px;
        text-align: center;
        font-size: 0.85rem;
        color: #29493d;
      }
    `;
    document.head.appendChild(style);
  }

  function ensurePopupElement() {
    const bar = document.querySelector(".hero-search-bar");
    if (!bar) return null;
    let popup = document.getElementById("searchPopup");
    if (!popup) {
      popup = document.createElement("div");
      popup.id = "searchPopup";
      popup.className = "search-popup";
      popup.setAttribute("role", "listbox");
      popup.setAttribute("aria-label", "Search suggestions");
      bar.appendChild(popup);
    }
    return popup;
  }

  function gatherSearchableRecords() {
    const records = [];
    const pools = [
      { arr: window.SCHOLARSHIPS_DATA, kind: "opportunity", label: "Scholarship" },
      { arr: window.COMPETITIONS_DATA, kind: "opportunity", label: "Competition" },
      { arr: window.CONFERENCES_DATA, kind: "opportunity", label: "Conference" },
      { arr: window.OPPORTUNITIES_DATA, kind: "opportunity", label: "Opportunity" }
    ];

    pools.forEach(({ arr, kind, label }) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item, idx) => {
        if (!item || typeof item !== "object") return;
        const id = String(item.id || item.slug || `${label}-${idx}`);
        records.push({
          id,
          kind,
          label: item.category || label,
          title: item.title || item.name || "Untitled Opportunity",
          subtitle: [item.country || item.region, item.deadline].filter(Boolean).join(" • "),
          image: item.image || item.img || FALLBACK_IMAGE,
          haystack: [
            item.title,
            item.name,
            item.organization,
            item.school,
            item.host,
            item.country,
            item.region,
            item.deadline,
            item.description,
            item.summary,
            item.notes,
            item.eligibility,
            label
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
        });
      });
    });

    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    guides.forEach((g, idx) => {
      const id = String(g.id || `guide-${idx}`);
      records.push({
        id,
        kind: "guide",
        label: "Guide",
        title: g.tileTitle || g.title || `Guide ${idx + 1}`,
        subtitle: g.summary || "Application guide",
        image: g.image || FALLBACK_IMAGE,
        haystack: [g.tileTitle, g.title, g.summary, JSON.stringify(g.sections || [])]
          .join(" ")
          .toLowerCase()
      });
    });

    const drafts = Array.isArray(window.RESOURCE_ITEMS) ? window.RESOURCE_ITEMS : [];
    drafts.forEach((d, idx) => {
      const id = String(d.id || `draft-${idx}`);
      records.push({
        id,
        kind: "draft",
        label: "Template",
        title: d.title || `Template ${idx + 1}`,
        subtitle: d.summary || "Sample draft",
        image: FALLBACK_IMAGE,
        haystack: [d.title, d.badge, d.summary, d.content].filter(Boolean).join(" ").toLowerCase()
      });
    });

    const events = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    events.forEach((ev, idx) => {
      const id = String(ev.id || `event-${idx}`);
      records.push({
        id,
        kind: "event",
        label: ev.type || "Event",
        title: ev.title || `Event ${idx + 1}`,
        subtitle: [ev.date, ev.location].filter(Boolean).join(" • "),
        image: ev.cardImage || ev.image || FALLBACK_IMAGE,
        haystack: [ev.title, ev.type, ev.summary, ev.date, ev.location, ev.speaker]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
      });
    });

    const seen = new Set();
    return records.filter((r) => {
      const key = `${r.kind}:${r.id}`.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function scoreRecord(rec, terms) {
    let score = 0;
    const titleLower = rec.title.toLowerCase();
    for (const term of terms) {
      if (!rec.haystack.includes(term)) return -1;
      if (titleLower.startsWith(term)) score += 6;
      else if (titleLower.includes(term)) score += 3;
      else score += 1;
    }
    return score;
  }

  function renderPopup() {
    const popup = ensurePopupElement();
    const input = document.getElementById("searchInput");
    if (!popup || !input) return;

    const rawQuery = input.value.trim();
    const terms = rawQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const all = gatherSearchableRecords();

    if (!terms.length) {
      currentResults = all.filter((r) => r.kind === "opportunity").slice(0, 5);
    } else {
      currentResults = all
        .map((rec) => ({ rec, score: scoreRecord(rec, terms) }))
        .filter((entry) => entry.score >= 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_POPUP_RESULTS)
        .map((entry) => entry.rec);
    }

    activeIndex = -1;

    if (!currentResults.length) {
      popup.innerHTML = `
        <div class="search-popup-header">
          <span>No matches for "${escapeHtml(rawQuery)}"</span>
          <button type="button" class="search-popup-clear" id="popupClearBtn">Clear</button>
        </div>
        <div class="search-popup-empty">
          Try keywords like <strong>Oxford</strong>, <strong>Erasmus</strong>, <strong>climate</strong>, <strong>SOP</strong>, or <strong>webinar</strong>.
        </div>
      `;
      popup.classList.add("open");
      isOpen = true;
      popup.querySelector("#popupClearBtn")?.addEventListener("click", clearSearch);
      return;
    }

    const headerText = terms.length
      ? `Matches for "${rawQuery}" (${currentResults.length})`
      : "Featured SSD Calls";

    popup.innerHTML = `
      <div class="search-popup-header">
        <span>${escapeHtml(headerText)}</span>
        ${rawQuery ? '<button type="button" class="search-popup-clear" id="popupClearBtn">Clear</button>' : ""}
      </div>
      ${currentResults
        .map((item, i) => {
          const isGuideOrDraft = item.kind === "guide" || item.kind === "draft";
          return `
            <button type="button" class="search-popup-item" role="option" data-idx="${i}">
              <img class="search-popup-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
              <div class="search-popup-body">
                <div class="search-popup-title">${escapeHtml(item.title)}</div>
                <div class="search-popup-meta">
                  <span class="search-popup-tag ${isGuideOrDraft ? "guide" : ""}">${escapeHtml(item.label)}</span>
                  <span>${escapeHtml(item.subtitle)}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("")}
      <div class="search-popup-footer">
        <button type="button" class="search-popup-all-btn" id="popupViewAllBtn">
          ${rawQuery ? `Show all results in directory for "${escapeHtml(rawQuery)}" →` : "Browse all 39 SSD opportunities →"}
        </button>
      </div>
    `;

    popup.classList.add("open");
    isOpen = true;

    popup.querySelectorAll(".search-popup-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        selectResult(currentResults[idx]);
      });
    });

    popup.querySelector("#popupClearBtn")?.addEventListener("click", clearSearch);
    popup.querySelector("#popupViewAllBtn")?.addEventListener("click", () => {
      closePopup();
      if (typeof window.revealCategory === "function") {
        window.revealCategory("ALL");
      }
    });
  }

  function selectResult(item) {
    if (!item) return;
    closePopup();

    if (item.kind === "opportunity" && typeof window.openOpportunityModal === "function") {
      window.openOpportunityModal(item.id);
      return;
    }
    if ((item.kind === "guide" || item.kind === "draft") && typeof window.openResourceModal === "function") {
      if (typeof window.toggleDisclosure === "function") {
        window.toggleDisclosure("resourceDisclosure", true);
      }
      window.openResourceModal(item.id);
      return;
    }
    if (item.kind === "event" && typeof window.openEventModal === "function") {
      if (typeof window.toggleDisclosure === "function") {
        window.toggleDisclosure("eventsDisclosure", true);
      }
      window.openEventModal(item.id);
    }
  }

  function closePopup() {
    const popup = document.getElementById("searchPopup");
    if (popup) popup.classList.remove("open");
    activeIndex = -1;
    isOpen = false;
  }

  function clearSearch() {
    const input = document.getElementById("searchInput");
    if (input) {
      input.value = "";
      input.focus();
    }
    if (typeof window.handleSearchInput === "function") {
      window.handleSearchInput();
    }
    renderPopup();
  }

  function updateActiveHighlight(items) {
    items.forEach((el, idx) => {
      const match = idx === activeIndex;
      el.classList.toggle("is-active", match);
      if (match) el.scrollIntoView({ block: "nearest" });
    });
  }

  function initSearchPopup() {
    injectPopupStyles();
    const input = document.getElementById("searchInput");
    if (!input) return;

    ensurePopupElement();

    input.addEventListener("focus", () => {
      renderPopup();
    });

    input.addEventListener("input", () => {
      renderPopup();
    });

    input.addEventListener("keydown", (e) => {
      const popup = document.getElementById("searchPopup");
      const items = popup ? Array.from(popup.querySelectorAll(".search-popup-item")) : [];

      if (e.key === "Escape") {
        closePopup();
        return;
      }
      if (!isOpen || !items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        updateActiveHighlight(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        updateActiveHighlight(items);
      } else if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        selectResult(currentResults[activeIndex]);
      }
    });

    document.addEventListener("click", (e) => {
      const bar = document.querySelector(".hero-search-bar");
      if (bar && !bar.contains(e.target)) {
        closePopup();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearchPopup);
  } else {
    initSearchPopup();
  }

  window.openSearchPopup = renderPopup;
  window.closeSearchPopup = closePopup;
})();
