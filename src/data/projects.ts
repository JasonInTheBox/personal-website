export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectDecision = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  built: string;
  ownership?: string;
  technologies: string[];
  highlights: string[];
  metrics: ProjectMetric[];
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
    decisions: ProjectDecision[];
  };
};

// The home page features the first three, skipping Planet Story Explorer (ExperienceBand already covers it).
const projectOrder = [
  "direconnect",
  "planet-story-explorer",
  "leaguecomp",
  "mushroom-zi",
  "skillscan",
];

export const projects: Project[] = [
  {
    slug: "leaguecomp",
    title: "LeagueComp",
    eyebrow: "Real-time desktop companion · Solo build",
    description:
      "A Windows companion app for League of Legends that recommends champions and builds live during champion select, now in private beta with 5–10 active users and 100+ tracked games.",
    built:
      "Built an Electron desktop app that hooks into the League client's authenticated local APIs (LCU) and WebSocket events, pushing live lobby updates in under 2 seconds and ranked picks ~3 seconds after each turn inside a 30-second draft window. A modular recommendation engine scores meta stats, matchups, team composition, and player mastery, while automating summoner spell and item setup to save ~20 seconds per game.",
    ownership: "Solo developer — designed and built the Electron shell, LCU WebSocket integration, scoring engine, and automated client setup.",
    technologies: ["Electron", "React", "TypeScript", "Node.js", "Express.js", "WebSockets"],
    highlights: ["Private beta · 100+ games", "Live updates < 2 s", "~20 s saved / game"],
    metrics: [
      { value: "< 2 s", label: "Live lobby event sync" },
      { value: "~3 s", label: "Ranked pick response" },
      { value: "100+", label: "Tracked beta games" },
    ],
    github: null,
    website: "https://leaguecomp.vercel.app/",
    image: "/projects/leaguecomp.png",
    repositoryNote:
      "Source code can’t be released for technical reasons while the app awaits Riot approval. See the live site for a feature overview.",
    dates: "August 2026 – Present",
    status: "Private beta",
    details: {
      problem:
        "Champion select moves in 30-second turns while matchup data, runes, and team-comp tradeoffs are scattered across browser tabs. LeagueComp pulls live lobby state directly from the local game client and surfaces ranked recommendations before the timer runs out.",
      architecture: [
        "Electron and React provide the desktop shell and real-time draft UI.",
        "A Node.js bridge authenticates with the local League Client API (LCU) and subscribes to WebSocket lobby events.",
        "Data Dragon and OP.GG MCP data enrich champion, rune, and matchup context.",
        "A decoupled recommendation engine scores meta stats, matchups, team composition, and player mastery on every pick event.",
      ],
      decisions: [
        {
          title: "Event-driven WebSockets over polling",
          detail:
            "Subscribing directly to LCU WebSocket events keeps lobby state updates under 2 seconds and avoids hammering the local client API during fast draft turns.",
        },
        {
          title: "Decoupled scoring pipeline",
          detail:
            "Separating signal ingestion (meta stats, matchups, mastery) from the ranking layer makes it straightforward to tune weights or plug in ML models without touching the client bridge.",
        },
        {
          title: "One-click client automation",
          detail:
            "Writing summoner spells and item sets directly back through authenticated LCU endpoints eliminates manual tab-switching and saves ~20 seconds per game.",
        },
      ],
    },
  },
  {
    slug: "planet-story-explorer",
    title: "Planet Story Explorer",
    eyebrow: "Industry Capstone · Planet Labs",
    description:
      "Rebuilt Planet Labs' public story platform on a 5-person agile team, turning 35,000+ satellite stories labeled with raw internal codes into a searchable, map-based site organized by location, date, and theme.",
    built:
      "Designed the React frontend and built the platform's first semantic search feature using vector embeddings in Supabase pgvector to return results in under 1 second. Owned the AI chatbot end to end, building an 18-tool FastMCP server backed by Gemini for story and image retrieval, geospatial/date filtering, and contextual follow-up questions.",
    ownership:
      "Core contributor on a 5-person agile team with Planet Labs — owned the React frontend design, pgvector semantic search, and the entire 18-tool FastMCP + Gemini AI chatbot end to end.",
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
    highlights: ["35,000+ stories", "Semantic search < 1 s", "18-tool MCP server"],
    metrics: [
      { value: "35,000+", label: "Satellite stories indexed" },
      { value: "< 1 s", label: "pgvector semantic search" },
      { value: "18 tools", label: "FastMCP chatbot server" },
    ],
    github: null,
    image: "/projects/planet-story-explorer.png",
    repositoryNote: "Industry capstone · source code cannot be released publicly",
    dates: "September 2025 – March 2026",
    status: "Completed",
    details: {
      problem:
        "Planet Labs' 35,000+ public Earth-observation stories were labeled with raw internal codes, making them nearly impossible to browse by topic or region. Our team rebuilt the experience around map exploration, structured filters, semantic search, and a grounded AI assistant.",
      architecture: [
        "React and TypeScript power the interactive map, filter panel, semantic search bar, and chat drawer.",
        "FastAPI on Railway serves application endpoints and orchestrates query routing.",
        "PostgreSQL with Supabase pgvector stores story metadata alongside dense embeddings for sub-second semantic search.",
        "An 18-tool FastMCP server connected to the Gemini API handles structured story/image retrieval, geospatial bounds, and date filtering.",
      ],
      decisions: [
        {
          title: "pgvector inside PostgreSQL over a separate vector DB",
          detail:
            "Keeping embeddings alongside relational location/date columns lets a single query combine vector similarity with structured geospatial filters in under 1 second, without dual-write sync issues.",
        },
        {
          title: "18 focused MCP tools instead of one monolithic prompt",
          detail:
            "Splitting retrieval, image lookup, date ranges, and geographic filtering into typed FastMCP tools keeps Gemini responses grounded in real catalog records rather than hallucinated story IDs.",
        },
        {
          title: "Map-first + conversational discovery",
          detail:
            "Pairing visual map pins with a contextual chat assistant supports both exploratory browsing and specific research queries (e.g., landslides over a 30-year span).",
        },
      ],
    },
  },
  {
    slug: "direconnect",
    title: "DireConnect",
    eyebrow: "Email & loyalty platform · Solo build",
    description:
      "An email marketing and loyalty platform for small businesses. In a pilot with a local business, 200 campaign emails went to existing customers and ~16% returned to redeem the offered discount.",
    built:
      "Designed multi-tenant REST APIs and a PostgreSQL schema with Prisma and Zod validation, then offloaded campaign delivery to background BullMQ + Redis workers so large sends never block API traffic. Later added a points-based loyalty program, a customer portal, and a public business directory. The Next.js apps run on Vercel and the API and worker on Render, with Supabase for the database and sign-in. GitHub Actions runs 430 unit tests and 190 Playwright E2E tests on every pull request.",
    ownership:
      "Solo developer — architected the full stack, database schema, async job queue, loyalty program, customer portal, deployment, and CI test suite, and ran the local business pilot.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "Redis",
      "BullMQ",
      "Docker",
      "Vercel",
      "Render",
      "AWS (earlier deployment)",
    ],
    highlights: ["Local pilot · ~16% redeemed", "Loyalty program + customer portal", "620 automated tests"],
    metrics: [
      { value: "~16%", label: "Local pilot redemption" },
      { value: "430", label: "Vitest unit tests" },
      { value: "190", label: "Playwright E2E tests" },
    ],
    github: "https://github.com/JasonInTheBox/DireConnect",
    website: "https://direconnect.app/",
    image: "/projects/direconnect.png",
    dates: "April 2026 – Present",
    status: "In progress",
    details: {
      problem:
        "Small local businesses rarely have the budget or time for enterprise marketing suites, yet they still need a reliable, consent-first way to reach repeat customers without risking deliverability or leaking data across accounts.",
      architecture: [
        "Two Next.js apps on Vercel share one domain: a business console for campaigns and loyalty rewards, and a customer portal with a public business directory.",
        "An Express REST API validates every payload with Zod and enforces business-scoped multi-tenant access.",
        "Supabase provides sign-in and PostgreSQL; Prisma manages businesses, opted-in customers, campaigns, delivery logs, and loyalty points.",
        "Redis and BullMQ hand campaign sends to a background worker that runs beside the API on Render and delivers through Resend.",
        "The first deployment ran on AWS (ECS/Fargate); I later moved it to Vercel and Render to cut hosting costs.",
        "GitHub Actions runs 430 Vitest unit tests and 190 Playwright E2E tests on every pull request, and builds Docker images for the API and worker.",
      ],
      decisions: [
        {
          title: "Async BullMQ workers over synchronous HTTP sends",
          detail:
            "Queueing campaign jobs in Redis ensures bulk sends never time out API requests and gives built-in retries and failure isolation per recipient.",
        },
        {
          title: "Strict tenant scoping + Zod at the boundary",
          detail:
            "Validating schemas at the Express boundary and scoping every Prisma query to the owning business prevents cross-tenant data leaks as features grow.",
        },
        {
          title: "Heavy automated test coverage before real-world pilot",
          detail:
            "Investing early in unit and E2E tests caught auth, consent-toggle, and delivery edge cases before sending 200 real emails for a local business.",
        },
      ],
    },
  },
  {
    slug: "mushroom-zi",
    title: "Mushroom Zi",
    eyebrow: "Bilingual AI learning platform · Solo build",
    description:
      "A bilingual English/Chinese platform for people learning the Analects, using AI to connect an ancient text to modern life. It pairs a reader for all 20 books and on-device search with a private assistant prototype that runs on a local LLM.",
    built:
      "Built a Python validation and indexing pipeline for 502 bilingual passages and shipped fully on-device browser search (1,006 records, ~100 KB compressed) so search queries never leave the device. A fixed set of English and Chinese queries checks search ranking for regressions. Now prototyping a conversational assistant: FastAPI connects the app to a local LLM served by Ollama, with LangGraph managing conversation state and LangChain handling model calls.",
    ownership:
      "Solo developer — built the Python data-validation/indexing pipeline, bilingual evaluation harness, on-device search engine, Next.js reader, and local-LLM assistant prototype.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Ollama",
      "Hugging Face",
      "React",
      "Tailwind CSS",
      "Node.js",
      "GitHub Actions",
    ],
    highlights: ["502 bilingual passages", "~100 KB on-device index", "Local LLM prototype"],
    metrics: [
      { value: "502", label: "Bilingual passages" },
      { value: "1,006", label: "Searchable records" },
      { value: "~100 KB", label: "Compressed search index" },
    ],
    github: "https://github.com/JasonInTheBox/MushroomZi",
    website: "https://mushroom-zi.vercel.app/",
    image: "/projects/mushroom-zi-reader.png",
    references: [
      {
        label: "James Legge’s translation of the Analects (Project Gutenberg)",
        url: "https://www.gutenberg.org/ebooks/4094",
      },
    ],
    dates: "October 2026 – Present",
    status: "In progress",
    details: {
      problem:
        "Classical texts like the Analects are difficult to study across English and Chinese without jumping between scattered translations, footnotes, and commentary—and most AI study tools blur the line between primary scholarship and generated text.",
      architecture: [
        "A Python ingestion pipeline validates 502 passages across all 20 books, pairing the Chinese text with James Legge’s English translation.",
        "The pipeline compiles a 1,006-record search index (~100 KB compressed) that ships with the static site.",
        "Next.js, React, TypeScript, and Tailwind CSS render side-by-side bilingual reading and instant client-side search.",
        "For the private assistant prototype, FastAPI runs a LangGraph workflow that retrieves relevant passages with a Hugging Face embedding model (BGE-M3) and BM25 keyword search, then uses LangChain to pass them to Qwen3 8B running locally in Ollama.",
        "GitHub Actions runs validation, tests, and builds on every push.",
      ],
      decisions: [
        {
          title: "~100 KB client-side index over a hosted search server",
          detail:
            "Compiling the corpus into a tiny browser index delivers instant search with no server cost, and search queries stay private.",
        },
        {
          title: "Repeatable search checks on bilingual queries",
          detail:
            "Instead of eyeballing search quality, I built a fixed set of ten English and Chinese queries with known target passages. The current index ranks the right passage first for all ten, so a ranking regression shows up immediately.",
        },
        {
          title: "Explicit separation of source text and AI notes",
          detail:
            "The Chinese text and Legge’s cited translation are stored and rendered separately from clearly labeled AI-generated reading notes so readers always know the source.",
        },
      ],
    },
  },
  {
    slug: "skillscan",
    title: "SkillScan",
    eyebrow: "Mobile AI resume coach · Team project",
    description:
      "A cross-platform mobile app that analyzes résumés with Gemini to score ATS readability, highlight actionable strengths and gaps, and match candidates to relevant software roles.",
    built:
      "Contributed across the React Native (Expo) mobile client, Firebase authentication and persistence layer, Flask backend API, and Gemini-powered résumé evaluation pipeline.",
    ownership:
      "Team contributor — worked across authenticated mobile flows, Flask API integration, Firebase persistence, and Gemini feedback integration.",
    technologies: ["React Native", "TypeScript", "Expo", "Firebase", "Flask", "Gemini API"],
    highlights: ["Cross-platform mobile", "Gemini ATS feedback", "Role matching workflow"],
    metrics: [
      { value: "iOS + Android", label: "Expo cross-platform client" },
      { value: "Gemini", label: "Structured résumé scoring" },
      { value: "Firebase", label: "Auth & cloud persistence" },
    ],
    github: null,
    image: "/projects/skillscan.png",
    repositoryNote: "Academic project · source code cannot be released publicly",
    dates: "January 2026 – March 2026",
    status: "Completed",
    details: {
      problem:
        "Job seekers rarely get fast, structured feedback on how their résumé reads to ATS parsers or which roles match their current skill profile. SkillScan puts résumé scoring, strengths/weaknesses critique, and job matching into a single mobile workflow.",
      architecture: [
        "React Native, TypeScript, and Expo deliver the cross-platform mobile interface for uploading résumés and browsing matches.",
        "Firebase manages user authentication and persistent résumé/history storage.",
        "A Python Flask backend mediates résumé parsing, scoring requests, and role matching.",
        "Gemini generates structured ATS readability scores and itemized strength/weakness feedback.",
      ],
      decisions: [
        {
          title: "Thin mobile client + Flask orchestration layer",
          detail:
            "Keeping prompt logic and API credentials on the Flask backend rather than in the mobile bundle protects keys and lets prompt iterations ship without app-store releases.",
        },
        {
          title: "Structured feedback over freeform chat",
          detail:
            "Returning typed sections (ATS score, top priority, strengths, weaknesses, and matched roles) makes mobile review scannable in seconds.",
        },
        {
          title: "Firebase for auth + cross-session history",
          detail:
            "Persisting prior scans in Firebase lets users track résumé iterations over time across devices.",
        },
      ],
    },
  },
].sort((first, second) => projectOrder.indexOf(first.slug) - projectOrder.indexOf(second.slug));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
