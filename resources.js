<!DOCTYPE html>
<html lang="en" style="color-scheme: light only;">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Resource Center — SSD Opportunity Hub (UESD)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --ink: #07241a;
      --muted: #29493d;
      --uesd-forest: #064e3b;
      --uesd-green: #0b6e43;
      --uesd-leaf: #16a34a;
      --uesd-mint: #dcfce7;
      --uesd-gold: #d97706;
      --uesd-gold-bright: #fbbf24;
      --surface: #edf7f2;
      --glass-bg: rgba(255, 255, 255, 0.72);
      --glass-bg-strong: rgba(255, 255, 255, 0.88);
      --radius-lg: 22px;
      --radius-md: 16px;
      --shadow-card: 0 14px 34px rgba(6, 78, 59, 0.10);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      color: var(--ink);
      background:
        radial-gradient(circle at 12% 10%, rgba(22, 163, 74, 0.16), transparent 42%),
        radial-gradient(circle at 88% 18%, rgba(251, 191, 36, 0.16), transparent 40%),
        linear-gradient(180deg, #f4fbf7 0%, var(--surface) 100%);
      min-height: 100vh;
    }
    .wrap {
      max-width: 1180px;
      margin: 0 auto;
      padding: 36px 20px 72px;
    }
    .rc-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 24px;
    }
    .rc-kicker {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--uesd-green);
      margin-bottom: 6px;
    }
    h1, h2, h3 {
      font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
      margin: 0;
      color: var(--uesd-forest);
    }
    h1 { font-size: clamp(1.75rem, 3vw, 2.35rem); font-weight: 800; }
    .rc-sub { color: var(--muted); font-size: 0.98rem; margin-top: 6px; max-width: 68ch; }
    .rc-search {
      width: min(360px, 100%);
      padding: 11px 16px;
      border-radius: 999px;
      border: 1px solid rgba(11, 110, 67, 0.24);
      background: var(--glass-bg-strong);
      backdrop-filter: blur(12px);
      font: inherit;
      color: var(--ink);
    }
    .section-label {
      font-size: 1.15rem;
      font-weight: 700;
      margin: 26px 0 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 999px;
      background: var(--glass-bg-strong);
      border: 1px solid rgba(11, 110, 67, 0.16);
      color: var(--uesd-forest);
    }
    .guides-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 18px;
    }
    .guide-card {
      background: var(--glass-bg);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(11, 110, 67, 0.16);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-card);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .guide-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 20px 44px rgba(6, 78, 59, 0.16);
    }
    .guide-banner {
      padding: 16px 18px 14px;
      background: linear-gradient(135deg, rgba(6, 78, 59, 0.95), rgba(11, 110, 67, 0.88));
      color: #fff;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .guide-banner h3 { color: #fff; font-size: 1.08rem; font-weight: 700; }
    .guide-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(251, 191, 36, 0.22);
      color: var(--uesd-gold-bright);
      white-space: nowrap;
    }
    .guide-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
    .guide-summary { margin: 0; font-size: 0.92rem; color: var(--muted); line-height: 1.5; }
    .guide-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .pill {
      font-size: 11.5px;
      font-weight: 600;
      padding: 4px 9px;
      border-radius: 999px;
      background: var(--uesd-mint);
      color: var(--uesd-forest);
    }
    .guide-actions {
      margin-top: auto;
      display: flex;
      gap: 10px;
      padding-top: 8px;
    }
    .btn {
      appearance: none;
      border: 0;
      border-radius: 12px;
      padding: 10px 14px;
      font: 700 0.88rem/1 "Plus Jakarta Sans", sans-serif;
      cursor: pointer;
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--uesd-forest), var(--uesd-leaf));
      color: #fff;
      flex: 1;
    }
    .btn-ghost {
      background: rgba(6, 78, 59, 0.08);
      color: var(--uesd-forest);
    }
    .drafts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
    }
    .draft-card {
      background: var(--glass-bg-strong);
      border: 1px solid rgba(11, 110, 67, 0.16);
      border-radius: var(--radius-md);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(7, 36, 26, 0.56);
      backdrop-filter: blur(6px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      z-index: 999;
    }
    .modal-backdrop.open { display: flex; }
    .modal-panel {
      width: min(860px, 100%);
      max-height: 88vh;
      overflow: auto;
      background: #fff;
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.28);
    }
    .modal-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      border-bottom: 1px solid rgba(6, 78, 59, 0.12);
      padding-bottom: 14px;
      margin-bottom: 16px;
    }
    .modal-sec { margin-bottom: 18px; }
    .modal-sec h4 {
      margin: 0 0 10px;
      font-family: "Outfit", sans-serif;
      color: var(--uesd-forest);
      font-size: 1.04rem;
      text-align: center;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--uesd-mint);
      border-left: 4px solid var(--uesd-gold);
    }
    .modal-sec p {
      margin: 0 0 10px;
      font-size: 0.94rem;
      line-height: 1.6;
      color: var(--ink);
    }
    .modal-sec p:last-child { margin-bottom: 0; }
    .draft-pre {
      white-space: pre-wrap;
      background: #f4fbf7;
      border: 1px solid rgba(6, 78, 59, 0.16);
      border-radius: 12px;
      padding: 14px;
      font-size: 0.88rem;
      line-height: 1.55;
      color: var(--ink);
    }
  </style>
