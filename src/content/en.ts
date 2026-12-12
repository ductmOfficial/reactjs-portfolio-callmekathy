import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  name: "Khue Nguyen",
  role: "Test Consultant",
  nav: [
    { id: "experience", title: "Experience" },
    { id: "how-i-work", title: "How I work" },
    { id: "skills", title: "Skills" },
    { id: "certifications", title: "Certifications" },
    { id: "contact", title: "Contact" },
  ],
  resumeUrl: "/resume-en.pdf",
  labels: {
    downloadCv: "Download CV",
    getInTouch: "Get in touch",
    linkedin: "LinkedIn",
    email: "Email",
    language: "Language",
    toConfirm: "[to confirm]",
    builtBy: "Built by",
    passed: "passed",
    running: "running",
    grade: "Grade",
    cv: "CV",
    darkTheme: "Dark theme",
    menu: "Sections",
  },
  hero: {
    status: "Test Consultant · Netcompany · Ho Chi Minh City",
    tagline: "I test software so people can trust it.",
    intro:
      "I plan and run release testing for a large B2B and B2C e-commerce platform, from the first test note to the smoke test in production, and explain what I find in plain words to developers and clients. ISTQB certified, fluent in English.",
  },
  stats: [
    { value: "2+ yrs", label: "Software testing" },
    { value: "15+", label: "Releases tested" },
    { value: "34/40", label: "ISTQB Foundation" },
    { value: "8 yrs", label: "English education" },
  ],
  career: {
    kicker: "Experience",
    title: "Career path",
    aside: "From English classrooms to software testing.",
    items: [
      {
        period: "Oct 2016 – Aug 2018",
        org: "EMG Education",
        role: "Primary English Teaching Assistant",
        place: "Ho Chi Minh City",
        status: "passed",
        summary:
          "Supported foreign teachers in public schools, translated between teachers, students and parents, and kept class records.",
      },
      {
        period: "Aug 2018 – Jun 2023",
        org: "Vietnam Australia International School",
        role: "Primary English Teaching Assistant",
        place: "Ho Chi Minh City",
        status: "passed",
        summary:
          "The link between foreign teachers, students and parents; co-taught lessons and handled class management.",
      },
      {
        period: "Jun 2024 – Dec 2024",
        org: "Netcompany",
        role: "Manual Test Specialist",
        place: "Ho Chi Minh City, on-site",
        status: "passed",
        summary:
          "Release testing for a Nordic B2B and B2C e-commerce platform: checkout, product pages, orders, invoices and returns, connected to ERP, CRM, point of sale and scanners.",
      },
      {
        period: "Jan 2025 – Present",
        org: "Netcompany",
        role: "Test Consultant",
        place: "Vietnam, hybrid",
        status: "running",
        summary:
          "Test strategy, test plans and the release test process for the same platform; planning the move of about 3,000 test cases as it splits into microservices; estimates and work packages for a team of nine testers.",
      },
    ],
    note: "Alongside, private one-to-one English tutoring from 2016 to 2024.",
  },
  howIWork: {
    kicker: "How I work",
    title: "Prepare, test, release",
    aside: "Working towards Senior Tester, sharpening requirements analysis.",
    steps: [
      {
        title: "Prepare",
        text: "For each release I list the cases, read every one, write test notes, ask developers what is unclear, then link existing test cases or write new ones.",
      },
      {
        title: "Test",
        text: "I pick up a case as soon as it is ready for internal testing. A pass moves on to business test; a failure goes back to bug fixing with a clear defect in Jira.",
      },
      {
        title: "Release",
        text: "After code freeze, about three days of sanity testing, then smoke tests on two beta environments and in production.",
      },
    ],
  },
  skills: {
    kicker: "Skills",
    title: "Toolbox",
    groups: [
      {
        label: "Testing",
        items: [
          "Test strategy & planning",
          "Test analysis & design",
          "Regression, sanity & smoke",
          "Exploratory testing",
          "Integration testing (ERP, CRM, POS)",
          "Negative testing",
          "Cross-browser & responsive",
          "Testing AI agents",
          "Defect reporting",
        ],
      },
      {
        label: "Tools",
        items: ["Jira", "Confluence", "Excel", "Test management tools", "AI assistants"],
      },
      {
        label: "Languages",
        items: ["English · IELTS 6.5", "Vietnamese · native", "Client communication"],
      },
    ],
  },
  certifications: {
    kicker: "Certifications",
    title: "Certifications & education",
    items: [
      {
        name: "ISTQB Certified Tester Foundation Level",
        issuer: "Vietnamese Testing Board",
        date: "Oct 2023",
        grade: "34/40",
      },
      { name: "IELTS 6.5", issuer: "IDP Education", date: { text: "Dec 2023", toConfirm: true } },
      { name: "Business Analysis Foundation", issuer: "BAC Vietnam", date: "Oct 2022" },
      {
        name: "B.A. English Language",
        issuer: "Can Tho University",
        date: "2012 – 2016",
        grade: "3.8/4",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let’s talk.",
    text: "Have a project that needs careful testing, or just want to say hi? My inbox is always open.",
    interest: "Outside work, I enjoy exploring new places and singing karaoke with friends.",
  },
};
