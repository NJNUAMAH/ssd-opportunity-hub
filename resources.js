const RESOURCE_ITEMS = [
    {
      id: "res-scholarship-draft",
      badge: "Sample Draft",
      title: "Scholarship Application Draft",
      summary: "Motivation letter structure (~500–650 words): opening, preparation, development, fit, future plans, and close.",
      blocks: [
        {
          heading: "1. Opening & Hook",
          paragraphs: [
            "I am writing to apply for [Award Name] to support my proposed [Master's / Research] studies in [Field] at [Institution]. State your core academic question and why funding matters now."
          ]
        },
        {
          heading: "2. Academic Preparation (Individual Role)",
          paragraphs: [
            "During my studies at the University of Environment and Sustainable Development (UESD), [Coursework/Project]. Explicitly state your personal responsibility, not just the group output."
          ]
        },
        {
          heading: "3. Development & Honest Limits",
          paragraphs: [
            "Describe a second project or trade-off analysis, noting what you learned and where you still need structured training."
          ]
        },
        {
          heading: "4. Program Fit & Future Direction",
          paragraphs: [
            "Link verified modules/labs to realistic near-term and long-term contributions in Ghana or West Africa, then close with a concise sign-off."
          ]
        }
      ]
    },
    {
      id: "res-proposal-draft",
      badge: "Sample Draft",
      title: "Short Research Proposal & Personal Statement Draft",
      summary: "Two separate structures: Part A (Research Concept Note) and Part B (Personal Statement).",
      blocks: [
        {
          heading: "Part A: Research Concept Note",
          bullets: [
            "Working title: [Specific issue, population/system, location]",
            "Background and rationale: Context + why local evidence must be verified",
            "Problem statement: Measurable gap vs. existing indicators",
            "Research aim and questions: Exploratory, non-causal framing",
            "Proposed methods: Design, sampling justification, instruments, analysis",
            "Ethics and limitations: Consent, data safety, recall/scope limits",
            "Expected contribution and feasibility: Indicative timeline + budget notes"
          ]
        },
        {
          heading: "Part B: Personal Statement",
          bullets: [
            "Origin of interest & UESD/SSD context",
            "Concrete coursework/field example + personal role",
            "Methodological humility & growth areas",
            "Why this degree now + grounded closing"
          ]
        }
      ]
    },
    {
      id: "res-cv-draft",
      badge: "Sample Draft",
      title: "Drafted Academic CV (Exact Structure)",
      summary: "Responsive CV layout for Joe Bempong's illustrative model: stacks cleanly on phones, aligns dates right on desktop.",
      cv: {
        banner: "CURRICULUM VITAE",
        name: "JOE BEMPONG",
        contact: "Somanya, Ghana  |  joe.bempong@example.invalid",
        sections: [
          {
            title: "PROFESSIONAL PROFILE",
            paragraphs: [
              "Early-career Sustainable Development graduate of the University of Environment and Sustainable Development (UESD), with academic preparation in community-based research, environmental governance and evidence-informed local planning. Developed introductory skills in questionnaire design, descriptive analysis, report writing and collaborative field-oriented projects. Interested in postgraduate training that connects water security, climate adaptation and public-service evaluation.",
              "Research interests: Household water-service reliability; WASH governance; climate-resilient communities; local environmental policy; sustainability monitoring and evaluation."
            ]
          },
          {
            title: "EDUCATION",
            entries: [
              {
                role: "Bachelor of Science in Sustainable Development",
                meta: "2023–2026",
                org: "University of Environment and Sustainable Development (UESD), Somanya, Ghana",
                bullets: [
                  "Second Class (Upper Division), illustrative classification.",
                  "Bachelor’s Thesis: Household Perceptions of Water Supply Reliability and Coping Practices in a Peri-Urban Community in Eastern Ghana."
                ]
              },
              {
                role: "West African Senior School Certificate Examination (WASSCE)",
                meta: "2019–2022",
                org: "Fictional Community Senior High School, Eastern Region, Ghana",
                bullets: ["Programme: General Arts."]
              }
            ]
          },
          {
            title: "AWARDS AND ACADEMIC DISTINCTIONS",
            paragraphs: [
              "No competitive academic awards claimed in this fictional early-career profile. This section is retained to show students where verified honours, distinctions and certificates should appear."
            ]
          },
          {
            title: "RESEARCH AND DATA COLLECTION EXPERIENCE",
            entries: [
              {
                role: "Undergraduate Researcher | UESD",
                meta: "Jan–Jul 2026",
                org: "Bachelor’s dissertation project",
                bullets: [
                  "Formulated a research question about perceived water-supply reliability and reviewed relevant literature to identify possible survey indicators.",
                  "Designed and piloted a 20-item questionnaire in a supervised academic exercise, refining unclear items after feedback.",
                  "Organised a fictional teaching dataset of 60 anonymised records in Excel; reviewed missing responses and produced frequency summaries and charts.",
                  "Prepared a dissertation-style report discussing descriptive patterns, recall limitations and implications for further research."
                ]
              }
            ]
          },
          {
            title: "PROFESSIONAL EXPERIENCE",
            entries: [
              {
                role: "Student Research Support Assistant | Course Project",
                meta: "Sep–Dec 2025",
                org: "UESD, Somanya, Ghana",
                bullets: [
                  "Collaborated with four classmates to compare community waste-collection options using affordability, participation and environmental criteria.",
                  "Prepared a short evidence summary and co-presented findings in an assessed seminar.",
                  "Documented assumptions and recommended stakeholder consultation before implementation."
                ]
              },
              {
                role: "Volunteer | Campus Environmental Awareness Activity",
                meta: "Mar 2025",
                org: "Somanya, Ghana",
                bullets: [
                  "Assisted with discussion points for a student-led waste-disposal awareness activity.",
                  "Recorded participant suggestions and helped consolidate notes for the organising group."
                ]
              }
            ]
          },
          {
            title: "LEADERSHIP AND SERVICE",
            entries: [
              {
                role: "Student Group Coordinator | Assessed Course Projects",
                meta: "2024–2025",
                org: "University of Environment and Sustainable Development",
                bullets: [
                  "Coordinated meeting schedules and shared task lists across two collaborative assignments.",
                  "Compiled individual contributions into a consistent report and facilitated peer review before submission."
                ]
              }
            ]
          },
          {
            title: "SKILLS AND COMPETENCIES",
            bullets: [
              "Research and analysis: Literature searching; questionnaire design; basic descriptive statistics; introductory interview-note organisation; research ethics awareness.",
              "Tools: Microsoft Excel (data entry, cleaning, frequency summaries and charts); Microsoft Word; PowerPoint.",
              "Sustainability and policy: Community water access; environmental governance; introductory monitoring and evaluation.",
              "Fieldwork and engagement: Team-based community assessment exercises; stakeholder-sensitive communication; accurate documentation.",
              "Professional skills: Academic writing; teamwork; oral presentations; meeting coordination; critical reading."
            ]
          },
          {
            title: "CERTIFICATIONS AND PROFESSIONAL DEVELOPMENT",
            entries: [
              { role: "Research Methods Seminar Participation", meta: "2025", org: "Illustrative UESD departmental learning activity" },
              { role: "Student Research Presentation", meta: "2024", org: "Illustrative assessed coursework, UESD" }
            ]
          },
          {
            title: "CONFERENCES AND WORKSHOPS",
            entries: [
              { role: "Participant | Student Research-Methods Discussion", meta: "2025", org: "UESD, Somanya | Classroom learning activity (illustrative)" },
              { role: "Presenter | Community Waste-Management Seminar", meta: "2024", org: "UESD, Somanya | Assessed group presentation (illustrative)" }
            ]
          },
          {
            title: "LANGUAGES",
            paragraphs: ["English: Professional working proficiency | Twi: Conversational proficiency (both illustrative)."]
          },
          {
            title: "REFEREES",
            paragraphs: [
              "Academic referees available upon request, subject to their consent. No actual lecturers’ names, personal telephone numbers or institutional email addresses are invented.",
              "EDUCATIONAL SAMPLE ONLY. Joe Bempong, all qualifications, dates, roles, achievements and institutions other than UESD are fictional. Students must replace these claims with their own verified records."
            ]
          }
        ]
      }
    },
    {
      id: "res-email-draft",
      badge: "Sample Draft",
      title: "Drafted Email for Submitting an Application / Contacting Supervisors",
      summary: "Concise outreach template with subject line, alignment hook, attachment note, and sign-off.",
      blocks: [
        {
          heading: "Email Structure",
          bullets: [
            "Subject: Prospective [MSc/PhD/Fellowship] Inquiry — [Your Name] ([Topic Area])",
            "Salutation: Dear Professor/Dr. [Last Name],",
            "Opening: Degree status, UESD/institution, and target call/program",
            "Alignment: Specific paper, lab, or theme + 1-sentence project link",
            "Attachments & Sign-off: CV + concept note mention, polite closing"
          ]
        }
      ]
    }
  ];
