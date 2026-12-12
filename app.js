/* ================== 1. HERO PHOTO ROTATION ================== */
const HERO_SCENES = [
  { url: "./images/hero-graduates.jpg", position: "center 24%" },
  { url: "./images/hero-researchers.jpg", position: "center 22%" },
  { url: "./images/hero-fieldwork.jpg", position: "center 26%" }
];
const FALLBACK_IMAGES = [
  "./images/campus-uesd.jpeg",
  "./images/hero-graduates.jpg",
  "./images/hero-researchers.jpg",
  "./images/hero-fieldwork.jpg"
];
let heroIndex = 0;

function onPortalImgError(img, attempt = 0) {
  if (!img) return;
  if (attempt < FALLBACK_IMAGES.length) {
    img.onerror = () => onPortalImgError(img, attempt + 1);
    img.src = FALLBACK_IMAGES[attempt];
  } else {
    img.onerror = null;
    img.style.display = "none";
  }
}

function rotateHeroScene() {
  const heroBg = document.getElementById("heroBg");
  if (!heroBg || !HERO_SCENES.length) return;
  const scene = HERO_SCENES[heroIndex % HERO_SCENES.length];
  heroIndex += 1;

  const probe = new Image();
  probe.onload = () => {
    heroBg.style.backgroundImage = `url('${scene.url}')`;
    heroBg.style.backgroundPosition = scene.position;
  };
  probe.src = scene.url;
}

rotateHeroScene();
setInterval(rotateHeroScene, 6000);

