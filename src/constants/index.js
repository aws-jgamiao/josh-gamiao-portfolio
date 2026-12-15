import {
  aws,
  rikai,
  narnoo,
  exodo,
  flowlogic,
  financetracker,
  weatherapp,
  minitwitter,
  clientportal,
  agencyhub,
  iponverse,
  swipetodecide,
  bawalsikat,
  leadinboxautopilot,
} from "../assets";

export const YEARS_EXPERIENCE = 4;

export const RESUME_URL = `${import.meta.env.BASE_URL}Joshua_Gamiao_Full_Stack_AI_Automation_Resume.pdf`;

export const navLinks = [
  { id: "projects", title: "Projects" },
  { id: "experience", title: "Experience" },
  { id: "stack", title: "Stack" },
  { id: "contact", title: "Contact" },
];

export const stats = [
  { value: `${YEARS_EXPERIENCE}+`, label: "Years building for the web" },
  { value: "5", label: "Companies across AU, JP & DE" },
  { value: "1", label: "Year as an AI engineer" },
  { value: "2", label: "Full-stack apps you can log into" },
];

// AI journey, shown in the "What I do" section.
export const aiJourney = [
  {
    year: "2022",
    title: "AI in my daily workflow",
    body: "Started using AI tools alongside my development work.",
  },
  {
    year: "2024",
    title: "Fully AI-first",
    body: "Two years of building with AI at the centre of how I design, code, test and ship.",
  },
  {
    year: "2025",
    title: "AI engineer",
    body: "The past year working as an AI engineer as well as a full-stack developer.",
  },
];

