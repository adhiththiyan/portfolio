/**
 * portfolio.ts
 * ─────────────────────────────────────────────────────────────────────
 * Single source of truth for all portfolio content.
 * Edit here — no need to touch any component file.
 */

// ─── Hero ─────────────────────────────────────────────────────────────────

export const HERO = {
  name: "Adhithiyan S.",
  roles: [
    "Full-Stack Software Engineer",
    "React.js / Next.js Developer",
    "Node.js / Express.js Backend Engineer",
    "FastAPI Backend Engineer",
  ],
  headline: "Building Full-Stack\nWeb Apps",
  bio: "3 years building production web apps — React.js & Next.js frontends, Node.js/Express.js and FastAPI backends, PostgreSQL, and real-time features via SSE.",
  cta: { primary: "Contact me", secondary: "View my work" },
  links: {
    linkedin: "https://www.linkedin.com/in/adhithiyan-s-735851267",
    github:   "https://github.com/adhiththiyan",
    email:    "mailto:adhithiyan.sg@gmail.com",
  },
} as const;

// ─── About ────────────────────────────────────────────────────────────────

export const ABOUT = {
  badge:   "About Me",
  heading: "Turning Ideas Into Working Software",
  bio:     "I'm Adhithiyan S, a Full-Stack Software Engineer with 3 years of experience building web applications with React, Next.js, Node.js, Express.js, Python, FastAPI, and PostgreSQL.",
  bioSecondary:
    "I work across the stack — frontend architecture, backend services, REST APIs, database design, and authentication — on production platforms for AI, fintech, and investment products, with a focus on clean, maintainable, well-tested code.",

  profile: [
    { label: "Experience",  value: "3 Years" },
    { label: "Education",   value: "Bachelor of Computer Application" },
    { label: "Role",        value: "Software Engineer" },
    { label: "Where to Find Me",    value: "Coimbatore, India" },
    { label: "Email",       value: "adhithiyan.sg@gmail.com" },
    { label: "Call Me At",       value: "+91 9566853297" },
  ],

  stats: [
    { value: "3",  label: "Years Exp." },
    { value: "6",  label: "Products"   },
    { value: "2",  label: "Companies"  },
  ],

  skills: [
    { name: "React.js / Next.js",      level: 92 },
    { name: "TypeScript / JavaScript", level: 88 },
    { name: "Node.js / Express.js",    level: 85 },
    { name: "FastAPI / Python",        level: 78 },
    { name: "PostgreSQL / SQL",        level: 72 },
    { name: "Tailwind CSS",            level: 90 },
    { name: "Firebase / RBAC",         level: 75 },
    { name: "Docker / CI/CD",          level: 65 },
  ],
} as const;

// ─── Experience ───────────────────────────────────────────────────────────

export const EXPERIENCE = {
  badge:   "Experience",
  heading: "Work Experience",
  bio:     "My professional journey — from internship to full-time engineering roles.",

  items: [
    {
      role:    "Software Engineer",
      company: "Innoboon Technology",
      period:  "June 2024 — Present",
      type:    "Full-Time",
      current: true,
      points: [
        "Developed full-stack web applications with React.js, Next.js, Node.js, Express.js, and FastAPI for AI-driven and fintech products.",
        "Built and maintained Node.js and Express.js backend services, including REST APIs, middleware, authentication, and business logic.",
        "Designed database models and APIs with Python, FastAPI, and PostgreSQL for several client platforms.",
        "Set up frontend architecture with reusable components, clear state management, and real-time data integration.",
        "Worked with cross-functional teams to ship features across web apps and admin portals, improving feature parity and performance.",
      ],
    },
    {
      role:    "Full-Stack Intern",
      company: "L3 Squad",
      period:  "Jan 2024 — Jun 2024",
      type:    "Internship",
      current: false,
      points: [
        "Built features for internal products, including a meeting application and Chrome extensions.",
        "Used React.js on the frontend and Python/FastAPI on the backend.",
      ],
    },
  ],
} as const;

// ─── Projects ─────────────────────────────────────────────────────────────