/* ================== 2. VERIFIED SSD OPPORTUNITIES ================== */
const OPPORTUNITIES = [
  {
    id: "maastricht-nl",
    title: "Maastricht University NL-High Potential Scholarship",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "1 February 2027 (Annual Cycle)",
    status: "Open / Recurring",
    funding: "Full Tuition + EUR 34,000 Living Allowance",
    location: "Netherlands",
    image: "./images/opp-maastricht.jpg",
    summary: "Full master's scholarship for talented non-EU/EEA students admitted to Maastricht University programs in sustainability science, policy, and global development.",
    link: "https://www.maastrichtuniversity.nl/support/your-studies-begin/coming-maastricht-university-abroad/scholarships/maastricht-university"
  },
  {
    id: "daad-epos",
    title: "DAAD EPOS Development-Related Postgraduate Courses",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "August – October 2026 (Program-Specific)",
    status: "Open Now",
    funding: "EUR 992/month + Travel + Health Insurance",
    location: "Germany",
    image: "./images/opp-daad.jpg",
    summary: "Fully funded German master's and doctoral degrees in sustainable development, hydrology, environmental governance, and renewable energy.",
    link: "https://www.daad.de/en/studying-in-germany/scholarships/daad-funding-programmes/"
  },
  {
    id: "chevening-uk",
    title: "UK Chevening Master's Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "3 November 2026",
    status: "Open Now",
    funding: "100% Tuition, Flights & Monthly Stipend",
    location: "United Kingdom",
    image: "./images/opp-chevening.jpg",
    summary: "UK government fully funded one-year master's awards for emerging Ghanaian leaders in climate policy, environmental law, and sustainable urban development.",
    link: "https://www.chevening.org/scholarships/"
  },
  {
    id: "mastercard-knust",
    title: "Mastercard Foundation Scholars Program (KNUST & Regional Hubs)",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "May – June 2026 (Annual Window)",
    status: "Annual Cycle",
    funding: "Full Tuition, Accommodation, Laptop & Stipend",
    location: "Ghana & Africa",
    image: "./images/opp-mastercard.jpg",
    summary: "Comprehensive undergraduate and graduate support for young African scholars committed to ethical leadership and sustainable community transformation.",
    link: "https://mcfsp.knust.edu.gh/"
  },
  {
    id: "commonwealth-shared",
    title: "Commonwealth Shared & Master's Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "October – December 2026",
    status: "Open Cycle",
    funding: "Full Tuition, Airfare & Living Allowance",
    location: "United Kingdom",
    image: "./images/opp-commonwealth.jpg",
    summary: "Supports Ghanaian students pursuing UK master's programs in science and technology for development, climate resilience, and sustainable agriculture.",
    link: "https://cscuk.fcdo.gov.uk/about-us/scholarships/"
  },
  {
    id: "mext-japan",
    title: "Japanese Government (MEXT) Research Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "May – June 2026 (Embassy Track)",
    status: "Annual Cycle",
    funding: "Full Tuition, Monthly Stipend & Round-Trip Flight",
    location: "Japan",
    image: "./images/opp-mext.jpg",
    summary: "Fully funded master's and PhD research placements at Japanese universities specializing in disaster resilience, environmental engineering, and sustainability.",
    link: "https://www.gh.emb-japan.go.jp/itpr_en/00_000186.html"
  },
  {
    id: "erasmus-mundus",
    title: "Erasmus Mundus Joint Master's (EMJM) Catalogue",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "November 2026 – February 2027",
    status: "Open Cycle",
    funding: "EUR 1,400/month + Full Consortium Tuition",
    location: "Europe (Multi-Country)",
    image: "./images/opp-erasmus.jpg",
    summary: "Study across two or more European universities in joint master's programs covering marine environment, forestry, environmental sciences, and sustainable cities.",
    link: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
  },
  {
    id: "australia-awards",
    title: "Australia Awards Africa Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "30 April 2026 (Annual Window)",
    status: "Annual Cycle",
    funding: "Full Tuition, Flights, Establishment & Living Stipend",
    location: "Australia",
    image: "./images/opp-australia.jpg",
    summary: "Prestigious Australian government postgraduate scholarships for Ghanaian professionals and graduates in agriculture, climate change, water, and mining governance.",
    link: "https://www.australiaawardsafrica.org/"
  },
  {
    id: "ruforum-carnegie",
    title: "RUFORUM Graduate Research & Agroecology Grants",
    category: "scholarship",
    school: "Natural & Environmental Sciences",
    deadline: "Rolling / Semester Calls",
    status: "Open Calls",
    funding: "Thesis Research Grants & MSc/PhD Fellowships",
    location: "Africa",
    image: "./images/opp-ruforum.jpg",
    summary: "Supports African postgraduate researchers working on climate-smart agriculture, dryland resilience, soil health, and rural food systems.",
    link: "https://www.ruforum.org/"
  },
  {
    id: "gates-cambridge",
    title: "Gates Cambridge Postgraduate Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "October – December 2026",
    status: "Open Cycle",
    funding: "Full Cost of Study + GBP 21,000+ Maintenance",
    location: "United Kingdom",
    image: "./images/opp-gates-cambridge.jpg",
    summary: "Full-cost postgraduate awards at the University of Cambridge for outstanding international applicants committed to improving the lives of others.",
    link: "https://www.gatescambridge.org/"
  },
  {
    id: "rhodes-west-africa",
    title: "Rhodes Scholarships for West Africa",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "August 2026 (Annual Cycle)",
    status: "Annual Cycle",
    funding: "Full Oxford Fees + Living Stipend & Flights",
    location: "United Kingdom",
    image: "./images/opp-rhodes.jpg",
    summary: "Fully funded postgraduate study at the University of Oxford for exceptional young leaders from Ghana and across West Africa.",
    link: "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/west-africa/"
  },
  {
    id: "swiss-excellence",
    title: "Swiss Government Excellence Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "October – November 2026",
    status: "Open Cycle",
    funding: "CHF 1,920/month + Tuition Waiver & Insurance",
    location: "Switzerland",
    image: "./images/opp-swiss.jpg",
    summary: "Research fellowships, PhD, and postdoctoral scholarships at Swiss public universities and federal institutes of technology (ETH/EPFL).",
    link: "https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html"
  },
  {
    id: "stipendium-hungaricum",
    title: "Stipendium Hungaricum Full Degree Scholarships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "15 January 2027 (Annual Cycle)",
    status: "Open Cycle",
    funding: "Full Tuition, Dormitory/Housing & Monthly Stipend",
    location: "Hungary",
    image: "./images/opp-hungaricum.jpg",
    summary: "Bilateral scholarship program open to Ghanaian students for BSc, MSc, and PhD degrees in environmental engineering, water management, and sustainable development.",
    link: "https://stipendiumhungaricum.hu/"
  },
  {
    id: "korean-gks",
    title: "Global Korea Scholarship (GKS) Graduate Track",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "February – March 2027",
    status: "Annual Cycle",
    funding: "Full Tuition, Korean Language Year, Airfare & Stipend",
    location: "South Korea",
    image: "./images/opp-gks.jpg",
    summary: "South Korean government graduate awards supporting international scholars in green growth, urban planning, environmental science, and public policy.",
    link: "https://www.studyinkorea.go.kr/"
  },
  {
    id: "chinese-csc",
    title: "Chinese Government Scholarship (CSC) Bilateral & University Tracks",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "December 2026 – February 2027",
    status: "Open Cycle",
    funding: "Full Tuition, Accommodation, Medical & Monthly Stipend",
    location: "China",
    image: "./images/opp-csc.jpg",
    summary: "Covers master's and doctoral studies in environmental science, ecological restoration, renewable energy, and sustainable infrastructure.",
    link: "https://www.campuschina.org/"
  },
  {
    id: "vanier-canada",
    title: "Vanier Canada Graduate Scholarships (PhD)",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "October 2026 (Institutional Nomination)",
    status: "Open Cycle",
    funding: "CAD 50,000 per year for 3 years",
    location: "Canada",
    image: "./images/opp-vanier.jpg",
    summary: "Attracts world-class doctoral students to Canadian universities in natural sciences, engineering, health, and social sciences.",
    link: "https://vanier.gc.ca/en/home-accueil.html"
  },
  {
    id: "agropolis-france",
    title: "Agropolis Fondation & French Research Fellowships",
    category: "scholarship",
    school: "Natural & Environmental Sciences",
    deadline: "Rolling / Project Calls",
    status: "Open Calls",
    funding: "Research Mobility & PhD/Postdoc Grants",
    location: "France",
    image: "./images/opp-agropolis.jpg",
    summary: "Supports collaborative agricultural and biodiversity research connecting African institutions with Montpellier research hubs.",
    link: "https://www.agropolis-fondation.fr/"
  },
  {
    id: "wascal-climate",
    title: "WASCAL Graduate Studies Programme (West Africa)",
    category: "scholarship",
    school: "Natural & Environmental Sciences",
    deadline: "February – April (Annual Cycle)",
    status: "Annual Cycle",
    funding: "Full Tuition, Monthly Stipend & Research Grant",
    location: "West Africa",
    image: "./images/opp-wascal.jpg",
    summary: "Fully funded MSc and PhD programs across West African lead universities in climate change, informatics, land use, water resources, and green hydrogen.",
    link: "https://wascal.org/"
  },
  {
    id: "arua-fellowships",
    title: "ARUA Early-Career Research Fellowships",
    category: "scholarship",
    school: "All SSD Schools",
    deadline: "Rolling / Thematic Calls",
    status: "Open Calls",
    funding: "Research Exchange & Seed Grants",
    location: "Africa",
    image: "./images/opp-arua.jpg",
    summary: "African Research Universities Alliance fellowships fostering cross-university collaboration on climate adaptation, food security, and sustainable cities.",
    link: "https://arua.org/"
  },
  {
    id: "world-bank-jjwbgsp",
    title: "Joint Japan/World Bank Graduate Scholarship Program (JJ/WBGSP)",
    category: "scholarship",
    school: "Sustainable Development & Policy",
    deadline: "January – May (Two Windows)",
    status: "Annual Cycle",
    funding: "Full Tuition, Monthly Living Stipend, Travel & Insurance",
    location: "Global Participating Universities",
    image: "./images/opp-worldbank.jpg",
    summary: "Supports developing-country professionals with relevant development experience pursuing master's degrees in environment, natural resource management, and policy.",
    link: "https://www.worldbank.org/en/programs/scholarships"
  },
  {
    id: "rotary-peace",
    title: "Rotary Peace Fellowships (Master's & Certificate)",
    category: "scholarship",
    school: "Sustainable Development & Policy",
    deadline: "15 May 2026 (Annual Cycle)",
    status: "Annual Cycle",
    funding: "Full Tuition, Room & Board, Round-Trip Transportation",
    location: "Global Peace Centers",
    image: "./images/opp-rotary.jpg",
    summary: "Trains leaders in conflict prevention, environmental peacebuilding, community development, and sustainable governance.",
    link: "https://www.rotary.org/en/our-programs/peace-fellowships"
  },
  /* ---- COMPETITIONS (8) ---- */
  {
    id: "hult-prize",
    title: "Hult Prize Global Student Social Entrepreneurship Challenge",
    category: "competition",
    school: "All SSD Schools",
    deadline: "January – February 2027 (Campus & Open Track)",
    status: "Annual Cycle",
    funding: "USD 1,000,000 Grand Prize + Accelerator",
    location: "Global / Campus",
    image: "./images/opp-hult.jpg",
    summary: "Student teams pitch scalable, UN SDG-aligned social enterprises tackling clean energy, waste recovery, sustainable food, and water access.",
    link: "https://www.hultprize.org/"
  },
  {
    id: "wegrow-unccd",
    title: "UNCCD Land Heroes & Youth Innovation Challenge",
    category: "competition",
    school: "Natural & Environmental Sciences",
    deadline: "Rolling / COP Cycle",
    status: "Open Cycle",
    funding: "Seed Grants, Mentorship & UN Delegation",
    location: "Global",
    image: "./images/opp-unccd.jpg",
    summary: "Recognizes youth-led solutions combating desertification, land degradation, and drought across dryland ecosystems.",
    link: "https://www.unccd.int/"
  },
  {
    id: "totalenergies-startupper",
    title: "TotalEnergies Startupper of the Year Challenge (Ghana)",
    category: "competition",
    school: "All SSD Schools",
    deadline: "Periodic Cycles",
    status: "Watch Cycle",
    funding: "Cash Grants, Coaching & Media Visibility",
    location: "Ghana",
    image: "./images/opp-totalenergies.jpg",
    summary: "Supports young Ghanaian entrepreneurs launching innovative projects in circular economy, clean mobility, and sustainable communities.",
    link: "https://startupper.totalenergies.com/"
  },
  {
    id: "african-youth-climate-hub",
    title: "African Youth Climate Hub Incubation & Innovation Call",
    category: "competition",
    school: "All SSD Schools",
    deadline: "Annual Call",
    status: "Open Cycle",
    funding: "Incubation, Seed Funding & Pan-African Network",
    location: "Africa",
    image: "./images/opp-aych.jpg",
    summary: "Equips young African innovators with technical mentorship and funding to scale climate adaptation and green economy ventures.",
    link: "https://www.youthclimatehub.org/"
  },
  {
    id: "earth-prize",
    title: "The Earth Prize Youth Environmental Innovation Competition",
    category: "competition",
    school: "Natural & Environmental Sciences",
    deadline: "November 2026 – January 2027",
    status: "Annual Cycle",
    funding: "USD 100,000 Prize Pool",
    location: "Global",
    image: "./images/opp-earthprize.jpg",
    summary: "Rewards student teams designing practical prototypes and community initiatives that accelerate environmental sustainability.",
    link: "https://www.theearthprize.org/"
  },
  {
    id: "gstep-ghana",
    title: "Ghana Science & Tech Explorer Prize (GSTEP) & Youth STEM Calls",
    category: "competition",
    school: "Built Environment & Engineering",
    deadline: "Annual Cycle",
    status: "Annual Cycle",
    funding: "Prototyping Grants, Mentorship & Awards",
    location: "Ghana",
    image: "./images/opp-gstep.jpg",
    summary: "Encourages practical STEM prototyping and environmental problem-solving across Ghanaian educational communities.",
    link: "https://www.gstep.org.gh/"
  },
  {
    id: "fao-world-food-forum",
    title: "FAO World Food Forum Startup & Transformative Research Challenge",
    category: "competition",
    school: "Natural & Environmental Sciences",
    deadline: "May – June 2026",
    status: "Annual Cycle",
    funding: "Research Grants, Travel to Rome & Global Pitch",
    location: "Rome, Italy / Hybrid",
    image: "./images/opp-fao.jpg",
    summary: "Supports young researchers and agrifood innovators transforming sustainable food systems and climate-resilient value chains.",
    link: "https://www.world-food-forum.org/"
  },
  {
    id: "solar-decathlon-africa",
    title: "Sustainable Green Building & Clean Energy Design Challenges",
    category: "competition",
    school: "Built Environment & Engineering",
    deadline: "Rolling / Biennial",
    status: "Open Cycle",
    funding: "Design Awards & Industry Mentorship",
    location: "Africa / Global",
    image: "./images/opp-greenbuilding.jpg",
    summary: "Multidisciplinary student teams design net-zero, climate-adapted housing and resilient community infrastructure.",
    link: "https://www.worldgbc.org/"
  },
  /* ---- CONFERENCES & WORKSHOPS (10) ---- */
  {
    id: "unfccc-cop",
    title: "UNFCCC Climate Change Conferences (SBs & COP Youth Delegations)",
    category: "conference",
    school: "All SSD Schools",
    deadline: "March – August (Observer & Youth Windows)",
    status: "Annual Cycle",
    funding: "YOUNGO / Observer Accreditation & Travel Fellowships",
    location: "Bonn & COP Host City",
    image: "./images/opp-unfccc.jpg",
    summary: "Global climate negotiations and youth policy forums where student observers engage in adaptation, loss & damage, and climate finance tracks.",
    link: "https://unfccc.int/"
  },
  {
    id: "africa-climate-week",
    title: "Africa Climate Week & Regional Climate Forums",
    category: "conference",
    school: "All SSD Schools",
    deadline: "2–3 Months Before Forum",
    status: "Annual Cycle",
    funding: "Youth & Researcher Travel Grants",
    location: "Africa",
    image: "./images/opp-acw.jpg",
    summary: "Brings together African policymakers, researchers, and youth leaders to accelerate regional climate action and NDC implementation.",
    link: "https://unfccc.int/topics/regional-climate-weeks"
  },
  {
    id: "stockholm-water",
    title: "Stockholm World Water Week (Young Scientific Programme)",
    category: "conference",
    school: "Natural & Environmental Sciences",
    deadline: "January – March (Abstracts & Fellowships)",
    status: "Annual Cycle",
    funding: "Sponsored Registration & Young Water Fellowships",
    location: "Stockholm, Sweden / Online",
    image: "./images/opp-waterweek.jpg",
    summary: "Premier global conference on water governance, transboundary hydrology, sanitation, and climate-resilient water systems.",
    link: "https://www.worldwaterweek.org/"
  },
  {
    id: "global-landscapes-forum",
    title: "Global Landscapes Forum (GLF) Youth & Restoration Workshops",
    category: "conference",
    school: "Natural & Environmental Sciences",
    deadline: "Rolling Event Calls",
    status: "Open Calls",
    funding: "Free Digital Access & Youth Ambassador Grants",
    location: "Global / Hybrid",
    image: "./images/opp-glf.jpg",
    summary: "Workshops and digital conferences focused on forest landscape restoration, agroforestry, biodiversity, and community land rights.",
    link: "https://www.globallandscapesforum.org/"
  },
  {
    id: "one-young-world",
    title: "One Young World Summit (Partner & Sustainability Scholarships)",
    category: "conference",
    school: "All SSD Schools",
    deadline: "January – April (Partner Windows)",
    status: "Annual Cycle",
    funding: "Full Summit Fee, Hotel & Flights via Partner Scholarships",
    location: "Global Host City",
    image: "./images/opp-oyw.jpg",
    summary: "Global forum uniting young leaders working on climate action, sustainable development, education, and human rights.",
    link: "https://www.oneyoungworld.com/scholarships"
  },
  {
    id: "ghana-science-assoc",
    title: "Ghana Science Association (GSA) Biennial Conferences & Workshops",
    category: "conference",
    school: "All SSD Schools",
    deadline: "Periodic Calls for Abstracts",
    status: "National Cycle",
    funding: "Student Presenter Rates & Best Paper Awards",
    location: "Ghana",
    image: "./images/opp-gsa.jpg",
    summary: "National scientific forum enabling UESD students and faculty to present original research on sustainable development in Ghana.",
    link: "https://www.ghanascience.org.gh/"
  },
  {
    id: "unep-tunza",
    title: "UNEP Youth & Environment Assembly (UNEA) Consultations",
    category: "conference",
    school: "All SSD Schools",
    deadline: "Ahead of UNEA Sessions",
    status: "Biennial Cycle",
    funding: "Accredited Youth Participation & Travel Support",
    location: "Nairobi, Kenya / Online",
    image: "./images/opp-unep.jpg",
    summary: "Engages young environmental scientists and advocates in shaping global environmental resolutions at UNEP headquarters in Nairobi.",
    link: "https://www.unep.org/"
  },
  {
    id: "igs-geospatial-workshop",
    title: "GIS, Remote Sensing & Earth Observation Training Workshops (SERVIR / AfriGEO)",
    category: "conference",
    school: "Natural & Environmental Sciences",
    deadline: "Rolling Training Calls",
    status: "Open Calls",
    funding: "Free Technical Training & Certificates",
    location: "West Africa / Online",
    image: "./images/opp-gis.jpg",
    summary: "Hands-on geospatial workshops on satellite land-cover mapping, flood early warning, and climate data analytics.",
    link: "https://www.servirglobal.net/"
  },
  {
    id: "africa-urban-forum",
    title: "Africa Urban Forum & UN-Habitat Youth Assemblies",
    category: "conference",
    school: "Built Environment & Engineering",
    deadline: "Periodic Calls",
    status: "Open Cycle",
    funding: "Youth Delegate Support",
    location: "Africa",
    image: "./images/opp-urban.jpg",
    summary: "Focuses on sustainable urbanization, resilient housing, municipal waste management, and green infrastructure across African cities.",
    link: "https://unhabitat.org/"
  },
  {
    id: "sdg-youth-summer",
    title: "UN SDSN Youth & SDG Academy Global Workshops",
    category: "conference",
    school: "All SSD Schools",
    deadline: "Rolling Enrollment",
    status: "Open Now",
    funding: "Free Verified Courses & Fellowship Roles",
    location: "Online / Global",
    image: "./images/opp-sdsn.jpg",
    summary: "Interactive workshops and leadership roles equipping university students to localize the UN Sustainable Development Goals on campus.",
    link: "https://www.unsdsnyouth.org/"
  }
];

