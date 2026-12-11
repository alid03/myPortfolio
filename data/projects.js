/*
  PROJECTS
  ========
  Every project on the site comes from this list. To add one, copy an
  existing entry, paste it where you want it to appear, and edit the text.
  The page shows projects in the order they are listed here.

  Fields
    title      Project name.
    summary    One or two sentences: what it is and who it's for.
    year       Shown next to the title, e.g. "2026" or "2024–2025".
    role       Your part in it, e.g. "Freelance build", "Team lead, team of 5".
    stack      List of tools and languages.
    links      List of { label, url }. The first link is also where the
               cover image points.
    featured   true = big card with a cover at the top of "Selected work".
               false = a row in the "More projects" list underneath.
    hidden     true = not shown on the site. Handy for drafts.
    cover      Only used for featured projects.
                 image  Path to a screenshot, e.g. "img/projects/my-app.jpg".
                        Use a 16:10 or 16:9 picture about 1600px wide.
                        Leave it out to get a colored cover with text instead.
                 alt    What the screenshot shows (for screen readers).
                 bg     Cover background color.
                 fg     Cover text color.
                 text   Big text on a cover without an image.
*/

window.PROJECTS = [
  {
    title: "Allstar Dominican Barbershop",
    summary:
      "Website for a Dominican barbershop and hair salon in Marietta, GA. " +
      "Bilingual English and Spanish, built around walk-ins, with separate " +
      "pages for the barbershop and the salon, hours for both, and real photos from the shop.",
    year: "2026",
    role: "Freelance design and build",
    stack: ["HTML", "CSS", "JavaScript", "EN/ES translation"],
    links: [
      { label: "Visit site", url: "https://allstardominicanbarbershop.com" },
      { label: "Code", url: "https://github.com/alid03/dominican-all-star" }
    ],
    featured: true,
    cover: {
      image: "img/projects/barbershop.jpg",
      alt: "Home page of the Allstar Dominican Barbershop site, with photos of a fade being cut and a salon client",
      bg: "#1d1414",
      fg: "#ffffff"
    }
  },
  {
    title: "Marietta Tire Company",
    summary:
      "The first website for a local tire and auto service shop. Customers send " +
      "quote and appointment requests that reach the shop by email and text, " +
      "through serverless functions and Twilio. Live, and I still maintain it.",
    year: "2026",
    role: "Freelance web developer",
    stack: ["HTML", "CSS", "JavaScript", "Netlify Functions", "Twilio", "DNS and SSL"],
    links: [
      { label: "Visit site", url: "https://www.mariettatireco.com" },
      { label: "Code", url: "https://github.com/alid03/marietta-tire-co" }
    ],
    featured: true,
    cover: {
      bg: "#f2c230",
      fg: "#17191c",
      text: "mariettatireco.com"
    }
  },
  {
    // TODO(ali): add the live link and a sentence or two on how the game works.
    title: "Daily Pull",
    summary: "A Pokémon card guessing game, built in TypeScript.",
    year: "2026",
    role: "Personal project",
    stack: ["TypeScript"],
    links: [{ label: "Code", url: "https://github.com/alid03/dailypull" }],
    featured: true,
    cover: {
      bg: "#2b2a6b",
      fg: "#ffd84d",
      text: "Daily Pull"
    }
  },
  {
    title: "Agentic Tax Assistant",
    summary:
      "An ASP.NET Core Web API where an LLM answers tax questions using retrieval " +
      "over a tax knowledge base, and calls a tax-bracket calculator tool so the " +
      "math is exact instead of estimated. The model provider sits behind an " +
      "interface, so OpenAI and Azure OpenAI are interchangeable and the agent is unit tested with mocks.",
    year: "2026",
    role: "Personal project",
    stack: ["C#", ".NET 8", "ASP.NET Core", "Azure OpenAI", "RAG", "xUnit"],
    links: [{ label: "Code", url: "https://github.com/alid03/agentic-tax-assistant" }],
    featured: true,
    cover: {
      bg: "#0f4f40",
      fg: "#dff2ea",
      text: "RAG + tool calling"
    }
  },
  {
    title: "MTC Service Tracker",
    summary:
      "A Spring Boot REST API that replaces manual service tracking for an auto shop. " +
      "Cars, trucks, motorcycles and EVs each have their own service-cost and mileage " +
      "rules through JPA single-table inheritance, with JUnit tests on the pricing rules and an Angular front end.",
    year: "2026",
    role: "Personal project",
    stack: ["Java", "Spring Boot", "JPA", "JUnit", "Angular"],
    links: [{ label: "Code", url: "https://github.com/alid03/mtc-service-tracker" }],
    featured: false
  },
  {
    title: "FlowCounts",
    summary:
      "Full-stack accounting app with role-based access for three user levels, " +
      "JWT sign-in, and an audit log of every change.",
    year: "2025",
    role: "Team project",
    stack: ["React", "Django REST", "PostgreSQL", "Docker"],
    links: [
      { label: "Demo videos", url: "https://www.youtube.com/playlist?list=PLQFfdq896UcCqVd8uQLcG-7Qym5zXyBnj" },
      { label: "Code", url: "https://github.com/carolinevarner/FlowCounts" }
    ],
    featured: false
  },
  {
    title: "ReManned International",
    summary:
      "Sponsored capstone. I turned the sponsor's feedback into requirements and " +
      "Figma prototypes, then worked across the front end, back end and database.",
    year: "2025",
    role: "Capstone, sponsored",
    stack: ["JavaScript", "Vite", "Python", "PostgreSQL", "Figma"],
    links: [
      { label: "Presentation", url: "Remanned_presentation.pptx" },
      { label: "Code", url: "https://github.com/hmenozzi1/remanned" }
    ],
    featured: false
  },
  {
    title: "ProFlows",
    summary:
      "Desktop project-management tool for software teams: requirements, risk logs " +
      "and effort hours. I led the team of five.",
    year: "2024",
    role: "Team lead",
    stack: ["Python", "Tkinter", "JSON"],
    links: [{ label: "Code", url: "https://github.com/alid03/project-management-system" }],
    featured: false
  },

  /* ---- Drafts: on your GitHub but not on the site yet. Fill in and set hidden: false. ---- */
  {
    title: "Payday",
    summary: "Personal budgeting app.",
    year: "2026",
    role: "Personal project",
    stack: [],
    links: [{ label: "Code", url: "https://github.com/alid03/payday" }],
    featured: false,
    hidden: true
  },
  {
    title: "AeroNoir",
    summary: "",
    year: "2026",
    role: "Personal project",
    stack: ["JavaScript"],
    links: [{ label: "Code", url: "https://github.com/alid03/AeroNoir" }],
    featured: false,
    hidden: true
  }
];
