export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  built: string;
  technologies: string[];
  highlights: string[];
  github: string | null;
  website?: string;
  repositoryNote?: string;
  references?: { label: string; url: string }[];
  dates: string;
  status: string;
  phase?: "in-progress";
  stackLabel?: string;
  /** 16:10 screenshot in /public/projects, e.g. "/projects/leaguecomp.png" */
  image?: string;
  details: {
    problem: string;
    architecture: string[];
    engineering: string[];
  };
};

// The first three are featured on the home page.
const projectOrder = [
  "leaguecomp",
  "planet-story-explorer",
  "direconnect",
  "mushroom-zi",
  "skillscan",
];

export const projects: Project[] = [
  {
    slug: "leaguecomp",
    title: "LeagueComp",
    eyebrow: "Desktop application",
    description:
      "A Windows companion app for League of Legends that recommends champions and builds during champion select, now in private beta with 5–10 active users and 100+ tracked games.",
    built:
      "Built an Electron app that integrates the League client's authenticated APIs and WebSocket events, pushing live lobby updates in under 2 seconds and ranked picks about 3 seconds after each pick within a 30-second window. A recommendation engine scores meta stats, matchups, team composition, and player mastery, and the app automates summoner spell and item setup, saving about 20 seconds per game.",
    technologies: ["Electron", "React", "TypeScript", "Node.js", "Express.js", "WebSockets"],
    highlights: ["Private beta · 100+ tracked games", "Live lobby updates under 2 s", "~20 s saved per game"],
    github: "https://github.com/JasonInTheBox/LeagueAssistant",
    website: "https://leaguecomp.vercel.app/",
    image: "/projects/leaguecomp.png",
    repositoryNote: "Private GitHub page - due to Riot developer policies, the source code cannot be publicized as the project is still in review.",
    dates: "August 2026 – Present",
    status: "Private beta",
    details: {
      problem:
        "Champion select moves quickly, while useful information about roles, runes, and matchups is spread across several sources. LeagueComp brings that context into a companion that responds to the local game client in real time.",
      architecture: [
        "Electron and React provide the desktop application shell and interface.",
        "Node.js connects to the League client's authenticated APIs and WebSocket events to follow the lobby live.",
        "Data Dragon and OP.GG MCP data enrich champion and matchup context.",
        "A recommendation engine scores meta stats, matchups, team composition, and player mastery against the live draft.",
      ],
      engineering: [
        "Pushing live lobby updates in under 2 seconds and ranked picks about 3 seconds after each pick, inside a 30-second window.",
        "Automating summoner spell and item setup so players save about 20 seconds per game.",
        "Keeping the recommendation logic separate enough to evolve as new signals are added.",
      ],
    },
  },
  {
    slug: "planet-story-explorer",
    title: "Planet Story Explorer",
    eyebrow: "Software Engineer · Planet Labs Industry Capstone",
    description:
      "Rebuilt Planet Labs' public story platform on a 5-person agile team, turning 35,000+ stories labeled with raw internal codes into a searchable, map-based site organized by location, date, and theme.",
    built:
      "Designed the React frontend and built the platform's first search feature, using vector embeddings in Supabase pgvector to return semantic results in under 1 second. Owned the AI chatbot end to end, developing an 18-tool MCP server for story and image retrieval, geospatial and date filtering, and contextual follow-up questions.",
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Supabase pgvector",
      "Gemini API",
      "FastMCP",
      "Railway",
    ],
    highlights: ["35,000+ stories", "Semantic search under 1 s", "18-tool MCP server"],
    github: null,
    image: "/projects/planet-story-explorer.png",
    repositoryNote: "Academic project · source code cannot be released publicly",
    dates: "September 2025 – March 2026",
    status: "Completed",
    details: {
      problem:
        "Planet Labs' 35,000+ public stories were labeled with raw internal codes, which made them hard to browse. The capstone team rebuilt the platform as a map-based site organized by location, date, and theme.",
      architecture: [
        "A React and TypeScript frontend handles map exploration, filters, and search.",
        "FastAPI exposes the application APIs, deployed on Railway.",
        "PostgreSQL and Supabase pgvector store story data and the vector embeddings behind semantic search.",
        "An 18-tool FastMCP server, driven by the Gemini API, powers the AI chatbot.",
      ],
      engineering: [
        "Returning semantic search results in under 1 second with vector embeddings.",
        "Giving the chatbot tools for story and image retrieval, geospatial and date filtering, and contextual follow-up questions.",
        "Working as one of five engineers on an agile team with Planet Labs.",
      ],
    },
  },
  {
    slug: "direconnect",
    title: "DireConnect",
    eyebrow: "Email marketing platform",
    description:
      "A full-stack email marketing platform for small businesses, piloted with a local business: about 200 campaign emails to existing customers, with about 16% returning to redeem the offered discount.",
    built:
      "Designed REST APIs and a PostgreSQL schema with Prisma and Zod validation, and moved campaign sending to background BullMQ and Redis workers so large sends never block the API. Dockerized services run on Railway and Render with the frontend on Vercel, and a GitHub Actions CI/CD pipeline runs 312 Vitest unit tests and 174 Playwright end-to-end tests on every push.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Docker",
      "Vercel",
      "Railway",
      "Render",
    ],
    highlights: ["Local pilot · ~16% redeemed", "Background send workers", "312 unit + 174 E2E tests in CI"],
    github: "https://github.com/JasonInTheBox/DireConnect",
    website: "https://direconnect.app/",
    image: "/projects/direconnect.png",
    dates: "April 2026 – Present",
    status: "In progress",
    details: {
      problem:
        "Small businesses often compete for attention without the advertising budgets or customer-engagement systems available to larger companies. DireConnect gives them a direct, business-controlled way to manage customers and run repeat email campaigns.",
      architecture: [
        "A Next.js, React, and TypeScript web app on Vercel provides the business-owner interface.",
        "An Express REST API handles business, customer, and campaign operations, with Zod validating requests.",
        "Prisma and PostgreSQL store business, customer, campaign, and delivery data.",
        "BullMQ and Redis queue campaign sends for background workers, so large sends never block the API.",
        "Dockerized services run on Railway and Render, with GitHub Actions running CI/CD on every push.",
      ],
      engineering: [
        "Piloting with a local business: about 200 campaign emails, with about 16% of customers redeeming the offer.",
        "Keeping customer and campaign records scoped to the owning business across the interface and API.",
        "Running 312 Vitest unit tests and 174 Playwright end-to-end tests on every push.",
      ],
    },
  },
  {
    slug: "skillscan",
    title: "SkillScan",
    eyebrow: "Mobile application · Team project",
    description:
      "A cross-platform mobile application connecting an Expo-based client to cloud data, a Flask service, and Gemini-powered features.",
    built:
      "Contributed to a collaborative mobile architecture spanning authenticated client flows, backend communication, persistent data, and AI integration.",
    technologies: ["React Native", "TypeScript", "Expo", "Firebase", "Flask", "Gemini"],
    highlights: ["Cross-platform mobile", "Cloud data", "AI integration"],
    github: null,
    image: "/projects/skillscan.png",
    repositoryNote: "Academic project · source code cannot be released publicly",
    dates: "January 2025 – March 2026",
    status: "Completed",
    details: {
      problem:
        "SkillScan explores how a mobile experience can capture information, persist it, and return useful AI-assisted insights through a focused cross-platform workflow.",
      architecture: [
        "React Native, TypeScript, and Expo provide the cross-platform mobile client.",
        "Firebase supports authentication and persistent application data.",
        "A Flask backend coordinates server-side requests from the mobile client.",
        "Gemini provides the AI-integrated portion of the experience.",
      ],
      engineering: [
        "Coordinating data and authentication across mobile, cloud, and backend layers.",
        "Designing frontend/backend communication for a cross-platform client.",
        "Collaborating on an application whose features span several services.",
      ],
    },
  },
  {
    slug: "mushroom-zi",
    title: "Mushroom Zi",
    eyebrow: "Bilingual AI learning platform",
    description:
      "A bilingual English/Chinese reader for all 20 books of the Analects, combining cited translations, 34 scholarly commentaries, and 59 footnotes, with AI-generated commentary clearly labeled.",
    built:
      "Built a Python validation and indexing pipeline over 1,072 source records and shipped fully on-device browser search (about a 104 KB index), so user queries stay private. Search reaches Hit@5 0.90 and MRR 0.83 on a hand-reviewed bilingual query set.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Python",
      "FastAPI",
      "GitHub Actions",
    ],
    highlights: ["All 20 books, bilingual", "34 commentaries · 59 footnotes", "On-device search · Hit@5 0.90"],
    github: "https://github.com/JasonInTheBox/MushroomZi",
    image: "/projects/mushroom-zi.png",
    references: [
      {
        label: "Charles Muller’s translation of the Analects",
        url: "http://www.acmuller.net/con-dao/analects.html",
      },
    ],
    dates: "October 2026 – Present",
    status: "In progress",
    details: {
      problem:
        "The Analects can feel distant when readers lack a bridge between its concise teachings and everyday decisions. Mushroom Zi pairs English and Chinese study with cited translations and commentary so learners can see how the ideas apply today.",
      architecture: [
        "A Next.js, React, TypeScript, and Tailwind CSS reader presents all 20 books in English and Chinese.",
        "A Python pipeline validates and indexes 1,072 source records.",
        "Search runs fully on-device in the browser from a roughly 104 KB index, so queries never leave the reader.",
        "FastAPI and GitHub Actions support backend workflows and automated checks.",
      ],
      engineering: [
        "Combining cited translations, 34 scholarly commentaries, and 59 footnotes, with AI-generated commentary clearly labeled.",
        "Reaching Hit@5 0.90 and MRR 0.83 on a hand-reviewed bilingual query set.",
        "Keeping user queries private by shipping search entirely in the browser.",
      ],
    },
  },
].sort((first, second) => projectOrder.indexOf(first.slug) - projectOrder.indexOf(second.slug));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
