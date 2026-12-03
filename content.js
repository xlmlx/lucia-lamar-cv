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
    tagline: "B2B field marketer, Munich",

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
      footer: "No cookies, no tracking, no third-party scripts."
    },

    // Section names (used for headings, the menu, and search).
    sections: {
      numbers: "Key numbers",
      experience: "Experience",
      education: "Education"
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
  }
};