// New portfolio applications built on Next.js + Supabase.
export const featuredProjects = [
  {
    id: "lead-autopilot",
    index: "01",
    badge: "No sign-up needed",
    name: "Lead Inbox Autopilot",
    tagline: "Contact-form leads triaged, answered and summarised automatically",
    description:
      "Send a contact-form message and watch five automations handle it: the lead is saved, labelled, given a draft reply and posted to the team, then rolled into a daily summary. It runs right in your browser, with no account needed.",
    highlights: [
      "Five-step pipeline (validate, save, label, draft, notify), each step a small tested function",
      "AI triage through any OpenAI-compatible API, with keyword rules as an automatic fallback",
      "Daily summary sent by a scheduled GitHub Actions cron job, optionally to Slack or Discord",
      "CI runs type checks, lint and 16 Vitest tests before every deploy to GitHub Pages",
    ],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind", "Vitest", "GitHub Actions", "LLM API"],
    image: leadinboxautopilot,
    live: "https://aws-jgamiao.github.io/lead-inbox-autopilot/",
    github: "https://github.com/aws-jgamiao/lead-inbox-autopilot",
  },
  {
    id: "client-portal",
    index: "02",
    name: "Client Portal Mini",
    tagline: "Multi-tenant client portal for a digital agency",
    description:
      "A client portal with project tracking, onboarding, file management, messaging and role-based access. The focus is Supabase row-level security: a client can't read another client's records, even by changing IDs in a request.",
    highlights: [
      "Tenant isolation enforced in Postgres with RLS, with a live in-app page that proves it",
      "Private file storage with type, size and magic-byte validation and short-lived signed links",
      "Configurable onboarding checklists, milestones and a trigger-written project history",
      "Accessible by default: axe checks run in CI alongside Playwright end-to-end tests",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Postgres RLS", "Tailwind", "Playwright"],
    image: clientportal,
    live: "https://client-portal-mini.vercel.app",
    github: "https://github.com/aws-jgamiao/client-portal-mini",
  },
  {
    id: "ops-hub",
    index: "03",
    name: "Agency Operations Hub",
    tagline: "Internal dashboard an agency team uses to run the week",
    description:
      "An internal agency dashboard with task management, client requests, audit logs and a Slack integration demo. It also includes REST API endpoints, database permissions and automated testing.",
    highlights: [
      "Workspace-scoped permissions with RLS and trigger-enforced field rules",
      "Immutable, column-by-column audit log that nobody can edit",
      "Optimistic concurrency (409 on stale writes) and keyset pagination",
      "Outbox-based Slack integration with retries and rate-limit handling",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PL/pgSQL", "REST API", "Vitest"],
    image: agencyhub,
    live: "https://agency-operations-hub-woad.vercel.app",
    github: "https://github.com/aws-jgamiao/agency-operations-hub",
  },
];

export const projects = [
  {
    name: "Bawal Sikat!",
    description:
      "Filipino party trivia where only answers nobody else gave score, played in private online rooms or on one phone. Game rules run in Supabase Postgres functions, synced over Realtime.",
    tags: ["Next.js", "Supabase", "Realtime"],
    image: bawalsikat,
    link: "https://bawal-sikat.vercel.app/",
  },
  {
    name: "Swipe to Decide",
    description:
      "Group decision app for lunch spots, movie nights or weekend plans: everyone swipes, and the first option the whole group likes wins. Live rooms sync phones over Supabase Realtime.",
    tags: ["Expo", "React Native", "Supabase"],
    image: swipetodecide,
    link: "https://aws-jgamiao.github.io/swipe-to-decide/",
  },
  {
    name: "Iponverse",
    description:
      "Launch page for a gamified savings tracker for Filipinos: daily ipon streaks, folklore creatures and limited collectible cards. Waitlist runs on Supabase.",
    tags: ["Expo", "React Native", "Supabase"],
    image: iponverse,
    link: "https://iponverse.vercel.app/",
  },
  {
    name: "Finance Tracker",
    description:
      "Track income, expenses and savings with budgeting tools, financial insights and visual reports.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: financetracker,
    link: "https://aws-jgamiao.github.io/finance-tracker/",
  },
  {
    name: "Weather App",
    description:
      "Real-time weather, forecasts and conditions for any city, with search by location.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: weatherapp,
    link: "https://aws-jgamiao.github.io/weather-app/",
  },
  {
    name: "Mini Twitter",
    description:
      "A lightweight take on Twitter: post, like and interact with other users in a fast, minimal feed.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: minitwitter,
    link: "https://aws-jgamiao.github.io/mini-twitter-demo/",
  },
];

// Current roles first (main role on top), then past roles by end date.
export const experiences = [
  {
    title: "Software Engineer",
    company: "FlowLogic",
    icon: flowlogic,
    current: true,
    date: "Aug 2025 – Present",
    location: "Remote · Australia",
    points: [
      "Build and maintain workforce management features, mobile functionality and TypeScript APIs.",
      "Contribute to scheduling, notifications, automated testing and production app delivery.",
      "Contributor to FlowLogic Workforce, a published iOS and Android app.",
    ],
    stack: ["TypeScript", "React Native", "Expo", "Node.js"],
  },
  {
    title: "Front-end Developer (Part-time)",
    company: "Narnoo",
    icon: narnoo,
    date: "April 2024 – Present",
    location: "Remote · Australia",
    points: [
      "Develop and maintain an e-commerce and booking application using Nuxt.js and Node.js.",
      "Collaborated with an Australian-based developer to refine and improve the application.",
      "Focused on responsive design and cross-browser compatibility.",
    ],
    stack: ["Nuxt.js", "Node.js"],
  },
  {
    title: "Software Developer (Part-time)",
    company: "Rikai Pty Ltd",
    icon: rikai,
    date: "June 2024 – Dec 2025",
    location: "Remote · Australia",
    points: [
      "Developed and maintained financial software using Vue.js and GraphQL.",
      "Partnered with an Australian-based software developer in regular reviews to keep quality high.",
      "Implemented responsive design and a seamless experience across browsers.",
    ],
    stack: ["Vue.js", "GraphQL"],
  },
  {
    title: "Full Stack Web Developer (Part-time)",
    company: "Exodo",
    icon: exodo,
    date: "May 2025 – Nov 2025",
    location: "Remote · Germany",
    points: [
      "Developed a web application using Next.js with Supabase storage.",
      "Implemented both UI and backend components for a cohesive full-stack solution.",
      "Partnered with a freelance expat in Germany to deliver a robust application.",
    ],
    stack: ["Next.js", "Supabase", "TypeScript"],
  },
  {
    title: "Associate Research & Development Engineer",
    company: "Advanced World Solutions, Inc.",
    icon: aws,
    date: "Nov 2022 – Nov 2024",
    location: "Philippines · Japanese clients",
    points: [
      "Contributed to the migration of a property-management system with 500+ screens and 800+ APIs to React, TypeScript and Express.",
      "Implemented specifications, automated tests and code reviews with Japanese teams.",
      "Worked with cross-functional teams, including Japanese developers and QA engineers.",
    ],
    stack: ["React", "TypeScript", "Express"],
  },
];

export const stack = [
  {
    group: "AI & automation",
    highlight: true,
    items: [
      "GoHighLevel (GHL)",
      "Claude",
      "Claude Code",
      "Cursor",
      "ChatGPT",
      "Grok",
      "Gemini",
      "GitHub Copilot",
      "n8n",
      "Hermes",
      "OpenClaw",
      "MCP servers",
      "Prompt engineering",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Nuxt.js", "React Native", "Expo", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "Row-level security", "GraphQL", "REST APIs", "MongoDB", "Zod"],
  },
  {
    group: "Testing & delivery",
    items: ["Vitest", "Jest", "Playwright", "pgTAP", "axe", "Postman", "GitHub Actions", "Docker", "Vercel", "Git"],
  },
];

// GoHighLevel spotlight, shown above the stack.
export const ghl = {
  title: "GoHighLevel (GHL) & CRM automation",
  body: "I set up GoHighLevel CRMs and workflows, then connect them to n8n, AI tools and custom APIs, so leads, follow-ups and pipelines keep moving without manual work.",
  points: ["Workflows & triggers", "Pipelines & CRM setup", "n8n & API integrations", "AI-powered follow-ups"],
};

export const services = [
  {
    title: "Full-stack web apps",
    body: "Next.js and Node applications from database schema to polished UI.",
  },
  {
    title: "Secure data access",
    body: "Postgres row-level security, role-based access and audit trails that hold up to tampering.",
  },
  {
    title: "Front-end that scales",
    body: "React, Vue and Nuxt interfaces that stay responsive, accessible and maintainable.",
  },
  {
    title: "Legacy modernisation",
    body: "Migrating older systems to modern stacks without losing what already works.",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/aws-jgamiao" },
];
