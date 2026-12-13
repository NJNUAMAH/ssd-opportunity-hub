(function () {
  "use strict";

  const FALLBACK_IMAGE = "./images/campus-uesd.jpeg";
  const MAX_POPUP_RESULTS = 10;

  let activeIndex = -1;
  let currentResults = [];
  let isOpen = false;
  let repositionRaf = null;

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
      #searchPopup.ssd-liquid-popup {
        position: fixed;
        display: none;
        flex-direction: column;
        max-height: min(460px, calc(100vh - 120px));
        overflow-y: auto;
        padding: 12px;
        border-radius: 26px;
        background:
          radial-gradient(120% 90% at 15% 0%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.32) 55%, transparent 100%),
          linear-gradient(155deg, rgba(240, 253, 244, 0.94) 0%, rgba(209, 250, 229, 0.88) 52%, rgba(254, 249, 195, 0.82) 100%);
        backdrop-filter: blur(32px) saturate(210%) contrast(1.06);
        -webkit-backdrop-filter: blur(32px) saturate(210%) contrast(1.06);
        border: 1px solid rgba(255, 255, 255, 0.88);
        box-shadow:
          0 28px 70px rgba(4, 34, 24, 0.34),
          0 8px 24px rgba(6, 78, 59, 0.16),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.92),
          inset 0 -1px 0 rgba(255, 255, 255, 0.35);
        color: #052218;
        text-align: left;
        z-index: 12700;
        isolation: isolate;
        scrollbar-width: thin;
        scrollbar-color: rgba(6, 78, 59, 0.32) transparent;
      }
      #searchPopup.ssd-liquid-popup::before {
        content: "";
        position: sticky;
        top: -12px;
        left: 0;
        right: 0;
        height: 2px;
        margin: -12px -12px 10px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.95), rgba(167, 243, 208, 0.9), transparent);
        pointer-events: none;
        z-index: 2;
      }
      #searchPopup.ssd-liquid-popup.open {
        display: flex;
        animation: ssdLiquidPopIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes ssdLiquidPopIn {
        from { opacity: 0; transform: translateY(-8px) scale(0.975); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      #searchPopup.ssd-liquid-popup .search-popup-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 4px 10px 9px;
        font-size: 0.73rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #064e3b;
        border-bottom: 1px solid rgba(6, 78, 59, 0.14);
        margin-bottom: 6px;
      }
      #searchPopup.ssd-liquid-popup .search-popup-clear {
        border: 1px solid rgba(6, 78, 59, 0.22);
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(10px);
        color: #064e3b;
        font-size: 0.72rem;
        font-weight: 700;
        padding: 3px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      #searchPopup.ssd-liquid-popup .search-popup-clear:hover {
        background: rgba(6, 78, 59, 0.9);
        color: #ffffff;
      }
      #searchPopup.ssd-liquid-popup .search-popup-item {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 9px 11px;
        border: 1px solid transparent;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.45);
        color: inherit;
        text-align: left;
        cursor: pointer;
        margin-bottom: 4px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
      }
      #searchPopup.ssd-liquid-popup .search-popup-item:hover,
      #searchPopup.ssd-liquid-popup .search-popup-item.is-active {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(209, 250, 229, 0.85));
        border-color: rgba(16, 138, 92, 0.35);
        box-shadow: 0 8px 20px rgba(6, 78, 59, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        transform: translateY(-1px);
      }
      #searchPopup.ssd-liquid-popup .search-popup-thumb {
        width: 46px;
        height: 46px;
        border-radius: 14px;
        object-fit: cover;
        object-position: center 20%;
        flex-shrink: 0;
        background: rgba(6, 78, 59, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.72);
      }
      #searchPopup.ssd-liquid-popup .search-popup-body {
        min-width: 0;
        flex: 1;
      }
      #searchPopup.ssd-liquid-popup .search-popup-title {
        font-family: 'Outfit', sans-serif;
        font-size: 0.92rem;
        font-weight: 800;
        color: #052218;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #searchPopup.ssd-liquid-popup .search-popup-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 3px;
        font-size: 0.75rem;
        color: #184334;
      }
      #searchPopup.ssd-liquid-popup .search-popup-tag {
        font-size: 0.68rem;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.78);
        border: 1px solid rgba(6, 78, 59, 0.18);
        color: #064e3b;
      }
      #searchPopup.ssd-liquid-popup .search-popup-tag.guide {
        background: rgba(254, 243, 199, 0.9);
        border-color: rgba(217, 119, 6, 0.28);
        color: #92400e;
      }
      #searchPopup.ssd-liquid-popup .search-popup-footer {
        margin-top: 6px;
        padding: 8px 4px 2px;
        border-top: 1px solid rgba(6, 78, 59, 0.14);
      }
      #searchPopup.ssd-liquid-popup .search-popup-all-btn {
        width: 100%;
        padding: 10px 14px;
        border: 1px solid rgba(255, 255, 255, 0.55);
        border-radius: 15px;
        background: linear-gradient(135deg, rgba(11, 110, 67, 0.92), rgba(6, 78, 59, 0.96));
        box-shadow: 0 8px 20px rgba(6, 78, 59, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.45);
        color: #ffffff;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
      }
      #searchPopup.ssd-liquid-popup .search-popup-empty {
        padding: 18px 14px;
        text-align: center;
        font-size: 0.85rem;
        color: #184334;
      }
    `;
    document.head.appendChild(style);
  }

  function ensurePopupElement() {
    let popup = document.getElementById("searchPopup");
    if (!popup) {
      popup = document.createElement("div");
      popup.id = "searchPopup";
      popup.setAttribute("role", "listbox");
      popup.setAttribute("aria-label", "Search suggestions");
    }
    popup.className = "search-popup ssd-liquid-popup";
    if (popup.parentElement !== document.body) {
      document.body.appendChild(popup);
    }
    return popup;
  }

  function positionPopup() {
    const popup = document.getElementById("searchPopup");
    const bar = document.querySelector(".hero-search-bar");
    if (!popup || !bar || !isOpen) return;
    const rect = bar.getBoundingClientRect();
    const gap = 10;
    const viewportW = window.innerWidth;
    const margin = 12;
    const width = Math.min(rect.width, viewportW - margin * 2);
    const left = Math.max(margin, Math.min(rect.left, viewportW - width - margin));
    const top = rect.bottom + gap;

    popup.style.width = `${Math.round(width)}px`;
    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
  }

  function scheduleReposition() {
    if (!isOpen) return;
    if (repositionRaf) cancelAnimationFrame(repositionRaf);
    repositionRaf = requestAnimationFrame(() => {
      positionPopup();
      repositionRaf = null;
    });
  }

  function collectArrayFromGlobals() {
    const knownKeys = [
      ["SCHOLARSHIP_ITEMS", "opportunity", "Scholarship"],
      ["COMPETITION_ITEMS", "opportunity", "Competitions"],
      ["COMPETITIONS_ITEMS", "opportunity", "Competitions"],
      ["CONFERENCE_ITEMS", "opportunity", "Conferences and Workshops"],
      ["ALL_OPPORTUNITIES", "opportunity", "Opportunity"],
      ["OPPORTUNITIES_DATA", "opportunity", "Opportunity"],
      ["SCHOLARSHIPS_DATA", "opportunity", "Scholarship"],
      ["FELLOWSHIPS_DATA", "opportunity", "Fellowship"],
      ["GRANTS_DATA", "opportunity", "Grant"],
      ["COMPETITIONS_DATA", "opportunity", "Competition"],
      ["CONFERENCES_DATA", "opportunity", "Conference"],
      ["WORKSHOPS_DATA", "opportunity", "Workshop"]
    ];

    const out = [];
    const seenArrays = new Set();

    knownKeys.forEach(([key, kind, label]) => {
      const val = window[key];
      if (Array.isArray(val) && !seenArrays.has(val)) {
        seenArrays.add(val);
        out.push({ arr: val, kind, label });
      }
    });

    Object.keys(window).forEach((key) => {
      if (
        /^(SCHOLARSHIPS|COMPETITIONS|CONFERENCES|OPPORTUNITIES|FELLOWSHIPS|GRANTS|INTERNSHIPS).*(DATA|ITEMS)$/i.test(key) ||
        /^ALL_OPPORTUNITIES/i.test(key)
      ) {
        const val = window[key];
        if (Array.isArray(val) && !seenArrays.has(val)) {
          seenArrays.add(val);
          out.push({ arr: val, kind: "opportunity", label: key.replace(/_(DATA|ITEMS)$/i, "") });
        }
      }
    });

    return out;
  }

  function gatherSearchableRecords() {
    const records = [];
    const seen = new Set();

    function addRecord(rec) {
      if (!rec || !rec.title) return;
      const key = `${rec.kind}:${rec.id}::${rec.title}`.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      records.push(rec);
    }

    collectArrayFromGlobals().forEach(({ arr, kind, label }) => {
      arr.forEach((item, idx) => {
        if (!item || typeof item !== "object") return;
        const id = String(item.id || item.slug || `${label}-${idx}`);
        const title = item.title || item.name || item.program || "Untitled Opportunity";
        addRecord({
          id,
          kind,
          label: item.category || item.type || label,
          title,
          rawItem: item,
          subtitle: [
            item.country || item.region || item.location || item.host,
            item.deadline || item.dueDate
          ]
            .filter(Boolean)
            .join(" • "),
          image: item.image || item.img || item.thumbnail || FALLBACK_IMAGE,
          haystack: JSON.stringify(item).toLowerCase()
        });
      });
    });

    document.querySelectorAll("#oppGrid [data-opp-id], #oppGrid [data-opp-title], #oppGrid .opp-card").forEach((card, idx) => {
      const id = card.getAttribute("data-opp-id") || `dom-opp-${idx}`;
      const title =
        card.getAttribute("data-opp-title") ||
        card.querySelector("h3, h4, .opp-title, .card-title")?.textContent?.trim() ||
        "";
      if (!title) return;
      const img = card.querySelector("img")?.getAttribute("src") || FALLBACK_IMAGE;
      const text = (card.textContent || "").trim();
      addRecord({
        id,
        kind: "opportunity",
        label: card.getAttribute("data-category") || "Opportunity",
        title,
        subtitle: text.slice(0, 90),
        image: img,
        haystack: text.toLowerCase()
      });
    });

    const guides = Array.isArray(window.GUIDE_ITEMS) ? window.GUIDE_ITEMS : [];
    guides.forEach((g, idx) => {
      addRecord({
        id: String(g.id || `guide-${idx}`),
        kind: "guide",
        label: "Guide",
        title: g.tileTitle || g.title || `Guide ${idx + 1}`,
        subtitle: g.summary || "Application guide",
        image: g.image || FALLBACK_IMAGE,
        haystack: JSON.stringify(g).toLowerCase()
      });
    });

    const drafts = Array.isArray(window.RESOURCE_ITEMS) ? window.RESOURCE_ITEMS : [];
    drafts.forEach((d, idx) => {
      addRecord({
        id: String(d.id || `draft-${idx}`),
        kind: "draft",
        label: "Template",
        title: d.title || `Template ${idx + 1}`,
        subtitle: d.summary || "Sample draft",
        image: FALLBACK_IMAGE,
        haystack: JSON.stringify(d).toLowerCase()
      });
    });

    const events = Array.isArray(window.EVENTS_DATA) ? window.EVENTS_DATA : [];
    events.forEach((ev, idx) => {
      addRecord({
        id: String(ev.id || `event-${idx}`),
        kind: "event",
        label: ev.type || "Event",
        title: ev.title || `Event ${idx + 1}`,
        subtitle: [ev.date, ev.location].filter(Boolean).join(" • "),
        image: ev.cardImage || ev.image || FALLBACK_IMAGE,
        haystack: JSON.stringify(ev).toLowerCase()
      });
    });

    return records;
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
    const oppCount = all.filter((r) => r.kind === "opportunity").length;

    if (!terms.length) {
      currentResults = all.filter((r) => r.kind === "opportunity").slice(0, 6);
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
          <span>No matches for "${escapeHtml(rawQuery)}" (${oppCount} indexed)</span>
          <button type="button" class="search-popup-clear" id="popupClearBtn">Clear</button>
        </div>
        <div class="search-popup-empty">
          Try keywords like <strong>Oxford</strong>, <strong>Erasmus</strong>, <strong>climate</strong>, <strong>SOP</strong>, or <strong>webinar</strong>.
        </div>
      `;
      popup.classList.add("open");
      isOpen = true;
      positionPopup();
      popup.querySelector("#popupClearBtn")?.addEventListener("click", clearSearch);
      return;
    }

    const headerText = terms.length
      ? `Matches for "${rawQuery}" (${currentResults.length})`
      : `Featured Calls (${oppCount} indexed)`;

    popup.innerHTML = `
      <div class="search-popup-header">
        <span>${escapeHtml(headerText)}</span>
        ${rawQuery ? '<button type="button" class="search-popup-clear" id="popupClearBtn">Clear</button>' : ""}
      </div>
      ${currentResults
        .map((item, i) => {
          const isGuideOrDraft = item.kind === "guide" || item.kind === "draft";
          return `
            <button type="button" class="search-popup-item" role="option" data-idx="${i}" data-opp-title="${escapeHtml(item.title)}">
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
          ${rawQuery ? `Open full directory for "${escapeHtml(rawQuery)}" →` : `Browse all ${oppCount} SSD opportunities →`}
        </button>
      </div>
    `;

    popup.classList.add("open");
    isOpen = true;
    positionPopup();

    popup.querySelectorAll(".search-popup-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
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

    if (item.kind === "opportunity") {
      if (typeof window.openDetailModal === "function") {
        window.openDetailModal(item.title || item.rawItem || item.id);
        return;
      }
      if (typeof window.openOpportunityModal === "function") {
        window.openOpportunityModal(item.id);
        return;
      }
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

    input.removeAttribute("oninput");
    ensurePopupElement();

    input.addEventListener("focus", renderPopup);
    input.addEventListener("input", renderPopup);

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

    window.addEventListener("resize", scheduleReposition, { passive: true });
    window.addEventListener("scroll", scheduleReposition, { passive: true });

    document.addEventListener("click", (e) => {
      const bar = document.querySelector(".hero-search-bar");
      const popup = document.getElementById("searchPopup");
      const insideBar = bar && bar.contains(e.target);
      const insidePopup = popup && popup.contains(e.target);
      if (!insideBar && !insidePopup) {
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
