(function () {
  "use strict";

  const GUIDE_ITEMS = [
    {
      id: "guide-understanding-scholarships",
      tileTitle: "Understanding Scholarships",
      title: "Guide 1: Understanding Scholarships",
      badge: "Application Guide",
      image: "./images/understanding-scholarships.jpeg",
      summary: "How fully funded, tuition-waiver, and merit awards work, plus eligibility checks and timeline planning.",
      sections: [
        {
          heading: "Award Types & Coverage",
          items: [
            "Fully funded awards typically cover tuition, stipend, airfare, and health insurance.",
            "Partial or tuition-only awards require separate living or mobility funding.",
            "Confirm whether dependents, visa fees, or bench fees are included."
          ]
        },
        {
          heading: "Eligibility & Screening",
          items: [
            "Verify citizenship, degree-level, GPA/grade equivalents, and work-experience minimums.",
            "Check language test waivers (medium-of-instruction letters vs. IELTS/TOEFL)."
          ]
        },
        {
          heading: "Application Sequencing",
          items: [
            "Map deadlines backwards by 8–12 weeks for transcripts, referees, and portal drafts.",
            "Apply to both university-linked scholarships and external bilateral/foundation calls."
          ]
        }
      ],
      content: [
        "GUIDE 1: UNDERSTANDING SCHOLARSHIPS",
        "1. Award Types & Coverage: Verify tuition, stipend, travel, insurance, and research allowances.",
        "2. Eligibility & Screening: Confirm nationality, academic standing, and language-waiver rules.",
        "3. Sequencing: Work backward 8-12 weeks for transcripts, referee letters, and portal review."
      ].join("\n")
    },
    {
      id: "guide-research-proposals",
      tileTitle: "Research Proposals",
      title: "Guide 2: Research Proposals",
      badge: "Application Guide",
      image: "./images/proposal.jpg",
      summary: "Structuring problem statements, research questions, methodology, feasibility, and expected sustainability impact.",
      sections: [
        {
          heading: "Core Proposal Architecture",
          items: [
            "Title & Context: State the empirical gap and why it matters now.",
            "Objectives & Questions: Keep 2–3 specific, testable questions aligned with your methods.",
            "Methodology & Data: Specify datasets, sampling, tools (e.g., GIS, modeling, surveys), and ethics."
          ]
        },
        {
          heading: "Feasibility & Impact",
          items: [
            "Include a realistic workplan/Gantt timeline across semesters or grant quarters.",
            "Articulate policy, community, or scientific outputs for Ghana and West Africa."
          ]
        }
      ],
      content: [
        "GUIDE 2: RESEARCH PROPOSALS",
        "1. Context & Gap: Define the problem, literature gap, and urgency.",
        "2. Questions & Methods: Align 2-3 focused questions with data sources and analytical tools.",
        "3. Timeline & Impact: Show semester-by-semester feasibility and real-world uptake."
      ].join("\n")
    },
    {
      id: "guide-academic-cvs",
      tileTitle: "Academic CVs",
      title: "Guide 3: Academic CVs",
      badge: "Application Guide",
      image: "./images/cv.jpg",
      summary: "Presenting degrees, research outputs, technical stacks, leadership roles, and measurable outcomes clearly.",
      sections: [
        {
          heading: "Recommended Order",
          items: [
            "Header & Contact details + ORCID/portfolio/LinkedIn links.",
            "Education (reverse chronological) with thesis/capstone titles and honors.",
            "Research Experience, Publications/Working Papers, Technical Skills, and Leadership."
          ]
        },
        {
          heading: "Impact Bullets",
          items: [
            "Lead with action verbs, tools/methods used, and quantified scope or deliverables.",
            "Keep formatting scannable: consistent dates, clean margins, zero dense paragraphs."
          ]
        }
      ],
      content: [
        "GUIDE 3: ACADEMIC CVS",
        "1. Order: Contact, Education, Research/Project Experience, Skills, Leadership, Referees.",
        "2. Bullets: Action verb + method/tool + measurable outcome.",
        "3. Hygiene: Reverse-chronological dates, consistent typography, verified links."
      ].join("\n")
    },
    {
      id: "guide-statements-motivation",
      tileTitle: "Statements & Motivation Letters",
      title: "Guide 4: Statements & Motivation Letters",
      badge: "Application Guide",
      image: "./images/statements.jpg",
      summary: "Connecting past academic evidence, specific program fit, and post-program contributions into a cohesive narrative.",
      sections: [
        {
          heading: "Narrative Arc",
          items: [
            "Opening hook grounded in a concrete problem or field observation.",
            "Evidence paragraphs linking coursework, projects, and leadership to readiness.",
            "Program fit naming specific labs, modules, faculty themes, or datasets."
          ]
        },
        {
          heading: "Common Pitfalls to Avoid",
          items: [
            "Generic praise copied across institutions without tailoring.",
            "Repeating your CV line-by-line instead of explaining motivation and growth."
          ]
        }
      ],
      content: [
        "GUIDE 4: STATEMENTS & MOTIVATION LETTERS",
        "1. Hook & Trajectory: Connect lived/academic motivation to clear preparation.",
        "2. Fit: Reference specific courses, supervisors, or research groups.",
        "3. Return Value: State concrete post-graduation impact."
      ].join("\n")
    },
    {
      id: "guide-conferences-workshops",
      tileTitle: "Conferences & Workshops",
      title: "Guide 5: Conferences & Workshops",
      badge: "Application Guide",
      image: "./images/conferences-workshops.jpg",
      summary: "Abstract framing, travel-grant applications, poster/talk preparation, and academic networking etiquette.",
      sections: [
        {
          heading: "Abstract & Travel Grants",
          items: [
            "Summarize background, methods, preliminary/final findings, and policy relevance within word caps.",
            "Document early-career status, presenter acceptance, and itemized travel/visa estimates."
          ]
        },
        {
          heading: "On-Site & Follow-Up",
          items: [
            "Prepare a 60-second pitch and clean visual slides/poster.",
            "Send concise follow-up notes within 48 hours referencing your actual conversation."
          ]
        }
      ],
      content: [
        "GUIDE 5: CONFERENCES & WORKSHOPS",
        "1. Abstracts: Problem, method, key result, and takeaway within strict limits.",
        "2. Funding: Pair acceptance proof with transparent budget and visa timelines.",
        "3. Follow-Up: Concise post-session emails with links to your work."
      ].join("\n")
    },
    {
      id: "guide-innovative-challenges",
      tileTitle: "Innovative Challenges",
      title: "Guide 6: Innovative Challenges",
      badge: "Application Guide",
      image: "./images/innovation-challenges.jpg",
      summary: "Pitching viable sustainability solutions, user validation, unit economics, and team execution for hackathons and grants.",
      sections: [
        {
          heading: "Winning Pitch Elements",
          items: [
            "Quantified beneficiary pain point and why existing solutions fall short.",
            "Working prototype, pilot evidence, or clear technical architecture.",
            "Revenue/sustainability model, regulatory awareness, and milestone budget."
          ]
        },
        {
          heading: "Judge Readiness",
          items: [
            "Anticipate questions on adoption barriers, maintenance costs, and equity."
          ]
        }
      ],
      content: [
        "GUIDE 6: INNOVATIVE CHALLENGES",
        "1. Problem & Proof: Quantify target users and validate demand.",
        "2. Solution & Moat: Show architecture, feasibility, and differentiation.",
        "3. Execution: Define milestones, budget use, and team roles."
      ].join("\n")
    },
    {
      id: "guide-fellowships-internships",
      tileTitle: "Fellowships & Internships",
      title: "Guide 7: Fellowships & Internships",
      badge: "Application Guide",
      image: "./images/fellowships.jpg",
      summary: "Positioning applied skills for policy think tanks, NGOs, UN/research bodies, and industry placements.",
      sections: [
        {
          heading: "What Selection Panels Look For",
          items: [
            "Deliverable orientation: policy briefs, data pipelines, stakeholder workshops, and reports.",
            "Cross-cultural collaboration and ability to work under shifting deadlines."
          ]
        },
        {
          heading: "Application Strategy",
          items: [
            "Mirror keywords from the Terms of Reference using authentic project examples.",
            "Include a compact portfolio or work-sample index where permitted."
          ]
        }
      ],
      content: [
        "GUIDE 7: FELLOWSHIPS & INTERNSHIPS",
        "1. Deliverables: Highlight reports, analyses, and stakeholder coordination.",
        "2. TOR Alignment: Map past work directly to required competencies.",
        "3. Portfolio: Curate 2-3 concise, shareable work samples."
      ].join("\n")
    },
    {
      id: "guide-recommendation-letters",
      tileTitle: "Recommendation Letters",
      title: "Guide 8: Recommendation Letters",
      badge: "Application Guide",
      image: "./images/recommendation.jpg",
      summary: "Selecting strong referees, sharing briefing packets, respecting deadlines, and managing polite reminders.",
      sections: [
        {
          heading: "Briefing Packet Essentials",
          items: [
            "Share target program/grant links, deadlines, portal instructions, and your CV/draft.",
            "Provide 3–4 bulleted reminders of specific courses, projects, or leadership moments."
          ]
        },
        {
          heading: "Etiquette & Follow-Through",
          items: [
            "Ask at least 3–4 weeks ahead and confirm whether letters are confidential.",
            "Send a polite reminder 5–7 days before the deadline, then share outcomes."
          ]
        }
      ],
      content: [
        "GUIDE 8: RECOMMENDATION LETTERS",
        "1. Selection: Prioritize referees who know your work deeply over titles alone.",
        "2. Packet: CV, draft statement, program link, deadline, and key evidence bullets.",
        "3. Follow-Up: Early ask, respectful reminders, and outcome updates."
      ].join("\n")
    },
    {
      id: "guide-interview-guides",
      tileTitle: "Interview Guides",
      title: "Guide 9: Interview Guides",
      badge: "Application Guide",
      image: "./images/interview.jpg",
      summary: "Preparing for academic, fellowship, and panel interviews with structured answers, technical clarity, and sharp questions.",
      sections: [
        {
          heading: "Preparation Framework",
          items: [
            "Master a 90-second summary of your background, current focus, and why this call fits.",
            "Use structured storytelling (Context → Action → Result/Lesson) for behavioral prompts."
          ]
        },
        {
          heading: "Questions to Ask the Panel",
          items: [
            "Ask about cohort support, supervision expectations, or key first-year milestones.",
            "Clarify next steps and decision timelines concisely at the close."
          ]
        }
      ],
      content: [
        "GUIDE 9: INTERVIEW GUIDES",
        "1. Narrative: Crisp 90-second intro tying past work to future goals.",
        "2. Evidence: Concrete examples with trade-offs and lessons learned.",
        "3. Closing: Thoughtful questions on mentorship, scope, and timeline."
      ].join("\n")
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
})();