</head>
<body>
  <main class="wrap" id="resourceDisclosure">
    <div class="rc-header">
      <div>
        <div class="rc-kicker">UESD School of Sustainable Development · Resource Center</div>
        <h1>Application Guides &amp; Templates</h1>
        <p class="rc-sub">All 9 guides formatted to match the exact structure, subtitles, and bold emphasis of the UESD/SSD Application and Opportunity Guide.</p>
      </div>
      <input id="guideSearch" class="rc-search" type="search" placeholder="Filter guides (e.g., CV, proposal, interview)..." aria-label="Filter guides" />
    </div>

    <h2 class="section-label">Application Guides (9)</h2>
    <div id="guidesGrid" class="guides-grid"></div>

    <h2 class="section-label">Sample Drafts &amp; Templates (4)</h2>
    <div id="resourceGrid" class="drafts-grid"></div>
  </main>

  <div id="resourceModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="rTitle">
    <div class="modal-panel">
      <div class="modal-top">
        <div>
          <span id="rBadge" class="pill"></span>
          <h3 id="rTitle" style="margin-top:6px;"></h3>
          <p id="rSummary" class="guide-summary" style="margin-top:4px;"></p>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="copyModalBtn" class="btn btn-ghost" type="button">Copy</button>
          <button id="closeModalBtn" class="btn btn-primary" type="button">Close</button>
        </div>
      </div>
      <div id="rContent"></div>
    </div>
  </div>

  <script>
  (function () {
    "use strict";

    function escapeHtml(text) {
      return String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function formatDocLine(line) {
      const escaped = escapeHtml(line);
      const colonIdx = escaped.indexOf(":");
      if (colonIdx > 0 && colonIdx < 95) {
        const prefix = escaped.slice(0, colonIdx);
        const rest = escaped.slice(colonIdx);
        if (/^(?:\d+\.\s*)?[A-Za-z][A-Za-z0-9\s/&()'-]{1,85}$/.test(prefix.trim())) {
          return `<strong>${prefix}</strong>${rest}`;
        }
      }
      const askMatch = escaped.match(/^(A strong eligibility check asks|A quick alignment test|Before sending your CV|The strongest motivation letters are specific, evidenced and forward-looking)(\s*:?\s*)(.*)$/);
      if (askMatch) {
        return `<strong>${askMatch[1]}${askMatch[2]}</strong>${askMatch[3]}`;
      }
      return escaped;
    }

    const GUIDE_ITEMS = [
      {
        id: "guide-understanding-scholarships",
        tileTitle: "Understanding Scholarships",
        title: "UNDERSTANDING SCHOLARSHIPS",
        badge: "Application Guide",
        image: "./images/understanding-scholarships.jpeg",
        summary: "Types, funding realities, search strategy, eligibility checks, and UESD/SSD fit.",
        sections: [
          {
            heading: "What is a scholarship?",
            items: [
              "A scholarship is financial support awarded to a student or researcher to help meet the cost of education or academic development. Awards may recognise academic performance, financial need, leadership, research potential, professional achievement, community contribution or a combination of criteria. Some scholarships support a full degree; others fund a short course, research visit, exchange, conference or specialised training.",
              "For UESD students, scholarships can create pathways from undergraduate study into postgraduate education, research training and professional development. A student studying Sustainable Development may explore opportunities in climate adaptation, development policy, environmental governance or sustainable livelihoods. A Water Resources or WASH student may investigate water security, sanitation, hydrology or public health. Energy Sustainability and Energy and Resource Economics students may find pathways in renewable energy, energy access, resource economics and the just energy transition. Aquaculture students may connect their interests to aquatic food systems, blue economy, fisheries and sustainable production. Environmental Economics and Policy students may explore environmental valuation, climate finance and evidence-based policy."
            ]
          },
          {
            heading: "Types of scholarships",
            items: [
              "1. Fully Funded Scholarships: These awards cover all or most major costs associated with a programme, such as full tuition fees or waivers, monthly stipends, accommodation support, health insurance, international travel, fieldwork/book allowances, or visa and settling-in grants. “Fully funded” does not automatically mean every expense is covered: verify whether stipends match local living costs, whether flights are upfront or reimbursed, and whether visa, insurance, family or fieldwork expenses are included.",
              "2. Partially Funded Scholarships: These awards cover selected costs, such as tuition, accommodation, travel or a fixed contribution towards total expenses. Calculate the remaining gap in the relevant currency before accepting an offer, and do not assume part-time work can cover deficits where visa rules restrict employment.",
              "3. Tuition-Free Scholarships: These programmes waive tuition fees but may not provide a stipend, accommodation, insurance or travel support. A tuition-free degree can still be expensive if living costs are not covered; prepare a realistic budget for the full period of study.",
              "4. Government-Funded Scholarships: Offered or supported by national governments for international cooperation and human-resource development; check country eligibility, priority fields, return-service rules, language tests and nomination procedures.",
              "5. University-Funded Scholarships: Provided by universities to attract talented students and researchers; confirm whether scholarship consideration is automatic with admission or requires a separate application and whether admission and funding decisions are made together or separately.",
              "6. Research Scholarships and Assistantships: Support students undertaking research, sometimes pairing tuition waivers with stipends in return for defined teaching or research duties. Read the role description carefully so workload remains compatible with academic progress."
            ]
          },
          {
            heading: "Common scholarship levels",
            items: [
              "Undergraduate scholarships: support students pursuing bachelor's degrees, whether already enrolled at UESD or entering.",
              "Master's scholarships: support applicants pursuing postgraduate qualifications; check whether the award accepts your bachelor's discipline or requires prerequisite courses.",
              "PhD scholarships: support doctoral research and advanced academic training where research fit, methodological preparation and supervisor alignment matter.",
              "Postdoctoral fellowships: support researchers who have completed a PhD.",
              "Exchange and mobility scholarships: fund shorter periods of study, research, training or academic exchange at another institution."
            ]
          },
          {
            heading: "How to find a suitable scholarship",
            items: [
              "Identify your next step: undergraduate mobility, a taught Master's, a research Master's, a PhD, a short course, an internship or a conference.",
              "Choose a focused academic direction: climate adaptation, sustainable development policy, water security, WASH, renewable energy, resource economics, environmental policy, aquaculture or sustainable urban development.",
              "Check nationality, residency, graduation status, academic eligibility (class/GPA, prerequisites, age limits) and language requirements (confirm whether an English-medium certificate is accepted or IELTS/TOEFL is compulsory; never assume a waiver).",
              "Confirm funding coverage, estimate uncovered costs, convert deadlines to Ghana time (GMT/UTC+0), check whether referees submit separately, request official or provisional transcripts early, apply through the official portal and archive confirmation receipts."
            ]
          },
          {
            heading: "Common scholarship requirements",
            items: [
              "Academic certificates and official transcripts (or provisional transcripts where explicitly permitted).",
              "Current academic or professional CV, motivation letter, personal statement, statement of purpose and recommendation letters or referee details.",
              "Research proposal or research-interest statement, proof of English or another language proficiency, passport or ID, portfolio/writing sample/abstract/publication, evidence of work/internship/research/community experience and financial-need documentation where applicable."
            ]
          },
          {
            heading: "Making your UESD/SSD background an asset",
            items: [
              "Your degree title alone does not explain your potential. Translate your learning into the language of the opportunity by identifying the problem studied, methods practised, stakeholders engaged and contribution hoped for. A class project on water access can demonstrate interest in water governance; a field exercise can show community engagement; a policy assignment can show analytical writing; and a research project can show data collection or analysis skills. Use official programme descriptions and actual course records without claiming methods or software you have not genuinely used.",
              "A strong eligibility check asks: Am I eligible on paper? Can I demonstrate a convincing academic fit? Can I meet the financial, language and travel conditions? Can I submit every required document by the deadline?"
            ]
          }
        ],
        content: "UNDERSTANDING SCHOLARSHIPS\n\nWhat is a scholarship?\nA scholarship is financial support awarded to a student or researcher to help meet the cost of education or academic development. Awards may recognise academic performance, financial need, leadership, research potential, professional achievement, community contribution or a combination of criteria. Some scholarships support a full degree; others fund a short course, research visit, exchange, conference or specialised training.\nFor UESD students, scholarships can create pathways from undergraduate study into postgraduate education, research training and professional development. A student studying Sustainable Development may explore opportunities in climate adaptation, development policy, environmental governance or sustainable livelihoods. A Water Resources or WASH student may investigate water security, sanitation, hydrology or public health. Energy Sustainability and Energy and Resource Economics students may find pathways in renewable energy, energy access, resource economics and the just energy transition. Aquaculture students may connect their interests to aquatic food systems, blue economy, fisheries and sustainable production. Environmental Economics and Policy students may explore environmental valuation, climate finance and evidence-based policy.\n\nTypes of scholarships\n1. Fully Funded Scholarships: These awards cover all or most major costs associated with a programme, such as full tuition fees or waivers, monthly stipends, accommodation support, health insurance, international travel, fieldwork/book allowances, or visa and settling-in grants. “Fully funded” does not automatically mean every expense is covered: verify whether stipends match local living costs, whether flights are upfront or reimbursed, and whether visa, insurance, family or fieldwork expenses are included.\n2. Partially Funded Scholarships: These awards cover selected costs, such as tuition, accommodation, travel or a fixed contribution towards total expenses. Calculate the remaining gap in the relevant currency before accepting an offer, and do not assume part-time work can cover deficits where visa rules restrict employment.\n3. Tuition-Free Scholarships: These programmes waive tuition fees but may not provide a stipend, accommodation, insurance or travel support. A tuition-free degree can still be expensive if living costs are not covered; prepare a realistic budget for the full period of study.\n4. Government-Funded Scholarships: Offered or supported by national governments for international cooperation and human-resource development; check country eligibility, priority fields, return-service rules, language tests and nomination procedures.\n5. University-Funded Scholarships: Provided by universities to attract talented students and researchers; confirm whether scholarship consideration is automatic with admission or requires a separate application and whether admission and funding decisions are made together or separately.\n6. Research Scholarships and Assistantships: Support students undertaking research, sometimes pairing tuition waivers with stipends in return for defined teaching or research duties. Read the role description carefully so workload remains compatible with academic progress.\n\nCommon scholarship levels\nUndergraduate scholarships: support students pursuing bachelor's degrees, whether already enrolled at UESD or entering.\nMaster's scholarships: support applicants pursuing postgraduate qualifications; check whether the award accepts your bachelor's discipline or requires prerequisite courses.\nPhD scholarships: support doctoral research and advanced academic training where research fit, methodological preparation and supervisor alignment matter.\nPostdoctoral fellowships: support researchers who have completed a PhD.\nExchange and mobility scholarships: fund shorter periods of study, research, training or academic exchange at another institution.\n\nHow to find a suitable scholarship\nIdentify your next step: undergraduate mobility, a taught Master's, a research Master's, a PhD, a short course, an internship or a conference.\nChoose a focused academic direction: climate adaptation, sustainable development policy, water security, WASH, renewable energy, resource economics, environmental policy, aquaculture or sustainable urban development.\nCheck nationality, residency, graduation status, academic eligibility (class/GPA, prerequisites, age limits) and language requirements (confirm whether an English-medium certificate is accepted or IELTS/TOEFL is compulsory; never assume a waiver).\nConfirm funding coverage, estimate uncovered costs, convert deadlines to Ghana time (GMT/UTC+0), check whether referees submit separately, request official or provisional transcripts early, apply through the official portal and archive confirmation receipts.\n\nCommon scholarship requirements\nAcademic certificates and official transcripts (or provisional transcripts where explicitly permitted).\nCurrent academic or professional CV, motivation letter, personal statement, statement of purpose and recommendation letters or referee details.\nResearch proposal or research-interest statement, proof of English or another language proficiency, passport or ID, portfolio/writing sample/abstract/publication, evidence of work/internship/research/community experience and financial-need documentation where applicable.\n\nMaking your UESD/SSD background an asset\nYour degree title alone does not explain your potential. Translate your learning into the language of the opportunity by identifying the problem studied, methods practised, stakeholders engaged and contribution hoped for. A class project on water access can demonstrate interest in water governance; a field exercise can show community engagement; a policy assignment can show analytical writing; and a research project can show data collection or analysis skills. Use official programme descriptions and actual course records without claiming methods or software you have not genuinely used.\nA strong eligibility check asks: Am I eligible on paper? Can I demonstrate a convincing academic fit? Can I meet the financial, language and travel conditions? Can I submit every required document by the deadline?"
      },
      {
        id: "guide-research-proposals",
        tileTitle: "Research Proposals",
        title: "RESEARCH PROPOSALS",
        badge: "Application Guide",
        image: "./images/proposal.jpg",
        summary: "Structure, 12 core components, coherence checks, topic narrowing, and pitfalls.",
        sections: [
          {
            heading: "What is a research proposal?",
            items: [
              "A research proposal is a structured academic document explaining a research project you intend to undertake. It identifies a problem, explains why it deserves investigation, reviews relevant knowledge and describes how the study will be conducted ethically within available time and resources. It is a reasoned plan—not a broad topic, a list of questions or a promise of results."
            ]
          },
          {
            heading: "Why is a research proposal important?",
            items: [
              "It allows universities, supervisors and funders to assess whether you understand the problem, know the literature, can identify a defensible research gap, have selected feasible methods and can complete the work ethically within available time, budget and departmental expertise."
            ]
          },
          {
            heading: "Main components of a research proposal",
            items: [
              "Research Title: Make the title specific, informative and manageable naming the central issue, population or system, location and, where useful, time period without promising to solve an entire national crisis.",
              "Background and Introduction: Introduce the topic from wider context to the specific setting, connecting environmental, social and economic dimensions where genuinely relevant.",
              "Problem Statement: Define the precise unresolved problem backed by credible evidence rather than a general concern.",
              "Research Questions: Write clear, answerable questions linked directly to objectives without bundling unrelated questions.",
              "Research Objectives: State one overall aim and measurable specific objectives (assess, analyse, compare, estimate, explore, map, evaluate).",
              "Literature Review: Synthesize peer-reviewed studies, reports, theories, agreements, debates and limitations rather than listing abstracts one by one.",
              "Research Gap: Pinpoint what existing work has not adequately explained across location, population, period, method, dataset or application.",
              "Methodology: Detail research design, study area, units of analysis, sampling, instruments, variables, collection procedures, quantitative/qualitative analysis, quality assurance, ethics, safe data storage and limitations.",
              "Expected Results and Contributions: Describe realistic evidence, outputs and contributions to scholarship, policy, practice or communities without claiming results are already known.",
              "Timeline: Sequence literature review, approvals, instrument design, pilot testing, fieldwork, analysis, writing, revision and supervisor/ethics buffers.",
              "Budget: Estimate costs transparently by activity with stated assumptions across transport, accommodation, field assistants, software, communication, equipment and contingency.",
              "References: Match every in-text citation to an accurate, verifiable reference with DOI/URLs in the required style."
            ]
          },
          {
            heading: "How to make a proposal coherent",
            items: [
              "A proposal is strongest when problem justifies questions, questions shape objectives, literature frames uncertainty, methodology generates valid evidence and expected contributions explain value.",
              "A quick alignment test: For every specific objective, identify the matching research question, required data, analytical method and expected output. If any link is missing, revise the design."
            ]
          },
          {
            heading: "How to develop a strong research topic",
            items: [
              "Narrow a real issue by population, location, period, process or outcome; verify data, software, permissions and ethics feasibility; consult lecturers or supervisors early; and align SSD themes—policy, water/WASH, energy, resource/environmental economics, aquaculture, and verified built-environment topics—with authentic evidence. For example, an SSD student interested in water security could examine factors linked to household rainwater harvesting in a selected Ghanaian district while justifying site selection and barriers."
            ]
          },
          {
            heading: "Common research proposal mistakes",
            items: [
              "Avoid overly broad scopes, unaligned questions and objectives, unverified research gaps, infeasible methods, ignored sampling/ethics/permissions, causal claims on cross-sectional data, outdated or unverifiable citations and copying or plagiarism."
            ]
          }
        ],
        content: "RESEARCH PROPOSALS\n\nWhat is a research proposal?\nA research proposal is a structured academic document explaining a research project you intend to undertake. It identifies a problem, explains why it deserves investigation, reviews relevant knowledge and describes how the study will be conducted ethically within available time and resources. It is a reasoned plan—not a broad topic, a list of questions or a promise of results.\n\nWhy is a research proposal important?\nIt allows universities, supervisors and funders to assess whether you understand the problem, know the literature, can identify a defensible research gap, have selected feasible methods and can complete the work ethically within available time, budget and departmental expertise.\n\nMain components of a research proposal\nResearch Title: Make the title specific, informative and manageable naming the central issue, population or system, location and, where useful, time period without promising to solve an entire national crisis.\nBackground and Introduction: Introduce the topic from wider context to the specific setting, connecting environmental, social and economic dimensions where genuinely relevant.\nProblem Statement: Define the precise unresolved problem backed by credible evidence rather than a general concern.\nResearch Questions: Write clear, answerable questions linked directly to objectives without bundling unrelated questions.\nResearch Objectives: State one overall aim and measurable specific objectives (assess, analyse, compare, estimate, explore, map, evaluate).\nLiterature Review: Synthesize peer-reviewed studies, reports, theories, agreements, debates and limitations rather than listing abstracts one by one.\nResearch Gap: Pinpoint what existing work has not adequately explained across location, population, period, method, dataset or application.\nMethodology: Detail research design, study area, units of analysis, sampling, instruments, variables, collection procedures, quantitative/qualitative analysis, quality assurance, ethics, safe data storage and limitations.\nExpected Results and Contributions: Describe realistic evidence, outputs and contributions to scholarship, policy, practice or communities without claiming results are already known.\nTimeline: Sequence literature review, approvals, instrument design, pilot testing, fieldwork, analysis, writing, revision and supervisor/ethics buffers.\nBudget: Estimate costs transparently by activity with stated assumptions across transport, accommodation, field assistants, software, communication, equipment and contingency.\nReferences: Match every in-text citation to an accurate, verifiable reference with DOI/URLs in the required style.\n\nHow to make a proposal coherent\nA proposal is strongest when problem justifies questions, questions shape objectives, literature frames uncertainty, methodology generates valid evidence and expected contributions explain value.\nA quick alignment test: For every specific objective, identify the matching research question, required data, analytical method and expected output. If any link is missing, revise the design.\n\nHow to develop a strong research topic\nNarrow a real issue by population, location, period, process or outcome; verify data, software, permissions and ethics feasibility; consult lecturers or supervisors early; and align SSD themes—policy, water/WASH, energy, resource/environmental economics, aquaculture, and verified built-environment topics—with authentic evidence. For example, an SSD student interested in water security could examine factors linked to household rainwater harvesting in a selected Ghanaian district while justifying site selection and barriers.\n\nCommon research proposal mistakes\nAvoid overly broad scopes, unaligned questions and objectives, unverified research gaps, infeasible methods, ignored sampling/ethics/permissions, causal claims on cross-sectional data, outdated or unverifiable citations and copying or plagiarism."
      },
      {
        id: "guide-academic-cvs",
        tileTitle: "Preparing an Academic CV",
        title: "PREPARING AN ACADEMIC CV",
        badge: "Application Guide",
        image: "./images/cv.jpg",
        summary: "Sections, honest technical skills, impact bullets, layout hygiene, and pre-send checks.",
        sections: [
          {
            heading: "What is a CV?",
            items: [
              "An academic Curriculum Vitae presents your education, research activities, experience, skills, achievements and qualifications so selection committees can verify genuine preparation quickly. Unlike a general résumé, it often foregrounds research, dissertations, presentations, methods and scholarly interests."
            ]
          },
          {
            heading: "What should an academic CV contain?",
            items: [
              "Personal and Contact Information: Full name, regularly checked professional email, phone with country code and relevant profile links; omit national IDs, bank details, unnecessary family info and unsolicited photos.",
              "Professional or Academic Profile: Concise 3–5 line tailored summary stating status, interests, strongest evidence and direction without generic clichés.",
              "Educational Background: Reverse chronological order with institution, programme, dates, relevant coursework, dissertation title and accurate distinctions/GPA.",
              "Research Experience: Projects, dissertations, fieldwork, surveys, water sampling, GIS mapping, energy assessments, tools, outputs and individual vs. team roles.",
              "Professional Experience: Internships, attachments, consulting and roles with 2–4 achievement-focused bullets.",
              "Leadership and Volunteer Experience: Scale and personal contribution; do not equate membership with leadership.",
              "Publications and Presentations: Clearly label published, accepted, under-review or presented work; never list drafts as publications.",
              "Technical and Digital Skills: Honest proficiency tied to real tasks; introductory spreadsheets or GIS coursework do not equal econometric or expert GIS claims.",
              "Awards and Achievements,",
              "Languages",
              "References (with permission and accurate details; omit “available upon request” if unrequested)."
            ]
          },
          {
            heading: "How to write strong experience bullet points",
            items: [
              "Use action + task/context + method/contribution + verified outcome. Replace “Worked on environmental issues” with specific survey administration or data organization, and quantify only verifiable figures."
            ]
          },
          {
            heading: "Tips for preparing a strong academic CV & handling limited work experience",
            items: [
              "Maintain clean layout, readable fonts, white space, reverse chronological order, consistent dates, working hyperlinks and a master CV tailored to each call. Foreground dissertations, fieldwork, class projects, student leadership, volunteering and verified online courses when formal employment is limited.",
              "Before sending your CV: Read the opportunity description and underline its required skills. Make sure your CV makes the strongest matching evidence easy to find within the first half of the document."
            ]
          }
        ],
        content: "PREPARING AN ACADEMIC CV\n\nWhat is a CV?\nAn academic Curriculum Vitae presents your education, research activities, experience, skills, achievements and qualifications so selection committees can verify genuine preparation quickly. Unlike a general résumé, it often foregrounds research, dissertations, presentations, methods and scholarly interests.\n\nWhat should an academic CV contain?\nPersonal and Contact Information: Full name, regularly checked professional email, phone with country code and relevant profile links; omit national IDs, bank details, unnecessary family info and unsolicited photos.\nProfessional or Academic Profile: Concise 3–5 line tailored summary stating status, interests, strongest evidence and direction without generic clichés.\nEducational Background: Reverse chronological order with institution, programme, dates, relevant coursework, dissertation title and accurate distinctions/GPA.\nResearch Experience: Projects, dissertations, fieldwork, surveys, water sampling, GIS mapping, energy assessments, tools, outputs and individual vs. team roles.\nProfessional Experience: Internships, attachments, consulting and roles with 2–4 achievement-focused bullets.\nLeadership and Volunteer Experience: Scale and personal contribution; do not equate membership with leadership.\nPublications and Presentations: Clearly label published, accepted, under-review or presented work; never list drafts as publications.\nTechnical and Digital Skills: Honest proficiency tied to real tasks; introductory spreadsheets or GIS coursework do not equal econometric or expert GIS claims.\nAwards and Achievements,\nLanguages\nReferences (with permission and accurate details; omit “available upon request” if unrequested).\n\nHow to write strong experience bullet points\nUse action + task/context + method/contribution + verified outcome. Replace “Worked on environmental issues” with specific survey administration or data organization, and quantify only verifiable figures.\n\nTips for preparing a strong academic CV & handling limited work experience\nMaintain clean layout, readable fonts, white space, reverse chronological order, consistent dates, working hyperlinks and a master CV tailored to each call. Foreground dissertations, fieldwork, class projects, student leadership, volunteering and verified online courses when formal employment is limited.\nBefore sending your CV: Read the opportunity description and underline its required skills. Make sure your CV makes the strongest matching evidence easy to find within the first half of the document."
      },
      {
        id: "guide-statements-motivation",
        tileTitle: "Motivation Letters and Personal Statements",
        title: "MOTIVATION LETTERS AND PERSONAL STATEMENTS",
        badge: "Application Guide",
        image: "./images/statements.jpg",
        summary: "Document distinctions, narrative arc, program fit, and prompt alignment.",
        sections: [
          {
            heading: "Definitions and prompt alignment",
            items: [
              "Motivation letters explain why you fit a specific opportunity; personal statements emphasize personal development, values, resilience and formative experiences; statements of purpose focus on academic preparation, research direction and intellectual fit; and cover letters highlight role deliverables. Follow the actual prompt rather than assumptions."
            ]
          },
          {
            heading: "How to write a strong motivation letter",
            items: [
              "Start with a clear introduction naming the opportunity and central reason without clichés or repeating form fields.",
              "Explain your academic background selectively through relevant coursework and projects.",
              "Explain your motivation via a concrete question, challenge or field experience.",
              "Demonstrate suitability with two or three evidenced examples from research, fieldwork, internships or leadership, naming your personal role.",
              "Connect your goals to verified courses, labs, research themes or faculty alignment.",
              "Explain realistic future plans for Ghana, West Africa or your sector rather than vague claims of changing the world.",
              "End professionally, reaffirming interest, summarizing value and thanking the committee."
            ]
          },
          {
            heading: "Building a convincing story & avoiding common mistakes",
            items: [
              "Show credible progression grounded in real SSD coursework or fieldwork—such as water governance or clean-energy adoption. Avoid generic statements, copying, repeating the CV verbatim, unsupported claims, wrong programme/institution names, dense paragraphs, ignored word limits and unproofread exports.",
              "The strongest motivation letters are specific, evidenced and forward-looking: A reader should finish the letter understanding why this applicant, with this background, is applying for this particular opportunity at this point in their development."
            ]
          }
        ],
        content: "MOTIVATION LETTERS AND PERSONAL STATEMENTS\n\nDefinitions and prompt alignment\nMotivation letters explain why you fit a specific opportunity; personal statements emphasize personal development, values, resilience and formative experiences; statements of purpose focus on academic preparation, research direction and intellectual fit; and cover letters highlight role deliverables. Follow the actual prompt rather than assumptions.\n\nHow to write a strong motivation letter\nStart with a clear introduction naming the opportunity and central reason without clichés or repeating form fields.\nExplain your academic background selectively through relevant coursework and projects.\nExplain your motivation via a concrete question, challenge or field experience.\nDemonstrate suitability with two or three evidenced examples from research, fieldwork, internships or leadership, naming your personal role.\nConnect your goals to verified courses, labs, research themes or faculty alignment.\nExplain realistic future plans for Ghana, West Africa or your sector rather than vague claims of changing the world.\nEnd professionally, reaffirming interest, summarizing value and thanking the committee.\n\nBuilding a convincing story & avoiding common mistakes\nShow credible progression grounded in real SSD coursework or fieldwork—such as water governance or clean-energy adoption. Avoid generic statements, copying, repeating the CV verbatim, unsupported claims, wrong programme/institution names, dense paragraphs, ignored word limits and unproofread exports.\nThe strongest motivation letters are specific, evidenced and forward-looking: A reader should finish the letter understanding why this applicant, with this background, is applying for this particular opportunity at this point in their development."
      },
      {
        id: "guide-conferences-workshops",
        tileTitle: "International Conferences and Workshops",
        title: "INTERNATIONAL CONFERENCES AND WORKSHOPS",
        badge: "Application Guide",
        image: "./images/conferences-workshops.jpg",
        summary: "Legitimacy checks, abstracts, funding/visa realities, participation, and follow-ups.",
        sections: [
          {
            heading: "Overview",
            items: [
              "International conferences bring together scholars, practitioners, policymakers and students to exchange findings and ideas. Workshops usually provide more focused skills development, while symposia, summer schools, seminars and research schools may offer specialized learning or networking.",
              "For UESD students, these events can create opportunities to present dissertation findings, learn new research methods, engage with environmental policy debates and meet collaborators in fields such as climate adaptation, WASH, sustainable energy and development economics.",
              "Begin by assessing relevance and legitimacy. Review the organiser’s institutional affiliation, scientific programme, speakers, previous editions, registration fees and publication claims. A conference invitation is not automatically evidence of academic quality, and acceptance to attend does not imply that travel is funded. If a call requests an abstract, follow its exact word limit and format. A research abstract normally identifies the problem, objective, methods, principal findings where available and significance. Students should not invent results for work that is incomplete; some calls allow proposals for ongoing research, while others require completed findings.",
              "Funding must be confirmed separately. An organiser may offer a registration waiver, accommodation, airfare, a fixed travel contribution or reimbursement after attendance. Before accepting, clarify whether the support covers visa costs, insurance, meals, airport transfers and local transport. Students travelling from Ghana should allow sufficient time for passport validity checks, visa processing and any institutional travel permissions. A realistic budget should include costs that are not explicitly funded. Never purchase non-refundable travel on the assumption that a scholarship or conference grant will eventually be approved.",
              "Participation should extend beyond attendance. Review the program in advance, prepare thoughtful questions, attend sessions relevant to your interests and introduce yourself professionally to researchers working on similar problems. When presenting, rehearse a concise explanation of the study’s question, methods, results and limitations. After the event, follow up respectfully with useful contacts and record how the knowledge gained can strengthen research or community work at UESD.",
              "Conference opportunities vary. Academic meetings prioritize scholarly exchange, policy forums examine governance questions, professional conferences address practice, youth summits may emphasize leadership, and workshops focus on developing particular skills. A student should first identify the event’s purpose and determine whether it invites attendance, abstracts, posters, full papers or competitive applications. A structured abstract typically summarizes the background, objective, methods, findings where available and significance; it must not report results that have not been obtained.",
              "Financial support also varies. Fully funded participation, partial support, travel grants, registration waivers and self-funded places are different offers. Ask whether airfare is booked by the organizer or reimbursed, whether accommodation and meals are included, and whether visa fees, insurance and local transport remain the participant’s responsibility. Confirm visa requirements independently and avoid non-refundable bookings before funding and travel permissions are secure.",
              "For SSD students, conference value should be demonstrated before and after the event. Prepare a concise explanation of your work, identify sessions on relevant sustainability problems, ask informed questions and follow up with researchers respectfully. Sharing new methods or insights with classmates and lecturers can turn a short event into longer-term academic benefit."
            ]
          }
        ],
        content: "INTERNATIONAL CONFERENCES AND WORKSHOPS\n\nInternational conferences bring together scholars, practitioners, policymakers and students to exchange findings and ideas. Workshops usually provide more focused skills development, while symposia, summer schools, seminars and research schools may offer specialized learning or networking.\nFor UESD students, these events can create opportunities to present dissertation findings, learn new research methods, engage with environmental policy debates and meet collaborators in fields such as climate adaptation, WASH, sustainable energy and development economics.\nBegin by assessing relevance and legitimacy. Review the organiser’s institutional affiliation, scientific programme, speakers, previous editions, registration fees and publication claims. A conference invitation is not automatically evidence of academic quality, and acceptance to attend does not imply that travel is funded. If a call requests an abstract, follow its exact word limit and format. A research abstract normally identifies the problem, objective, methods, principal findings where available and significance. Students should not invent results for work that is incomplete; some calls allow proposals for ongoing research, while others require completed findings.\nFunding must be confirmed separately. An organiser may offer a registration waiver, accommodation, airfare, a fixed travel contribution or reimbursement after attendance. Before accepting, clarify whether the support covers visa costs, insurance, meals, airport transfers and local transport. Students travelling from Ghana should allow sufficient time for passport validity checks, visa processing and any institutional travel permissions. A realistic budget should include costs that are not explicitly funded. Never purchase non-refundable travel on the assumption that a scholarship or conference grant will eventually be approved.\nParticipation should extend beyond attendance. Review the program in advance, prepare thoughtful questions, attend sessions relevant to your interests and introduce yourself professionally to researchers working on similar problems. When presenting, rehearse a concise explanation of the study’s question, methods, results and limitations. After the event, follow up respectfully with useful contacts and record how the knowledge gained can strengthen research or community work at UESD.\nConference opportunities vary. Academic meetings prioritize scholarly exchange, policy forums examine governance questions, professional conferences address practice, youth summits may emphasize leadership, and workshops focus on developing particular skills. A student should first identify the event’s purpose and determine whether it invites attendance, abstracts, posters, full papers or competitive applications. A structured abstract typically summarizes the background, objective, methods, findings where available and significance; it must not report results that have not been obtained.\nFinancial support also varies. Fully funded participation, partial support, travel grants, registration waivers and self-funded places are different offers. Ask whether airfare is booked by the organizer or reimbursed, whether accommodation and meals are included, and whether visa fees, insurance and local transport remain the participant’s responsibility. Confirm visa requirements independently and avoid non-refundable bookings before funding and travel permissions are secure.\nFor SSD students, conference value should be demonstrated before and after the event. Prepare a concise explanation of your work, identify sessions on relevant sustainability problems, ask informed questions and follow up with researchers respectfully. Sharing new methods or insights with classmates and lecturers can turn a short event into longer-term academic benefit."
      },
      {
        id: "guide-innovative-challenges",
        tileTitle: "Competitions, Hackathons and Innovation Challenges",
        title: "COMPETITIONS, HACKATHONS AND INNOVATION CHALLENGES",
        badge: "Application Guide",
        image: "./images/innovation-challenges.jpg",
        summary: "Problem framing, feasibility, IP/ownership rules, and interdisciplinary SSD value.",
        sections: [
          {
            heading: "Overview",
            items: [
              "Competitions and innovation challenges invite individuals or teams to address a defined problem through a concept, research-based solution, prototype, policy proposal or business idea. Hackathons are usually time-limited collaborative events, but not every challenge requires coding. SSD students can contribute knowledge of environmental systems, community needs, economics, public policy and field methods alongside teammates with design or technical expertise. Relevant themes may include renewable energy, sustainable agriculture, water quality, waste management, climate resilience and inclusive urban planning.",
              "A competitive entry begins with a precise problem and credible evidence that the problem exists. The proposed solution should identify intended users, explain how the approach works, distinguish it from existing alternatives and show how success could be measured. For example, a community water-point fault reporting concept would need to address who verifies reports, who is responsible for repairs, how false reports are handled and whether the intended users can access the reporting method. It would be premature to claim improved water access without testing the intervention.",
              "Applicants should read eligibility and intellectual-property rules carefully, particularly when working in teams. Determine whether participation is open to students, whether international travel is required, what the prize actually covers and whether organisers may use submitted ideas. Build a realistic implementation plan with costs, milestones, risks and stakeholder responsibilities. Where a prototype or pilot exists, report only observed outcomes and acknowledge limitations. Clear communication and feasibility often matter more than impressive but unsupported promises.",
              "For SSD students, strong innovation can also take the form of policy design, community engagement or improved monitoring rather than a software application. Interdisciplinary teams may be especially effective when technical solutions require an understanding of livelihoods, institutions, affordability and environmental consequences.",
              "Competitions may reward a research concept, social innovation, policy proposal, technical prototype, entrepreneurial idea or public communication. Hackathons are often intensive team events and do not always require advanced coding. SSD students can contribute domain knowledge about environmental impacts, community needs, policy design, livelihoods and economics, even when working with technical specialists.",
              "A strong entry explains a clearly evidenced problem, identifies intended users, describes a feasible solution and compares it with alternatives. The team should estimate resources, outline implementation, acknowledge risks and explain how outcomes will be evaluated. For example, a proposal to improve water-point maintenance should account for verification of reports, responsible repair agencies, ongoing operating costs and access for residents without smartphones. An untested concept should be described as a proposal rather than a proven intervention.",
              "Read eligibility, team composition, intellectual-property, data ownership and prize conditions carefully. Some challenges offer mentoring rather than cash; others may require travel or a formal business registration. Applicants should be clear about what they will retain ownership of and what organisers may publish or use."
            ]
          }
        ],
        content: "COMPETITIONS, HACKATHONS AND INNOVATION CHALLENGES\n\nCompetitions and innovation challenges invite individuals or teams to address a defined problem through a concept, research-based solution, prototype, policy proposal or business idea. Hackathons are usually time-limited collaborative events, but not every challenge requires coding. SSD students can contribute knowledge of environmental systems, community needs, economics, public policy and field methods alongside teammates with design or technical expertise. Relevant themes may include renewable energy, sustainable agriculture, water quality, waste management, climate resilience and inclusive urban planning.\nA competitive entry begins with a precise problem and credible evidence that the problem exists. The proposed solution should identify intended users, explain how the approach works, distinguish it from existing alternatives and show how success could be measured. For example, a community water-point fault reporting concept would need to address who verifies reports, who is responsible for repairs, how false reports are handled and whether the intended users can access the reporting method. It would be premature to claim improved water access without testing the intervention.\nApplicants should read eligibility and intellectual-property rules carefully, particularly when working in teams. Determine whether participation is open to students, whether international travel is required, what the prize actually covers and whether organisers may use submitted ideas. Build a realistic implementation plan with costs, milestones, risks and stakeholder responsibilities. Where a prototype or pilot exists, report only observed outcomes and acknowledge limitations. Clear communication and feasibility often matter more than impressive but unsupported promises.\nFor SSD students, strong innovation can also take the form of policy design, community engagement or improved monitoring rather than a software application. Interdisciplinary teams may be especially effective when technical solutions require an understanding of livelihoods, institutions, affordability and environmental consequences.\nCompetitions may reward a research concept, social innovation, policy proposal, technical prototype, entrepreneurial idea or public communication. Hackathons are often intensive team events and do not always require advanced coding. SSD students can contribute domain knowledge about environmental impacts, community needs, policy design, livelihoods and economics, even when working with technical specialists.\nA strong entry explains a clearly evidenced problem, identifies intended users, describes a feasible solution and compares it with alternatives. The team should estimate resources, outline implementation, acknowledge risks and explain how outcomes will be evaluated. For example, a proposal to improve water-point maintenance should account for verification of reports, responsible repair agencies, ongoing operating costs and access for residents without smartphones. An untested concept should be described as a proposal rather than a proven intervention.\nRead eligibility, team composition, intellectual-property, data ownership and prize conditions carefully. Some challenges offer mentoring rather than cash; others may require travel or a formal business registration. Applicants should be clear about what they will retain ownership of and what organisers may publish or use."
      },
      {
        id: "guide-fellowships-internships",
        tileTitle: "Fellowships, Internships and Exchange Programmes",
        title: "FELLOWSHIPS, INTERNSHIPS AND EXCHANGE PROGRAMMES",
        badge: "Application Guide",
        image: "./images/fellowships.jpg",
        summary: "Matching competencies, UESD approvals/credits, logistics, and deliverables.",
        sections: [
          {
            heading: "Overview",
            items: [
              "Fellowships support structured academic, research, leadership or professional development and may include mentorship, training, stipends or project funding. Internships provide supervised practical experience, while exchange programmes allow study or research at another institution for a defined period. Related opportunities include research attachments, summer schools, visiting-student placements and research assistantships. The purpose and benefits vary widely, so applicants must read the individual terms rather than assume that every international placement is paid or fully funded.",
              "A suitable placement should build on the student’s actual competencies and future direction. An SSD student interested in environmental economics might seek policy evaluation or climate-finance research; a WASH student might consider water-quality monitoring or sanitation programme support; an energy student could explore renewable-energy assessment; and a sustainable development student could contribute to community resilience projects. Students with limited technical experience can still offer literature reviews, interviews, stakeholder mapping, basic data cleaning, field coordination or report writing, provided they describe their skills accurately.",
              "Review duration, location, work hours, supervision, compensation, insurance, accommodation, travel support and visa requirements. A remote internship may be easier to combine with classes, while an in-person placement may offer richer field experience but require significant funding and time away. Students should compare the placement calendar with examinations, dissertations and compulsory academic activities, and seek approval where necessary. Confirm whether the host provides a formal acceptance letter and whether the work will be recognised by UESD.",
              "Applications should show why the host organisation’s work matters to the student and what specific contribution the student can make. Evidence from coursework, field projects, volunteering and research can be as valuable as formal employment. After selection, agree on learning objectives, deliverables, reporting arrangements and ethical expectations. A meaningful internship should produce both useful work for the host and demonstrable learning for the student.",
              "Fellowships may combine training, mentorship and research responsibilities; internships are supervised practical placements; exchanges allow temporary academic study or research at another institution. Related opportunities include summer schools, research attachments, assistantships and visiting-student programmes. Students should assess not only prestige but also learning objectives, supervision quality, eligibility, workload, financial support and expected outputs.",
              "An SSD student might contribute to water-quality monitoring, climate-policy research, renewable-energy assessment, resource-economics analysis or community development. Relevant evidence can come from coursework, fieldwork and volunteering as well as employment. Applicants should be honest about their proficiency in spreadsheets, GIS, statistical software or laboratory methods and identify training they still need.",
              "Before accepting a placement, verify whether it is remote, hybrid or in person; whether it provides a stipend, accommodation, insurance or travel; and whether the dates conflict with lectures, examinations or dissertation work. An exchange may also require credit-transfer or leave approval from UESD. Confirm host responsibilities and obtain a written description of duties and supervision."
            ]
          }
        ],
        content: "FELLOWSHIPS, INTERNSHIPS AND EXCHANGE PROGRAMMES\n\nFellowships support structured academic, research, leadership or professional development and may include mentorship, training, stipends or project funding. Internships provide supervised practical experience, while exchange programmes allow study or research at another institution for a defined period. Related opportunities include research attachments, summer schools, visiting-student placements and research assistantships. The purpose and benefits vary widely, so applicants must read the individual terms rather than assume that every international placement is paid or fully funded.\nA suitable placement should build on the student’s actual competencies and future direction. An SSD student interested in environmental economics might seek policy evaluation or climate-finance research; a WASH student might consider water-quality monitoring or sanitation programme support; an energy student could explore renewable-energy assessment; and a sustainable development student could contribute to community resilience projects. Students with limited technical experience can still offer literature reviews, interviews, stakeholder mapping, basic data cleaning, field coordination or report writing, provided they describe their skills accurately.\nReview duration, location, work hours, supervision, compensation, insurance, accommodation, travel support and visa requirements. A remote internship may be easier to combine with classes, while an in-person placement may offer richer field experience but require significant funding and time away. Students should compare the placement calendar with examinations, dissertations and compulsory academic activities, and seek approval where necessary. Confirm whether the host provides a formal acceptance letter and whether the work will be recognised by UESD.\nApplications should show why the host organisation’s work matters to the student and what specific contribution the student can make. Evidence from coursework, field projects, volunteering and research can be as valuable as formal employment. After selection, agree on learning objectives, deliverables, reporting arrangements and ethical expectations. A meaningful internship should produce both useful work for the host and demonstrable learning for the student.\nFellowships may combine training, mentorship and research responsibilities; internships are supervised practical placements; exchanges allow temporary academic study or research at another institution. Related opportunities include summer schools, research attachments, assistantships and visiting-student programmes. Students should assess not only prestige but also learning objectives, supervision quality, eligibility, workload, financial support and expected outputs.\nAn SSD student might contribute to water-quality monitoring, climate-policy research, renewable-energy assessment, resource-economics analysis or community development. Relevant evidence can come from coursework, fieldwork and volunteering as well as employment. Applicants should be honest about their proficiency in spreadsheets, GIS, statistical software or laboratory methods and identify training they still need.\nBefore accepting a placement, verify whether it is remote, hybrid or in person; whether it provides a stipend, accommodation, insurance or travel; and whether the dates conflict with lectures, examinations or dissertation work. An exchange may also require credit-transfer or leave approval from UESD. Confirm host responsibilities and obtain a written description of duties and supervision."
      },
      {
        id: "guide-recommendation-letters",
        tileTitle: "Recommendation Letters and Academic References",
        title: "RECOMMENDATION LETTERS AND ACADEMIC REFERENCES",
        badge: "Application Guide",
        image: "./images/recommendation.jpg",
        summary: "Selecting referees, briefing packets, timelines, confidentiality, and etiquette.",
        sections: [
          {
            heading: "Overview",
            items: [
              "A recommendation letter is an assessment of an applicant by someone who has directly observed their academic ability, professional conduct, research potential or leadership. Universities and funders use such letters to evaluate qualities that grades and application statements may not fully reveal. The best referee is not necessarily the most senior academic; it is someone who knows the applicant’s work well enough to provide specific, credible evidence.",
              "Students should identify potential referees early, ideally including a lecturer, dissertation supervisor, research mentor, internship supervisor or employer whose experience relates to the opportunity. Ask permission before entering a person’s name or email into an application portal. Provide the exact program, selection criteria, deadline and submission procedure, along with an updated CV and a concise explanation of the work the referee supervised. A referee who taught an SSD student in research methods, for example, may be able to comment on analytical reasoning, fieldwork discipline and the ability to complete independent assignments.",
              "Allow adequate preparation time, preferably several weeks when possible. Explain whether the reference is submitted through a secure link, institutional email or signed letter and whether the applicant may view it. Follow up politely as the deadline approaches, without pressuring the referee to exaggerate. Never fabricate a reference, impersonate a referee or provide contact details without consent. After submission, thank the referee and inform them of the application outcome when appropriate.",
              "An effective reference is specific to the selection criteria. A lecturer who supervised a dissertation may discuss independent inquiry, methodological discipline and writing; an internship supervisor may assess teamwork, reliability and practical contribution. The most senior possible referee is not always the strongest choice if they cannot describe the student’s work firsthand.",
              "Ask well in advance and provide a concise information package containing the opportunity description, deadline, submission process, current CV and a reminder of projects the referee directly observed. Explain whether a portal will email the referee automatically and whether the letter must remain confidential. Do not submit a recommendation on someone else’s behalf or pressure them to make unsupported claims.",
              "When an application asks only for contact details, obtain consent and verify the spelling of the referee’s name, institutional title and email address. Follow up politely before the deadline and thank the referee after submission. This professional courtesy supports future academic relationships."
            ]
          }
        ],
        content: "RECOMMENDATION LETTERS AND ACADEMIC REFERENCES\n\nA recommendation letter is an assessment of an applicant by someone who has directly observed their academic ability, professional conduct, research potential or leadership. Universities and funders use such letters to evaluate qualities that grades and application statements may not fully reveal. The best referee is not necessarily the most senior academic; it is someone who knows the applicant’s work well enough to provide specific, credible evidence.\nStudents should identify potential referees early, ideally including a lecturer, dissertation supervisor, research mentor, internship supervisor or employer whose experience relates to the opportunity. Ask permission before entering a person’s name or email into an application portal. Provide the exact program, selection criteria, deadline and submission procedure, along with an updated CV and a concise explanation of the work the referee supervised. A referee who taught an SSD student in research methods, for example, may be able to comment on analytical reasoning, fieldwork discipline and the ability to complete independent assignments.\nAllow adequate preparation time, preferably several weeks when possible. Explain whether the reference is submitted through a secure link, institutional email or signed letter and whether the applicant may view it. Follow up politely as the deadline approaches, without pressuring the referee to exaggerate. Never fabricate a reference, impersonate a referee or provide contact details without consent. After submission, thank the referee and inform them of the application outcome when appropriate.\nAn effective reference is specific to the selection criteria. A lecturer who supervised a dissertation may discuss independent inquiry, methodological discipline and writing; an internship supervisor may assess teamwork, reliability and practical contribution. The most senior possible referee is not always the strongest choice if they cannot describe the student’s work firsthand.\nAsk well in advance and provide a concise information package containing the opportunity description, deadline, submission process, current CV and a reminder of projects the referee directly observed. Explain whether a portal will email the referee automatically and whether the letter must remain confidential. Do not submit a recommendation on someone else’s behalf or pressure them to make unsupported claims.\nWhen an application asks only for contact details, obtain consent and verify the spelling of the referee’s name, institutional title and email address. Follow up politely before the deadline and thank the referee after submission. This professional courtesy supports future academic relationships."
      },
      {
        id: "guide-interview-guides",
        tileTitle: "Scholarship and Fellowship Interviews",
        title: "SCHOLARSHIP AND FELLOWSHIP INTERVIEWS",
        badge: "Application Guide",
        image: "./images/interview.jpg",
        summary: "Common questions, evidence-based answers, logistics, and post-interview checks.",
        sections: [
          {
            heading: "Overview",
            items: [
              "Interviews help selection panels understand an applicant’s motivation, preparation, communication, judgment and potential contribution. Questions may concern academic background, research interests, the chosen program, leadership, challenges, career goals and the intended benefit of the award. Preparation should focus on genuine evidence and thoughtful reflection rather than memorizing impressive-sounding answers.",
              "Before the interview, reread the application and research the funder, institution and program. Be ready to explain why the opportunity fits your academic direction, which skills you already possess and what you still need to learn. SSD students should be able to discuss a specific sustainability challenge relevant to their interests and explain how their proposed training could help address it. For research-based awards, prepare a clear account of the research question, methods, feasibility, ethics and limitations. Avoid presenting uncertain outcomes as established facts.",
              "When asked about an experience, describe the situation, the task, the action you personally took, the result and what you learned. A fieldwork difficulty, group project or community activity can demonstrate problem-solving if explained honestly. For questions about weaknesses or setbacks, acknowledge the issue and show constructive learning. Panels often value clarity and self-awareness more than exaggerated confidence. Answers should be direct, supported by examples and responsive to the question asked.",
              "For online interviews, test the internet connection, microphone and camera, and prepare a quiet environment. For in-person interviews, confirm the venue, time and required documents. Dress appropriately, listen carefully and ask for clarification if a question is unclear. Prepare one or two informed questions about the program or support arrangements. After the interview, follow any stated communication process and avoid interpreting silence as either acceptance or rejection.",
              "Common interview questions ask applicants to: Introduce themselves, Explain their choice of program, Discuss academic interests, Describe a challenge, identify strengths and areas for development, Outline how the opportunity will contribute to future work.",
              "Prepare short evidence-based answers rather than memorized speeches. The panel may also ask about research methods, ethics, feasibility and the applicant’s understanding of the institution.",
              "For experience questions, organize an answer around the context, your responsibility, the action you took, the result and the lesson learned. An SSD field exercise or student project can demonstrate problem-solving if the contribution is genuine and clearly explained. For international panels unfamiliar with Ghanaian qualifications, be ready to describe the degree and grading system accurately without inflating equivalence.",
              "At the end of the process, verify that the written application and interview account are consistent. Check that referees have submitted, required attachments are legible and the official portal has issued confirmation. If an application is unsuccessful, use any available feedback to strengthen the next attempt without treating rejection as proof of inadequate potential."
            ]
          }
        ],
        content: "SCHOLARSHIP AND FELLOWSHIP INTERVIEWS\n\nInterviews help selection panels understand an applicant’s motivation, preparation, communication, judgment and potential contribution. Questions may concern academic background, research interests, the chosen program, leadership, challenges, career goals and the intended benefit of the award. Preparation should focus on genuine evidence and thoughtful reflection rather than memorizing impressive-sounding answers.\nBefore the interview, reread the application and research the funder, institution and program. Be ready to explain why the opportunity fits your academic direction, which skills you already possess and what you still need to learn. SSD students should be able to discuss a specific sustainability challenge relevant to their interests and explain how their proposed training could help address it. For research-based awards, prepare a clear account of the research question, methods, feasibility, ethics and limitations. Avoid presenting uncertain outcomes as established facts.\nWhen asked about an experience, describe the situation, the task, the action you personally took, the result and what you learned. A fieldwork difficulty, group project or community activity can demonstrate problem-solving if explained honestly. For questions about weaknesses or setbacks, acknowledge the issue and show constructive learning. Panels often value clarity and self-awareness more than exaggerated confidence. Answers should be direct, supported by examples and responsive to the question asked.\nFor online interviews, test the internet connection, microphone and camera, and prepare a quiet environment. For in-person interviews, confirm the venue, time and required documents. Dress appropriately, listen carefully and ask for clarification if a question is unclear. Prepare one or two informed questions about the program or support arrangements. After the interview, follow any stated communication process and avoid interpreting silence as either acceptance or rejection.\nCommon interview questions ask applicants to: Introduce themselves, Explain their choice of program, Discuss academic interests, Describe a challenge, identify strengths and areas for development, Outline how the opportunity will contribute to future work.\nPrepare short evidence-based answers rather than memorized speeches. The panel may also ask about research methods, ethics, feasibility and the applicant’s understanding of the institution.\nFor experience questions, organize an answer around the context, your responsibility, the action you took, the result and the lesson learned. An SSD field exercise or student project can demonstrate problem-solving if the contribution is genuine and clearly explained. For international panels unfamiliar with Ghanaian qualifications, be ready to describe the degree and grading system accurately without inflating equivalence.\nAt the end of the process, verify that the written application and interview account are consistent. Check that referees have submitted, required attachments are legible and the official portal has issued confirmation. If an application is unsuccessful, use any available feedback to strengthen the next attempt without treating rejection as proof of inadequate potential."
      }
    ];

    const RESOURCE_ITEMS = [
      {
        id: "res-scholarship-draft",
        badge: "Sample Draft",
        title: "Scholarship Application Draft",
        summary: "Structured sample draft demonstrating academic motivation, sustainable development alignment, and post-study impact in Ghana.",
        content: [
          "SCHOLARSHIP APPLICATION DRAFT (TEMPLATE)",
          "",
          "I am applying for [Program Name] at [Institution] to deepen my expertise in [Research/Policy Track], building on my training at the University of Environment and Sustainable Development (UESD).",
          "",
          "During my undergraduate studies and project work, I focused on [Key Project/Coursework], collaborating with peers and mentors to translate environmental data into practical community outcomes.",
          "",
          "Upon completion, I aim to contribute to [Target Sector/Institution in Ghana & West Africa] by advancing evidence-based climate adaptation, resource governance, and inclusive policy implementation."
        ].join("\n")
      },
      {
        id: "res-proposal-draft",
        badge: "Sample Draft",
        title: "Short Research Proposal & Personal Statement Draft",
        summary: "Model 1-page research concept note and personal statement structure for postgraduate and research calls.",
        content: [
          "SHORT RESEARCH CONCEPT NOTE (TEMPLATE)",
          "",
          "Working Title: [Concise Title]",
          "Problem Statement: [Local/Regional Challenge + Evidence Gap]",
          "Research Questions: 1) [Question 1]  2) [Question 2]",
          "Methodology & Data: [Datasets, Analytical Tools, Validation Plan]",
          "Expected Impact: [Academic, Policy, and Community Outputs]"
        ].join("\n")
      },
      {
        id: "res-cv-draft",
        badge: "Sample Draft",
        title: "Drafted Academic CV",
        summary: "Clean academic CV layout highlighting UESD coursework, research projects, GIS/data analysis skills, and student leadership.",
        content: [
          "ACADEMIC CV OUTLINE (TEMPLATE)",
          "",
          "[Full Name] | [City, Country] | [Email] | [LinkedIn / Portfolio / ORCID]",
          "",
          "EDUCATION",
          "- [Degree], [Institution] ([Year]) — Key modules, thesis/capstone title.",
          "",
          "RESEARCH & APPLIED PROJECTS",
          "- [Role/Project] ([Dates]): [Tools/Methods] -> [Quantified Outcome].",
          "",
          "TECHNICAL & ANALYTICAL SKILLS",
          "- Geospatial/Data: [List], Documentation & Collaboration: [List].",
          "",
          "LEADERSHIP & SERVICE",
          "- [Role], [Organization] ([Dates]): [Impact summary]."
        ].join("\n")
      },
      {
        id: "res-email-draft",
        badge: "Sample Draft",
        title: "Drafted Email for Submitting an Application / Contacting Supervisors",
        summary: "Professional email template for submitting applications or reaching out to prospective MSc/PhD supervisors.",
        content: [
          "Subject: Prospective [MSc/PhD/Fellowship] Inquiry — [Your Name] ([Topic Area])",
          "",
          "Dear Professor/Dr. [Last Name],",
          "",
          "I hope this email finds you well. My name is [Your Name], a [Current Degree/Role] graduate/student from [Institution], and I am writing regarding [Program/Call Name].",
          "",
          "Your work on [Specific Paper/Project/Theme] strongly aligns with my background in [Your Focus], particularly [Brief 1-sentence project highlight].",
          "",
          "I have attached my CV and brief concept note for your review. Thank you for your time and consideration.",
          "",
          "Sincerely,",
          "[Your Name]"
        ].join("\n")
      }
    ];

    window.GUIDE_ITEMS = GUIDE_ITEMS;
    window.RESOURCE_ITEMS = RESOURCE_ITEMS;

    const guidesGrid = document.getElementById("guidesGrid");
    const resourceGrid = document.getElementById("resourceGrid");
    const searchInput = document.getElementById("guideSearch");
    const modal = document.getElementById("resourceModal");
    const rBadge = document.getElementById("rBadge");
    const rTitle = document.getElementById("rTitle");
    const rSummary = document.getElementById("rSummary");
    const rContent = document.getElementById("rContent");
    let activeCopyText = "";

    function openModal(item) {
      rBadge.textContent = item.badge || "Resource";
      rTitle.textContent = item.title;
      rSummary.textContent = item.summary || "";
      rContent.innerHTML = "";
      if (Array.isArray(item.sections) && item.sections.length) {
        item.sections.forEach((sec) => {
          const box = document.createElement("div");
          box.className = "modal-sec";
          if (sec.heading && sec.heading !== "Overview") {
            const h = document.createElement("h4");
            h.textContent = sec.heading;
            box.appendChild(h);
          }
          (sec.items || []).forEach((line) => {
            const p = document.createElement("p");
            p.innerHTML = formatDocLine(line);
            box.appendChild(p);
          });
          rContent.appendChild(box);
        });
      } else {
        const pre = document.createElement("pre");
        pre.className = "draft-pre";
        pre.textContent = item.content || "";
        rContent.appendChild(pre);
      }
      activeCopyText = item.content || "";
      modal.classList.add("open");
    }

    function renderGuides(filterText = "") {
      const q = filterText.trim().toLowerCase();
      const filtered = GUIDE_ITEMS.filter((g) =>
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        (g.content || "").toLowerCase().includes(q)
      );
      guidesGrid.innerHTML = "";
      filtered.forEach((g) => {
        const card = document.createElement("article");
        card.className = "guide-card";
        const pillsHtml = (g.sections || [])
          .filter((s) => s.heading && s.heading !== "Overview")
          .slice(0, 4)
          .map((s) => `<span class="pill">${escapeHtml(s.heading)}</span>`)
          .join("");
        card.innerHTML = `
          <div class="guide-banner">
            <h3>${escapeHtml(g.title)}</h3>
            <span class="guide-badge">${escapeHtml(g.badge)}</span>
          </div>
          <div class="guide-body">
            <p class="guide-summary">${escapeHtml(g.summary)}</p>
            ${pillsHtml ? `<div class="guide-pills">${pillsHtml}</div>` : ""}
            <div class="guide-actions">
              <button class="btn btn-primary" type="button">Read Guide</button>
              <button class="btn btn-ghost" type="button">Copy</button>
            </div>
          </div>
        `;
        const [readBtn, copyBtn] = card.querySelectorAll("button");
        readBtn.addEventListener("click", () => openModal(g));
        copyBtn.addEventListener("click", () => {
          navigator.clipboard?.writeText(g.content || "");
          copyBtn.textContent = "Copied";
          setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
        });
        guidesGrid.appendChild(card);
      });
    }

    function renderDrafts() {
      resourceGrid.innerHTML = "";
      RESOURCE_ITEMS.forEach((item) => {
        const card = document.createElement("article");
        card.className = "draft-card";
        card.innerHTML = `
          <span class="pill" style="align-self:flex-start;">${escapeHtml(item.badge)}</span>
          <h3 style="font-size:1rem;">${escapeHtml(item.title)}</h3>
          <p class="guide-summary">${escapeHtml(item.summary)}</p>
          <button class="btn btn-ghost" type="button" style="margin-top:auto;">Open Template</button>
        `;
        card.querySelector("button").addEventListener("click", () => openModal(item));
        resourceGrid.appendChild(card);
      });
    }

    searchInput.addEventListener("input", (e) => renderGuides(e.target.value));
    document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    document.getElementById("copyModalBtn").addEventListener("click", function () {
      navigator.clipboard?.writeText(activeCopyText);
      this.textContent = "Copied";
      setTimeout(() => (this.textContent = "Copy"), 1400);
    });

    renderGuides();
    renderDrafts();
  })();
  </script>
</body>
</html>
