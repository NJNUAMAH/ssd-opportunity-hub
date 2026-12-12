(() => {
  const HUB_EMAIL = "njnuamah@jm.uesd.edu.gh";
  const INTRO_MESSAGE = "Welcome! I’m <strong>Monarch</strong>, your guide to the SSD Opportunity Hub. I can help you navigate the site to quickly find scholarships, conferences, competitions, mentorship clinics, deadlines, winning application strategies, and any other information about SSD and UESD. Where should we start?";
  const MONARCH_IDENTITY_MESSAGE = "I am <strong>Monarch</strong>, the assistant for the School of Sustainable Development (SSD) Opportunity Hub at the University of Environment and Sustainable Development (UESD) (Somanya, Yilo Krobo Municipality, Eastern Region, Ghana), created by <strong>Nicholas Junior Nuamah</strong>, an alumnus of the School of Sustainable Development (SSD), under the leadership of <strong>Prof. Anthony Amoah</strong>.";
  const KNOWN_NAMES = [
    "Monarch", "Nicholas Junior Nuamah", "Nicholas Nuamah",
    "Prof. Anthony Amoah", "Anthony Amoah", "Prof. Sam Quarcoo Dotse", "Prof. Michael Tuffour"
  ];
  const chatHistory = [];

  function boldNamesInHtml(html) {
    if (!html) return "";
    const parts = html.split(/(<strong\b[^>]*>[\s\S]*?<\/strong>|<[^>]+>)/gi);
    const escapedNames = KNOWN_NAMES.slice().sort((a, b) => b.length - a.length)
      .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
    const nameRegex = new RegExp(`(?<![\\w@./-])(${escapedNames.join("|")})(?![\\w@./-])`, "g");
    return parts.map(part => {
      if (!part || /^<strong\b[^>]*>[\s\S]*?<\/strong>$/i.test(part) || /^<[^>]+>$/.test(part)) return part;
      return part.replace(nameRegex, match => `<strong>${match}</strong>`);
    }).join("");
  }

  function getDirectoryItems() {
    if (Array.isArray(window.DIRECTORY_ITEMS) && window.DIRECTORY_ITEMS.length) {
      return window.DIRECTORY_ITEMS;
    }
    return [
      ...(Array.isArray(window.SCHOLARSHIP_ITEMS) ? window.SCHOLARSHIP_ITEMS : []),
      ...(Array.isArray(window.COMPETITION_ITEMS) ? window.COMPETITION_ITEMS : []),
      ...(Array.isArray(window.CONFERENCE_ITEMS) ? window.CONFERENCE_ITEMS : [])
    ];
  }

  function getOpportunities() {
    return getDirectoryItems().map(d => {
      const countryStr = typeof d.country === "string" ? d.country : (d.region || "Global");
      return {
        id: d.id,
        title: d.title,
        type: d.category === "Scholarship" ? "scholarship" : d.category === "Competitions" ? "competition" : "conference",
        levelLabel: d.level || "All Levels",
        deadlineText: d.deadline || "Check official portal",
        hostedCountries: countryStr.split(/[,/()]+/).map(s => s.trim()).filter(Boolean),
        focusSummary: d.description || "",
        url: d.officialLink || d.url || d.link || "#"
      };
    });
  }

  function normalizeQuery(raw) {
    return (raw || "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  function openOpportunityModalById(id) {
    const cleanId = decodeURIComponent(id || "");
    const item = getDirectoryItems().find(entry => entry.id === cleanId);

    if (!item) {
      console.warn("[Monarch] Opportunity not found:", cleanId);
      return;
    }

    if (typeof window.openOpportunityModal === "function") {
      window.openOpportunityModal(item);
    } else if (typeof window.openModal === "function") {
      window.openModal(item);
    } else {
      console.warn("[Monarch] Modal opener not ready on window.");
      return;
    }

    const modal = document.getElementById("detailModal");
    const panel = document.getElementById("chatPanel");
    if (modal && panel) {
      const panelZ = parseInt(getComputedStyle(panel).zIndex, 10) || 999;
      const modalZ = parseInt(getComputedStyle(modal).zIndex, 10) || 0;
      if (modalZ <= panelZ) {
        modal.style.zIndex = String(panelZ + 50);
      }
    }
  }

  function formatOpportunityList(items, heading, extraNote = "") {
    if (!items.length) return "No opportunities matched that exact filter.";
    const lis = items.map(o => {
      const officialAnchor = o.url.startsWith("#")
        ? `<a onclick="toggleDisclosure('resourceDisclosure', true)">Open Guide</a>`
        : `<a href="${o.url}" target="_blank" rel="noopener noreferrer">Official Portal ↗</a>`;
      return `<li><a onclick="openOpportunityModalById('${o.id}')">${o.title}</a> <span>(${o.levelLabel} | ${o.hostedCountries[0] || "Global"})</span> — ${officialAnchor}<br><strong>Deadline:</strong> ${o.deadlineText} <span class="dl-badge dl-open">Active / Verify Date</span></li>`;
    }).join("");
    return `<div><strong>${heading}</strong><ul>${lis}</ul>${extraNote ? `<div style="margin-top:6px;">${extraNote}</div>` : ""}</div>`;
  }

  function generateLocalReply(rawQuestion) {
    const opportunities = getOpportunities();
    const norm = normalizeQuery(rawQuestion);
    if (!norm) return "Please type a question about scholarships, competitions, conferences, deadlines, SSD departments, or application templates.";
    if (/^(hi|hello|hey|good\s+(morning|afternoon|evening))/.test(norm)) return INTRO_MESSAGE;
    if (/\b(who\s+are\s+you|who\s+is\s+monarch|nicholas|nuamah|about\s+monarch)\b/.test(norm)) return MONARCH_IDENTITY_MESSAGE;
    if (/\b(about|mission|clinic|clinics|speaker|mentor|mentorship|contact|email)\b/.test(norm)) {
      return `<strong>SSD Opportunity Hub (UESD, Somanya, Ghana):</strong> Created under the leadership of <strong>Prof. Anthony Amoah</strong> to curate verified <strong>Scholarships &amp; Fellowships (21)</strong>, <strong>Competitions &amp; Hackathons (8)</strong>, <strong>Conferences &amp; Workshops (10)</strong>, and <strong>Mentorship Clinics</strong>. Contact: <a href="mailto:${HUB_EMAIL}">${HUB_EMAIL}</a> or <a onclick="toggleDisclosure('aboutDisclosure', true)">open About the Hub</a>.`;
    }
    if (/\b(group|by\s+country|countries)\b/.test(norm)) {
      const map = new Map();
      opportunities.forEach(o => {
        const c = o.hostedCountries[0] || "Global";
        if (!map.has(c)) map.set(c, []);
        map.get(c).push(o);
      });
      const rows = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([c, list]) =>
        `<li><strong>${c} (${list.length}):</strong> ${list.map(x => `<a onclick="openOpportunityModalById('${x.id}')">${x.title}</a>`).join("; ")}</li>`
      ).join("");
      return `<div><strong>Opportunities Grouped by Host Country / Region:</strong><ul>${rows}</ul></div>`;
    }
    if (/\b(draft|template|templates|guide|guides|resource|cv|proposal|statement|motivation|recommendation|interview)\b/.test(norm)) {
      return `Open our built-in <a onclick="toggleDisclosure('resourceDisclosure', true)">Resource Center</a> or click any template below to read and copy it immediately:
      <ul>
        <li><a onclick="openResourceModal('res-scholarship-draft')">Scholarship Application Draft</a></li>
        <li><a onclick="openResourceModal('res-proposal-draft')">Short Research Proposal &amp; Personal Statement Draft</a></li>
        <li><a onclick="openResourceModal('res-cv-draft')">Drafted Academic CV</a></li>
        <li><a onclick="openResourceModal('res-email-draft')">Drafted Email for Submitting an Application / Contacting Supervisors</a></li>
        <li><a onclick="openResourceModal('res-guides-bundle')">Scholarships, Fellowships, Statements &amp; Research Proposals Guide</a></li>
        <li><a onclick="openResourceModal('res-career-bundle')">CVs, Recommendation Letters, Interviews &amp; Conferences Guide</a></li>
      </ul>`;
    }
    if (/\b(deadline|deadlines)\b/.test(norm)) {
      return formatOpportunityList(opportunities, `All ${opportunities.length} Verified Opportunities & Deadlines:`, "Always verify exact closing times on each official portal.");
    }
    if (/\b(competition|competitions|challenge|hult|earth\s+prize|mit|cleantech|fao|prme|st\s+gallen)\b/.test(norm)) {
      const comps = opportunities.filter(o => o.type === "competition");
      return formatOpportunityList(comps, `All ${comps.length} Competitions & Student Challenges:`);
    }
    if (/\b(conference|conferences|workshop|workshops|summer\s+school|symposium|ecosoc|stockholm|wascal|cambridge|icfa|iphc|vienna|zurich)\b/.test(norm)) {
      const confs = opportunities.filter(o => o.type === "conference");
      return formatOpportunityList(confs, `All ${confs.length} Conferences, Summer Schools & Workshops:`);
    }
    if (/\b(scholarship|scholarships|fellowship|phd|master|masters|erasmus|oxford|cambridge|kaust|commonwealth|swedish|vlir|sydney|anso|wach)\b/.test(norm)) {
      const schols = opportunities.filter(o => o.type === "scholarship");
      return formatOpportunityList(schols, `All ${schols.length} Scholarships & Fellowships:`);
    }
    const keywordMatches = opportunities.filter(o =>
      o.title.toLowerCase().includes(norm) ||
      o.focusSummary.toLowerCase().includes(norm) ||
      o.hostedCountries.some(c => c.toLowerCase().includes(norm))
    );
    if (keywordMatches.length) {
      return formatOpportunityList(keywordMatches, `Matching Opportunities (${keywordMatches.length}):`);
    }
    return `I can help you browse all <strong>39 verified calls</strong> (<strong>21 Scholarships</strong>, <strong>8 Competitions</strong>, <strong>10 Conferences &amp; Workshops</strong>), check <strong>deadlines</strong>, group calls <strong>by country</strong>, or open the <a onclick="toggleDisclosure('resourceDisclosure', true)">Resource Center</a> guides and templates.`;
  }

  const chatPanel = document.getElementById("chatPanel");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");

  function openPanel() {
    if (!chatMessages.children.length) initGreeting();
    chatPanel.classList.add("open");
    setTimeout(() => chatInput?.focus(), 60);
  }
  function closePanel() { chatPanel.classList.remove("open"); }

  function appendMessage(html, sender = "bot") {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.innerHTML = sender === "bot" ? boldNamesInHtml(html) : html;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
  }

  function initGreeting() {
    chatHistory.length = 0;
    chatMessages.innerHTML = "";
    appendMessage(INTRO_MESSAGE, "bot");
  }

  function handleUserQuery(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    openPanel();
    const safeText = trimmed.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    appendMessage(safeText, "user");
    chatHistory.push({ role: "user", text: trimmed });
    if (chatInput) chatInput.value = "";
    sendBtn?.classList.remove("ready");

    const finalReply = generateLocalReply(trimmed);
    appendMessage(finalReply, "bot");
    chatHistory.push({ role: "assistant", text: finalReply });
  }

  window.openMonarchPanel = openPanel;
  window.handleMonarchQuery = handleUserQuery;
  window.openOpportunityModalById = openOpportunityModalById;

  chatInput?.addEventListener("input", () => sendBtn?.classList.toggle("ready", chatInput.value.trim().length > 0));
  chatForm?.addEventListener("submit", e => { e.preventDefault(); handleUserQuery(chatInput?.value || ""); });
  document.getElementById("toggleBubbleBtn")?.addEventListener("click", () => {
    if (!chatMessages.children.length) initGreeting();
    const willOpen = !chatPanel.classList.contains("open");
    chatPanel.classList.toggle("open", willOpen);
    if (willOpen) setTimeout(() => chatInput?.focus(), 60);
  });
  document.getElementById("closePanelBtn")?.addEventListener("click", closePanel);
  document.getElementById("resetChatBtn")?.addEventListener("click", initGreeting);
  document.querySelectorAll(".chip-btn").forEach(btn => {
    btn.addEventListener("click", () => handleUserQuery(btn.getAttribute("data-q")));
  });

  initGreeting();
})();
