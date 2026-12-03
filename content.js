/*
  ============================================================
  ALL TEXT ON THE WEBSITE LIVES IN THIS FILE.
  ============================================================
  How to edit (see README.md for step-by-step help):
  - Only change the text between quotation marks "like this".
  - Keep the quotation marks, commas, and brackets as they are.
  - To add a bullet, copy an existing line (including its
    trailing comma) and change the text.
  - "tags" on a bullet connect it to the skill filter buttons.
    Allowed tags: field, partner, abm, exec, events, pipeline, ai
  ============================================================
*/
window.CV_CONTENT = {
  en: {
    name: "Lucia M. Lamar",
    locale: "en-US", // number format

    // Files used by the page (paths are relative to this file).
    photo: {
      jpg: "assets/img/photo.jpg",
      webp: "assets/img/photo.webp", // set to "" if you only have a JPG
      alt: "Portrait photo of Lucia M. Lamar"
    },
    cvPdf: "assets/docs/Lucia_Lamar_CV.pdf",

    // Labels for buttons, menus, and messages on the page.
    ui: {
      skipLink: "Skip to main content",
      downloadCv: "Download CV (PDF)",
      copyLink: "Copy link",
      linkCopied: "Link copied",
      copyFailed: "Copy failed",
      emailMe: "Email me",
      linkedin: "LinkedIn",
      navLabel: "Sections",
      search: "Search",
      searchTitle: "Jump to a section or role",
      searchPlaceholder: "Type to search sections and roles…",
      searchHint: "Use ↑ ↓ to move, Enter to open, Esc to close",
      noResults: "No matches",
      groupSections: "Sections",
      groupRoles: "Roles",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      filterLabel: "Highlight by skill:",
      clearFilter: "Clear",
      filterStatus: "{n} matching bullets highlighted",
      filterNone: "Filter cleared",
      seeRole: "See role",
      draft: "Draft",
      sidebarLabel: "Profile and contact",
      profileHeading: "Profile",
      contactHeading: "Contact",
      languagesHeading: "Languages",
      skillsHeading: "Skills & Platforms",
      langLabel: "Language",
      draftNotice: "",
      glossaryTitle: "Glossary of abbreviations",
      questionsLabel: "Questions",
      closeSearch: "Close search",
      results: "Results"
    },

    // Section names (used for headings, the menu, and search).
    sections: {
      numbers: "Key numbers",
      experience: "Experience",
      education: "Education",
      plan: "My day-one plan for DACH and Central Europe",
      roi: "Field marketing ROI calculator",
      ask: "Ask about Lucia",
      devin: "Built with Devin",
      letter: "Cover letter"
    },

    // Short names for the sticky menu (when the heading is long).
    navLabels: {
      plan: "Day-one plan",
      roi: "ROI calculator",
      ask: "Ask about Lucia",
      devin: "Built with Devin"
    },

    // Animated numbers. "role" must match an experience "id" below.
    keyNumbers: [
      { value: 3.5, decimals: 1, prefix: "", suffix: "x", label: "Marketing-generated pipeline growth", role: "velo3d" },
      { value: 40, decimals: 0, prefix: "~", suffix: "%", label: "Marketing contribution to revenue, up from 0%", role: "velo3d" },
      { value: 30, decimals: 0, prefix: "~", suffix: "", label: "Events per year across EMEA", role: "velo3d" },
      { value: 200, decimals: 0, prefix: "", suffix: "", label: "Attendees at Experience Live Munich", role: "qualtrics" },
      { value: 1000, decimals: 0, prefix: "", suffix: "+", label: "SQLs from one six-month campaign", role: "google" },
      { value: 1, decimals: 0, prefix: "$", suffix: "M+", label: "Budget co-managed", role: "qualtrics" }
    ],

    // Skill filter buttons. "tag" must match the tags used on bullets.
    skillFilters: [
      { tag: "field", label: "Field Marketing" },
      { tag: "partner", label: "Partner Marketing and Co-selling" },
      { tag: "abm", label: "ABM" },
      { tag: "exec", label: "Executive Programs" },
      { tag: "events", label: "Events" },
      { tag: "pipeline", label: "Pipeline and Analytics" },
      { tag: "ai", label: "AI" }
    ],

    profile:
      "International B2B technology marketer with over a decade of experience across the USA and EMEA, bridging American business culture with diverse European markets, customers, and partners. Built regional market presence from the ground up, translating sales priorities into integrated programs that generate pipeline and revenue. Combines field, partner, and account-based marketing with executive engagement, commercial analytics, and budget ownership. Experienced in deep tech and enterprise technology, with practical exposure to AI tools. Fluent in German; native in English and Spanish.",

    contact: {
      location: "Munich, Germany",
      email: "lucialamar@gmail.com",
      linkedin: "linkedin.com/in/lucialamar"
    },

    languages: [
      { name: "English", level: "Native" },
      { name: "Spanish", level: "Native" },
      { name: "German", level: "Fluent" }
    ],

    skills: [
      { group: "Strategy and Programs", items: "Regional Field Strategy and GTM, Partner Marketing and Co-selling, ABM, Executive and Partner Programs, Budget Management" },
      { group: "Event Management", items: "Splash, Zoom Events, ON24" },
      { group: "Marketing Automation and CRM", items: "Marketo, Salesforce, Outreach" },
      { group: "Analytics and Reporting", items: "Tableau, Campaign Performance Analysis, Pipeline Reviews and Attribution" },
      { group: "Content and Creative Tools", items: "Generative AI Tools, Figma, Canva, Copywriting, and Proofreading" },
      { group: "Collaboration and Workflow", items: "Asana, Monday.com, Coda" },
      { group: "Global Marketing", items: "Multi-market Campaign Execution, Localization and Translation" }
    ],

    experience: [
      {
        id: "qualtrics",
        title: "Field Marketing Manager, DACH/Central",
        company: "Qualtrics",
        industry: "SaaS / Market and Audience Research",
        dates: "09/2024 – Present",
        location: "Munich, DE",
        bullets: [
          { text: "Translate global priorities into integrated DACH and EMEA field and demand programs aligned with regional sales priorities and pipeline goals", tags: ["field", "pipeline"] },
          { text: "Own end-to-end event programs, including Experience Live Munich (200 pax), webinars, speaker and agency coordination, attendee qualification, and post-event follow-up", tags: ["events", "field"] },
          { text: "Co-manage budget of $1M+, using pipeline results to guide investment decisions", tags: ["pipeline"] },
          { text: "Run executive roundtables and dinners for top priority accounts, engaging senior decision-makers in partnership with Sales", tags: ["exec", "abm", "events"] },
          { text: "Present pipeline performance, insights, and recommendations to senior stakeholders in the bi-weekly DACH Pipeline Council and QBRs", tags: ["pipeline", "exec"] },
          { text: "Use generative AI to expand execution capacity, independently building internal event resources and landing pages, sales enablement materials, content, and messaging validation", tags: ["ai"] }
        ]
      },
      {
        id: "velo3d",
        title: "Marketing Manager, EMEA",
        company: "Velo3D",
        industry: "Metal Additive Manufacturing",
        dates: "10/2021 – 01/2024",
        location: "Remote, EMEA",
        bullets: [
          { text: "Hired as the first and only EMEA marketer to establish regional marketing for a Silicon Valley deep-tech startup expanding into Europe, building the function and market presence from the ground up", tags: ["field"] },
          { text: "Increased marketing-generated pipeline 3.5x and grew Marketing's contribution to revenue from 0% to approximately 40%", tags: ["pipeline"] },
          { text: "Managed the full event portfolio across EMEA; built and executed integrated regional programs spanning ABM, digital demand generation, content syndication, partner marketing, and approximately 30 events annually", tags: ["events", "abm", "partner", "field"] },
          { text: "Built relationships with regional sales teams, partners, suppliers, agencies, and industry associations to expand reach and support market development", tags: ["partner", "field"] },
          { text: "Partnered with Marketing Operations on pipeline reviews, performance reporting, and allocation of a $1.2M marketing budget to optimize ROI", tags: ["pipeline"] }
        ]
      },
      {
        id: "google",
        title: "Partner Marketing, EMEA | Google Cloud",
        company: "Google Germany",
        industry: "Cloud Computing",
        dates: "04/2021 – 10/2021",
        location: "Munich, DE",
        bullets: [
          { text: "Supported regional system integrator (RSI) partners across EMEA with marketing and lead generation campaigns; a six-month IDG Cloud Hub campaign generated 1000+ SQLs", tags: ["partner", "pipeline"] },
          { text: "Coordinated the EMEA edition of Google Cloud Next '21 Partner Summit, liaising with global and regional teams and managing agenda, senior-stakeholder communications, content, agencies, and reporting", tags: ["events", "partner", "exec"] },
          { text: "Supported MDF planning and allocation; maintained Partner Marketing Studio resources and campaign-in-a-box assets to enable partner-led execution", tags: ["partner"] }
        ]
      },
      {
        id: "microsoft",
        title: "Marketing Manager, EMEA | IoT, Azure, Azure Sphere",
        company: "Microsoft Germany",
        industry: "Cloud Computing",
        dates: "02/2019 – 07/2020",
        location: "Munich, DE",
        bullets: [
          { text: "Owned the Azure Sphere Train-the-Trainer program, growing the sales partner ecosystem through bootcamps and onboarding for system integrators and other partners", tags: ["partner"] },
          { text: "Grew Azure Sphere partner channels and co-selling, improving partner performance and getting partner solutions into Microsoft's One Commercial Partner catalog", tags: ["partner"] },
          { text: "Developed and launched EMEA GTM activities for Azure Sphere through general availability, with joint marketing and ABM for key customers and ecosystem partners", tags: ["field", "abm", "partner"] },
          { text: "Ran EMEA IoT channel events end to end, from budget and sponsorship to on-site support", tags: ["events", "partner"] },
          { text: "Created technical content, including white papers, webinars, and workshops, with SAs", tags: [] },
          { text: "Partnered with TeleQual, Privacy, and Compliance leaders to overhaul lead generation and management workflows, boosting pipeline efficiency and data governance", tags: ["pipeline"] }
        ]
      },
      {
        id: "rohde-schwarz",
        title: "Project Manager, Marketing Services",
        company: "Rohde & Schwarz",
        industry: "Test and Measurement Technology",
        dates: "10/2015 – 06/2018",
        location: "Munich, DE",
        bullets: [
          { text: "Localized complex technical content for global markets with engineering teams", tags: [] },
          { text: "Managed cross-functional stakeholders across corporate, regional teams, and partners", tags: ["partner"] }
        ]
      },
      {
        id: "novalnet",
        title: "Business Operations Manager",
        company: "Novalnet",
        industry: "Fintech",
        dates: "10/2012 – 07/2014",
        location: "Ismaning, DE",
        bullets: [
          { text: "Led cross-functional transformation initiatives across Sales, Support, and Risk & Compliance", tags: [] },
          { text: "Negotiated strategic partnerships across EMEA and USA with major financial institutions", tags: ["partner", "exec"] }
        ]
      }
    ],

    // "My day-one plan" section (four tabs).
    plan: {
      note: "Draft framework to adapt with Sales and GTM Operations. Contains no Cognition data.",
      tabs: [
        {
          label: "Where to show up (and where not)",
          points: [
            "Score every event on senior engineering and IT leader density, concentration of Sales-prioritized accounts, cost per qualified opportunity, partner co-host potential, and Sales follow-up capacity.",
            "Favor executive dinners and roundtables, curated engineering-leader events, partner co-hosted workshops, and a few flagship conferences.",
            "Say no to broad events where target accounts are not present."
          ]
        },
        {
          label: "Priority accounts with Sales",
          points: [
            "Agree a named-account list and tiers with Sales.",
            "For each account, a short plan covering who to reach, which format, and which proof point.",
            "Build an executive program around those accounts."
          ]
        },
        {
          label: "Partners and co-selling",
          points: [
            "Map regional system integrators, consultancies, and cloud and marketplace partners.",
            "Choose two or three for joint programs.",
            "Provide an enablement kit and campaign-in-a-box for partners."
          ]
        },
        {
          label: "Measure and reallocate",
          points: [
            "Set a baseline with GTM Operations: sourced and influenced pipeline, cost per opportunity, and ROI by event type.",
            "Review monthly with Sales.",
            "Reallocate budget quarterly to what works."
          ]
        }
      ]
    },

    // ROI calculator. Change the example numbers under "formats".
    roi: {
      banner: "Illustrative model with example numbers. Not Cognition data.",
      intro: "Change any number to see how event formats compare. Everything is calculated in your browser.",
      inputs: {
        cost: "Event cost (EUR)",
        attendees: "Total attendees",
        targetPct: "% of attendees from target accounts",
        oppPct: "% of those who become qualified opportunities",
        oppValue: "Average opportunity value (EUR)"
      },
      outputs: {
        targetAttendees: "Target-account attendees",
        opps: "Expected qualified opportunities",
        pipeline: "Expected pipeline",
        pipelinePerEur: "Pipeline per EUR spent",
        costPerOpp: "Cost per opportunity"
      },
      chartTitle: "Compare formats",
      chartMetricLabel: "Show:",
      reset: "Reset example numbers",
      formats: [
        { name: "Executive dinner", cost: 12000, attendees: 20, targetPct: 80, oppPct: 25, oppValue: 80000 },
        { name: "Partner workshop", cost: 8000, attendees: 40, targetPct: 50, oppPct: 15, oppValue: 60000 },
        { name: "Large conference booth", cost: 60000, attendees: 600, targetPct: 15, oppPct: 5, oppValue: 70000 }
      ]
    },

    // "Ask about Lucia" quick answers. Only facts from the CV.
    // Set draft: false once you have edited an answer marked as draft.
    ask: {
      intro: "Pick a question. The answers are quoted from my cover letter.",
      questions: [
        {
          q: "What has she built from scratch?",
          a: "As the first and only marketing hire in EMEA, I helped establish the company’s presence in the region from the ground up. That meant much more than campaigns: setting up the office, sourcing furniture and coordinating the space, organizing demo equipment shipments and customs paperwork for trade shows, building relationships with suppliers, industry associations and partners, and creating the marketing infrastructure needed to support a growing business. I enjoy that early-stage environment where there is no established playbook yet and the opportunity is to build one.",
          link: { href: "#role-velo3d", label: "See the Velo3D role" }
        },
        {
          q: "Does she stay inside her job description?",
          a: "I have rarely been someone who stays neatly inside a job description. Early in my career, at a post-production studio, a project was falling behind schedule. I had no roto-scoping experience, but I learned on the spot and spent the next several nights helping the animators so we could meet the deadline. At Microsoft, when a colleague became ill just before an event, I flew to another city at short notice, on a Sunday and a public holiday, to make sure it went ahead. Those situations were not in the job description. The work simply needed to get done."
        },
        {
          q: "How does she fix broken processes?",
          a: "I brought the same operational mindset to Novalnet. I joined in customer support and was quickly moved into Business Operations after identifying where unclear ownership and missing processes were causing leads and customer handovers to fall through the cracks. I mapped and introduced more consistent workflows, trained teams, and helped replace established habits with processes that made the business operate more reliably. I find that kind of work motivating: spotting friction, creating structure, and helping people do their jobs better.",
          link: { href: "#role-novalnet", label: "See the Novalnet role" }
        },
        {
          q: "How does she use AI?",
          a: "I am not a software developer, and I would not present myself as one. But I am curious about the technology and comfortable learning by doing. I have used GitHub, Claude, and agentic AI tools to build internal marketing landing pages and small practical projects that I would previously have needed specialist support to deliver. That hands-on curiosity is part of what attracts me to Cognition and to the possibilities of AI-assisted engineering."
        },
        {
          q: "How does she see field marketing?",
          a: "I understand that effective field marketing is not simply choosing events and generating leads. It is earning the attention and trust of the right customers, working alongside Sales and partners, removing obstacles, and following through until the work creates value. I am comfortable doing the planning and measurement, but equally comfortable handling the practical details that make execution possible."
        },
        {
          q: "Why Cognition?",
          a: "What appeals to me about Cognition is the combination of ambition, customer focus, and a willingness to operate beyond traditional boundaries. The line that everyone at Cognition is GTM captures how I have approached my work throughout my career. I would bring an international perspective shaped by US-headquartered technology companies and the realities of building business across DACH and wider EMEA, along with a strong bias toward action. I am looking for a team where initiative matters more than rigid job boundaries, where people take responsibility for outcomes, and where the question is not only what the role requires, but what the business and its customers need next.",
          link: { href: "#letter", label: "Read the full cover letter" }
        }
      ]
    },

    // Cover letter, shown in full in its own section. One line per paragraph.
    letter: [
      "Dear Salima,",
      "Your story about joining Cognition when it was ten people, being handed a Ramp card, and immediately being asked, “What have you shipped today?” resonated with me. Not because every job should begin in quite that way, but because I recognize the mindset: see what needs doing, take ownership, and make yourself useful. The line that everyone at Cognition is GTM captures how I have approached my work throughout my career.",
      "I have rarely been someone who stays neatly inside a job description. Early in my career, at a post-production studio, a project was falling behind schedule. I had no roto-scoping experience, but I learned on the spot and spent the next several nights helping the animators so we could meet the deadline. At Microsoft, when a colleague became ill just before an event, I flew to another city at short notice, on a Sunday and a public holiday, to make sure it went ahead. Those situations were not in the job description. The work simply needed to get done.",
      "That instinct was especially important at Velo3D. As the first and only marketing hire in EMEA, I helped establish the company’s presence in the region from the ground up. That meant much more than campaigns: setting up the office, sourcing furniture and coordinating the space, organizing demo equipment shipments and customs paperwork for trade shows, building relationships with suppliers, industry associations and partners, and creating the marketing infrastructure needed to support a growing business. I enjoy that early-stage environment where there is no established playbook yet and the opportunity is to build one.",
      "I brought the same operational mindset to Novalnet. I joined in customer support and was quickly moved into Business Operations after identifying where unclear ownership and missing processes were causing leads and customer handovers to fall through the cracks. I mapped and introduced more consistent workflows, trained teams, and helped replace established habits with processes that made the business operate more reliably. I find that kind of work motivating: spotting friction, creating structure, and helping people do their jobs better.",
      "I am not a software developer, and I would not present myself as one. But I am curious about the technology and comfortable learning by doing. I have used GitHub, Claude, and agentic AI tools to build internal marketing landing pages and small practical projects that I would previously have needed specialist support to deliver. That hands-on curiosity is part of what attracts me to Cognition and to the possibilities of AI-assisted engineering.",
      "What appeals to me about Cognition is the combination of ambition, customer focus, and a willingness to operate beyond traditional boundaries. I understand that effective field marketing is not simply choosing events and generating leads. It is earning the attention and trust of the right customers, working alongside Sales and partners, removing obstacles, and following through until the work creates value. I am comfortable doing the planning and measurement, but equally comfortable handling the practical details that make execution possible.",
      "I would bring an international perspective shaped by US-headquartered technology companies and the realities of building business across DACH and wider EMEA, along with a strong bias toward action. I am looking for a team where initiative matters more than rigid job boundaries, where people take responsibility for outcomes, and where the question is not only what the role requires, but what the business and its customers need next. From what you shared about Cognition, that sounds like an environment in which I could make a meaningful contribution.",
      "Thank you for considering my application. I would welcome the opportunity to speak with you.",
      "Kind regards",
      "Lucia Lamar"
    ],

    // Abbreviations explained in tooltips (hover, tap, or Tab to them).
    glossary: {
      GTM: "Go-to-market: how a company brings a product to customers (target segments, channels, messaging, and sales approach).",
      ABM: "Account-based marketing: marketing focused on a defined list of target companies, planned together with Sales.",
      MDF: "Market development funds: budget a technology vendor gives partners for joint marketing activities.",
      MQL: "Marketing-qualified lead: a contact who meets Marketing's criteria to be passed to Sales.",
      SQL: "Sales-qualified lead: a lead that Sales has reviewed and accepted as worth pursuing.",
      RSI: "Regional system integrator: a consulting partner that implements technology for customers in a specific region.",
      SA: "Solutions architect: a technical expert who designs how a product fits a customer's environment.",
      QBR: "Quarterly business review: a regular meeting to review results and plan the next quarter.",
      ICP: "Ideal customer profile: a description of the companies most likely to buy and succeed with a product.",
      ROI: "Return on investment: the value gained compared with the money spent."
    },

    // "Built with Devin" section. Only things that actually happened.
    // Paste your Devin session link between the quotes after url: "".
    devin: {
      intro: "I am a marketer, not a developer. I described this site in plain English, and Devin built, tested, and deployed it.",
      steps: [
        { title: "Prompt", text: "I wrote one brief in plain English with my CV text, the design, privacy rules, and the features I wanted, and attached my CV and photo." },
        { title: "Plan", text: "Devin replied with a five-step plan and four questions: the site address, what to remove from the PDF, who merges changes, and how to publish." },
        { title: "Build and review", text: "Devin built the site in small pull requests, each with desktop and mobile screenshots, and tested layout, keyboard use, and printing in a browser." },
        { title: "Deploy", text: "I turned on GitHub Pages using Devin's click-by-click steps. Every merged change now goes live automatically." }
      ],
      links: [
        { label: "Devin session", url: "" },
        { label: "GitHub repository", url: "https://github.com/xlmlx/lucia-lamar-cv" }
      ],
      linkPlaceholder: "link coming soon",
      learnedTitle: "What I learned",
      learnedDraft: true, // change to false after you have edited the three bullets
      learned: [
        "Clear, specific instructions in plain English matter more than technical knowledge.",
        "Reviewing small steps with screenshots let me give feedback without reading code.",
        "Decisions about privacy, such as what to show and what to hide, are best made up front."
      ]
    },

    education: [
      {
        degree: "Master of Business Administration | M.B.A.",
        school: "Rollins College Crummer Graduate School of Business",
        dates: "01/2009 – 02/2011",
        location: "Winter Park, FL, USA",
        note: "Double Concentration: Management and International Business"
      },
      {
        degree: "Bachelor of Science in Business Administration | B.S.B.A.",
        school: "University of Central Florida",
        dates: "08/2001 – 12/2005",
        location: "Orlando, FL, USA",
        note: "Concentration: Marketing"
      }
    ]
  },

  /*
    ============================================================
    GERMAN VERSION (DRAFT, for Lucia's review). Shown at ?lang=de
    Anything not listed here is taken from the English version
    above (for example email, links, dates, numbers, and tags).
    Lists are matched by position: the 1st item here translates
    the 1st item in English, and so on.
    ============================================================
  */
  de: {
    locale: "de-DE",
    photo: { alt: "Porträtfoto von Lucia M. Lamar" },

    ui: {
      skipLink: "Zum Hauptinhalt springen",
      downloadCv: "Lebenslauf (PDF, Englisch)",
      copyLink: "Link kopieren",
      linkCopied: "Link kopiert",
      copyFailed: "Kopieren fehlgeschlagen",
      emailMe: "E-Mail schreiben",
      navLabel: "Abschnitte",
      search: "Suche",
      searchTitle: "Zu einem Abschnitt oder einer Position springen",
      searchPlaceholder: "Abschnitte und Positionen durchsuchen…",
      searchHint: "↑ ↓ zum Auswählen, Enter zum Öffnen, Esc zum Schließen",
      noResults: "Keine Treffer",
      groupSections: "Abschnitte",
      groupRoles: "Positionen",
      expandAll: "Alle aufklappen",
      collapseAll: "Alle zuklappen",
      filterLabel: "Nach Kompetenz hervorheben:",
      clearFilter: "Zurücksetzen",
      filterStatus: "{n} passende Punkte hervorgehoben",
      filterNone: "Filter zurückgesetzt",
      seeRole: "Zur Position",
      draft: "Entwurf",
      sidebarLabel: "Profil und Kontakt",
      profileHeading: "Profil",
      contactHeading: "Kontakt",
      languagesHeading: "Sprachen",
      skillsHeading: "Kompetenzen & Plattformen",
      langLabel: "Sprache",
      draftNotice: "Entwurf: Die deutsche Fassung ist noch nicht von Lucia geprüft.",
      glossaryTitle: "Glossar der Abkürzungen",
      questionsLabel: "Fragen",
      closeSearch: "Suche schließen",
      results: "Ergebnisse"
    },

    sections: {
      numbers: "Kennzahlen",
      experience: "Berufserfahrung",
      education: "Ausbildung",
      plan: "Mein Plan ab Tag eins für DACH und Zentraleuropa",
      roi: "ROI-Rechner für Field Marketing",
      ask: "Fragen zu Lucia",
      devin: "Mit Devin gebaut",
      letter: "Anschreiben"
    },
    navLabels: {
      plan: "Plan ab Tag eins",
      roi: "ROI-Rechner",
      ask: "Fragen zu Lucia",
      devin: "Mit Devin gebaut"
    },

    keyNumbers: [
      { label: "Wachstum der marketinggenerierten Pipeline" },
      { label: "Marketing-Anteil am Umsatz, ausgehend von 0 %" },
      { label: "Events pro Jahr in EMEA" },
      { label: "Teilnehmende bei Experience Live Munich" },
      { label: "SQLs aus einer sechsmonatigen Kampagne" },
      { label: "Mitverantwortetes Budget" }
    ],

    skillFilters: [
      { label: "Field Marketing" },
      { label: "Partner-Marketing und Co-Selling" },
      { label: "ABM" },
      { label: "Executive-Programme" },
      { label: "Events" },
      { label: "Pipeline und Analytics" },
      { label: "KI" }
    ],

    profile:
      "Internationale B2B-Technologie-Marketerin mit über zehn Jahren Erfahrung in den USA und EMEA, die amerikanische Unternehmenskultur mit unterschiedlichen europäischen Märkten, Kunden und Partnern verbindet. Hat regionale Marktpräsenz von Grund auf aufgebaut und Vertriebsprioritäten in integrierte Programme übersetzt, die Pipeline und Umsatz generieren. Verbindet Field-, Partner- und Account-based Marketing mit Executive Engagement, kommerzieller Analyse und Budgetverantwortung. Erfahrung in Deep Tech und Enterprise-Technologie sowie praktische Erfahrung mit KI-Tools. Deutsch fließend; Englisch und Spanisch auf Muttersprachniveau.",

    contact: { location: "München, Deutschland" },

    languages: [
      { name: "Englisch", level: "Muttersprache" },
      { name: "Spanisch", level: "Muttersprache" },
      { name: "Deutsch", level: "Fließend" }
    ],

    skills: [
      { group: "Strategie und Programme", items: "Regionale Field-Strategie und GTM, Partner-Marketing und Co-Selling, ABM, Executive- und Partnerprogramme, Budgetverantwortung" },
      { group: "Eventmanagement" },
      { group: "Marketing-Automation und CRM" },
      { group: "Analyse und Reporting", items: "Tableau, Analyse der Kampagnenperformance, Pipeline-Reviews und Attribution" },
      { group: "Content- und Kreativtools", items: "Generative KI-Tools, Figma, Canva, Copywriting und Lektorat" },
      { group: "Zusammenarbeit und Workflow" },
      { group: "Globales Marketing", items: "Kampagnenumsetzung in mehreren Märkten, Lokalisierung und Übersetzung" }
    ],

    // Job titles and company names stay in English.
    experience: [
      {
        industry: "SaaS / Markt- und Zielgruppenforschung",
        dates: "09/2024 – heute",
        location: "München, DE",
        bullets: [
          { text: "Übersetzung globaler Prioritäten in integrierte Field- und Demand-Programme für DACH und EMEA, abgestimmt auf regionale Vertriebsprioritäten und Pipeline-Ziele" },
          { text: "End-to-End-Verantwortung für Eventprogramme, darunter Experience Live Munich (200 Teilnehmende), Webinare, Speaker- und Agenturkoordination, Teilnehmerqualifizierung und Follow-up" },
          { text: "Mitverantwortung für ein Budget von über 1 Mio. $; Investitionsentscheidungen auf Basis von Pipeline-Ergebnissen" },
          { text: "Executive Roundtables und Dinner für Top-Prioritäts-Accounts; Ansprache von Senior-Entscheidern gemeinsam mit dem Vertrieb" },
          { text: "Präsentation von Pipeline-Performance, Erkenntnissen und Empfehlungen vor Senior-Stakeholdern im zweiwöchentlichen DACH Pipeline Council und in QBRs" },
          { text: "Einsatz generativer KI zur Erweiterung der Umsetzungskapazität: eigenständige Erstellung interner Event-Ressourcen und Landingpages, Sales-Enablement-Materialien, Content und Validierung von Botschaften" }
        ]
      },
      {
        industry: "Additive Fertigung mit Metall",
        bullets: [
          { text: "Als erste und einzige EMEA-Marketerin eingestellt, um das regionale Marketing für ein Deep-Tech-Startup aus dem Silicon Valley bei der Expansion nach Europa aufzubauen – Funktion und Marktpräsenz von Grund auf" },
          { text: "Steigerung der marketinggenerierten Pipeline um das 3,5-Fache; Marketing-Anteil am Umsatz von 0 % auf rund 40 % erhöht" },
          { text: "Verantwortung für das gesamte Eventportfolio in EMEA; Aufbau und Umsetzung integrierter regionaler Programme mit ABM, digitaler Demand Generation, Content Syndication, Partner-Marketing und rund 30 Events pro Jahr" },
          { text: "Aufbau von Beziehungen zu regionalen Vertriebsteams, Partnern, Lieferanten, Agenturen und Branchenverbänden, um die Reichweite zu erhöhen und die Marktentwicklung zu unterstützen" },
          { text: "Zusammenarbeit mit Marketing Operations bei Pipeline-Reviews, Performance-Reporting und der Allokation eines Marketingbudgets von 1,2 Mio. $ zur ROI-Optimierung" }
        ]
      },
      {
        location: "München, DE",
        bullets: [
          { text: "Unterstützung regionaler Systemintegrations-Partner (RSI) in EMEA mit Marketing- und Leadgenerierungskampagnen; eine sechsmonatige IDG-Cloud-Hub-Kampagne generierte über 1000 SQLs" },
          { text: "Koordination der EMEA-Ausgabe des Google Cloud Next '21 Partner Summit in Abstimmung mit globalen und regionalen Teams, inklusive Agenda, Kommunikation mit Senior-Stakeholdern, Content, Agenturen und Reporting" },
          { text: "Unterstützung bei MDF-Planung und -Allokation; Pflege der Partner-Marketing-Studio-Ressourcen und Campaign-in-a-Box-Assets für die Umsetzung durch Partner" }
        ]
      },
      {
        location: "München, DE",
        bullets: [
          { text: "Verantwortung für das Azure Sphere Train-the-Trainer-Programm; Ausbau des Vertriebspartner-Ökosystems durch Bootcamps und Onboarding für Systemintegratoren und weitere Partner" },
          { text: "Ausbau der Azure-Sphere-Partnerkanäle und des Co-Sellings; bessere Partnerperformance und Aufnahme von Partnerlösungen in den One-Commercial-Partner-Katalog von Microsoft" },
          { text: "Entwicklung und Launch der EMEA-GTM-Aktivitäten für Azure Sphere bis zur allgemeinen Verfügbarkeit, mit Joint Marketing und ABM für Schlüsselkunden und Ökosystem-Partner" },
          { text: "End-to-End-Umsetzung von EMEA-IoT-Channel-Events, von Budget und Sponsoring bis zum Vor-Ort-Support" },
          { text: "Erstellung technischer Inhalte wie Whitepaper, Webinare und Workshops gemeinsam mit SAs" },
          { text: "Zusammenarbeit mit Verantwortlichen aus TeleQual, Datenschutz und Compliance zur Neugestaltung der Workflows für Leadgenerierung und Leadmanagement – für eine effizientere Pipeline und bessere Data Governance" }
        ]
      },
      {
        industry: "Test- und Messtechnik",
        location: "München, DE",
        bullets: [
          { text: "Lokalisierung komplexer technischer Inhalte für globale Märkte gemeinsam mit Engineering-Teams" },
          { text: "Steuerung funktionsübergreifender Stakeholder aus Konzernzentrale, regionalen Teams und Partnern" }
        ]
      },
      {
        bullets: [
          { text: "Leitung funktionsübergreifender Transformationsinitiativen in Vertrieb, Support sowie Risk & Compliance" },
          { text: "Verhandlung strategischer Partnerschaften mit großen Finanzinstituten in EMEA und den USA" }
        ]
      }
    ],

    plan: {
      note: "Entwurf eines Rahmens, der mit Vertrieb und GTM Operations angepasst wird. Enthält keine Daten von Cognition.",
      tabs: [
        {
          label: "Wo ich präsent bin (und wo nicht)",
          points: [
            "Jedes Event bewerten nach Dichte an Senior-Engineering- und IT-Führungskräften, Konzentration vom Vertrieb priorisierter Accounts, Kosten pro qualifizierter Opportunity, Potenzial für Co-Hosting mit Partnern und Follow-up-Kapazität im Vertrieb.",
            "Bevorzugt: Executive Dinner und Roundtables, kuratierte Events für Engineering-Führungskräfte, gemeinsam mit Partnern veranstaltete Workshops und einige wenige Flagship-Konferenzen.",
            "Nein zu breiten Events, auf denen Zielaccounts nicht vertreten sind."
          ]
        },
        {
          label: "Prioritäts-Accounts mit dem Vertrieb",
          points: [
            "Liste benannter Accounts und Tiers mit dem Vertrieb abstimmen.",
            "Für jeden Account ein kurzer Plan: wen ansprechen, welches Format, welcher Proof Point.",
            "Ein Executive-Programm rund um diese Accounts aufbauen."
          ]
        },
        {
          label: "Partner und Co-Selling",
          points: [
            "Regionale Systemintegratoren, Beratungen sowie Cloud- und Marketplace-Partner erfassen.",
            "Zwei oder drei für gemeinsame Programme auswählen.",
            "Ein Enablement-Kit und Campaign-in-a-Box für Partner bereitstellen."
          ]
        },
        {
          label: "Messen und umschichten",
          points: [
            "Mit GTM Operations eine Baseline festlegen: Sourced und Influenced Pipeline, Kosten pro Opportunity und ROI nach Eventtyp.",
            "Monatliches Review mit dem Vertrieb.",
            "Budget quartalsweise dorthin umschichten, wo es wirkt."
          ]
        }
      ]
    },

    roi: {
      banner: "Illustratives Modell mit Beispielzahlen. Keine Daten von Cognition.",
      intro: "Ändern Sie eine beliebige Zahl, um Eventformate zu vergleichen. Alles wird in Ihrem Browser berechnet.",
      inputs: {
        cost: "Eventkosten (EUR)",
        attendees: "Teilnehmende gesamt",
        targetPct: "% der Teilnehmenden aus Zielaccounts",
        oppPct: "% davon, die zu qualifizierten Opportunities werden",
        oppValue: "Durchschnittlicher Opportunity-Wert (EUR)"
      },
      outputs: {
        targetAttendees: "Teilnehmende aus Zielaccounts",
        opps: "Erwartete qualifizierte Opportunities",
        pipeline: "Erwartete Pipeline",
        pipelinePerEur: "Pipeline pro ausgegebenem Euro",
        costPerOpp: "Kosten pro Opportunity"
      },
      chartTitle: "Formate vergleichen",
      chartMetricLabel: "Anzeigen:",
      reset: "Beispielzahlen zurücksetzen",
      formats: [
        { name: "Executive Dinner" },
        { name: "Partner-Workshop" },
        { name: "Großer Konferenzstand" }
      ]
    },

    ask: {
      intro: "Wählen Sie eine Frage. Die Antworten sind Zitate aus meinem Anschreiben (auf Englisch).",
      questions: [
        { q: "Was hat sie von Grund auf aufgebaut?", link: { label: "Zur Position bei Velo3D" } },
        { q: "Bleibt sie innerhalb ihrer Stellenbeschreibung?" },
        { q: "Wie behebt sie fehlende Prozesse?", link: { label: "Zur Position bei Novalnet" } },
        { q: "Wie nutzt sie KI?" },
        { q: "Wie versteht sie Field Marketing?" },
        { q: "Warum Cognition?", link: { label: "Zum vollständigen Anschreiben" } }
      ]
    },

    glossary: {
      GTM: "Go-to-Market: wie ein Unternehmen ein Produkt zu seinen Kunden bringt (Zielsegmente, Kanäle, Botschaften und Vertriebsansatz).",
      ABM: "Account-based Marketing: Marketing für eine festgelegte Liste von Zielunternehmen, gemeinsam mit dem Vertrieb geplant.",
      MDF: "Market Development Funds: Budget, das ein Technologieanbieter Partnern für gemeinsame Marketingaktivitäten bereitstellt.",
      MQL: "Marketing Qualified Lead: ein Kontakt, der die Kriterien des Marketings für die Übergabe an den Vertrieb erfüllt.",
      SQL: "Sales Qualified Lead: ein Lead, den der Vertrieb geprüft und als verfolgenswert akzeptiert hat.",
      RSI: "Regional System Integrator: ein Beratungspartner, der Technologie für Kunden in einer bestimmten Region implementiert.",
      SA: "Solutions Architect: technische Fachperson, die plant, wie ein Produkt in die Umgebung eines Kunden passt.",
      QBR: "Quarterly Business Review: regelmäßiges Meeting, um Ergebnisse zu prüfen und das nächste Quartal zu planen.",
      ICP: "Ideal Customer Profile: Beschreibung der Unternehmen, die ein Produkt am ehesten kaufen und damit erfolgreich sind.",
      ROI: "Return on Investment: der erzielte Nutzen im Verhältnis zu den eingesetzten Mitteln."
    },

    devin: {
      intro: "Ich bin Marketerin, keine Entwicklerin. Ich habe diese Website in einfachem Englisch beschrieben, und Devin hat sie gebaut, getestet und veröffentlicht.",
      steps: [
        { title: "Prompt", text: "Ich habe ein Briefing in einfachem Englisch geschrieben – mit meinem Lebenslauftext, dem Design, Datenschutzregeln und den gewünschten Funktionen – und meinen Lebenslauf und mein Foto angehängt." },
        { title: "Plan", text: "Devin antwortete mit einem Plan in fünf Schritten und vier Fragen: Web-Adresse, was aus dem PDF entfernt wird, wer Änderungen übernimmt und wie veröffentlicht wird." },
        { title: "Bauen und prüfen", text: "Devin hat die Website in kleinen Pull Requests gebaut, jeweils mit Screenshots für Desktop und Mobilgeräte, und Layout, Tastaturbedienung und Druck im Browser getestet." },
        { title: "Veröffentlichen", text: "Ich habe GitHub Pages mit Devins Klick-für-Klick-Anleitung aktiviert. Jede übernommene Änderung geht jetzt automatisch live." }
      ],
      links: [
        { label: "Devin-Sitzung" },
        { label: "GitHub-Repository" }
      ],
      linkPlaceholder: "Link folgt",
      learnedTitle: "Was ich gelernt habe",
      learned: [
        "Klare, konkrete Anweisungen in einfacher Sprache sind wichtiger als technisches Wissen.",
        "Durch kleine Schritte mit Screenshots konnte ich Feedback geben, ohne Code zu lesen.",
        "Datenschutzentscheidungen – was gezeigt und was verborgen wird – trifft man am besten gleich zu Beginn."
      ]
    }
  }
};
