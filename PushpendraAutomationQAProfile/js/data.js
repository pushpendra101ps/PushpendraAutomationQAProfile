/* =========================================================
   PORTFOLIO CONTENT — edit this file only.
   Everything on the page is rendered from this object.
   Source: LinkedIn profile (linkedin.com/in/pushpendra-singh-ps101), Dec 2026.
   Skill "level" values (0–100) are self-assessment estimates: adjust freely.
   ========================================================= */
window.PORTFOLIO = {
  name: "Pushpendra Singh",
  availability: "Automation QA Lead · Noida, India",
  roles: [
    "Automation QA Lead",
    "SDET · Test Automation",
    "GenAI QA Engineer",
    "API & Web Automation Expert"
  ],
  tagline:
    "10+ years building and scaling test automation with Java, Selenium, Playwright and Cucumber, now bringing GenAI and agentic AI into quality engineering.",
  resume: "", // add a PDF path such as "assets/Pushpendra_Singh_CV.pdf" to show the Download CV button

  stats: [
    { value: "10+", label: "Years in automation" },
    { value: "6", label: "Enterprise client projects" },
    { value: "10", label: "Certifications (AI & AWS)" }
  ],

  about: [
    "Results-driven <strong>Automation QA Lead and SDET</strong> with 10+ years in the IT industry, currently a Technical Lead at <strong>Coforge</strong>. I specialise in Selenium WebDriver, functional and non-functional testing, Web Services / API automation, and CI/CD with Git and Jenkins.",
    "I develop and modernise automation frameworks: turning existing suites into process-oriented frameworks, implementing <strong>Page Object Model / Page Factory</strong>, and adding proper waits to make scripts faster and more stable. I've worked across <strong>Retail, EdTech, Travel and Media</strong> domains.",
    "Beyond hands-on automation, I lead teams: creating automation test strategy and plans, providing automation estimates, resource planning, maintaining the RTM, and driving root-cause analysis on defects. Lately I'm focused on <strong>GenAI for QA</strong>: prompt engineering, RAG / LangChain agents and n8n workflows."
  ],
  facts: [
    { icon: "📍", title: "Location", text: "Noida, Uttar Pradesh, India" },
    { icon: "🏢", title: "Currently", text: "Technical Lead @ Coforge" },
    { icon: "🛒", title: "Domains", text: "Retail · EdTech · Travel · Media" },
    { icon: "🧭", title: "Leadership", text: "Test strategy, estimates, resource planning" }
  ],

  /* Skill categories, from the LinkedIn skills list. level = 0–100 (bar). */
  skills: [
    {
      category: "Automation", icon: "🤖", title: "Web Test Automation",
      blurb: "Cross-browser web automation with maintainable page objects, built and modernised over a decade.",
      items: [
        { name: "Selenium WebDriver", level: 95 },
        { name: "Playwright", level: 75 },
        { name: "Cross Database Automation", level: 80 }
      ],
      tags: ["Page Object Model", "Page Factory", "Framework enhancement", "Smart waits"]
    },
    {
      category: "Frameworks", icon: "🧩", title: "Frameworks & BDD",
      blurb: "Data-driven and behaviour-driven frameworks with clear reporting for stakeholders.",
      items: [
        { name: "Cucumber (BDD)", level: 90 },
        { name: "TestNG", level: 90 },
        { name: "JUnit", level: 85 }
      ],
      tags: ["Gherkin", "Hybrid framework", "Automated reports", "Process-oriented framework"]
    },
    {
      category: "API", icon: "🔌", title: "API & Web Services",
      blurb: "Functional and regression automation of REST web services.",
      items: [
        { name: "Rest Assured", level: 85 },
        { name: "Postman", level: 90 },
        { name: "Insomnia", level: 75 }
      ],
      tags: ["REST", "Web Services automation", "API Testing"]
    },
    {
      category: "Languages & DB", icon: "💻", title: "Programming & Databases",
      blurb: "Test code written to production standards, backed by strong data validation.",
      items: [
        { name: "Java", level: 90 },
        { name: "SQL", level: 85 },
        { name: "PostgreSQL", level: 80 }
      ],
      tags: ["OOP", "Data validation", "Backend checks"]
    },
    {
      category: "DevOps & Cloud", icon: "🚀", title: "CI/CD, DevOps & Cloud",
      blurb: "Automated sanity and regression runs wired into pipelines, with monitoring.",
      items: [
        { name: "Jenkins (CI/CD)", level: 85 },
        { name: "Git", level: 88 },
        { name: "Maven", level: 85 },
        { name: "AWS", level: 70 }
      ],
      tags: ["SCDF", "Grafana", "Scheduled regression", "EC2 · S3 · RDS"]
    },
    {
      category: "GenAI", icon: "✨", title: "GenAI & AI for QA",
      blurb: "Using LLMs, agents and automation workflows to speed up test design and execution.",
      items: [
        { name: "Prompt Engineering", level: 85 },
        { name: "GenAI / LLMs", level: 80 },
        { name: "Agentic AI (RAG, LangChain)", level: 70 },
        { name: "n8n workflows", level: 70 }
      ],
      tags: ["GitHub Copilot", "AI-assisted test design", "GenAI QA"]
    },
    {
      category: "Practices", icon: "🔍", title: "Testing Practices",
      blurb: "Solid QA foundations across the full lifecycle, white-box and black-box.",
      items: [
        { name: "Functional / Non-Functional", level: 92 },
        { name: "SDLC / STLC", level: 92 },
        { name: "Bug Life Cycle & RCA", level: 90 }
      ],
      tags: ["Sanity & Regression", "RTM", "White / Black-box", "Agile / Scrum"]
    },
    {
      category: "Practices", icon: "🧭", title: "QA Leadership",
      blurb: "Leading QA teams of 4–10 engineers on enterprise client programmes.",
      items: [
        { name: "Automation Test Strategy", level: 90 },
        { name: "Estimation & Resource Planning", level: 88 },
        { name: "Stakeholder Reporting", level: 85 }
      ],
      tags: ["Test planning", "Team leadership", "Mentoring"]
    }
  ],

  experience: [
    {
      role: "Technical Lead · QA Lead · Test Lead",
      company: "Coforge · Noida",
      period: "Apr 2023 — Present",
      points: [
        "Leading QA for Liaison, the higher-education admissions platform (CAS™), with a team of 4.",
        "Create automation test strategy and plans, automation estimates and resource planning.",
        "Build regression scripts for maximum coverage and run regular sanity / regression suites across environments.",
        "Driving GenAI-assisted QA practices across the team.",
        "Received an award for outstanding contribution and dedication."
      ],
      stack: ["Java", "Selenium", "Playwright", "JUnit", "AWS", "Rest Assured", "PostgreSQL", "Insomnia", "Git", "Jenkins"]
    },
    {
      role: "Senior Test Automation Engineer",
      company: "Accion Labs · Bengaluru",
      period: "May 2022 — Apr 2023",
      points: [
        "Automation for Cision, a PR and earned-media software platform, in a team of 6.",
        "Modified the existing framework into a process-oriented one and generated automated reports for stakeholders."
      ],
      stack: ["Selenium", "TestNG", "SCDF", "Grafana", "Git", "Jenkins"]
    },
    {
      role: "Senior Software Engineer · QA Test Analyst",
      company: "Bed Bath & Beyond · Gurugram",
      period: "Apr 2019 — May 2022",
      points: [
        "Automated the Pre-Purchase journey of a major US home-goods retailer, in a team of 10.",
        "Implemented Page Object Model / Page Factory and smarter waits to speed up the suite.",
        "Maintained the Requirement Traceability Matrix and led root-cause analysis on defects."
      ],
      stack: ["Selenium", "Cucumber", "JUnit", "Git", "Jenkins"]
    },
    {
      role: "Software Test Engineer",
      company: "Aspire Systems · Chennai",
      period: "Jun 2016 — Apr 2019",
      points: [
        "Web automation for e-commerce and travel clients: Belk, Yatra and Tilly's.",
        "Built regression suites in Java + TestNG and ran them through Jenkins."
      ],
      stack: ["Java", "Selenium", "TestNG", "Jenkins", "Git", "JIRA"]
    }
  ],

  projects: [
    {
      tag: "EdTech · Coforge",
      title: "Liaison: Centralized Application Service",
      desc: "Admissions platform used by 40,000+ programmes on 1,200+ campuses. I lead the QA team for its web and API automation, including database validation on PostgreSQL and AWS-hosted environments.",
      stack: ["Java", "Selenium", "Rest Assured", "JUnit", "AWS", "PostgreSQL"],
      metrics: [{ v: "4", l: "team size" }, { v: "2023–now", l: "duration" }],
      repo: "", demo: ""
    },
    {
      tag: "Media · Accion Labs",
      title: "Cision: Communications Cloud",
      desc: "Public-relations and earned-media software (database, insights, analytics, monitoring). I automated its data pipelines and UI, with SCDF and Grafana for pipeline monitoring.",
      stack: ["Java", "Selenium", "TestNG", "SCDF", "Grafana"],
      metrics: [{ v: "6", l: "team size" }, { v: "11 mo", l: "duration" }],
      repo: "", demo: ""
    },
    {
      tag: "Retail · Bed Bath & Beyond",
      title: "BedBathandBeyond: Pre-Purchase",
      desc: "Automation of the pre-purchase shopping journey for a leading US home-goods retailer, using a BDD framework built on Page Object Model.",
      stack: ["Java", "Selenium", "Cucumber", "JUnit", "Jenkins"],
      metrics: [{ v: "10", l: "team size" }, { v: "2.7 yrs", l: "duration" }],
      repo: "", demo: ""
    },
    {
      tag: "Retail · Aspire Systems",
      title: "Belk: E-commerce",
      desc: "Web automation for Belk.com, a fashion, shoes and beauty e-commerce store serving 16 US states.",
      stack: ["Java", "Selenium", "TestNG", "Jenkins", "JIRA"],
      metrics: [{ v: "5", l: "team size" }, { v: "1.5 yrs", l: "duration" }],
      repo: "", demo: ""
    },
    {
      tag: "Travel · Aspire Systems",
      title: "Yatra: Online Travel",
      desc: "Test automation for one of India's leading online travel agencies and travel search platforms.",
      stack: ["Java", "Selenium", "TestNG"],
      metrics: [{ v: "1.2 yrs", l: "duration" }],
      repo: "", demo: ""
    },
    {
      tag: "Retail · Aspire Systems",
      title: "Tilly's: E-commerce",
      desc: "Web automation for Tilly's omni-channel e-commerce storefront.",
      stack: ["Java", "Selenium", "TestNG"],
      metrics: [{ v: "5 mo", l: "duration" }],
      repo: "", demo: ""
    }
  ],

  certifications: [
    { icon: "🤖", title: "Fundamentals of AI Agents Using RAG and LangChain", by: "IBM · Mar 2026" },
    { icon: "✍️", title: "Advanced Prompt Engineering for Everyone", by: "Vanderbilt University · Feb 2025" },
    { icon: "☁️", title: "Generative AI with Large Language Models", by: "Amazon Web Services · Feb 2025" },
    { icon: "💡", title: "Generative AI: Prompt Engineering Basics", by: "IBM · Feb 2025" },
    { icon: "🧠", title: "Generative AI for Everyone", by: "DeepLearning.AI · Feb 2025" },
    { icon: "🧪", title: "Gen AI QA Core Skills Specialization", by: "Coforge · Dec 2024" },
    { icon: "🏗️", title: "Architecting Solutions on AWS", by: "Amazon Web Services · Nov 2024" },
    { icon: "☁️", title: "AWS Fundamentals Specialization", by: "Amazon Web Services · Nov 2024" },
    { icon: "🚚", title: "Migrating to the AWS Cloud", by: "Amazon Web Services · Oct 2024" },
    { icon: "📘", title: "AWS Cloud Technical Essentials", by: "Amazon Web Services · Oct 2024" }
  ],
  education: [
    { icon: "🎓", title: "B.Tech, Computer Science Engineering", by: "ABES Engineering College · 2012 – 2016 · 74.44%" },
    { icon: "🏫", title: "High School & Intermediate", by: "S.S. Academy, Amroha · 2007 – 2011" },
    { icon: "🏆", title: "Award for Outstanding Contribution", by: "Coforge" }
  ],

  contact: {
    email: "pushpendra101ps@gmail.com",
    linkedin: "https://www.linkedin.com/in/pushpendra-singh-ps101/",
    github: "", // add your GitHub profile URL to show it
    phone: ""   // optional; left off the public site on purpose
  }
};
