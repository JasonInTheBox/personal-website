export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectDecision = {
  title: string;
  detail: string;
};

/** One roadmap slide. Mark **key words** with double asterisks to show them in bold. */
export type RoadmapSlide = {
  label: string;
  title: string;
  text?: string;
  steps?: string[];
  struggles?: { struggled: string; fixed: string; learned: string }[];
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
    roadmap: RoadmapSlide[];
    architecture: string[];
    decisions: ProjectDecision[];
  };
};

// The home page features the first three, skipping Planet Story Explorer (ExperienceBand already covers it).
const projectOrder = [
  "direconnect",
  "planet-story-explorer",
  "leaguecomp",
  "jobfit",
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
      roadmap: [
        {
          label: "Why I started",
          title: "I wanted new players to get real help",
          text:
            "I’ve played League for a long time and spent years in its forums. Most advice for beginners was **“just play”** or **“watch this video”**, and neither can respond to the game you’re in.",
        },
        {
          label: "The problem",
          title: "Good help was scattered, static or bundled",
          text:
            "There was **no quick, complete guide** for new players. Apps that tried to help often came **bundled with extra software** that slowed the computer down. And a champion select turn lasts only **30 seconds**, too short to search browser tabs.",
        },
        {
          label: "How it developed",
          title: "From reading the client to a private beta",
          steps: [
            "**Connect** to the League client and read the live draft",
            "Show picks and bans on a **live draft board**",
            "Add champion stats and **lane matchup guides**",
            "**Score picks** by meta, matchup, team and player comfort",
            "Release a **private beta**",
            "Rework the app from **beta feedback**",
          ],
        },
        {
          label: "Struggles & lessons",
          title: "What I struggled with, fixed and learned",
          struggles: [
            {
              struggled: "Beta testers liked how quick it was, but **found the UI hard to use**.",
              fixed: "Tidied the draft screens and added **one button** that applies runes, spells and items. I’m still improving it.",
              learned: "**Fast isn’t the same as easy**, especially for new players.",
            },
            {
              struggled: "Automatic setup reacted to champions the player was **only hovering over**.",
              fixed: "It now **waits for the real lock-in**, and runes, spells and items can each be undone.",
              learned: "Automation should act on a **decision**, not a guess.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "In private beta, waiting on Riot",
          text:
            "**5–10 people** use it, with **100+ games** tracked. The public release is **waiting for Riot’s approval** while I keep improving the UI.",
        },
        {
          label: "What’s next",
          title: "More players, better feedback",
          text:
            "Once it’s approved, I plan to **advertise it**, bring in **more testers** and use what they tell me to improve the experience for new players.",
        },
      ],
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
      roadmap: [
        {
          label: "Why we chose it",
          title: "A chance to make discovery easy",
          text:
            "My group liked the idea and could see what we wanted to build. For me, it was a chance to help people **find and explore what they want**. I think **convenience** is the key to good technology.",
        },
        {
          label: "The problem",
          title: "35,000 stories, hard to find",
          text:
            "Planet Labs’ **35,000+ public satellite stories** were labeled with **raw internal codes**, which made them nearly impossible to browse by topic or region.",
        },
        {
          label: "How it developed",
          title: "My part: the frontend, chatbot and search",
          steps: [
            "Design the **React frontend**",
            "Prototype a **chatbot** and connect it to the stories through **MCP tools**",
            "Combine embeddings, cosine similarity and keywords into **hybrid search**",
            "Carry context into **follow-up questions**",
            "Add **image search**",
            "Deploy the **MCP server** as its own service",
          ],
        },
        {
          label: "Struggles & lessons",
          title: "What I struggled with, fixed and learned",
          struggles: [
            {
              struggled: "Getting the chatbot to work: turning **everyday language** into the right search through the Gemini API.",
              fixed: "Gave Gemini **18 small, focused tools** that look up real stories, images, dates and places.",
              learned: "A model is more dependable when it **chooses from clear tools**.",
            },
            {
              struggled: "Managing the **chatbot’s memory** without leaks.",
              fixed: "Passed it the **conversation context** it needs to answer follow-up questions.",
              learned: "Memory has to be **designed**, not added at the end.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "Finished in March 2026",
          text:
            "We completed the capstone with a **searchable, map-based site**, semantic search in **under a second** and an AI assistant that answers from the **real story catalog**.",
        },
      ],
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
      roadmap: [
        {
          label: "Why I started",
          title: "I saw the problem in my family’s businesses",
          text:
            "My family has worked on small businesses, and the hardest part was always **finding new customers** and **reaching many of them at once**. DireConnect grew out of that experience.",
        },
        {
          label: "The problem",
          title: "Paying for attention without knowing if it works",
          text:
            "We had to weigh **what each listing cost**, whether it was **working at all**, and whether the traffic led to **real sales**. Small businesses need a way to turn visitors into **regulars** and see clearly what’s paying off.",
        },
        {
          label: "How it developed",
          title: "From email campaigns to a loyalty platform",
          steps: [
            "Build **email campaigns** for customers who opted in",
            "Send them through a **background queue**",
            "Cover the risky parts with **automated tests**",
            "Move hosting from AWS to **Vercel and Render**",
            "**Redesign** the business console",
            "Add a **loyalty program** and customer portal",
          ],
        },
        {
          label: "Struggles & lessons",
          title: "What I struggled with, fixed and learned",
          struggles: [
            {
              struggled: "Email security scanners open links before people do, so they **could unsubscribe customers by accident**.",
              fixed: "The link now opens a **confirmation page**, and inbox one-click unsubscribe still works.",
              learned: "Real inboxes include **software that clicks links**, so opening one should never change anything.",
            },
            {
              struggled: "Running on **AWS** cost more than an early product could justify.",
              fixed: "Moved the apps to **Vercel** and the API and worker to **Render**.",
              learned: "Choose hosting for the **stage you’re at**.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "Tested with a real business",
          text:
            "In a pilot with a business then **part-owned by my family and family friends**, 200 emails went to existing customers and **about 16% came back** to redeem the offer. Campaigns, loyalty rewards and the customer portal are now built.",
        },
        {
          label: "What’s next",
          title: "More ways to stay in touch",
          text:
            "Next on the roadmap are **customer referrals**, **automated messages** and richer email templates, then **SMS** once it’s funded.",
        },
      ],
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
    slug: "jobfit",
    title: "JobFit",
    eyebrow: "Chrome extension for job seekers · Solo build",
    description:
      "A free, open-source Chrome extension that compares your résumé with a job posting, shows the evidence behind every match, and helps fill in the application. Your data stays encrypted on your own computer.",
    built:
      "Built a Chrome extension that reads a job posting, separates its real requirements from filler, and checks each one against the user’s résumé and full profile. It reads postings from 18 job platforms and recognizes 56 kinds of form field, and nothing is filled in until the user approves it. Matching works offline; users who want a deeper comparison can connect an AI model with their own API key or run one locally.",
    ownership:
      "Solo developer, AI-assisted — I made the product and design decisions and used AI coding tools to help build it.",
    technologies: [
      "TypeScript",
      "React",
      "Chrome Extension (MV3)",
      "WXT",
      "Tailwind CSS",
      "Zod",
      "IndexedDB",
      "Web Crypto",
      "Vitest",
      "Playwright",
    ],
    highlights: ["v0.1.0 on GitHub", "18 job platforms", "Works offline"],
    metrics: [
      { value: "18", label: "Job platforms supported" },
      { value: "56", label: "Form field types recognized" },
      { value: "163", label: "Automated tests" },
    ],
    github: "https://github.com/JasonInTheBox/JobFit",
    image: "/projects/jobfit.png",
    dates: "December 2026 – Present",
    status: "In progress",
    details: {
      roadmap: [
        {
          label: "Why I started",
          title: "My own job search",
          text: "I kept **switching back and forth** between postings and my résumé, trying to work out whether a job fit me. The tools I tried **didn’t explain their scores** or misread complicated job descriptions.",
        },
        {
          label: "The problem",
          title: "Scores you can’t trust",
          text: "I tried résumé checkers and job sites that rated me against postings. They often suggested the **wrong jobs**, such as roles asking for **five years of experience** I don’t have, and rarely showed **why**.",
        },
        {
          label: "How it developed",
          title: "From reading a posting to filling the form",
          steps: [
            "Read the **job posting** on the page",
            "Match it to a résumé and show the **evidence**",
            "Keep everything in an **encrypted vault** on the computer",
            "Fill in forms only after the user **approves**",
            "Add **optional AI** through the user’s own key",
            "Separate **real requirements** from filler",
          ],
        },
        {
          label: "Struggles & lessons",
          title: "What I struggled with, fixed and learned",
          struggles: [
            {
              struggled: "Job posts **mix real requirements with everything else**, such as “team player” or future duties, and that skewed the score.",
              fixed: "Those lines are now **set apart and left out of the score**, but still shown.",
              learned: "A good score starts with **reading the posting correctly**.",
            },
            {
              struggled: "One match percentage hid the difference between **“I can’t do this”** and **“my résumé doesn’t show it”**.",
              fixed: "Split it into **three scores**: résumé, full background and job preferences.",
              learned: "A number only helps if it tells you **what to do next**.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "In use and being tested by friends",
          text: "I use it in **my own job search**, and a few friends are testing it. They found **skills it missed**, and in some of those cases the optional AI was better at spotting similar experience. Version 0.1.0 is **on GitHub**.",
        },
        {
          label: "What’s next",
          title: "The Chrome Web Store, then more people",
          text: "Next is releasing it on the **Chrome Web Store** and sharing it with **people I know**. It’s meant for **everyone** looking for work, not only engineers.",
        },
      ],
      architecture: [
        "A small script is added to the page only when the user asks. It reads the posting or form and later fills in the approved fields.",
        "A background worker checks every message between the page and the extension, and makes any AI requests.",
        "The React side panel shows the scores and evidence, and previews every field before it’s filled in.",
        "The fit engine is plain TypeScript. It combines skill rules, BM25 keyword search and small on-device embeddings, so the same inputs always give the same score.",
        "Résumés and profiles are encrypted with AES-256 and stored in the browser’s IndexedDB. There’s no account or JobFit server.",
      ],
      decisions: [
        {
          title: "Local and encrypted, with no account",
          detail:
            "Résumés hold sensitive details, so they stay in an encrypted vault on the user’s computer. The tradeoff is that a forgotten passphrase can’t be recovered.",
        },
        {
          title: "Three scores instead of one",
          detail:
            "Résumé fit, candidate fit and preference fit answer different questions. Work eligibility, such as visa sponsorship, is checked separately so it never hides inside a percentage.",
        },
        {
          title: "AI is optional and checked",
          detail:
            "The extension works without AI. When a user connects their own model, its claims must point to real résumé evidence, and it can’t change matches already proven or the eligibility checks.",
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
      roadmap: [
        {
          label: "Why I started",
          title: "The Analects helped me find my way",
          text:
            "When I felt lost in early adulthood, I found **life-changing messages in the Analects**. They brought me back to **my roots**, and I want to share that wisdom.",
        },
        {
          label: "The problem",
          title: "People assume it’s too old to matter",
          text:
            "These ideas still apply, but **even in their homeland** people rarely talk about them. Many doubt that a text **thousands of years old** can be relevant, and its age makes it hard to read.",
        },
        {
          label: "The name",
          title: "Why “Mushroom Zi”?",
          text:
            "It’s wordplay. The Analects’ “exemplary person” is **君子 (jūnzǐ)**, which sounds like **菌子**, a word for mushrooms.",
        },
        {
          label: "How it developed",
          title: "From an ancient text to an AI assistant",
          steps: [
            "Build a **bilingual reader**",
            "Add search that runs **on the reader’s device**",
            "Switch to **James Legge’s** translation",
            "Compare **search methods** and local AI models",
            "Prototype an assistant that **cites passages**",
            "Add checks for **wrong speakers and invented details**",
          ],
        },
        {
          label: "Struggles & lessons",
          title: "What I struggled with, fixed and learned",
          struggles: [
            {
              struggled: "In one AI-assisted review of 104 assistant answers, **about one in five** was wrong, misleading or off the point.",
              fixed: "Added checks that **hold back invented details**. Accuracy is still my main work.",
              learned: "A right citation is **not the same as a right answer**.",
            },
            {
              struggled: "The model often **gave up even with the right passage**, because it read only classical Chinese.",
              fixed: "Gave it **Legge’s English** alongside the original, and it refused fewer good questions.",
              learned: "A model needs the **same help a reader does**.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "The reader is live",
          text:
            "Anyone can read and search **all 20 books** in English and Chinese. The AI assistant is **still private** while I work on its accuracy.",
        },
        {
          label: "What’s next",
          title: "An assistant people can trust",
          text:
            "My focus is making the chatbot **more accurate**, so more people can ask what an ancient passage means **for their own lives**.",
        },
      ],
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
      "Built the app-wide light and dark theme in the React Native (Expo) client, which follows the phone’s setting, and improved the UI on several screens. Also worked on the Firebase login and the Gemini API connection.",
    ownership:
      "One of seven on the team — light and dark theme, UI improvements, Firebase login, and the Gemini API connection.",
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
      roadmap: [
        {
          label: "The problem",
          title: "Résumé feedback is slow and vague",
          text:
            "Job seekers rarely get **fast, structured feedback** on how their résumé reads or which roles fit. SkillScan puts both in **one mobile app**.",
        },
        {
          label: "My part",
          title: "Theme, login and Gemini",
          text:
            "On a **seven-person course team**, I built the app-wide **light and dark theme**, improved the UI, and worked on the **Firebase login** and **Gemini API** connection.",
        },
        {
          label: "Struggles & lessons",
          title: "What we struggled with, fixed and learned",
          struggles: [
            {
              struggled: "Early on, **nobody knew what everyone else was doing**, and work got duplicated.",
              fixed: "Agreed to **claim tasks on a shared board** and write clearer pull requests.",
              learned: "On a team, **saying what you’re working on** saves more time than working faster.",
            },
          ],
        },
        {
          label: "Where it is now",
          title: "Finished in March 2026",
          text:
            "The course project is **complete**, and I’m not developing it further.",
        },
      ],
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