/* ================== 3. GUIDES & EDITABLE DRAFTS ================== */
const GUIDES = [
  {
    id: "guide-sop",
    title: "HOW TO WRITE A STATEMENT OF PURPOSE (SOP)",
    badge: "STEP-BY-STEP GUIDE",
    summary: "Structure a compelling, evidence-led academic narrative linking your UESD training to global sustainability research.",
    image: "./images/guide-sop.jpg",
    sections: [
      {
        heading: "1. Opening Hook & Research Focus (Paragraph 1)",
        points: [
          "Open with a concrete sustainability challenge in Ghana or West Africa (e.g., peri-urban watershed degradation, climate-smart agriculture, or circular waste systems) and state the exact degree program you are applying for.",
          "Avoid vague childhood quotes; establish immediate academic clarity."
        ]
      },
      {
        heading: "2. Academic Preparation at UESD (Paragraph 2)",
        points: [
          "Highlight relevant SSD coursework, laboratory/fieldwork practicums, GIS or statistical tools, and key findings from your undergraduate dissertation or capstone project.",
          "Quantify your contributions wherever possible (sample sizes, study sites, methods used)."
        ]
      },
      {
        heading: "3. Leadership, Community & Field Impact (Paragraph 3)",
        points: [
          "Connect your academic skills to real-world stewardship—campus environmental initiatives, community sensitization, internships, or student leadership.",
          "Show how collaboration shaped your problem-solving approach."
        ]
      },
      {
        heading: "4. Program Fit & Faculty Alignment (Paragraph 4)",
        points: [
          "Name 2–3 specific modules, research labs, or faculty members at the target university and explain why their methodologies match your research questions."
        ]
      },
      {
        heading: "5. Post-Graduation Career Trajectory (Paragraph 5)",
        points: [
          "Outline short-term (1–3 years) and long-term (5–10 years) goals demonstrating how you will translate your training into measurable sustainable development impact."
        ]
      }
    ]
  },
  {
    id: "guide-cold-email",
    title: "SUPERVISOR COLD-EMAILING PLAYBOOK",
    badge: "STEP-BY-STEP GUIDE",
    summary: "How to identify potential MSc/PhD supervisors, read their recent papers, and send a concise, high-response inquiry.",
    image: "./images/guide-cold-email.jpg",
    sections: [
      {
        heading: "1. Before You Write: 20-Minute Faculty Audit",
        points: [
          "Read the professor's two most recent journal articles (2024–2026) and check whether their lab page lists open graduate positions.",
          "Identify one clear methodological or regional bridge between their work and your UESD background."
        ]
      },
      {
        heading: "2. Subject Line Formula",
        points: [
          "Keep it specific and scannable: 'Prospective MSc/PhD Student (Fall 2027) – [Specific Topic, e.g., Urban Flood Resilience] | [Your Name]'.",
          "Never use generic subjects like 'Hello Professor' or 'Seeking Supervision'."
        ]
      },
      {
        heading: "3. The 180-Word Email Structure",
        points: [
          "Paragraph 1 (3 lines): Who you are, your UESD degree/class, and the specific paper or project of theirs that inspired your inquiry.",
          "Paragraph 2 (4 lines): Your relevant research/technical skills (e.g., QGIS, R/Python, water quality lab assays, policy analysis) and one concrete achievement.",
          "Paragraph 3 (2 lines): Polite ask for a brief 15-minute call or confirmation on whether they are accepting new students, plus funding tracks you plan to pursue."
        ]
      },
      {
        heading: "4. Attachments & Follow-Up Etiquette",
        points: [
          "Attach a crisp 2-page Academic CV (PDF) and a 1-page Research Concept Note; compress files below 2 MB.",
          "If there is no reply after 10 business days, send one polite, brief bump on the same email thread."
        ]
      }
    ]
  },
  {
    id: "guide-grant-budget",
    title: "GRANT & CONFERENCE TRAVEL BUDGETING",
    badge: "STEP-BY-STEP GUIDE",
    summary: "Build transparent, realistic line-item budgets for student innovation grants, fieldwork proposals, and conference travel awards.",
    image: "./images/guide-grant-budget.jpg",
    sections: [
      {
        heading: "1. Core Cost Categories",
        points: [
          "Separate your budget into clear tables: (A) Travel & Visa, (B) Accommodation & Per Diem, (C) Field Materials / Lab Consumables, and (D) Dissemination / Registration.",
          "Always verify whether the funder prohibits overhead, alcohol, or personal electronics."
        ]
      },
      {
        heading: "2. Evidence-Based Unit Costing",
        points: [
          "Base flight, bus, and hotel figures on actual screenshot quotes dated within 14 days of submission.",
          "Include currency conversion rates (GHS to USD/EUR/GBP) with the exact Bank of Ghana or XE reference date."
        ]
      },
      {
        heading: "3. Budget Justification Narrative",
        points: [
          "For every line item above 10% of the total budget, write a 2-sentence justification tying the expense directly to a project deliverable or conference presentation role."
        ]
      }
    ]
  },
  {
    id: "guide-referee",
    title: "RECOMMENDATION LETTER BRIEFING KIT",
    badge: "STEP-BY-STEP GUIDE",
    summary: "Help your UESD lecturers and internship supervisors write detailed, strong letters without missing portal deadlines.",
    image: "./images/guide-referee.jpg",
    sections: [
      {
        heading: "1. Timeline & Request Etiquette",
        points: [
          "Ask referees at least 3–4 weeks before the earliest deadline.",
          "Always ask: 'Do you feel you know my work well enough to write a strong, supportive recommendation for [Program]?'—giving them a graceful exit if needed."
        ]
      },
      {
        heading: "2. The Referee Briefing Packet (Single PDF)",
        points: [
          "Include your updated CV, unofficial UESD transcript, final SOP draft, and a 1-page 'Memory Jogger' listing the courses you took with them, grades earned, and project titles.",
          "List every portal deadline, institutional email requirement, and submission method in a clean table."
        ]
      },
      {
        heading: "3. Gentle Reminder Cadence",
        points: [
          "Send a polite check-in 7 days before the deadline and a final reminder 48 hours prior, thanking them immediately once each portal confirms receipt."
        ]
      }
    ]
  },
  {
    id: "guide-cv",
    title: "ACADEMIC & SUSTAINABILITY CV CHECKLIST",
    badge: "STEP-BY-STEP GUIDE",
    summary: "Format a clean, ATS-readable academic CV highlighting research methods, field practicums, leadership, and technical skills.",
    image: "./images/guide-cv.jpg",
    sections: [
      {
        heading: "1. Layout & Length Rules",
        points: [
          "Use 1–2 pages max, clean sans-serif or serif typography (10.5–11 pt), consistent dates on the right margin, and zero decorative graphics or skill-bar charts.",
          "Export as a selectable text PDF named 'FirstName_LastName_Academic_CV.pdf'."
        ]
      },
      {
        heading: "2. High-Impact Section Order",
        points: [
          "1) Header & Contact (Email, LinkedIn/ORCID, Location) → 2) Education & Dissertation → 3) Research & Field Experience → 4) Leadership & Community Impact → 5) Technical Skills & Certifications → 6) Awards & Conferences."
        ]
      },
      {
        heading: "3. Action-Result Bullet Formula",
        points: [
          "Start every bullet with a strong verb (Analyzed, Mapped, Facilitated, Designed) + tool/method + measurable outcome."
        ]
      }
    ]
  },
  {
    id: "guide-interview",
    title: "SCHOLARSHIP & FELLOWSHIP INTERVIEW PREP",
    badge: "STEP-BY-STEP GUIDE",
    summary: "Prepare crisp, authentic answers for Chevening, Commonwealth, DAAD, and Mastercard Foundation selection panels.",
    image: "./images/guide-interview.jpg",
    sections: [
      {
        heading: "1. Master the STAR-L Framework",
        points: [
          "Structure behavioral answers around Situation, Task, Action, Result, and Learning (how you applied the lesson afterward).",
          "Keep each answer between 90 seconds and 2 minutes so the panel can ask follow-up questions."
        ]
      },
      {
        heading: "2. Four Non-Negotiable Questions to Rehearse",
        points: [
          "Why this specific country, university, and degree over studying locally?",
          "Tell us about a time you led a diverse team through resistance or resource constraints.",
          "How does your proposed study connect to national development priorities in Ghana?",
          "What is your concrete 2-year re-entry or impact plan after graduating?"
        ]
      },
      {
        heading: "3. Smart Closing Questions for the Panel",
        points: [
          "Ask about alumni mentorship networks, interdisciplinary research clusters, or community engagement initiatives connected to the award."
        ]
      }
    ]
  }
];