export const PROJECTS = {
  badge:       "Selected Work",
  heading:     "Projects I've Built & Shipped",
  description: "From food safety recall management and medical-device ERP to multi-agent investment tools and real-time fintech platforms.",

  items: [
    {
      category:    "Food Safety · SQFI",
      title:       "SQFI Recall Management",
      points: [
        "Designed the frontend architecture and worked as a full-stack developer on a food safety recall platform.",
        "Followed a spec-driven development approach.",
        "Built role-based workflows for recall reporting, case management, user management, and notifications.",
      ],
      tags:        ["React", "Next.js", "FastAPI", "PostgreSQL"],
    },
    {
      category:    "ERP · Regworks",
      title:       "Medical Products Manufacturing ERP",
      points: [
        "Worked as a full-stack developer on an ERP for a medical-device manufacturer.",
        "Built the purchase-to-production flow with multi-stage role-based approvals, inventory, and quality control.",
        "Implemented JWT authentication, module-level access control, and audit trails.",
      ],
      tags:        ["React", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Google Cloud"],
    },
    {
      category:    "Investment · Stock Analysis",
      title:       "Multi-Agent AI Investment Platform",
      points: [
        "Built Investor Desk and Signals features for stock signals, filtering, and thesis reporting.",
        "Implemented Firebase authentication and admin approval workflows.",
      ],
      tags:        ["React.js", "Next.js", "Firebase"],
    },
    {
      category:    "FinTech · Transient AI",
      title:       "Portfolio Management Platform",
      points: [
        "Developed frontend features that show real-time stock market data in interactive charts.",
        "Implemented role-based access control across the application.",
      ],
      tags:        ["React.js", "Next.js", "RBAC"],
    },
    {
      category:    "Full-Stack · Stelvio",
      title:       "Service Request Platform",
      points: [
        "Designed the frontend architecture for a service request web app with separate customer and admin apps.",
        "Built dynamic service listings and request flows for customers.",
        "Built an admin app to manage services, bookings, and customer data.",
      ],
      tags:        ["Next.js", "Material UI", "FastAPI"],
    },
    {
      category:    "Component Library · Twixt UI",
      title:       "Internal UI Component Library",
      points: [
        "Contributed to a private, reusable React component library used across internal products.",
        "Maintained its Storybook documentation.",
      ],
      tags:        ["React", "Storybook"],
    },
  ],
} as const;

// ─── Services ─────────────────────────────────────────────────────────────

export const SERVICES = {
  badge:       "Services",
  heading:     "What Can I Do For You?",
  description: "From frontend to backend — here's how I can help bring your product to life.",

  items: [
    {
      title:       "Full-Stack Web Development",
      description: "End-to-end web applications using Next.js and React.js on the frontend, paired with Node.js/Express.js or FastAPI and PostgreSQL on the backend — from RESTful APIs and authentication to polished, responsive UIs.",
    },
    {
      title:       "Node.js & Express.js Backends",
      description: "Building Node.js and Express.js services — REST APIs, middleware, JWT authentication, and business logic — backed by PostgreSQL and deployed on Google Cloud.",
    },
    {
      title:       "Real-Time & AI-Driven Systems",
      description: "Live data interfaces via Server-Sent Events (SSE), real-time charts, and multi-agent investment tools that work at production scale.",
    },
    {
      title:       "API Design & Backend Engineering",
      description: "Designing clean RESTful APIs, database schemas, and auth systems using Node.js/Express.js, FastAPI, and Python — including RBAC, JWT, Firebase Auth, and audit trails for production apps.",
    },
    {
      title:       "UI Architecture & Component Systems",
      description: "Building reusable component libraries, scalable design systems, and Storybook-documented UI kits that keep product UIs consistent and developer velocity high.",
    },
  ],
} as const;

// ─── Footer ───────────────────────────────────────────────────────────────

export const FOOTER = {
  badge:   "Contact",
  heading: "I'd Love To Hear From You.",
  description:
    "Whether you have a question, want to start a project, or just want to connect — feel free to get in touch. I'm always open to discussing new ideas, creative projects, or opportunities.",

  contact: [
    { label: "Where to Find Me", value: "Coimbatore, India",          href: null },
    { label: "Email Me At", value: "adhithiyan.sg@gmail.com",    href: "mailto:adhithiyan.sg@gmail.com" },
    { label: "Call Me At", value: "+91 9566853297",             href: "tel:+919566853297" },
  ],
} as const;
