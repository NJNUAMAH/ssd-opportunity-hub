(function () {
  "use strict";
  const DOCUMENT_HYPHEN_MAP = [
    ["3,5,line", "3-5-line"],
    ["achievement,focused", "achievement-focused"],
    ["built,environment", "built-environment"],
    ["clean,energy", "clean-energy"],
    ["climate,finance", "climate-finance"],
    ["climate,policy", "climate-policy"],
    ["credit,transfer", "credit-transfer"],
    ["cross,sectional", "cross-sectional"],
    ["English,medium", "English-medium"],
    ["evidence,based", "evidence-based"],
    ["financial,need", "financial-need"],
    ["forward,looking", "forward-looking"],
    ["Government,Funded", "Government-Funded"],
    ["human,resource", "human-resource"],
    ["impressive,sounding", "impressive-sounding"],
    ["in,person", "in-person"],
    ["in,text", "in-text"],
    ["intellectual,property", "intellectual-property"],
    ["longer,term", "longer-term"],
    ["non,refundable", "non-refundable"],
    ["part,time", "part-time"],
    ["peer,reviewed", "peer-reviewed"],
    ["problem,solving", "problem-solving"],
    ["renewable,energy", "renewable-energy"],
    ["research,based", "research-based"],
    ["research,interest", "research-interest"],
    ["resource,economics", "resource-economics"],
    ["return,service", "return-service"],
    ["self,awareness", "self-awareness"],
    ["self,funded", "self-funded"],
    ["settling,in", "settling-in"],
    ["time,limited", "time-limited"],
    ["Tuition,Free", "Tuition-Free"],
    ["tuition,free", "tuition-free"],
    ["under,review", "under-review"],
    ["University,Funded", "University-Funded"],
    ["visiting,student", "visiting-student"],
    ["water,point", "water-point"],
    ["water,quality", "water-quality"]
  ];
  function restoreDocumentHyphens(text) {
    let out = String(text || "");
    for (const [commaForm, hyphenForm] of DOCUMENT_HYPHEN_MAP) {
      const pattern = new RegExp(
        commaForm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "g"
      );
      out = out.replace(pattern, hyphenForm);
    }
    return out;
  }
  function resolveGradTokens(raw, asHtml) {
    const text = restoreDocumentHyphens(raw);
    return text
      .replace(/\{+\s*GRAD\s*:\s*([^}]+?)\s*\}+/gi, (_, label) => {
        const clean = restoreDocumentHyphens(
          String(label)
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&quot;/g, '"')
            .trim()
        );
        if (!asHtml) return clean;
        return '<span class="grad-highlight">' + escapeHtml(clean) + "</span>";
      })
      .replace(/\{+\s*ITAL\s*:\s*([^}]+?)\s*\}+/gi, (_, label) => {
        const clean = restoreDocumentHyphens(
          String(label)
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&quot;/g, '"')
            .trim()
        );
        if (!asHtml) return clean;
        return '<em class="grad-italic">' + escapeHtml(clean) + "</em>";
      });
  }
  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function formatEntryHtml(line) {
    const raw = restoreDocumentHyphens(line);
    const parts = [];
    let lastIndex = 0;
    const tokenRegex = /\{+\s*(GRAD|ITAL)\s*:\s*([^}]+?)\s*\}+/gi;
    let match;
    while ((match = tokenRegex.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        parts.push(escapeHtml(raw.slice(lastIndex, match.index)));
      }
      const kind = String(match[1] || "").toUpperCase();
      const cleanLabel = restoreDocumentHyphens(
        String(match[2] || "")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, '"')
          .trim()
      );
      if (kind === "ITAL") {
        parts.push('<em class="grad-italic">' + escapeHtml(cleanLabel) + "</em>");
      } else {
        parts.push('<span class="grad-highlight">' + escapeHtml(cleanLabel) + "</span>");
      }
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < raw.length) {
      parts.push(escapeHtml(raw.slice(lastIndex)));
    }
    return parts.join("");
  }
  function stripGuideTokens(text) {
    return resolveGradTokens(text, false);
  }
  window.formatGuideEntryHtml = formatEntryHtml;
  window.stripGuideTokens = stripGuideTokens;

  // Guides preserved as-is
  const GUIDE_ITEMS = [
    {
      id: "guide-understanding-scholarships",
      tileTitle: "Understanding Scholarships",
      title: "Guide 1: Understanding Scholarships",
      badge: "Application Guide",
      image: "./images/understanding-scholarships.jpeg",
      summary: "Types, funding realities, search strategy, eligibility checks, and UESD/SSD fit.",
      sections: [
        {
          heading: "What is a scholarship?",
          noBullets: true,
          items: [
            "A scholarship is financial support awarded to a student or researcher to help meet the cost of education or academic development. Awards may recognise academic performance, financial need, leadership, research potential, professional achievement, community contribution or a combination of criteria. Some scholarships support a full degree, others fund a short course, research visit, exchange, conference or specialised training.",
            "For UESD students, scholarships can create pathways from undergraduate study into postgraduate education, research training and professional development. A student studying Sustainable Development may explore opportunities in climate adaptation, development policy, environmental governance or sustainable livelihoods. A Water Resources or WASH student may investigate water security, sanitation, hydrology or public health. Energy Sustainability and Energy and Resource Economics students may find pathways in renewable energy, energy access, resource economics and the just energy transition. Aquaculture students may connect their interests to aquatic food systems, blue economy, fisheries and sustainable production. Environmental Economics and Policy students may explore environmental valuation, climate finance and evidence-based policy."
          ]
        },
        {
          heading: "Types of scholarships",
          bulletOnly: true,
          items: [
            "{{GRAD:Fully Funded Scholarships}}: These awards cover all or most major costs associated with a program, such as full tuition fees or waivers, monthly stipends, accommodation support, health insurance, international travel, fieldwork/book allowances, or visa and settling-in grants. “Fully funded” does not automatically mean every expense is covered: verify whether stipends match local living costs, whether flights are upfront or reimbursed, and whether visa, insurance, family or fieldwork expenses are included.",
            "{{GRAD:Partially Funded Scholarships}}: These awards cover selected costs, such as tuition, accommodation, travel or a fixed contribution towards total expenses. Calculate the remaining gap in the relevant currency before accepting an offer, and do not assume part-time work can cover deficits where visa rules restrict employment.",
            "{{GRAD:Tuition-Free Scholarships}}: These programs waive tuition fees but may not provide a stipend, accommodation, insurance or travel support. A tuition-free degree can still be expensive if living costs are not covered, prepare a realistic budget for the full period of study.",
            "{{GRAD:Government-Funded Scholarships}}: Offered or supported by national governments for international cooperation and human-resource development, check country eligibility, priority fields, return-service rules, language tests and nomination procedures.",
            "{{GRAD:University-Funded Scholarships}}: Provided by universities to attract talented students and researchers, confirm whether scholarship consideration is automatic with admission or requires a separate application and whether admission and funding decisions are made together or separately.",
            "{{GRAD:Research Scholarships and Assistantships}}: Support students undertaking research, sometimes pairing tuition waivers with stipends in return for defined teaching or research duties. Read the role description carefully so workload remains compatible with academic progress."
          ]
        },
        {
          heading: "Common scholarship levels",
          items: [
            "{{GRAD:Undergraduate scholarships}}: support students pursuing bachelor's degrees, whether already enrolled at UESD or entering.",
            "{{GRAD:Master's scholarships}}: support applicants pursuing postgraduate qualifications, check whether the award accepts your bachelor's discipline or requires prerequisite courses.",
            "{{GRAD:PhD scholarships}}: support doctoral research and advanced academic training where research fit, methodological preparation and supervisor alignment matter.",
            "{{GRAD:Postdoctoral fellowships}}: support researchers who have completed a PhD.",
            "{{GRAD:Exchange and mobility scholarships}}: fund shorter periods of study, research, training or academic exchange at another institution."
          ]
        },
        {
          heading: "How to find a suitable scholarship",
          items: [
            "Identify your next step: undergraduate mobility, a taught Master's, a research Master's, a PhD, a short course, an internship or a conference.",
            "Choose a focused academic direction: climate adaptation, sustainable development policy, water security, WASH, renewable energy, resource economics, environmental policy, aquaculture or sustainable urban development.",
            "Check nationality, residency, graduation status, academic eligibility (class/GPA, prerequisites, age limits) and language requirements (confirm whether an English-medium certificate is accepted or IELTS/TOEFL is compulsory, never assume a waiver).",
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
          noBullets: true,
          items: [
            "Your degree title alone does not explain your potential. Translate your learning into the language of the opportunity by identifying the problem studied, methods practiced, stakeholders engaged and contribution hoped for. A class project on water access can demonstrate interest in water governance, a field exercise can show community engagement, a policy assignment can show analytical writing, and a research project can show data collection or analysis skills. Use official program descriptions and actual course records without claiming methods or software you have not genuinely used.",
            "{{GRAD:A strong eligibility check asks}}: Am I eligible on paper? Can I demonstrate a convincing academic fit? Can I meet the financial, language and travel conditions? Can I submit every required document by the deadline?"
          ]
        }
      ],
      content: "UNDERSTANDING SCHOLARSHIPS..."
    },
    {
      id: "guide-research-proposals",
      tileTitle: "Research Proposals",
      title: "Guide 2: Research Proposals",
      badge: "Application Guide",
      image: "./images/proposal.jpg",
      summary: "Structure, 12 core components, coherence checks, topic narrowing, and pitfalls.",
      sections: [
        {
          heading: "What is a research proposal?",
          noBullets: true,
          items: [
            "A research proposal is a structured academic document explaining a research project you intend to undertake. It identifies a problem, explains why it deserves investigation, reviews relevant knowledge and describes how the study will be conducted ethically within available time and resources. It is a reasoned plan—not a broad topic, a list of questions or a promise of results."
          ]
        },
        {
          heading: "Why is a research proposal important?",
          noBullets: true,
          items: [
            "It allows universities, supervisors and funders to assess whether you understand the problem, know the literature, can identify a defensible research gap, have selected feasible methods and can complete the work ethically within available time, budget and departmental expertise."
          ]
        },
        {
          heading: "Main components of a research proposal",
          items: [
            "{{GRAD:Research Title}}: Make the title specific, informative and manageable naming the central issue, population or system, location and, where useful, time period without promising to solve an entire national crisis.",
            "{{GRAD:Background and Introduction}}: Introduce the topic from wider context to the specific setting, connecting environmental, social and economic dimensions where genuinely relevant.",
            "{{GRAD:Problem Statement}}: Define the precise unresolved problem backed by credible evidence rather than a general concern.",
            "{{GRAD:Research Questions}}: Write clear, answerable questions linked directly to objectives without bundling unrelated questions.",
            "{{GRAD:Research Objectives}}: State one overall aim and measurable specific objectives (assess, analyse, compare, estimate, explore, map, evaluate).",
            "{{GRAD:Literature Review}}: Synthesize peer-reviewed studies, reports, theories, agreements, debates and limitations rather than listing abstracts one by one.",
            "{{GRAD:Research Gap}}: Pinpoint what existing work has not adequately explained across location, population, period, method, dataset or application.",
            "{{GRAD:Methodology}}: Detail research design, study area, units of analysis, sampling, instruments, variables, collection procedures, quantitative/qualitative analysis, quality assurance, ethics, safe data storage and limitations.",
            "{{GRAD:Expected Results and Contributions}}: Describe realistic evidence, outputs and contributions to scholarship, policy, practice or communities without claiming results are already known.",
            "{{GRAD:Timeline}}: Sequence literature review, approvals, instrument design, pilot testing, fieldwork, analysis, writing, revision and supervisor/ethics buffers.",
            "{{GRAD:Budget}}: Estimate costs transparently by activity with stated assumptions across transport, accommodation, field assistants, software, communication, equipment and contingency.",
            "{{GRAD:References}}: Match every in-text citation to an accurate, verifiable reference with DOI/URLs in the required style."
          ]
        },
        {
          heading: "How to make a proposal coherent",
          noBullets: true,
          items: [
            "A proposal is strongest when problem justifies questions, questions shape objectives, literature frames uncertainty, methodology generates valid evidence and expected contributions explain value.",
            "{{GRAD:A quick alignment test}}: For every specific objective, identify the matching research question, required data, analytical method and expected output. If any link is missing, revise the design."
          ]
        },
        {
          heading: "How to develop a strong research topic",
          noBullets: true,
          items: [
            "Narrow a real issue by population, location, period, process or outcome, verify data, software, permissions and ethics feasibility, consult lecturers or supervisors early, and align SSD themes—policy, water/WASH, energy, resource/environmental economics, aquaculture, and verified built-environment topics—with authentic evidence. For example, an SSD student interested in water security could examine factors linked to household rainwater harvesting in a selected Ghanaian district while justifying site selection and barriers."
          ]
        },
        {
          heading: "Common research proposal mistakes",
          noBullets: true,
          items: [
            "Avoid overly broad scopes, unaligned questions and objectives, unverified research gaps, infeasible methods, ignored sampling/ethics/permissions, causal claims on cross-sectional data, outdated or unverifiable citations and copying or plagiarism."
          ]
        }
      ],
      content: "RESEARCH PROPOSALS..."
    },
    {
      id: "guide-academic-cvs",
      tileTitle: "Academic CVs",
      title: "Guide 3: Academic CVs",
      badge: "Application Guide",
      image: "./images/cv.jpg",
      summary: "Sections, honest technical skills, impact bullets, layout hygiene, and pre-send checks.",
      sections: [
        {
          heading: "What is a CV?",
          noBullets: true,
          items: [
            "An academic Curriculum Vitae presents your education, research activities, experience, skills, achievements and qualifications so selection committees can verify genuine preparation quickly. Unlike a general résumé, it often foregrounds research, dissertations, presentations, methods and scholarly interests."
          ]
        },
        {
          heading: "What should an academic CV contain?",
          items: [
            "{{GRAD:Personal and Contact Information}}: Full name, regularly checked professional email, phone with country code and relevant profile links, omit national IDs, bank details, unnecessary family info and unsolicited photos.",
            "{{GRAD:Professional or Academic Profile}}: Concise 3-5-line tailored summary stating status, interests, strongest evidence and direction without generic clichés.",
            "{{GRAD:Educational Background}}: Reverse chronological order with institution, program, dates, relevant coursework, dissertation title and accurate distinctions/GPA.",
            "{{GRAD:Research Experience}}: Projects, dissertations, fieldwork, surveys, water sampling, GIS mapping, energy assessments, tools, outputs and individual vs. team roles.",
            "{{GRAD:Professional Experience}}: Internships, attachments, consulting and roles with 2-4 achievement-focused bullets.",
            "{{GRAD:Leadership and Volunteer Experience}}: Scale and personal contribution, do not equate membership with leadership.",
            "{{GRAD:Publications and Presentations}}: Clearly label published, accepted, under-review or presented work, never list drafts as publications.",
            "{{GRAD:Technical and Digital Skills}}: Honest proficiency tied to real tasks, introductory spreadsheets or GIS coursework do not equal econometric or expert GIS claims.",
            "{{GRAD:Awards and Achievements}},",
            "{{GRAD:Languages}}",
            "{{GRAD:References}} (with permission and accurate details, omit “available upon request” if unrequested)."
          ]
        },
        {
          heading: "How to write strong experience bullet points",
          noBullets: true,
          items: [
            "Use action + task/context + method/contribution + verified outcome. Replace “Worked on environmental issues” with specific survey administration or data organization and quantify only verifiable figures."
          ]
        },
        {
          heading: "Tips for preparing a strong academic CV & handling limited work experience",
          noBullets: true,
          items: [
            "Maintain clean layout, readable fonts, white space, reverse chronological order, consistent dates, working hyperlinks and a master CV tailored to each call. Foreground dissertations, fieldwork, class projects, student leadership, volunteering and verified online courses when formal employment is limited.",
            "{{GRAD:Before sending your CV}}: Read the opportunity description and underline its required skills. Make sure your CV makes the strongest matching evidence easy to find within the first half of the document."
          ]
        }
      ],
      content: "PREPARING AN ACADEMIC CV..."
    },
    {
      id: "guide-statements-motivation",
      tileTitle: "Statements & Motivation Letters",
      title: "Guide 4: Statements & Motivation Letters",
      badge: "Application Guide",
      image: "./images/statements.jpg",
      summary: "Document distinctions, narrative arc, program fit, and prompt alignment.",
      sections: [
        {
          heading: "Definitions and prompt alignment",
          noBullets: true,
          items: [
            "Motivation letters explain why you fit a specific opportunity, personal statements emphasize personal development, values, resilience and formative experiences, statements of purpose focus on academic preparation, research direction and intellectual fit, and cover letters highlight role deliverables. Follow the actual prompt rather than assumptions."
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
          noBullets: true,
          items: [
            "Show credible progression grounded in real SSD coursework or fieldwork—such as water governance or clean-energy adoption. Avoid generic statements, copying, repeating the CV verbatim, unsupported claims, wrong programme/institution names, dense paragraphs, ignored word limits and unproofread exports.",
            "{{GRAD:The strongest motivation letters are specific, evidenced and forward-looking}}: A reader should finish the letter understanding why this applicant, with this background, is applying for this particular opportunity at this point in their development."
          ]
        }
      ],
      content: "MOTIVATION LETTERS AND PERSONAL STATEMENTS..."
    },
    {
      id: "guide-conferences-workshops",
      tileTitle: "Conferences & Workshops",
      title: "Guide 5: Conferences & Workshops",
      badge: "Application Guide",
      image: "./images/conferences-workshops.jpg",
      summary: "Legitimacy checks, abstracts, funding/visa realities, participation, and follow-ups.",
      sections: [
        {
          heading: "Overview",
          noBullets: true,
          items: [
            "International conferences bring together scholars, practitioners, policymakers and students to exchange findings and ideas. Workshops usually provide more focused skills development, while symposia, summer schools, seminars and research schools may offer specialized learning or networking.",
            "For UESD students, these events can create opportunities to present dissertation findings, learn new research methods, engage with environmental policy debates and meet collaborators in fields such as climate adaptation, WASH, sustainable energy and development economics.",
            "Begin by assessing relevance and legitimacy. Review the organizer’s institutional affiliation, scientific program, speakers, previous editions, registration fees and publication claims. A conference invitation is not automatically evidence of academic quality, and acceptance to attend does not imply that travel is funded. If a call requests an abstract, follow its exact word limit and format. A research abstract normally identifies the problem, objective, methods, principal findings where available and significance. Students should not invent results for work that is incomplete, some calls allow proposals for ongoing research, while others require completed findings.",
            "Funding must be confirmed separately. An organizer may offer a registration waiver, accommodation, airfare, a fixed travel contribution or reimbursement after attendance. Before accepting, clarify whether the support covers visa costs, insurance, meals, airport transfers and local transport. Students traveling from Ghana should allow sufficient time for passport validity checks, visa processing and any institutional travel permissions. A realistic budget should include costs that are not explicitly funded. Never purchase non-refundable travel on the assumption that a scholarship or conference grant will eventually be approved.",
            "Participation should extend beyond attendance. Review the program in advance, prepare thoughtful questions, attend sessions relevant to your interests and introduce yourself professionally to researchers working on similar problems. When presenting, rehearse a concise explanation of the study’s question, methods, results and limitations. After the event, follow up respectfully with useful contacts and record how the knowledge gained can strengthen research or community work at UESD.",
            "Conference opportunities vary. Academic meetings prioritize scholarly exchange, policy forums examine governance questions, professional conferences address practice, youth summits may emphasize leadership, and workshops focus on developing particular skills. A student should first identify the event’s purpose and determine whether it invites attendance, abstracts, posters, full papers or competitive applications. A structured abstract typically summarizes the background, objective, methods, findings where available and significance, it must not report results that have not been obtained.",
            "Financial support also varies. Fully funded participation, partial support, travel grants, registration waivers and self-funded places are different offers. Ask whether airfare is booked by the organizer or reimbursed, whether accommodation and meals are included, and whether visa fees, insurance and local transport remain the participant’s responsibility. Confirm visa requirements independently and avoid non-refundable bookings before funding and travel permissions are secure.",
            "For SSD students, conference value should be demonstrated before and after the event. Prepare a concise explanation of your work, identify sessions on relevant sustainability problems, ask informed questions and follow up with researchers respectfully. Sharing new methods or insights with classmates and lecturers can turn a short event into longer-term academic benefit."
          ]
        }
      ],
      content: "INTERNATIONAL CONFERENCES AND WORKSHOPS..."
    },
    {
      id: "guide-innovative-challenges",
      tileTitle: "Innovative Challenges",
      title: "Guide 6: Innovative Challenges",
      badge: "Application Guide",
      image: "./images/innovation-challenges.jpg",
      summary: "Problem framing, feasibility, IP/ownership rules, and interdisciplinary SSD value.",
      sections: [
        {
          heading: "Overview",
          noBullets: true,
          items: [
            "Competitions and innovation challenges invite individuals or teams to address a defined problem through a concept, research-based solution, prototype, policy proposal or business idea. Hackathons are usually time-limited collaborative events, but not every challenge requires coding. SSD students can contribute knowledge of environmental systems, community needs, economics, public policy and field methods alongside teammates with design or technical expertise. Relevant themes may include renewable energy, sustainable agriculture, water quality, waste management, climate resilience and inclusive urban planning.",
            "A competitive entry begins with a precise problem and credible evidence that the problem exists. The proposed solution should identify intended users, explain how the approach works, distinguish it from existing alternatives and show how success could be measured. For example, a community water-point fault reporting concept would need to address who verifies reports, who is responsible for repairs, how false reports are handled and whether the intended users can access the reporting method. It would be premature to claim improved water access without testing the intervention.",
            "Applicants should read eligibility and intellectual-property rules carefully, particularly when working in teams. Determine whether participation is open to students, whether international travel is required, what the prize actually covers and whether organizers may use submitted ideas. Build a realistic implementation plan with costs, milestones, risks and stakeholder responsibilities. Where a prototype or pilot exists, report only observed outcomes and acknowledge limitations. Clear communication and feasibility often matter more than impressive but unsupported promises.",
            "For SSD students, strong innovation can also take the form of policy design, community engagement or improved monitoring rather than a software application. Interdisciplinary teams may be especially effective when technical solutions require an understanding of livelihoods, institutions, affordability and environmental consequences.",
            "Competitions may reward a research concept, social innovation, policy proposal, technical prototype, entrepreneurial idea or public communication. Hackathons are often intensive team events and do not always require advanced coding. SSD students can contribute domain knowledge about environmental impacts, community needs, policy design, livelihoods and economics, even when working with technical specialists.",
            "A strong entry explains a clearly evidenced problem, identifies intended users, describes a feasible solution and compares it with alternatives. The team should estimate resources, outline implementation, acknowledge risks and explain how outcomes will be evaluated. For example, a proposal to improve water-point maintenance should account for verification of reports, responsible repair agencies, ongoing operating costs and access for residents without smartphones. An untested concept should be described as a proposal rather than a proven intervention.",
            "Read eligibility, team composition, intellectual-property, data ownership and prize conditions carefully. Some challenges offer mentoring rather than cash, others may require travel or a formal business registration. Applicants should be clear about what they will retain ownership of and what organizers may publish or use."
          ]
        }
      ],
      content: "COMPETITIONS, HACKATHONS AND INNOVATION CHALLENGES..."
    },
    {
      id: "guide-fellowships-internships",
      tileTitle: "Fellowships & Internships",
      title: "Guide 7: Fellowships & Internships",
      badge: "Application Guide",
      image: "./images/fellowships.jpg",
      summary: "Matching competencies, UESD approvals/credits, logistics, and deliverables.",
      sections: [
        {
          heading: "Overview",
          noBullets: true,
          items: [
            "Fellowships support structured academic, research, leadership or professional development and may include mentorship, training, stipends or project funding. Internships provide supervised practical experience, while exchange programs allow study or research at another institution for a defined period. Related opportunities include research attachments, summer schools, visiting-student placements and research assistantships. The purpose and benefits vary widely, so applicants must read the individual terms rather than assume that every international placement is paid or fully funded.",
            "A suitable placement should build on the student’s actual competencies and future direction. An SSD student interested in environmental economics might seek policy evaluation or climate-finance research, a WASH student might consider water-quality monitoring or sanitation program support, an energy student could explore renewable-energy assessment, and a sustainable development student could contribute to community resilience projects. Students with limited technical experience can still offer literature reviews, interviews, stakeholder mapping, basic data cleaning, field coordination or report writing, provided they describe their skills accurately.",
            "Review duration, location, work hours, supervision, compensation, insurance, accommodation, travel support and visa requirements. A remote internship may be easier to combine with classes, while an in-person placement may offer richer field experience but require significant funding and time away. Students should compare the placement calendar with examinations, dissertations and compulsory academic activities, and seek approval where necessary. Confirm whether the host provides a formal acceptance letter and whether the work will be recognized by UESD.",
            "Applications should show why the host organization’s work matters to the student and what specific contribution the student can make. Evidence from coursework, field projects, volunteering and research can be as valuable as formal employment. After selection, agree on learning objectives, deliverables, reporting arrangements and ethical expectations. A meaningful internship should produce both useful work for the host and demonstrable learning for the student.",
            "Fellowships may combine training, mentorship and research responsibilities, internships are supervised practical placements, exchanges allow temporary academic study or research at another institution. Related opportunities include summer schools, research attachments, assistantships and visiting-student program. Students should assess not only prestige but also learning objectives, supervision quality, eligibility, workload, financial support and expected outputs.",
            "An SSD student might contribute to water-quality monitoring, climate-policy research, renewable-energy assessment, resource-economics analysis or community development. Relevant evidence can come from coursework, fieldwork and volunteering as well as employment. Applicants should be honest about their proficiency in spreadsheets, GIS, statistical software or laboratory methods and identify training they still need.",
            "Before accepting a placement, verify whether it is remote, hybrid or in person, whether it provides a stipend, accommodation, insurance or travel, and whether the dates conflict with lectures, examinations or dissertation work. An exchange may also require credit-transfer or leave approval from UESD. Confirm host responsibilities and obtain a written description of duties and supervision."
          ]
        }
      ],
      content: "FELLOWSHIPS, INTERNSHIPS AND EXCHANGE PROGRAMMES..."
    },
    {
      id: "guide-recommendation-letters",
      tileTitle: "Recommendation Letters",
      title: "Guide 8: Recommendation Letters",
      badge: "Application Guide",
      image: "./images/recommendation.jpg",
      summary: "Selecting referees, briefing packets, timelines, confidentiality, and etiquette.",
      sections: [
        {
          heading: "Overview",
          noBullets: true,
          items: [
            "A recommendation letter is an assessment of an applicant by someone who has directly observed their academic ability, professional conduct, research potential or leadership. Universities and funders use such letters to evaluate qualities that grades and application statements may not fully reveal. The best referee is not necessarily the most senior academic, it is someone who knows the applicant’s work well enough to provide specific, credible evidence.",
            "Students should identify potential referees early, ideally including a lecturer, dissertation supervisor, research mentor, internship supervisor or employer whose experience relates to the opportunity. Ask permission before entering a person’s name or email into an application portal. Provide the exact program, selection criteria, deadline and submission procedure, along with an updated CV and a concise explanation of the work the referee supervised. A referee who taught an SSD student in research methods, for example, may be able to comment on analytical reasoning, fieldwork discipline and the ability to complete independent assignments.",
            "Allow adequate preparation time, preferably several weeks when possible. Explain whether the reference is submitted through a secure link, institutional email or signed letter and whether the applicant may view it. Follow up politely as the deadline approaches, without pressuring the referee to exaggerate. Never fabricate a reference, impersonate a referee or provide contact details without consent. After submission, thank the referee and inform them of the application outcome when appropriate.",
            "An effective reference is specific to the selection criteria. A lecturer who supervised a dissertation may discuss independent inquiry, methodological discipline and writing, an internship supervisor may assess teamwork, reliability and practical contribution. The most senior possible referee is not always the strongest choice if they cannot describe the student’s work firsthand.",
            "Ask well in advance and provide a concise information package containing the opportunity description, deadline, submission process, current CV and a reminder of projects the referee directly observed. Explain whether a portal will email the referee automatically and whether the letter must remain confidential. Do not submit a recommendation on someone else’s behalf or pressure them to make unsupported claims.",
            "When an application asks only for contact details, obtain consent and verify the spelling of the referee’s name, institutional title and email address. Follow up politely before the deadline and thank the referee after submission. This professional courtesy supports future academic relationships."
          ]
        }
      ],
      content: "RECOMMENDATION LETTERS AND ACADEMIC REFERENCES..."
    },
    {
      id: "guide-interview-guides",
      tileTitle: "Interview Guides",
      title: "Guide 9: Interview Guides",
      badge: "Application Guide",
      image: "./images/interview.jpg",
      summary: "Common questions, evidence-based answers, logistics, and post-interview checks.",
      sections: [
        {
          heading: "Overview",
          noBullets: true,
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
      content: "SCHOLARSHIP AND FELLOWSHIP INTERVIEWS..."
    }
  ];

  // Drafts updated verbatim from attached doc (CV text excluded from visual view; CV1->CV3 images shown)
  const RESOURCE_ITEMS = [
    {
      id: "res-scholarship-draft",
      badge: "Sample Draft",
      title: "1. Scholarship Application Draft",
      summary: "Model: A scholarship motivation letter for postgraduate study in sustainable development policy. Approximate target: 500–650 words if the provider permits.",
      blocks: [
        {
          heading: "{{GRAD:Model & Complete illustrative letter}}",
          paragraphs: [
            "{{GRAD:Model}}: A scholarship motivation letter for postgraduate study in sustainable development policy. The programme and selection committee are hypothetical. Approximate target: 500–650 words if the provider permits.",
            "{{GRAD:Complete illustrative letter}}",
            "Dear Members of the Scholarship Selection Committee,",
            "I am writing to apply for the Community Resilience Postgraduate Award to support my proposed master’s studies in Sustainable Development Policy at the fictional Institute for Sustainable Communities. My academic preparation in sustainable development has encouraged me to examine how environmental policies can be translated into practical improvements in communities. I am particularly interested in how local institutions can strengthen climate adaptation and equitable access to essential services. The scholarship would allow me to deepen the research and policy-analysis skills needed to pursue this direction.",
            "During my undergraduate studies at the University of Environment and Sustainable Development in Ghana, I became increasingly interested in the relationship between environmental risks, household livelihoods and public decision-making. In a course project examining household responses to seasonal water shortages, my team developed a short questionnaire, discussed ethical data collection and organised responses into descriptive summaries. My specific responsibility was to review the questionnaire for clarity and prepare a brief explanation of patterns in the responses. This experience taught me that a technically sound intervention may still fail if community priorities and institutional responsibilities are not understood.",
            "My academic development has also been shaped by group assignments and community-oriented learning. In a class exercise, I worked with colleagues to compare alternative approaches to improving local waste collection. We considered affordability, participation, implementation responsibilities and potential environmental benefits. The exercise strengthened my ability to examine a sustainability challenge from more than one perspective and to communicate findings clearly to different audiences. It also made me aware of the limits of my current training, particularly in policy evaluation and applied research design.",
            "I am drawn to the proposed Master’s programme because its curriculum combines policy analysis, research methods and sustainability governance. Training in programme evaluation would help me assess whether interventions achieve their intended outcomes and who benefits from them. I would also value opportunities to work with peers from different disciplinary backgrounds, because climate adaptation and sustainable development require cooperation across economics, environmental science and public administration. I am especially interested in developing the methodological discipline to evaluate programmes responsibly.",
            "After postgraduate study, my goal is to contribute to evidence-informed sustainability programmes in Ghana, with particular attention to local adaptation planning and essential services. In the near term, I hope to support research and monitoring activities that help organisations understand community needs and assess project results. Over time, I would like to collaborate with public institutions, researchers and communities on practical policies that are both environmentally responsible and socially inclusive. I understand that meaningful impact depends on sustained work, partnerships and careful evaluation rather than a single qualification.",
            "The scholarship would reduce the financial barriers to advanced study and allow me to devote appropriate time to academic work and research training. I would bring curiosity, experience of collaborative student projects and a commitment to accurate, ethical communication. Thank you for considering my application. I would welcome the opportunity to contribute to the programme and to develop the skills needed for responsible sustainability practice.",
            "Yours faithfully,Joe Bempong {{ITAL:(fictional applicant)}}"
          ]
        },
        {
          heading: "{{GRAD:HOW TO ADAPT & Why the structure works}}",
          paragraphs: [
            "{{GRAD:HOW TO ADAPT}}: Replace the fictional award and university with the exact official names. Substitute the invented projects with your real dissertation, fieldwork, leadership or coursework. Show your own role and evidence, then connect the provider’s verified curriculum to a realistic goal. Do not copy the applicant’s claims.",
            "{{GRAD:Why the structure works}}"
          ],
          bullets: [
            "Opening: exact award, proposed degree, focused academic purpose.",
            "Preparation: specific coursework or research evidence with an individual contribution.",
            "Development: a second example showing skills and awareness of limitations.",
            "Fit: verified courses, research methods or institutional strengths.",
            "Future direction: credible near-term and long-term contributions.",
            "Close: funding rationale, personal value and professional thanks."
          ]
        }
      ],
      content: [
        "1. Scholarship Application Draft",
        "Model: A scholarship motivation letter for postgraduate study in sustainable development policy. The programme and selection committee are hypothetical. Approximate target: 500–650 words if the provider permits.",
        "Complete illustrative letter",
        "Dear Members of the Scholarship Selection Committee,",
        "I am writing to apply for the Community Resilience Postgraduate Award to support my proposed master’s studies in Sustainable Development Policy at the fictional Institute for Sustainable Communities. My academic preparation in sustainable development has encouraged me to examine how environmental policies can be translated into practical improvements in communities. I am particularly interested in how local institutions can strengthen climate adaptation and equitable access to essential services. The scholarship would allow me to deepen the research and policy-analysis skills needed to pursue this direction.",
        "During my undergraduate studies at the University of Environment and Sustainable Development in Ghana, I became increasingly interested in the relationship between environmental risks, household livelihoods and public decision-making. In a course project examining household responses to seasonal water shortages, my team developed a short questionnaire, discussed ethical data collection and organised responses into descriptive summaries. My specific responsibility was to review the questionnaire for clarity and prepare a brief explanation of patterns in the responses. This experience taught me that a technically sound intervention may still fail if community priorities and institutional responsibilities are not understood.",
        "My academic development has also been shaped by group assignments and community-oriented learning. In a class exercise, I worked with colleagues to compare alternative approaches to improving local waste collection. We considered affordability, participation, implementation responsibilities and potential environmental benefits. The exercise strengthened my ability to examine a sustainability challenge from more than one perspective and to communicate findings clearly to different audiences. It also made me aware of the limits of my current training, particularly in policy evaluation and applied research design.",
        "I am drawn to the proposed Master’s programme because its curriculum combines policy analysis, research methods and sustainability governance. Training in programme evaluation would help me assess whether interventions achieve their intended outcomes and who benefits from them. I would also value opportunities to work with peers from different disciplinary backgrounds, because climate adaptation and sustainable development require cooperation across economics, environmental science and public administration. I am especially interested in developing the methodological discipline to evaluate programmes responsibly.",
        "After postgraduate study, my goal is to contribute to evidence-informed sustainability programmes in Ghana, with particular attention to local adaptation planning and essential services. In the near term, I hope to support research and monitoring activities that help organisations understand community needs and assess project results. Over time, I would like to collaborate with public institutions, researchers and communities on practical policies that are both environmentally responsible and socially inclusive. I understand that meaningful impact depends on sustained work, partnerships and careful evaluation rather than a single qualification.",
        "The scholarship would reduce the financial barriers to advanced study and allow me to devote appropriate time to academic work and research training. I would bring curiosity, experience of collaborative student projects and a commitment to accurate, ethical communication. Thank you for considering my application. I would welcome the opportunity to contribute to the programme and to develop the skills needed for responsible sustainability practice.",
        "Yours faithfully,Joe Bempong (fictional applicant)",
        "HOW TO ADAPT: Replace the fictional award and university with the exact official names. Substitute the invented projects with your real dissertation, fieldwork, leadership or coursework. Show your own role and evidence, then connect the provider’s verified curriculum to a realistic goal. Do not copy the applicant’s claims.",
        "Why the structure works",
        "Opening: exact award, proposed degree, focused academic purpose.",
        "Preparation: specific coursework or research evidence with an individual contribution.",
        "Development: a second example showing skills and awareness of limitations.",
        "Fit: verified courses, research methods or institutional strengths.",
        "Future direction: credible near-term and long-term contributions.",
        "Close: funding rationale, personal value and professional thanks."
      ].join("\n\n")
    },
    {
      id: "res-proposal-draft",
      badge: "Sample Draft",
      title: "Short Research Proposal and Personal Statement",
      summary: "These are two different application documents. A research concept note explains a feasible study; a personal statement explains the applicant’s preparation and motivation.",
      blocks: [
        {
          heading: "{{GRAD:Overview}}",
          paragraphs: [
            "These are two different application documents. A research concept note explains a feasible study; a personal statement explains the applicant’s preparation and motivation. The following examples use a common WASH theme but must be tailored separately."
          ]
        },
        {
          heading: "{{GRAD:A. Illustrative short research concept note}}",
          paragraphs: [
            "{{GRAD:Working title}}: {{ITAL:Household water reliability and coping practices in a selected peri-urban community in Ghana}}",
            "{{GRAD:Background and rationale}}. Reliable water access is central to health, livelihoods and sustainable community development. In communities where households experience intermittent supply, people may rely on stored water, purchased water or alternative sources. The costs and practical implications of these responses can differ across households. This proposed study would explore how households describe water reliability and the coping practices they adopt. The existence and scale of these challenges in the selected site would first need to be established through local records and a review of published literature.",
            "{{GRAD:Problem statement}}. Although water access is often measured through the presence of an improved source, that indicator may not fully capture continuity of service or the time and expense associated with coping during interruptions. The precise local evidence gap must be established through a systematic review of existing studies and service information. This concept therefore proposes a bounded investigation of perceived reliability and household responses, rather than assuming that no previous research exists.",
            "{{GRAD:Research aim and questions}}. The overall aim is to examine household experiences of water-service reliability and the strategies used when supply is interrupted. The study asks: How do participating households describe the frequency and duration of interruptions? What coping practices do they report? Which household characteristics and service experiences appear associated with particular coping practices? These questions are exploratory and do not assume causal relationships.",
            "{{GRAD:Proposed methods}}. A cross-sectional mixed-method design would combine a structured household questionnaire with a small number of semi-structured interviews involving relevant community or service stakeholders. The sampling frame and sample size would be determined after assessing the study population, available resources and appropriate statistical or qualitative justification. The questionnaire would record perceived interruptions, alternative sources, storage practices and reported costs. Interviews would explore service responsibilities and practical barriers. Descriptive statistics and carefully justified association tests could summarise survey patterns; thematic analysis would be used for interview data. The two sources would be compared to identify converging or contrasting accounts.",
            "{{GRAD:Ethics and limitations}}. Participation would be voluntary and based on informed consent. Personal identifiers would be minimised, files securely stored and any required institutional ethics approval obtained before data collection. Self-reported experiences may be affected by recall error, and a cross-sectional design cannot establish causation. Findings from one community would not automatically represent all of Ghana.",
            "{{GRAD:Expected contribution and feasibility}}. The proposed output would be a descriptive account of household coping practices and practical questions for service planning, rather than a claim that the study will solve water insecurity. An indicative six-month schedule would allocate the first month to literature and site scoping, the second to permissions and instrument design, the third and fourth to fieldwork, the fifth to analysis and the sixth to writing and revision. A real proposal would add a costed budget, verified literature, supervisor feedback and the exact format required by the funder.",
            "{{GRAD:HOW TO ADAPT}}: Before using this structure, define an actual location, cite authentic studies, justify sampling and analysis, obtain permissions and adapt the scope to the degree level. Never present the proposed methods as completed research or invent results."
          ]
        },
        {
          heading: "{{GRAD:B. Illustrative personal statement}}",
          paragraphs: [
            "My interest in water governance developed from a growing awareness that environmental services are shaped not only by infrastructure but also by institutions and household circumstances. As a fictional undergraduate student in a sustainability-related programme at UESD, I became interested in how communities respond when water services are unreliable and how those experiences are represented in planning decisions.",
            "A classroom exercise on water access introduced me to the importance of asking precise questions before proposing solutions. In the exercise, my group considered the differences between access to a water source, continuity of supply and affordability. I contributed by organising discussion notes and identifying questions that a household survey could investigate. The experience helped me recognise that an apparently straightforward development indicator may conceal important differences in everyday experience.",
            "I also learned that effective research requires humility. Early in my studies, I tended to assume that a strong environmental argument was enough to justify an intervention. Through research-methods teaching and feedback on written assignments, I began to appreciate the need for credible evidence, ethical engagement and an understanding of uncertainty. I now want to strengthen my ability to design studies, analyse data and communicate findings in ways that are useful to both researchers and practitioners.",
            "Postgraduate training in water policy and applied research would help me move from broad concern to disciplined investigation. I hope to learn how to assess programmes, interpret evidence responsibly and work with communities and institutions. My longer-term goal is to contribute to water-service planning and evaluation in Ghana. I do not claim to have resolved these challenges; rather, I see advanced study as an opportunity to build the skills and partnerships necessary to make a meaningful contribution.",
            "I would bring a willingness to learn, experience of collaborative academic work and a commitment to ethical research. I am motivated by the prospect of connecting rigorous study with practical questions that matter to communities.",
            "{{GRAD:HOW TO ADAPT}}: A personal statement should tell a genuine intellectual and personal journey. Replace all fictional experiences and avoid copying the research concept note word for word. Follow the actual prompt, which may ask for different themes."
          ]
        }
      ],
      content: [
        "Short Research Proposal and Personal Statement",
        "These are two different application documents. A research concept note explains a feasible study; a personal statement explains the applicant’s preparation and motivation. The following examples use a common WASH theme but must be tailored separately.",
        "A. Illustrative short research concept note",
        "Working title: Household water reliability and coping practices in a selected peri-urban community in Ghana",
        "Background and rationale. Reliable water access is central to health, livelihoods and sustainable community development. In communities where households experience intermittent supply, people may rely on stored water, purchased water or alternative sources. The costs and practical implications of these responses can differ across households. This proposed study would explore how households describe water reliability and the coping practices they adopt. The existence and scale of these challenges in the selected site would first need to be established through local records and a review of published literature.",
        "Problem statement. Although water access is often measured through the presence of an improved source, that indicator may not fully capture continuity of service or the time and expense associated with coping during interruptions. The precise local evidence gap must be established through a systematic review of existing studies and service information. This concept therefore proposes a bounded investigation of perceived reliability and household responses, rather than assuming that no previous research exists.",
        "Research aim and questions. The overall aim is to examine household experiences of water-service reliability and the strategies used when supply is interrupted. The study asks: How do participating households describe the frequency and duration of interruptions? What coping practices do they report? Which household characteristics and service experiences appear associated with particular coping practices? These questions are exploratory and do not assume causal relationships.",
        "Proposed methods. A cross-sectional mixed-method design would combine a structured household questionnaire with a small number of semi-structured interviews involving relevant community or service stakeholders. The sampling frame and sample size would be determined after assessing the study population, available resources and appropriate statistical or qualitative justification. The questionnaire would record perceived interruptions, alternative sources, storage practices and reported costs. Interviews would explore service responsibilities and practical barriers. Descriptive statistics and carefully justified association tests could summarise survey patterns; thematic analysis would be used for interview data. The two sources would be compared to identify converging or contrasting accounts.",
        "Ethics and limitations. Participation would be voluntary and based on informed consent. Personal identifiers would be minimised, files securely stored and any required institutional ethics approval obtained before data collection. Self-reported experiences may be affected by recall error, and a cross-sectional design cannot establish causation. Findings from one community would not automatically represent all of Ghana.",
        "Expected contribution and feasibility. The proposed output would be a descriptive account of household coping practices and practical questions for service planning, rather than a claim that the study will solve water insecurity. An indicative six-month schedule would allocate the first month to literature and site scoping, the second to permissions and instrument design, the third and fourth to fieldwork, the fifth to analysis and the sixth to writing and revision. A real proposal would add a costed budget, verified literature, supervisor feedback and the exact format required by the funder.",
        "HOW TO ADAPT: Before using this structure, define an actual location, cite authentic studies, justify sampling and analysis, obtain permissions and adapt the scope to the degree level. Never present the proposed methods as completed research or invent results.",
        "B. Illustrative personal statement",
        "My interest in water governance developed from a growing awareness that environmental services are shaped not only by infrastructure but also by institutions and household circumstances. As a fictional undergraduate student in a sustainability-related programme at UESD, I became interested in how communities respond when water services are unreliable and how those experiences are represented in planning decisions.",
        "A classroom exercise on water access introduced me to the importance of asking precise questions before proposing solutions. In the exercise, my group considered the differences between access to a water source, continuity of supply and affordability. I contributed by organising discussion notes and identifying questions that a household survey could investigate. The experience helped me recognise that an apparently straightforward development indicator may conceal important differences in everyday experience.",
        "I also learned that effective research requires humility. Early in my studies, I tended to assume that a strong environmental argument was enough to justify an intervention. Through research-methods teaching and feedback on written assignments, I began to appreciate the need for credible evidence, ethical engagement and an understanding of uncertainty. I now want to strengthen my ability to design studies, analyse data and communicate findings in ways that are useful to both researchers and practitioners.",
        "Postgraduate training in water policy and applied research would help me move from broad concern to disciplined investigation. I hope to learn how to assess programmes, interpret evidence responsibly and work with communities and institutions. My longer-term goal is to contribute to water-service planning and evaluation in Ghana. I do not claim to have resolved these challenges; rather, I see advanced study as an opportunity to build the skills and partnerships necessary to make a meaningful contribution.",
        "I would bring a willingness to learn, experience of collaborative academic work and a commitment to ethical research. I am motivated by the prospect of connecting rigorous study with practical questions that matter to communities.",
        "HOW TO ADAPT: A personal statement should tell a genuine intellectual and personal journey. Replace all fictional experiences and avoid copying the research concept note word for word. Follow the actual prompt, which may ask for different themes."
      ].join("\n\n")
    },
    {
      id: "res-cv-draft",
      badge: "CV Pages 1–3",
      title: "Drafted Academic CV (CV1 → CV3)",
      summary: "Exact visual CV pages arranged from CV1 to CV3 (cv1.png, cv2.png, cv3.png).",
      cvImages: [
        { src: "./images/cv1.png", label: "CV1", alt: "Drafted Academic CV Page 1 (CV1)" },
        { src: "./images/cv2.png", label: "CV2", alt: "Drafted Academic CV Page 2 (CV2)" },
        { src: "./images/cv3.png", label: "CV3", alt: "Drafted Academic CV Page 3 (CV3)" }
      ],
      content: [
        "Drafted Academic CV (CV1 -> CV3)",
        "Visual pages arranged in order: ./images/cv1.png, ./images/cv2.png, ./images/cv3.png"
      ].join("\n")
    }
  ];

  window.GUIDE_ITEMS = GUIDE_ITEMS;
  window.RESOURCE_ITEMS = RESOURCE_ITEMS;

  const modalFormatStyle = document.createElement("style");
  modalFormatStyle.textContent = `
    .modal-sec {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 24px;
    }
    .modal-sec h4 {
      text-align: center;
      margin: 0 0 14px;
      font-weight: 900;
      font-size: 1.06rem;
    }
    .modal-sec .guide-entry,
    .modal-sec .guide-bullet-list {
      width: 100%;
      align-self: stretch;
    }
    .modal-sec .guide-entry {
      margin: 0 0 14px;
      padding: 13px 16px;
      border-radius: 14px;
      background: rgba(6, 78, 59, 0.04);
      border-left: 3px solid rgba(11, 110, 67, 0.5);
      line-height: 1.78;
    }
    .modal-sec .guide-bullet-list {
      list-style: disc;
      margin: 0 0 14px;
      padding-left: 24px;
    }
    .modal-sec .guide-bullet-item {
      margin: 0 0 12px;
      line-height: 1.72;
    }
    .grad-highlight {
      display: inline;
      font-weight: 800;
      background: linear-gradient(90deg, #064e3b 0%, #0ea5e9 38%, #d97706 72%, #e11d48 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      -webkit-text-fill-color: transparent;
    }
    .grad-italic {
      display: inline;
      font-style: italic;
      font-weight: 600;
      background: linear-gradient(90deg, #7c3aed 0%, #0284c7 45%, #db2777 85%, #ea580c 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      -webkit-text-fill-color: transparent;
    }
    .cv-gallery {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
    }
    .cv-page-frame {
      border: 1px solid rgba(6, 78, 59, 0.18);
      border-radius: 14px;
      overflow: hidden;
      background: #ffffff;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
    }
    .cv-page-tag {
      padding: 8px 14px;
      font-size: 0.8rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      background: linear-gradient(90deg, rgba(6,78,59,0.08), rgba(14,165,233,0.10), rgba(217,119,6,0.10));
      border-bottom: 1px solid rgba(6, 78, 59, 0.12);
    }
    .cv-page-img {
      display: block;
      width: 100%;
      height: auto;
      min-height: 160px;
      background: #f8fafc;
    }
    .cv-img-fallback {
      padding: 12px 14px;
      font-size: 0.85rem;
      color: #b91c1c;
      background: #fef2f2;
      border-top: 1px solid #fecaca;
    }
  `;
  document.head.appendChild(modalFormatStyle);

  const guidesGrid = document.getElementById("guidesGrid");
  const resourceGrid = document.getElementById("resourceGrid");
  const searchInput = document.getElementById("guideSearch");
  const modal = document.getElementById("resourceModal");
  const rBadge = document.getElementById("rBadge");
  const rTitle = document.getElementById("rTitle");
  const rSummary = document.getElementById("rSummary");
  const rContent = document.getElementById("rContent");
  let activeCopyText = "";

  function sanitizeRenderedGradNodes(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
      if (/\{+\s*(GRAD|ITAL)\s*:/i.test(current.nodeValue || "")) {
        textNodes.push(current);
      }
    }
    textNodes.forEach((node) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = formatEntryHtml(node.nodeValue);
      node.replaceWith.apply(node, Array.from(wrapper.childNodes));
    });
  }

  function resolveImageCandidates(relPath) {
    const clean = String(relPath || "").replace(/^\.\//, "");
    const scriptEl = document.currentScript || document.querySelector('script[src*="updated_resources_2"]');
    const candidates = [relPath, "./" + clean, "/" + clean];
    if (scriptEl && scriptEl.src) {
      try {
        const base = new URL(".", scriptEl.src).href;
        candidates.push(new URL(clean, base).href);
      } catch (_) {}
    }
    return Array.from(new Set(candidates));
  }

  function renderCvGallery(cvImages) {
    const gallery = document.createElement("div");
    gallery.className = "cv-gallery";
    (cvImages || []).forEach((page, idx) => {
      const frame = document.createElement("div");
      frame.className = "cv-page-frame";

      const tag = document.createElement("div");
      tag.className = "cv-page-tag";
      tag.innerHTML = '<span class="grad-highlight">' + escapeHtml(page.label || "CV" + (idx + 1)) + "</span>";
      frame.appendChild(tag);

      const img = document.createElement("img");
      img.className = "cv-page-img";
      img.alt = page.alt || ("CV Page " + (idx + 1));

      const candidates = resolveImageCandidates(page.src);
      let attempt = 0;
      img.onerror = () => {
        attempt += 1;
        if (attempt < candidates.length) {
          img.src = candidates[attempt];
        } else if (!frame.querySelector(".cv-img-fallback")) {
          const note = document.createElement("div");
          note.className = "cv-img-fallback";
          note.textContent = "Image not found at " + page.src + " (check that cv1.png, cv2.png, cv3.png are uploaded to your images folder).";
          frame.appendChild(note);
        }
      };
      img.src = candidates[0];
      frame.appendChild(img);

      gallery.appendChild(frame);
    });
    return gallery;
  }

  function openModal(item) {
    rBadge.textContent = item.badge || "Resource";
    rTitle.textContent = item.title;
    rSummary.textContent = restoreDocumentHyphens(item.summary || "");
    rContent.innerHTML = "";

    if (Array.isArray(item.sections) && item.sections.length) {
      item.sections.forEach((sec) => {
        const box = document.createElement("div");
        box.className = "modal-sec";
        const h = document.createElement("h4");
        h.innerHTML = formatEntryHtml(sec.heading);
        box.appendChild(h);
        if (sec.noBullets) {
          (sec.items || []).forEach((line) => {
            const p = document.createElement("p");
            p.className = "guide-entry";
            p.innerHTML = formatEntryHtml(line);
            box.appendChild(p);
          });
        } else {
          const ul = document.createElement("ul");
          ul.className = "guide-bullet-list";
          (sec.items || []).forEach((line) => {
            const li = document.createElement("li");
            li.className = "guide-bullet-item";
            li.innerHTML = formatEntryHtml(line);
            ul.appendChild(li);
          });
          box.appendChild(ul);
        }
        rContent.appendChild(box);
      });
    } else if (Array.isArray(item.cvImages) && item.cvImages.length) {
      rContent.appendChild(renderCvGallery(item.cvImages));
    } else if (Array.isArray(item.blocks) && item.blocks.length) {
      item.blocks.forEach((blk) => {
        const box = document.createElement("div");
        box.className = "modal-sec";
        const h = document.createElement("h4");
        h.innerHTML = formatEntryHtml(blk.heading);
        box.appendChild(h);
        (blk.paragraphs || []).forEach((line) => {
          const p = document.createElement("p");
          p.className = "guide-entry";
          p.innerHTML = formatEntryHtml(line);
          box.appendChild(p);
        });
        if (Array.isArray(blk.bullets) && blk.bullets.length) {
          const ul = document.createElement("ul");
          ul.className = "guide-bullet-list";
          blk.bullets.forEach((line) => {
            const li = document.createElement("li");
            li.className = "guide-bullet-item";
            li.innerHTML = formatEntryHtml(line);
            ul.appendChild(li);
          });
          box.appendChild(ul);
        }
        rContent.appendChild(box);
      });
    } else {
      const pre = document.createElement("pre");
      pre.className = "draft-pre";
      pre.textContent = stripGuideTokens(item.content || "");
      rContent.appendChild(pre);
    }

    sanitizeRenderedGradNodes(rContent);
    activeCopyText = stripGuideTokens(item.content || "");
    modal.classList.add("open");
  }

  window.copyResourceText = function () {
    navigator.clipboard?.writeText(activeCopyText);
    const btn = document.getElementById("copyResourceBtn") || document.getElementById("copyModalBtn");
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = prev || "Copy Text"), 1400);
    }
  };

  function renderGuides(filterText = "") {
    if (!guidesGrid) return;
    const q = String(filterText || "").trim().toLowerCase();
    const filtered = GUIDE_ITEMS.filter(
      (g) =>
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
        .slice(0, 4)
        .map((s) => '<span class="pill">' + escapeHtml(s.heading) + "</span>")
        .join("");
      card.innerHTML =
        '<div class="guide-banner">' +
        "<h3>" + escapeHtml(g.title) + "</h3>" +
        '<span class="guide-badge">' + escapeHtml(g.badge) + "</span>" +
        "</div>" +
        '<div class="guide-body">' +
        '<p class="guide-summary">' + escapeHtml(restoreDocumentHyphens(g.summary)) + "</p>" +
        '<div class="guide-pills">' + pillsHtml + "</div>" +
        '<div class="guide-actions">' +
        '<button class="btn btn-primary" type="button">Read Guide</button>' +
        '<button class="btn btn-ghost" type="button">Copy</button>' +
        "</div>" +
        "</div>";
      const [readBtn, copyBtn] = card.querySelectorAll("button");
      readBtn.addEventListener("click", () => openModal(g));
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(stripGuideTokens(g.content || ""));
        copyBtn.textContent = "Copied";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
      });
      guidesGrid.appendChild(card);
    });
  }

  function renderDrafts() {
    if (!resourceGrid) return;
    resourceGrid.innerHTML = "";
    RESOURCE_ITEMS.forEach((item) => {
      const card = document.createElement("article");
      card.className = "draft-card";
      card.innerHTML =
        '<span class="pill" style="align-self:flex-start;">' + escapeHtml(item.badge) + "</span>" +
        '<h3 class="grad-highlight" style="font-size:1rem;">' + escapeHtml(item.title) + "</h3>" +
        '<p class="guide-summary">' + escapeHtml(restoreDocumentHyphens(item.summary)) + "</p>" +
        '<button class="btn btn-ghost" type="button" style="margin-top:auto;">Open Template</button>';
      card.querySelector("button").addEventListener("click", () => openModal(item));
      resourceGrid.appendChild(card);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderGuides(e.target.value));
  }
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }
  const copyModalBtn = document.getElementById("copyModalBtn");
  if (copyModalBtn) {
    copyModalBtn.addEventListener("click", function () {
      navigator.clipboard?.writeText(activeCopyText);
      this.textContent = "Copied";
      setTimeout(() => (this.textContent = "Copy"), 1400);
    });
  }
  if (rContent) {
    new MutationObserver(() => sanitizeRenderedGradNodes(rContent)).observe(rContent, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
  renderGuides();
  renderDrafts();
})();