const DRAFTS = [
  {
    id: "draft-sop",
    title: "Editable Statement of Purpose (SOP) Skeleton",
    badge: "EDITABLE DRAFT",
    summary: "Copy-ready 5-paragraph SOP template tailored for UESD School of Sustainable Development graduates.",
    content: `[YOUR FULL NAME]
BSc [Your Program], School of Sustainable Development, University of Environment and Sustainable Development (UESD), Somanya, Ghana
Application for: [MSc / PhD Program Name] at [Target University]
1. OPENING HOOK & RESEARCH OBJECTIVE
Across rapidly urbanizing districts in Ghana, [describe specific sustainability challenge—e.g., peri-urban watershed degradation and climate-induced flooding] threatens both ecosystem integrity and community livelihoods. Witnessing these dynamics firsthand during my undergraduate training at the University of Environment and Sustainable Development (UESD) motivated me to pursue the [Program Name] at [Target University], where I aim to specialize in [Specific Research Area].
2. ACADEMIC FOUNDATION & RESEARCH EXPERIENCE AT UESD
My BSc training in [Program Name] equipped me with rigorous interdisciplinary grounding across [Course 1], [Course 2], and [Course 3]. For my final-year dissertation titled "[Dissertation Title]," supervised by [Supervisor Name], I [describe methodology—e.g., combined field water-quality sampling with GIS spatial analysis across X sites]. Our findings revealed [key result], demonstrating how [practical implication].
3. PRACTICAL FIELDWORK, LEADERSHIP & COMMUNITY STEWARDSHIP
Beyond coursework, I translated sustainability theory into action through [describe internship, community project, or student leadership role]. Working alongside [stakeholders/peers], I helped [specific measurable achievement, e.g., train 60 local farmers on composting / map 15 waste collection points], strengthening my ability to collaborate across diverse community and institutional settings.
4. WHY [TARGET UNIVERSITY] & FACULTY ALIGNMENT
[Target University] stands out for its integration of [mention specific lab, center, or methodological strength]. In particular, Prof. [Faculty Name]'s recent work on [mention specific paper or project] aligns directly with my interest in [your sub-topic]. Modules such as [Module 1] and [Module 2] will provide the advanced quantitative and policy frameworks I need to design scalable interventions.
5. LONG-TERM SUSTAINABLE DEVELOPMENT IMPACT
Upon completing my degree, I plan to [short-term goal: e.g., work with environmental research institutions / municipal climate resilience units in Ghana] before [long-term goal: e.g., leading evidence-based policy and sustainable infrastructure initiatives across West Africa]. With the training from [Target University], I am committed to advancing equitable, climate-resilient development.`
  },
  {
    id: "draft-cold-email",
    title: "Editable Prospective Supervisor Cold-Email Template",
    badge: "EDITABLE DRAFT",
    summary: "Polite, concise outreach template for contacting MSc/PhD advisors with your CV and concept note.",
    content: `Subject: Prospective [MSc/PhD] Student (Fall 2027) – [Specific Research Topic] | [Your Full Name]
Dear Prof. [Last Name],
I hope this message finds you well. I am a [final-year student / graduate] in [BSc Program Name] at the School of Sustainable Development, University of Environment and Sustainable Development (UESD), Ghana. I recently read your [Year] paper in [Journal Name] on "[Paper Title]," and was particularly inspired by your approach to [specific method or finding].
For my undergraduate research at UESD, I investigated [1-sentence summary of your thesis/project], using [tools/methods, e.g., QGIS, R, field surveys, lab water testing] to evaluate [outcome]. Building on this foundation, I am eager to explore [2-sentence description of your proposed graduate research question] for the [Fall 2027] intake.
Are you currently accepting new [MSc/PhD] students into your research group? I intend to apply for [mention target scholarships, e.g., Commonwealth / DAAD / departmental funding] and have attached my 2-page CV and a brief 1-page research concept note for your consideration.
Thank you very much for your time and guidance.
Warm regards,
[Your Full Name]
BSc [Program Name], UESD (Somanya, Ghana)
Email: [Your Email] | LinkedIn/Portfolio: [Link]`
  },
  {
    id: "draft-referee",
    title: "Editable Referee Recommendation Request & Memory Jogger",
    badge: "EDITABLE DRAFT",
    summary: "Send this email + summary sheet to lecturers or supervisors 3–4 weeks before your deadline.",
    content: `Subject: Request for Academic Recommendation – [Scholarship/University Name] (Deadline: [Date])
Dear [Dr. / Prof. / Mr. / Ms. Last Name],
I hope you are doing wonderfully. I am writing to ask if you would feel comfortable providing a strong academic recommendation for my application to the [Program Name] at [Target University] (and the [Scholarship Name] award).
Having taken [Course Code & Title] under your instruction and worked with you on [Dissertation / Project / Internship], I greatly value your perspective on my analytical rigor, fieldwork dedication, and commitment to sustainable development.
To make the process as seamless as possible, I have attached a single briefing PDF containing:
1. My updated Academic CV and unofficial UESD transcript
2. My current Statement of Purpose draft
3. A 1-page Memory Jogger summarizing our academic interactions and key project outputs
Key Submission Details:
• Portal Link / Method: [e.g., Automated email link from university portal]
• Final Submission Deadline: [Day, Date, Year & Time Zone]
Please let me know if you are able to support this application, and I will gladly trigger the portal link right away. Thank you sincerely for your mentorship.
Respectfully,
[Your Full Name]
[Student ID / Contact Number]`
  },
  {
    id: "draft-motivation",
    title: "Editable Conference & Youth Fellowship Motivation Letter",
    badge: "EDITABLE DRAFT",
    summary: "Adaptable 350-word motivation statement for climate forums, workshops, and travel grant applications.",
    content: `Dear Selection Committee,
As a [student / graduate] of the School of Sustainable Development at the University of Environment and Sustainable Development (UESD) in Ghana, I am excited to apply for [Conference / Workshop Name] taking place in [Location / Online].
Across West Africa, young researchers and practitioners are on the front lines of climate variability, land-use change, and sustainable resource governance. Through my academic training and hands-on work in [mention specific focus area, e.g., community waste recovery, GIS flood mapping, or climate-smart agriculture], I have seen how locally grounded data can transform environmental decision-making when paired with inclusive youth participation.
Participating in [Conference / Workshop Name] will allow me to:
• Share practical insights from Ghana's peri-urban sustainability initiatives during [mention specific session/track];
• Gain hands-on technical skills in [mention workshop theme/tool] from global peers and mentors; and
• Build cross-regional partnerships that I will bring back to the UESD student community through peer knowledge-sharing workshops.
Thank you for considering my application. I look forward to contributing actively to the dialogue and translating the outcomes into measurable local action.
Sincerely,
[Your Full Name]
School of Sustainable Development, UESD, Ghana`
  }
];

