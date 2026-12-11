/*
  PROJECTS
  ========
  Every project on the site comes from this list. To add one, copy an
  existing entry, paste it where you want it to appear, and edit the text.
  The page shows projects in the order they are listed here.

  Fields
    title      Project name.
    summary    One or two sentences: what it is and who it's for.
    highlights Featured projects only: 2 to 4 short lines on what you did
               or what makes it work. Optional.
    year       Shown next to the title, e.g. "2026" or "2024–2025".
    role       Your part in it, e.g. "Freelance build", "Team lead, team of 5".
    stack      List of tools and languages.
    links      List of { label, url }. The first link is also where the
               cover image points.
    featured   true = big card with a cover at the top of "Selected work".
               false = a row in one of the lists underneath.
    group      For non-featured projects: "apps" (Apps and sites) or
               "projects" (Projects). Defaults to "projects".
    hidden     true = not shown on the site. Handy for drafts.
    cover      Only used for featured projects.
                 image  Path to a screenshot, e.g. "img/projects/my-app.jpg".
                        Use a 16:10 or 16:9 picture about 1600px wide.
                        Leave it out to get a colored cover with text instead.
                 alt    What the screenshot shows (for screen readers).
                 bg     Cover background color.
                 fg     Cover text color.
                 text   Big text on a cover without an image.
                 variant  "slab" adds a graded-card slab; "browser" adds a
                          sketched browser window of a website.
*/

window.PROJECTS = [
  {
    title: "Daily Pull",
    summary:
      "A daily Pokémon card game. Everyone gets the same zoomed-in piece of a card's art " +
      "and guesses the Pokémon, then the set, then the illustrator.",
    highlights: [
      "Each run is scored like a graded card, up to Gem Mint 10 for a perfect run",
      "In beta, with players who come back every day",
      "Designed, built and deployed solo"
    ],
    year: "2026",
    role: "Solo project, in beta",
    stack: ["TypeScript", "Cloudflare Workers"],
    links: [
      { label: "Play it", url: "https://dailypull.dailypull.workers.dev/" },
      { label: "Code", url: "https://github.com/alid03/dailypull" }
    ],
    featured: true,
    cover: {
      // Swap in a screenshot later: image: "img/projects/dailypull.jpg"
      bg: "#1f2a5c",
      fg: "#ffd84d",
      variant: "slab",
      text: "Gem Mint 10"
    }
  },
  {
    title: "Marietta Tire Company",
    summary:
      "Website for a local tire and auto service shop in Marietta, GA. Live, and I still maintain it.",
    highlights: [
      "Gave the shop its first website and a way to request quotes online",
      "Quote and appointment requests reach the shop by email and text through Netlify Functions and Twilio",
      "I run production: domain, DNS, SSL and ongoing updates"
    ],
    year: "2026",
    role: "Freelance web developer",
    stack: ["HTML", "CSS", "JavaScript", "Netlify Functions", "Twilio"],
    links: [
      { label: "Visit site", url: "https://www.mariettatireco.com" },
      { label: "Code", url: "https://github.com/alid03/marietta-tire-co" }
    ],
    featured: true,
    cover: {
      bg: "#c8102e",
      fg: "#ffffff",
      variant: "browser",
      text: "mariettatireco.com"
    }
  },
  {
    title: "Payday",
    summary: "A mobile web app I built for myself to track my spending and stick to a budget.",
    year: "2026",
    role: "Personal project",
    stack: [],
    links: [{ label: "Code", url: "https://github.com/alid03/payday" }],
    group: "apps",
    featured: false
  },
  {
    title: "Allstar Dominican Barbershop",
    summary: "Bilingual English and Spanish site for a barbershop and hair salon in Marietta, GA.",
    year: "2026",
    role: "Freelance",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Visit site", url: "https://allstardominicanbarbershop.com" },
      { label: "Code", url: "https://github.com/alid03/dominican-all-star" }
    ],
    group: "apps",
    featured: false
  },
  {
    title: "Agentic Tax Assistant",
    summary:
      "ASP.NET Core API where an LLM answers tax questions with retrieval over a tax knowledge " +
      "base, and calls a tax-bracket calculator tool so the math is exact. The model provider sits " +
      "behind an interface, so OpenAI and Azure OpenAI swap freely and the agent is unit tested with mocks.",
    year: "2026",
    role: "Personal project",
    stack: ["C#", ".NET 8", "Azure OpenAI", "RAG", "xUnit"],
    links: [{ label: "Code", url: "https://github.com/alid03/agentic-tax-assistant" }],
    group: "projects",
    featured: false
  },
  {
    title: "MTC Service Tracker",
    summary:
      "Spring Boot REST API that replaces manual service tracking for an auto shop. Cars, trucks, " +
      "motorcycles and EVs each have their own service-cost and mileage rules through JPA " +
      "single-table inheritance, with JUnit tests on the pricing rules and an Angular front end.",
    year: "2026",
    role: "Personal project",
    stack: ["Java", "Spring Boot", "JPA", "JUnit", "Angular"],
    links: [{ label: "Code", url: "https://github.com/alid03/mtc-service-tracker" }],
    group: "projects",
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
    group: "projects",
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
    group: "projects",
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
    group: "projects",
    featured: false
  }
];
