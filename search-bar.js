(function () {
  function initIsolatedSearchBar() {
    const bar = document.getElementById("heroSearchBar");
    const input = document.getElementById("heroSearchInput");
    const clearBtn = document.getElementById("heroSearchClearBtn");
    const countPill = document.getElementById("heroSearchCountPill");
    const searchBtn = document.getElementById("heroSearchBtn");
    if (!bar || !input) return;

    let popover = document.getElementById("heroSearchPopover");
    if (!popover) {
      popover = document.createElement("div");
      popover.id = "heroSearchPopover";
      popover.className = "hero-search-popover";
      popover.setAttribute("role", "listbox");
      bar.appendChild(popover);
    }

    let activeIndex = -1;

    function getDataset() {
      if (Array.isArray(window.OPPORTUNITIES) && window.OPPORTUNITIES.length) return window.OPPORTUNITIES;
      const merged = [];
      ["SCHOLARSHIPS", "COMPETITIONS", "CONFERENCES"].forEach(key => {
        if (Array.isArray(window[key])) merged.push(...window[key]);
      });
      return merged;
    }

    function esc(s) {
      return String(s || "").replace(/[&<>"']/g, m => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[m]));
    }

    function highlight(text, q) {
      const safe = esc(text);
      if (!q) return safe;
      const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
      return safe.replace(re, "<mark>$1</mark>");
    }

    function findMatches(raw) {
      const q = raw.trim().toLowerCase();
      if (!q) return [];
      const terms = q.split(/\s+/).filter(Boolean);
      return getDataset().filter(item => {
        const blob = `${item.title || ""} ${item.school || ""} ${item.location || ""} ${item.funding || ""} ${item.summary || ""} ${item.category || ""} ${item.deadline || ""}`.toLowerCase();
        return terms.every(t => blob.includes(t));
      });
    }

    function hidePopover() {
      popover.classList.remove("open");
      bar.classList.remove("has-popover");
      activeIndex = -1;
    }

    function renderPopover() {
      const q = input.value.trim();
      const matches = findMatches(q);
      if (clearBtn) clearBtn.classList.toggle("visible", q.length > 0);
      if (countPill) {
        countPill.textContent = `${matches.length} found`;
        countPill.classList.toggle("visible", q.length > 0);
      }
      if (!q) { hidePopover(); return; }

      activeIndex = -1;
      popover.innerHTML = matches.length
        ? `<div class="search-pop-header"><span>${matches.length} match(es) for "${esc(q)}"</span><button type="button" class="search-pop-reset-cat" data-action="clear">Clear</button></div>
           <div class="search-pop-list">${matches.map((item, i) => `
             <button type="button" class="search-pop-item" data-id="${esc(item.id)}" data-idx="${i}">
               <div>
                 <div class="search-pop-item-title">${highlight(item.title, q)}</div>
                 <div class="search-pop-item-meta">${esc(item.location || "")}${item.deadline ? " • " + esc(item.deadline) : ""}</div>
               </div>
               <span class="search-pop-open-tag">Details →</span>
             </button>`).join("")}</div>`
        : `<div class="search-pop-header"><span>0 matches for "${esc(q)}"</span><button type="button" class="search-pop-reset-cat" data-action="clear">Clear</button></div>
           <div class="search-pop-empty">No verified listing matched <strong>${esc(q)}</strong>.</div>`;

      popover.querySelectorAll(".search-pop-item").forEach(btn => {
        btn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();
          const id = btn.getAttribute("data-id");
          hidePopover();
          if (typeof window.openOpportunityModal === "function") window.openOpportunityModal(id);
        });
      });

      const resetBtn = popover.querySelector('[data-action="clear"]');
      if (resetBtn) {
        resetBtn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();
          input.value = "";
          renderPopover();
          input.focus();
        });
      }

      popover.classList.add("open");
      bar.classList.add("has-popover");
    }

    input.addEventListener("input", renderPopover, true);
    input.addEventListener("keyup", renderPopover, true);
    input.addEventListener("focus", () => { if (input.value.trim()) renderPopover(); }, true);
    input.addEventListener("keydown", e => {
      const items = Array.from(popover.querySelectorAll(".search-pop-item"));
      if (e.key === "Escape") { hidePopover(); return; }
      if (!items.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); activeIndex = (activeIndex + 1) % items.length; }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIndex = (activeIndex - 1 + items.length) % items.length; }
      else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); items[activeIndex >= 0 ? activeIndex : 0].click(); return; }
      else return;
      items.forEach((el, idx) => el.classList.toggle("highlighted", idx === activeIndex));
      items[activeIndex].scrollIntoView({ block: "nearest" });
    }, true);

    if (searchBtn) {
      searchBtn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const matches = findMatches(input.value);
        if (matches.length === 1 && typeof window.openOpportunityModal === "function") {
          hidePopover();
          window.openOpportunityModal(matches[0].id);
        } else {
          renderPopover();
        }
      }, true);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        input.value = "";
        renderPopover();
        input.focus();
      }, true);
    }

    document.addEventListener("click", e => { if (!bar.contains(e.target)) hidePopover(); });
    if (input.value.trim()) renderPopover();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIsolatedSearchBar);
  } else {
    initIsolatedSearchBar();
  }
})();