/* ================== 4. STATE, RENDERING & DISCLOSURE ================== */
let activeCategory = "all";
let searchQuery = "";
let activeSectionId = null;

function countByCategory(cat) {
  if (cat === "all") return OPPORTUNITIES.length;
  if (cat === "resource") return GUIDES.length + DRAFTS.length;
  return OPPORTUNITIES.filter(o => o.category === cat).length;
}

function updateCounts() {
  const map = {
    all: `${countByCategory("all")} Verified`,
    scholarship: `${countByCategory("scholarship")} Awards`,
    competition: `${countByCategory("competition")} Challenges`,
    conference: `${countByCategory("conference")} Forums`,
    resource: `Guides & Drafts`
  };
  Object.entries(map).forEach(([key, text]) => {
    const el = document.getElementById(`count-${key}`);
    if (el) el.textContent = text;
  });
}

function getFilteredOpportunities() {
  const q = searchQuery.trim().toLowerCase();
  return OPPORTUNITIES.filter(item => {
    const catMatch = activeCategory === "all" || activeCategory === "resource" ? true : item.category === activeCategory;
    if (!catMatch) return false;
    if (!q) return true;
    const hay = `${item.title} ${item.school} ${item.location} ${item.funding} ${item.summary} ${item.category}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderOpportunities() {
  const grid = document.getElementById("opportunitiesGrid");
  const titleEl = document.getElementById("oppSectionTitle");
  const subEl = document.getElementById("oppSectionSubtitle");
  if (!grid) return;
  const titles = {
    all: "All Verified Opportunities for SSD Students",
    scholarship: "Verified Global & Regional Scholarships",
    competition: "Sustainability Competitions & Innovation Challenges",
    conference: "Conferences, Climate Forums & Technical Workshops",
    resource: "All Verified Opportunities for SSD Students"
  };
  if (titleEl) titleEl.textContent = titles[activeCategory] || titles.all;
  const list = getFilteredOpportunities();
  if (subEl) {
    subEl.textContent = searchQuery
      ? `Showing ${list.length} verified match(es) for "${searchQuery}".`
      : `Showing ${list.length} verified opportunity listing(s). Click any card for full eligibility, funding, and official links.`;
  }
  if (!list.length) {
    grid.innerHTML = `<div class="compact-hub-card" style="grid-column: 1 / -1;">
      <h3>No matching opportunities found</h3>
      <p>Try clearing your search keyword or switching to <strong>All SSD Calls</strong> to view all ${OPPORTUNITIES.length} verified opportunities.</p>
      <button class="btn-details" style="width:fit-content;" onclick="resetFilters()">Reset Search & Category</button>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(item => `
    <article class="opp-card" id="card-${item.id}">
      <div class="opp-thumb">
        <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="onPortalImgError(this)" />
        <span class="opp-school-chip">${item.school}</span>
        <div class="opp-floating-label">
          <span>${item.status}</span>
          <span>${item.location}</span>
        </div>
      </div>
      <div class="opp-body">
        <div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <div class="opp-footer">
          <div class="opp-meta-stack">
            <span class="opp-location-inline">📍 ${item.location}</span>
            <span><strong>Deadline:</strong> ${item.deadline}</span>
            <span><strong>Support:</strong> ${item.funding}</span>
          </div>
          <button class="btn-details" onclick="openOpportunityModal('${item.id}')">Details</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderResources() {
  const guidesGrid = document.getElementById("guidesGrid");
  const draftsGrid = document.getElementById("draftsGrid");
  if (guidesGrid) {
    guidesGrid.innerHTML = GUIDES.map(g => `
      <button type="button" class="guide-glass-tile" onclick="openResourceModal('guide', '${g.id}')" aria-label="Open ${g.title}">
        <img src="${g.image}" alt="${g.title}" loading="lazy" onerror="onPortalImgError(this)" />
        <div class="guide-glass-scrim">
          <span class="guide-glass-title">${g.title}</span>
        </div>
      </button>
    `).join("");
  }
  if (draftsGrid) {
    draftsGrid.innerHTML = DRAFTS.map(d => `
      <div class="res-card" onclick="openResourceModal('draft', '${d.id}')">
        <span class="res-badge draft">${d.badge}</span>
        <h4>${d.title}</h4>
        <p>${d.summary}</p>
        <button class="res-btn" type="button">Open &amp; Copy Draft →</button>
      </div>
    `).join("");
  }
}

function revealSection(sectionId, scrollIntoView = true) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  document.querySelectorAll(".disclosure-panel").forEach(p => {
    if (p.id !== sectionId) p.classList.remove("revealed");
  });
  target.classList.add("revealed");
  activeSectionId = sectionId;
  if (scrollIntoView) {
    const y = target.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  updateFloatingArrowVisibility();
}

function hideSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) target.classList.remove("revealed");
  if (activeSectionId === sectionId) activeSectionId = null;
  updateFloatingArrowVisibility();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectCategory(cat, scrollIntoView = true) {
  activeCategory = cat;
  document.querySelectorAll(".cat-tile").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  if (cat === "resource") {
    renderResources();
    revealSection("resources", scrollIntoView);
  } else {
    renderOpportunities();
    revealSection("opportunities", scrollIntoView);
  }
}

function resetFilters() {
  searchQuery = "";
  activeCategory = "all";
  const input = document.getElementById("heroSearchInput");
  if (input) input.value = "";
  updateSearchControlsState();
  closeSearchPopover();
  selectCategory("all", true);
}

/* ================== 5. LIVE HERO SEARCH POPOVER (POPUP ONLY) ================== */
let searchPopoverHighlightIndex = -1;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightMatchText(text, query) {
  const safeText = escapeHtml(text);
  const q = query.trim();
  if (!q) return safeText;
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safeText.replace(new RegExp(`(${escapedQ})`, "ig"), "<mark>$1</mark>");
}

function formatCategoryLabel(cat) {
  const labels = {
    scholarship: "Scholarship",
    competition: "Competition",
    conference: "Conference & Workshop"
  };
  return labels[cat] || "Opportunity";
}

function getSearchMatchesAllCategories(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  return OPPORTUNITIES.filter(item => {
    const hay = `${item.title} ${item.school} ${item.location} ${item.funding} ${item.summary} ${item.category} ${item.deadline}`.toLowerCase();
    return terms.every(t => hay.includes(t));
  });
}

function updateSearchControlsState() {
  const input = document.getElementById("heroSearchInput");
  const clearBtn = document.getElementById("heroSearchClearBtn");
  const countPill = document.getElementById("heroSearchCountPill");
  const val = input ? input.value.trim() : "";
  if (clearBtn) clearBtn.classList.toggle("visible", val.length > 0);
  if (countPill) {
    if (val.length > 0) {
      const matches = getSearchMatchesAllCategories(val);
      countPill.textContent = `${matches.length} found`;
      countPill.classList.add("visible");
    } else {
      countPill.classList.remove("visible");
    }
  }
}

function closeSearchPopover() {
  const popover = document.getElementById("heroSearchPopover");
  const bar = document.getElementById("heroSearchBar");
  if (popover) popover.classList.remove("open");
  if (bar) bar.classList.remove("has-popover");
  searchPopoverHighlightIndex = -1;
}

function renderSearchPopover(rawQuery) {
  const popover = document.getElementById("heroSearchPopover");
  const bar = document.getElementById("heroSearchBar");
  if (!popover || !bar) return;
  const q = rawQuery.trim();
  if (!q) {
    closeSearchPopover();
    return;
  }
  const matches = getSearchMatchesAllCategories(q);
  searchPopoverHighlightIndex = -1;
  if (!matches.length) {
    popover.innerHTML = `
      <div class="search-pop-header">
        <span>0 matches for "${escapeHtml(q)}"</span>
        <button type="button" class="search-pop-reset-cat" onclick="clearHeroSearch()">Clear</button>
      </div>
      <div class="search-pop-empty">
        No verified listing matched <strong>"${escapeHtml(q)}"</strong>. Try keywords like <em>Chevening, DAAD, Ghana, Climate, Water, GIS, Hult,</em> or <em>UNFCCC</em>.
      </div>
    `;
  } else {
    const itemsHtml = matches.map((item, idx) => `
      <button type="button" class="search-pop-item" data-index="${idx}" onclick="selectSearchPopoverItem('${item.id}')">
        <div class="search-pop-item-main">
          <div class="search-pop-item-title">${highlightMatchText(item.title, q)}</div>
          <div class="search-pop-item-meta">
            <span class="search-pop-badge">${formatCategoryLabel(item.category)}</span>
            <span>📍 ${highlightMatchText(item.location, q)}</span>
            <span>• ${escapeHtml(item.deadline)}</span>
          </div>
        </div>
        <span class="search-pop-open-tag">Details →</span>
      </button>
    `).join("");
    popover.innerHTML = `
      <div class="search-pop-header">
        <span>${matches.length} verified ${matches.length === 1 ? "match" : "matches"} for "${escapeHtml(q)}"</span>
        <button type="button" class="search-pop-reset-cat" onclick="clearHeroSearch()">Clear</button>
      </div>
      <div class="search-pop-list">${itemsHtml}</div>
    `;
  }
  popover.classList.add("open");
  bar.classList.add("has-popover");
}

function selectSearchPopoverItem(oppId) {
  closeSearchPopover();
  openOpportunityModal(oppId);
}

function clearHeroSearch() {
  const input = document.getElementById("heroSearchInput");
  if (input) {
    input.value = "";
    input.focus();
  }
  searchQuery = "";
  updateSearchControlsState();
  closeSearchPopover();
}

function applyHeroSearch(openHighlighted = false) {
  const input = document.getElementById("heroSearchInput");
  const val = input ? input.value.trim() : "";
  searchQuery = val;
  updateSearchControlsState();
  if (!val) {
    closeSearchPopover();
    if (input) input.focus();
    return;
  }
  const matches = getSearchMatchesAllCategories(val);
  if (openHighlighted && matches.length === 1) {
    selectSearchPopoverItem(matches[0].id);
    return;
  }
  renderSearchPopover(val);
}

/* ================== 6. MODALS ================== */
function openOpportunityModal(id) {
  const item = OPPORTUNITIES.find(o => o.id === id);
  if (!item) return;
  const modal = document.getElementById("detailModal");
  const content = document.getElementById("modalContent");
  content.innerHTML = `
    <img src="${item.image}" alt="${item.title}" onerror="onPortalImgError(this)" />
    <div class="modal-inner">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
        <span class="res-badge">${item.school} • ${item.status}</span>
        <button class="hide-panel-btn" onclick="closeModal()">✕ Close</button>
      </div>
      <h2 style="font-family:'Outfit',sans-serif; font-size:1.38rem; margin-bottom:8px;">${item.title}</h2>
      <p style="color:var(--muted); font-size:0.92rem; margin-bottom:14px;">${item.summary}</p>
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:14px; padding:14px; font-size:0.86rem; display:grid; gap:6px; margin-bottom:18px;">
        <div><strong>Location:</strong> ${item.location}</div>
        <div><strong>Deadline Window:</strong> ${item.deadline}</div>
        <div><strong>Funding / Support:</strong> ${item.funding}</div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="${item.link}" target="_blank" rel="noopener" class="btn-details" style="text-decoration:none;">Visit Official Portal ↗</a>
        <button class="btn-outline-uesd" onclick="closeModal(); selectCategory('resource', true);">Open SOP &amp; Application Guides</button>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

function openResourceModal(type, id) {
  const modal = document.getElementById("detailModal");
  const content = document.getElementById("modalContent");
  if (type === "guide") {
    const g = GUIDES.find(x => x.id === id);
    if (!g) return;
    content.innerHTML = `
      <img src="${g.image}" alt="${g.title}" onerror="onPortalImgError(this)" />
      <div class="modal-inner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
          <span class="res-badge">${g.badge}</span>
          <button class="hide-panel-btn" onclick="closeModal()">✕ Close</button>
        </div>
        <h2 style="font-family:'Outfit',sans-serif; font-size:1.34rem; margin-bottom:6px;">${g.title}</h2>
        <p style="color:var(--muted); font-size:0.9rem;">${g.summary}</p>
        <div class="guide-sections-view">
          ${g.sections.map(s => `
            <div class="guide-section-card">
              <h4>${s.heading}</h4>
              <ul>${s.points.map(pt => `<li>${pt}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    const d = DRAFTS.find(x => x.id === id);
    if (!d) return;
    content.innerHTML = `
      <div class="modal-inner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
          <span class="res-badge draft">${d.badge}</span>
          <button class="hide-panel-btn" onclick="closeModal()">✕ Close</button>
        </div>
        <h2 style="font-family:'Outfit',sans-serif; font-size:1.34rem; margin-bottom:6px;">${d.title}</h2>
        <p style="color:var(--muted); font-size:0.88rem;">${d.summary}</p>
        <pre class="draft-pre" id="draftCopyText">${d.content}</pre>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-details" id="copyDraftBtn" onclick="copyDraftContent()">Copy Editable Draft</button>
          <button class="btn-outline-uesd" onclick="closeModal()">Done</button>
        </div>
      </div>
    `;
  }
  modal.classList.add("open");
}

function copyDraftContent() {
  const pre = document.getElementById("draftCopyText");
  const btn = document.getElementById("copyDraftBtn");
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent).then(() => {
    if (btn) {
      btn.textContent = "✓ Copied to Clipboard";
      setTimeout(() => { btn.textContent = "Copy Editable Draft"; }, 2200);
    }
  });
}

function closeModal() {
  const modal = document.getElementById("detailModal");
  if (modal) modal.classList.remove("open");
}

/* ================== 7. FLOATING ARROW & NAVIGATION ================== */
function updateFloatingArrowVisibility() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;
  const hasOpenSection = !!document.querySelector(".disclosure-panel.revealed");
  btn.classList.toggle("visible", hasOpenSection && window.scrollY > 140);
}

function jumpToActiveHideButton() {
  const revealedPanel = document.querySelector(".disclosure-panel.revealed");
  if (!revealedPanel) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const hideBtn = revealedPanel.querySelector(".hide-panel-btn");
  const target = hideBtn || revealedPanel;
  const y = target.getBoundingClientRect().top + window.scrollY - 28;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  if (hideBtn) {
    hideBtn.classList.add("hide-btn-pulse");
    setTimeout(() => hideBtn.classList.remove("hide-btn-pulse"), 1400);
  }
}

/* ================== 8. MONARCH AI ASSISTANT (CLIENT-SIDE SMART ENGINE) ================== */
const CHAT_STORAGE_KEY = "ssd_monarch_chat_v1";

function toggleChatPanel(forceOpen) {
  const panel = document.getElementById("chatPanel");
  const toggleBtn = document.getElementById("chatToggleBtn");
  if (!panel) return;
  const willOpen = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
  panel.classList.toggle("open", willOpen);
  if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    const input = document.getElementById("chatInput");
    if (input) setTimeout(() => input.focus(), 120);
  }
}

function appendChatMessage(role, html) {
  const box = document.getElementById("chatMessages");
  if (!box) return;
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.innerHTML = html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  try {
    sessionStorage.setItem(CHAT_STORAGE_KEY, box.innerHTML);
  } catch (e) {}
}

function generateMonarchReply(prompt) {
  const q = prompt.toLowerCase();
  if (q.includes("sop") || q.includes("statement of purpose") || q.includes("motivation") || q.includes("cold") || q.includes("email") || q.includes("referee") || q.includes("cv") || q.includes("draft")) {
    return `Here are our verified <strong>Application Guides &amp; Editable Drafts</strong> for SSD students:
      <ul>
        <li><a onclick="openResourceModal('guide','guide-sop')">How to Write a Statement of Purpose (SOP)</a></li>
        <li><a onclick="openResourceModal('draft','draft-sop')">Editable SOP Skeleton (Copy-Ready)</a></li>
        <li><a onclick="openResourceModal('guide','guide-cold-email')">Supervisor Cold-Emailing Playbook</a></li>
        <li><a onclick="openResourceModal('draft','draft-cold-email')">Editable Supervisor Cold-Email Draft</a></li>
        <li><a onclick="openResourceModal('guide','guide-referee')">Recommendation Letter Briefing Kit</a></li>
      </ul>`;
  }
  let pool = OPPORTUNITIES;
  if (q.includes("scholarship") || q.includes("masters") || q.includes("master's") || q.includes("phd") || q.includes("funded")) {
    pool = OPPORTUNITIES.filter(o => o.category === "scholarship");
  } else if (q.includes("competition") || q.includes("challenge") || q.includes("pitch") || q.includes("startup")) {
    pool = OPPORTUNITIES.filter(o => o.category === "competition");
  } else if (q.includes("conference") || q.includes("workshop") || q.includes("forum") || q.includes("cop") || q.includes("travel")) {
    pool = OPPORTUNITIES.filter(o => o.category === "conference");
  }
  const keywords = q.split(/\W+/).filter(w => w.length > 3 && !["what", "which", "with", "from", "that", "have", "open", "opportunities", "students", "ssd", "uesd"].includes(w));
  let matched = pool.filter(o => keywords.some(k => `${o.title} ${o.location} ${o.summary} ${o.school}`.toLowerCase().includes(k)));
  matched = matched.length ? matched.slice(0, 5) : pool.slice(0, 5);
  return `I found <strong>${matched.length} verified SSD opportunity match(es)</strong> for you:
    <ul>
      ${matched.map(m => `<li><a onclick="openOpportunityModal('${m.id}')">${m.title}</a> <span class="dl-badge dl-open">${m.location}</span><br><small>Deadline: ${m.deadline} • ${m.funding}</small></li>`).join("")}
    </ul>`;
}

function sendQuickPrompt(text) {
  toggleChatPanel(true);
  appendChatMessage("user", text);
  setTimeout(() => {
    appendChatMessage("bot", generateMonarchReply(text));
  }, 240);
}

function clearChatHistory() {
  const box = document.getElementById("chatMessages");
  if (!box) return;
  box.innerHTML = `<div class="msg bot">Hello! I am <strong>Monarch</strong>, your SSD Opportunity Assistant at UESD. Ask me about scholarships, climate conferences, innovation competitions, or editable SOP and cold-email drafts.</div>`;
  try {
    sessionStorage.removeItem(CHAT_STORAGE_KEY);
  } catch (e) {}
}

/* ================== 9. GLOBAL EXPORTS & EVENT WIRING ================== */
window.OPPORTUNITIES = OPPORTUNITIES;
window.GUIDES = GUIDES;
window.DRAFTS = DRAFTS;
window.onPortalImgError = onPortalImgError;
window.openOpportunityModal = openOpportunityModal;
window.openResourceModal = openResourceModal;
window.closeModal = closeModal;
window.selectCategory = selectCategory;
window.revealSection = revealSection;
window.hideSection = hideSection;
window.resetFilters = resetFilters;
window.clearHeroSearch = clearHeroSearch;
window.selectSearchPopoverItem = selectSearchPopoverItem;
window.applyHeroSearch = applyHeroSearch;
window.copyDraftContent = copyDraftContent;
window.toggleChatPanel = toggleChatPanel;
window.sendQuickPrompt = sendQuickPrompt;
window.clearChatHistory = clearChatHistory;

document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  renderOpportunities();
  renderResources();

  const searchInput = document.getElementById("heroSearchInput");
  const searchBtn = document.getElementById("heroSearchBtn");
  const searchClearBtn = document.getElementById("heroSearchClearBtn");
  const searchBar = document.getElementById("heroSearchBar");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      updateSearchControlsState();
      renderSearchPopover(searchInput.value);
    });
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderSearchPopover(searchInput.value);
    });
    searchInput.addEventListener("keydown", e => {
      const popover = document.getElementById("heroSearchPopover");
      const items = popover ? Array.from(popover.querySelectorAll(".search-pop-item")) : [];
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        searchPopoverHighlightIndex = (searchPopoverHighlightIndex + 1) % items.length;
        items.forEach((el, idx) => el.classList.toggle("highlighted", idx === searchPopoverHighlightIndex));
        items[searchPopoverHighlightIndex].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        searchPopoverHighlightIndex = (searchPopoverHighlightIndex - 1 + items.length) % items.length;
        items.forEach((el, idx) => el.classList.toggle("highlighted", idx === searchPopoverHighlightIndex));
        items[searchPopoverHighlightIndex].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "Escape") {
        closeSearchPopover();
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (searchPopoverHighlightIndex >= 0 && items[searchPopoverHighlightIndex]) {
          items[searchPopoverHighlightIndex].click();
        } else {
          applyHeroSearch(true);
        }
      }
    });
  }

  if (searchClearBtn) searchClearBtn.addEventListener("click", clearHeroSearch);
  if (searchBtn) searchBtn.addEventListener("click", () => applyHeroSearch(true));

  document.addEventListener("click", e => {
    if (searchBar && !searchBar.contains(e.target)) closeSearchPopover();
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("primaryNavLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("mobile-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const mobileSearchBtn = document.getElementById("mobileSearchBtn");
  if (mobileSearchBtn && searchInput) {
    mobileSearchBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        searchInput.focus();
        if (searchInput.value.trim()) renderSearchPopover(searchInput.value);
      }, 220);
    });
  }

  const modal = document.getElementById("detailModal");
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }

  const chatToggle = document.getElementById("chatToggleBtn");
  const chatClose = document.getElementById("chatCloseBtn");
  const chatClear = document.getElementById("chatClearBtn");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatSubmit = document.getElementById("chatSubmitBtn");
  const chatBox = document.getElementById("chatMessages");

  if (chatBox) {
    try {
      const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) chatBox.innerHTML = saved;
    } catch (e) {}
  }

  if (chatToggle) chatToggle.addEventListener("click", () => toggleChatPanel());
  if (chatClose) chatClose.addEventListener("click", () => toggleChatPanel(false));
  if (chatClear) chatClear.addEventListener("click", clearChatHistory);

  if (chatInput && chatSubmit) {
    chatInput.addEventListener("input", () => {
      chatSubmit.classList.toggle("ready", chatInput.value.trim().length > 0);
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", e => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = "";
      if (chatSubmit) chatSubmit.classList.remove("ready");
      appendChatMessage("user", text);
      setTimeout(() => {
        appendChatMessage("bot", generateMonarchReply(text));
      }, 240);
    });
  }

  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) backToTopBtn.addEventListener("click", jumpToActiveHideButton);
  window.addEventListener("scroll", updateFloatingArrowVisibility, { passive: true });
});
