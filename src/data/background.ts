export type Course = {
  code: string;
  title: string;
};

export type CourseGroup = {
  title: string;
  courses: Course[];
};

export const education = [
  {
    institution: "University of Illinois Urbana-Champaign",
    degree: "Master of Computer Science · Online, part-time",
    status: "Expected Spring 2028",
  },
  {
    institution: "University of California, Santa Barbara",
    degree: "B.S. Computer Science",
    status: "September 2023 – June 2026",
  },
];

export const experience = [
  {
    role: "Software Engineer - Industry Capstone",
    organization: "Planet Labs · UC Santa Barbara",
    dates: "September 2025 – March 2026",
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase pgvector", "Gemini API", "FastMCP", "Railway"],
    points: [
      "Rebuilt Planet Labs' public story platform on a 5-person agile team, turning 35,000+ stories labeled with raw internal codes into a searchable, map-based site organized by location, date, and theme.",
      "Designed the React frontend and built the platform's first search feature, using vector embeddings in Supabase pgvector to return semantic results in under 1 second.",
      "Owned the AI chatbot end to end, developing an 18-tool MCP server supporting story and image retrieval, geospatial and date filtering, and contextual follow-up questions.",
    ],
  },
];

export const courseGroups: CourseGroup[] = [
  {
    title: "Software engineering & product",
    courses: [
      { code: "CMPSC 32", title: "Object-Oriented Design" },
      { code: "CMPSC 148", title: "Computer Science Project" },
      { code: "CMPSC 156", title: "Advanced Applications Programming" },
      { code: "CMPSC 162", title: "Programming Languages" },
      { code: "CMPSC 184", title: "Mobile Application Development" },
      { code: "CMPSC 185", title: "Human-Computer Interaction" },
      { code: "CMPSC 189A/B", title: "Senior Computer Project" },
    ],
  },
  {
    title: "Algorithms, AI & mathematics",
    courses: [
      { code: "CMPSC 40", title: "Foundations of Computer Science" },
      { code: "CMPSC 130A", title: "Data Structures and Algorithms I" },
      { code: "CMPSC 130B", title: "Data Structures and Algorithms II" },
      { code: "CMPSC 132", title: "Algorithms Engineering" },
      { code: "CMPSC 138", title: "Automata and Formal Languages" },
      { code: "CMPSC 165A", title: "Artificial Intelligence" },
      { code: "CMPSC 165B", title: "Machine Learning" },
      { code: "MATH 4A", title: "Linear Algebra with Applications" },
      { code: "PSTAT 120A", title: "Probability and Statistics" },
    ],
  },
  {
    title: "Systems & networks",
    courses: [
      { code: "CMPSC 64", title: "Computer Organization" },
      { code: "CMPSC 111", title: "Introduction to Computational Science" },
      { code: "CMPSC 154", title: "Computer Architecture" },
      { code: "CMPSC 170", title: "Operating Systems" },
      { code: "CMPSC 176A", title: "Computer Communication Networks" },
      { code: "CMPSC 176C", title: "Advanced Topics in Internet Computing" },
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "Java", "HTML", "CSS", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "React Native", "Electron", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "Django", "REST APIs", "WebSockets"],
  },
  {
    title: "AI/ML",
    items: [
      "RAG",
      "MCP (FastMCP)",
      "LangGraph",
      "LangChain",
      "Hugging Face",
      "Ollama",
      "Vector search",
      "Gemini API",
    ],
  },
  {
    title: "Data & infrastructure",
    items: [
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "Redis",
      "Supabase",
      "Prisma",
      "Docker",
      "Vercel",
      "Firebase",
      "AWS",
      "Linux",
    ],
  },
  {
    title: "Developer tools",
    items: ["Git", "GitHub Actions", "Sentry", "Jest", "Vitest", "Playwright", "Codex", "Claude Code"],
  },
];

export const spokenLanguages = [
  { name: "English", proficiency: "Bilingual proficiency" },
  { name: "Mandarin Chinese", proficiency: "Bilingual proficiency" },
];
