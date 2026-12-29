type ProjectArchitectureDiagramProps = {
  slug: string;
};

type NodeBoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
  sub?: string;
  accent?: boolean;
};

function NodeBox({ x, y, w, h, kicker, title, sub, accent }: NodeBoxProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={accent ? "color-mix(in srgb, var(--accent) 9%, var(--paper))" : "var(--paper)"}
        stroke={accent ? "var(--accent)" : "var(--line)"}
        strokeWidth={accent ? 1.5 : 1.2}
      />
      <text
        x={x + 14}
        y={y + 21}
        fill={accent ? "var(--accent)" : "var(--muted)"}
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.06em"
      >
        {kicker.toUpperCase()}
      </text>
      <text
        x={x + 14}
        y={y + 42}
        fill="var(--ink)"
        fontFamily="var(--font-rounded)"
        fontSize="13.5"
        fontWeight="650"
      >
        {title}
      </text>
      {sub ? (
        <text
          x={x + 14}
          y={y + 60}
          fill="var(--muted)"
          fontFamily="var(--font-rounded)"
          fontSize="11.2"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function EdgeLabel({
  x,
  y,
  text,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="var(--muted)"
      fontFamily="var(--font-mono)"
      fontSize="10"
      fontWeight="500"
    >
      {text}
    </text>
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="arch-arrow"
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
      </marker>
      <marker
        id="arch-arrow-muted"
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--muted)" />
      </marker>
    </defs>
  );
}

function LeagueCompDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 276"
      role="img"
      aria-label="LeagueComp architecture: Local League Client streams WebSocket lobby events to Node.js bridge, enriched by Data Dragon and OP.GG MCP, scored by the recommendation engine, and rendered in Electron/React with automated spell and item setup."
    >
      <ArrowDefs />
      {/* Left: Local Game Client */}
      <NodeBox
        x={18}
        y={28}
        w={176}
        h={78}
        kicker="Local Game Client"
        title="League Client (LCU)"
        sub="Auth REST + WebSocket"
      />
      {/* Bottom Left: External Enrichment */}
      <NodeBox
        x={18}
        y={166}
        w={176}
        h={78}
        kicker="Data Enrichment"
        title="Data Dragon & OP.GG"
        sub="MCP meta & matchup stats"
      />

      {/* Middle: Node Bridge */}
      <NodeBox
        x={256}
        y={28}
        w={172}
        h={78}
        kicker="Runtime Bridge"
        title="Node.js / Express"
        sub="Live lobby event sync"
      />

      {/* Middle-Right: Scoring Engine */}
      <NodeBox
        x={490}
        y={96}
        w={182}
        h={84}
        kicker="Core Engine"
        title="Scoring Engine"
        sub="Meta · Matchups · Mastery"
        accent
      />

      {/* Far Right: Electron UI */}
      <NodeBox
        x={702}
        y={28}
        w={140}
        h={78}
        kicker="Desktop UI"
        title="Electron + React"
        sub="Ranked picks (~3 s)"
      />
      {/* Far Right Bottom: Auto Setup */}
      <NodeBox
        x={702}
        y={166}
        w={140}
        h={78}
        kicker="Automation"
        title="Client Setup"
        sub="Spells & items (~20 s)"
      />

      {/* LCU -> Node */}
      <path
        d="M 194 67 L 254 67"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={224} y={58} text="WS < 2 s" />

      {/* Node -> Scoring */}
      <path
        d="M 428 67 L 458 67 L 458 124 L 488 124"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={460} y={56} text="Draft state" />

      {/* External Data -> Scoring */}
      <path
        d="M 194 205 L 458 205 L 458 152 L 488 152"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={326} y={196} text="Champion & matchup context" />

      {/* Scoring -> Electron UI */}
      <path
        d="M 672 122 L 686 122 L 686 67 L 700 67"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />

      {/* Scoring -> Auto Setup */}
      <path
        d="M 672 154 L 686 154 L 686 205 L 700 205"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />

      {/* Auto Setup feedback to LCU */}
      <path
        d="M 772 244 L 772 262 L 106 262 L 106 108"
        stroke="var(--muted)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={440} y={256} text="Authenticated LCU write-back (summoner spells & item sets)" />
    </svg>
  );
}

function PlanetStoryDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 276"
      role="img"
      aria-label="Planet Story Explorer architecture: React Map and Chat UI communicates with FastAPI on Railway, routing semantic search to Supabase pgvector in under 1 second and conversational queries through Gemini API and an 18-tool FastMCP server."
    >
      <ArrowDefs />
      {/* Left: React UI */}
      <NodeBox
        x={18}
        y={96}
        w={178}
        h={84}
        kicker="Frontend"
        title="React + TypeScript"
        sub="Map · Filters · Chat UI"
      />

      {/* Center: FastAPI */}
      <NodeBox
        x={262}
        y={96}
        w={170}
        h={84}
        kicker="API Layer · Railway"
        title="FastAPI Backend"
        sub="Query & chat routing"
        accent
      />

      {/* Top Right: Supabase pgvector */}
      <NodeBox
        x={510}
        y={26}
        w={330}
        h={82}
        kicker="Relational + Vector Store"
        title="PostgreSQL + Supabase pgvector"
        sub="35,000+ stories · embeddings · geo/date indexes"
      />

      {/* Bottom Middle-Right: Gemini */}
      <NodeBox
        x={510}
        y={166}
        w={150}
        h={82}
        kicker="LLM Orchestration"
        title="Gemini API"
        sub="Tool calling & Q&A"
      />

      {/* Bottom Far-Right: FastMCP */}
      <NodeBox
        x={694}
        y={166}
        w={146}
        h={82}
        kicker="Grounded Tools"
        title="FastMCP Server"
        sub="18 typed tools"
        accent
      />

      {/* React <-> FastAPI */}
      <path
        d="M 196 138 L 260 138"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={228} y={128} text="REST" />

      {/* FastAPI -> pgvector */}
      <path
        d="M 432 120 L 470 120 L 470 67 L 508 67"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={470} y={56} text="Search < 1 s" />

      {/* FastAPI -> Gemini */}
      <path
        d="M 432 156 L 470 156 L 470 207 L 508 207"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={468} y={224} text="Chat query" />

      {/* Gemini <-> FastMCP */}
      <path
        d="M 660 207 L 692 207"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />

      {/* FastMCP -> Postgres */}
      <path
        d="M 767 166 L 767 110"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={754} y={142} text="Geo / date / image SQL" anchor="end" />
    </svg>
  );
}

function DireConnectDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 286"
      role="img"
      aria-label="DireConnect architecture: two Next.js apps on Vercel, a business console and a customer portal, talk to an Express REST API on Render with Zod validation, persisting data in Supabase PostgreSQL via Prisma and queueing sends in Redis/BullMQ for a background worker on Render, verified by GitHub Actions with 430 Vitest and 190 Playwright tests."
    >
      <ArrowDefs />
      {/* Left: Next.js */}
      <NodeBox
        x={18}
        y={72}
        w={164}
        h={82}
        kicker="Web Apps · Vercel"
        title="Next.js + React"
        sub="Console & portal"
      />

      {/* Middle-Left: Express + Zod */}
      <NodeBox
        x={236}
        y={72}
        w={172}
        h={82}
        kicker="REST API · Render"
        title="Express + Zod"
        sub="Tenant-scoped routes"
        accent
      />

      {/* Top Right: Postgres + Prisma */}
      <NodeBox
        x={474}
        y={22}
        w={170}
        h={78}
        kicker="Data & Sign-in"
        title="Supabase Postgres"
        sub="Prisma ORM schema"
      />

      {/* Bottom Right-Mid: Redis + BullMQ */}
      <NodeBox
        x={474}
        y={128}
        w={170}
        h={78}
        kicker="Async Queue"
        title="Redis + BullMQ"
        sub="Non-blocking job queue"
        accent
      />

      {/* Far Right: Workers */}
      <NodeBox
        x={692}
        y={128}
        w={150}
        h={78}
        kicker="Render"
        title="Send Worker"
        sub="Retries & delivery logs"
      />

      {/* CI/CD Strip at Bottom */}
      <rect
        x={18}
        y={230}
        width={824}
        height={38}
        rx={8}
        fill="var(--paper-deep)"
        stroke="var(--line)"
        strokeWidth={1.1}
      />
      <text
        x={34}
        y={253}
        fill="var(--accent)"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
        fontWeight="600"
      >
        GITHUB ACTIONS CI
      </text>
      <text
        x={208}
        y={253}
        fill="var(--muted)"
        fontFamily="var(--font-rounded)"
        fontSize="11.5"
      >
        430 Vitest unit tests · 190 Playwright E2E tests on every pull request · Docker image builds
      </text>

      {/* Next.js -> Express */}
      <path
        d="M 182 113 L 234 113"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={208} y={104} text="HTTPS" />

      {/* Express -> Postgres */}
      <path
        d="M 408 98 L 440 98 L 440 61 L 472 61"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={440} y={50} text="Prisma" />

      {/* Express -> Redis/BullMQ */}
      <path
        d="M 408 130 L 440 130 L 440 167 L 472 167"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={440} y={182} text="Enqueue" />

      {/* BullMQ -> Workers */}
      <path
        d="M 644 167 L 690 167"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={667} y={158} text="Jobs" />

      {/* Workers -> Postgres */}
      <path
        d="M 767 128 L 767 61 L 646 61"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={718} y={52} text="Status updates" />
    </svg>
  );
}

function MushroomZiDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 380"
      role="img"
      aria-label="Mushroom Zi architecture: Offline Python validation and indexing pipeline processes 502 bilingual passages into a 1,006-record static search index, about 100 KB compressed, shipped to the Next.js browser reader for private on-device search, checked against a fixed set of ten bilingual queries. Separately, a private assistant prototype uses FastAPI, BGE-M3 retrieval, LangGraph and LangChain, and Qwen3 8B served locally by Ollama."
    >
      <ArrowDefs />
      {/* Build-time Pipeline */}
      <NodeBox
        x={18}
        y={42}
        w={188}
        h={84}
        kicker="Corpus"
        title="502 Bilingual Passages"
        sub="20 books · Legge translation"
      />
      <NodeBox
        x={256}
        y={42}
        w={186}
        h={84}
        kicker="Offline Pipeline"
        title="Python Validator"
        sub="Normalization & indexing"
        accent
      />
      <NodeBox
        x={492}
        y={42}
        w={154}
        h={84}
        kicker="Static Artifact"
        title="~100 KB Index"
        sub="Shipped with bundle"
      />
      <NodeBox
        x={684}
        y={42}
        w={158}
        h={84}
        kicker="Browser Runtime"
        title="Next.js Reader"
        sub="100% on-device search"
        accent
      />

      {/* Eval & Privacy callout strip */}
      <rect
        x={18}
        y={166}
        width={424}
        height={56}
        rx={8}
        fill="var(--paper-deep)"
        stroke="var(--line)"
        strokeWidth={1.1}
      />
      <text
        x={34}
        y={189}
        fill="var(--accent)"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="600"
      >
        SEARCH REGRESSION CHECKS (BILINGUAL SET)
      </text>
      <text
        x={34}
        y={208}
        fill="var(--ink)"
        fontFamily="var(--font-rounded)"
        fontSize="12"
        fontWeight="600"
      >
        10 fixed queries · Right passage ranked first on all 10
      </text>

      <rect
        x={492}
        y={166}
        width={350}
        height={56}
        rx={8}
        fill="var(--paper-deep)"
        stroke="var(--line)"
        strokeWidth={1.1}
      />
      <text
        x={508}
        y={189}
        fill="var(--accent)"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="600"
      >
        PRIVACY &amp; ATTRIBUTION BOUNDARY
      </text>
      <text
        x={508}
        y={208}
        fill="var(--muted)"
        fontFamily="var(--font-rounded)"
        fontSize="11.5"
      >
        Searches never leave the browser · AI notes clearly labeled
      </text>

      {/* Arrows */}
      <path
        d="M 206 84 L 254 84"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 442 84 L 490 84"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={466} y={74} text="Build" />
      <path
        d="M 646 84 L 682 84"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={664} y={74} text="0 ms" />

      {/* Dashed link from Validator to Eval */}
      <path
        d="M 349 126 L 349 164"
        stroke="var(--muted)"
        strokeWidth="1.3"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />

      {/* Private assistant prototype */}
      <EdgeLabel x={18} y={262} text="PRIVATE ASSISTANT PROTOTYPE" anchor="start" />
      <NodeBox
        x={18}
        y={278}
        w={188}
        h={84}
        kicker="Assistant API"
        title="FastAPI"
        sub="Validates questions"
      />
      <NodeBox
        x={256}
        y={278}
        w={186}
        h={84}
        kicker="Retrieval"
        title="BGE-M3 Embeddings"
        sub="Hugging Face model"
      />
      <NodeBox
        x={492}
        y={278}
        w={154}
        h={84}
        kicker="Workflow"
        title="LangGraph"
        sub="LangChain model calls"
      />
      <NodeBox
        x={684}
        y={278}
        w={158}
        h={84}
        kicker="Local LLM"
        title="Qwen3 8B"
        sub="Served by Ollama"
        accent
      />
      <path
        d="M 206 320 L 254 320"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 442 320 L 490 320"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 646 320 L 682 320"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
    </svg>
  );
}

function SkillScanDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 246"
      role="img"
      aria-label="SkillScan architecture: React Native Expo mobile app authenticates with Firebase and sends résumé requests to a Python Flask API, which orchestrates Gemini AI scoring and persists feedback and role matches."
    >
      <ArrowDefs />
      <NodeBox
        x={18}
        y={82}
        w={184}
        h={84}
        kicker="Mobile Client"
        title="React Native + Expo"
        sub="Scan · Scores · Matches"
      />
      <NodeBox
        x={268}
        y={22}
        w={176}
        h={78}
        kicker="Cloud Auth & DB"
        title="Firebase"
        sub="Auth & scan history"
      />
      <NodeBox
        x={268}
        y={144}
        w={176}
        h={78}
        kicker="Backend Service"
        title="Python Flask API"
        sub="Parsing & orchestration"
        accent
      />
      <NodeBox
        x={516}
        y={144}
        w={154}
        h={78}
        kicker="AI Evaluation"
        title="Gemini API"
        sub="ATS & gap analysis"
        accent
      />
      <NodeBox
        x={702}
        y={82}
        w={140}
        h={84}
        kicker="Structured Output"
        title="Actionable UI"
        sub="Score + job matches"
      />

      {/* Mobile -> Firebase */}
      <path
        d="M 202 104 L 234 104 L 234 61 L 266 61"
        stroke="var(--muted)"
        strokeWidth="1.5"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={236} y={50} text="Auth" />

      {/* Mobile -> Flask */}
      <path
        d="M 202 142 L 234 142 L 234 183 L 266 183"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={232} y={199} text="REST" />

      {/* Flask -> Gemini */}
      <path
        d="M 444 183 L 514 183"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={479} y={174} text="Prompts" />

      {/* Gemini -> Output */}
      <path
        d="M 670 183 L 686 183 L 686 124 L 700 124"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />

      {/* Firebase -> Output */}
      <path
        d="M 444 61 L 686 61 L 686 108 L 700 108"
        stroke="var(--muted)"
        strokeWidth="1.3"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={568} y={52} text="Saved scan history" />
    </svg>
  );
}

export function ProjectArchitectureDiagram({ slug }: ProjectArchitectureDiagramProps) {
  let diagram: React.ReactNode = null;
  let caption = "";

  switch (slug) {
    case "leaguecomp":
      diagram = <LeagueCompDiagram />;
      caption = "Real-time event flow from the local League client through the scoring engine to the desktop overlay and automated setup.";
      break;
    case "planet-story-explorer":
      diagram = <PlanetStoryDiagram />;
      caption = "Hybrid retrieval architecture pairing sub-second pgvector semantic search with an 18-tool FastMCP + Gemini chatbot.";
      break;
    case "direconnect":
      diagram = <DireConnectDiagram />;
      caption = "Decoupled campaign architecture separating synchronous REST validation from Redis/BullMQ background email workers.";
      break;
    case "mushroom-zi":
      diagram = <MushroomZiDiagram />;
      caption = "Offline Python validation and indexing pipeline producing a ~100 KB on-device search bundle, alongside a private assistant prototype running on a local LLM.";
      break;
    case "skillscan":
      diagram = <SkillScanDiagram />;
      caption = "Cross-platform mobile workflow combining Firebase auth/persistence with a Flask + Gemini résumé evaluation service.";
      break;
    default:
      return null;
  }

  return (
    <figure className="arch-diagram-figure">
      <div className="arch-diagram-frame">{diagram}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
