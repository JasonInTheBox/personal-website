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
      aria-label="LeagueComp architecture: a Node.js backend in Electron exchanges live lobby events and authenticated requests with the local League Client, and loads Data Dragon and OP.GG MCP data. It feeds the scoring engine, which sends ranked picks to the Electron and React UI. Client setup sends summoner spells and item sets back through the Node.js backend to the League Client."
    >
      <ArrowDefs />
      <NodeBox
        x={18}
        y={28}
        w={176}
        h={78}
        kicker="Local Game Client"
        title="League Client (LCU)"
        sub="Auth REST + WebSocket"
      />
      <NodeBox
        x={18}
        y={166}
        w={176}
        h={78}
        kicker="Data Enrichment"
        title="Data Dragon &amp; OP.GG"
        sub="MCP meta &amp; matchup stats"
      />
      {/* Electron main process plus its local Express service */}
      <NodeBox
        x={256}
        y={96}
        w={172}
        h={84}
        kicker="Node.js Backend"
        title="Electron + Express"
        sub="Lobby sync · Game data"
      />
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
      <NodeBox
        x={702}
        y={28}
        w={140}
        h={78}
        kicker="Desktop UI"
        title="Electron + React"
        sub="Ranked picks (~3 s)"
      />
      <NodeBox
        x={702}
        y={166}
        w={140}
        h={78}
        kicker="Automation"
        title="Client Setup"
        sub="Saves ~20 s / game"
      />
      {/* LCU <-> Node */}
      <path
        d="M 196 67 L 225 67 L 225 124 L 254 124"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={225} y={56} text="WS < 2 s" />
      {/* External data -> Node */}
      <path
        d="M 194 205 L 225 205 L 225 152 L 254 152"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      {/* Node -> Scoring */}
      <path
        d="M 428 138 L 488 138"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={459} y={128} text="Draft" />
      {/* Scoring -> UI */}
      <path
        d="M 672 138 L 686 138 L 686 67 L 700 67"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      {/* UI -> Client Setup */}
      <path
        d="M 772 106 L 772 164"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      {/* Client Setup -> Node, which writes to the LCU */}
      <path
        d="M 772 244 L 772 262 L 342 262 L 342 182"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={557} y={255} text="Spells &amp; item sets, written back via LCU" />
    </svg>
  );
}

function PlanetStoryDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 276"
      role="img"
      aria-label="Planet Story Explorer architecture: the React map and chat UI calls FastAPI on Railway. FastAPI sends semantic search to Supabase pgvector, answering in under 1 second, and sends chat requests to an 18-tool FastMCP server, which queries the database and calls the Gemini API."
    >
      <ArrowDefs />
      <NodeBox
        x={18}
        y={96}
        w={178}
        h={84}
        kicker="Frontend"
        title="React + TypeScript"
        sub="Map · Filters · Chat UI"
      />
      <NodeBox
        x={262}
        y={96}
        w={170}
        h={84}
        kicker="API Layer · Railway"
        title="FastAPI Backend"
        sub="Query &amp; chat routing"
        accent
      />
      <NodeBox
        x={510}
        y={26}
        w={330}
        h={82}
        kicker="Relational + Vector Store"
        title="PostgreSQL + Supabase pgvector"
        sub="35,000+ stories · embeddings · geo/date indexes"
      />
      <NodeBox
        x={510}
        y={166}
        w={150}
        h={82}
        kicker="Grounded Tools"
        title="FastMCP Server"
        sub="18 typed tools"
        accent
      />
      <NodeBox
        x={694}
        y={166}
        w={146}
        h={82}
        kicker="LLM"
        title="Gemini API"
        sub="Intent &amp; replies"
      />
      {/* React <-> FastAPI */}
      <path
        d="M 198 138 L 260 138"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={229} y={128} text="REST" />
      {/* FastAPI -> pgvector */}
      <path
        d="M 432 120 L 470 120 L 470 67 L 508 67"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={462} y={56} text="Search < 1 s" />
      {/* FastAPI -> FastMCP */}
      <path
        d="M 432 156 L 470 156 L 470 207 L 508 207"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={462} y={224} text="Chat query" />
      {/* FastMCP <-> Gemini */}
      <path
        d="M 662 207 L 692 207"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      {/* FastMCP -> Postgres */}
      <path
        d="M 585 166 L 585 110"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={597} y={142} text="Geo / date / image queries" anchor="start" />
    </svg>
  );
}

function DireConnectDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 286"
      role="img"
      aria-label="DireConnect architecture: two Next.js apps on Vercel, a business console and a customer portal, talk to an Express REST API on Render with Zod validation, persisting data in Supabase PostgreSQL via Prisma and queueing sends in Redis/BullMQ for a background worker on Render that delivers through Resend, verified by GitHub Actions with 430 Vitest and 190 Playwright tests."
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
        sub="Delivers via Resend"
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
      viewBox="0 0 860 400"
      role="img"
      aria-label="Mushroom Zi architecture: Offline Python validation and indexing pipeline processes 502 bilingual passages into a 1,006-record static search index, about 100 KB compressed, shipped to the Next.js browser reader for private on-device search, checked against a fixed set of ten bilingual queries. Separately, a private assistant prototype uses FastAPI to run a LangGraph workflow that retrieves passages with BGE-M3 and BM25, then calls Qwen3 8B served locally by Ollama."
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
        kicker="Workflow"
        title="LangGraph"
        sub="LangChain model calls"
      />
      <NodeBox
        x={492}
        y={278}
        w={154}
        h={84}
        kicker="Retrieval"
        title="BGE-M3 + BM25"
        sub="Hybrid search"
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
      {/* LangGraph retrieves passages first, then calls the model with them */}
      <path
        d="M 444 320 L 490 320"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 349 364 L 349 384 L 763 384 L 763 364"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={556} y={378} text="Generate &amp; check" />
    </svg>
  );
}

function JobFitDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 290"
      role="img"
      aria-label="JobFit architecture: a script added on request reads the job page and fills approved fields. It exchanges checked messages with a background worker, which connects to the React side panel. The side panel runs the fit engine and reads and saves data in an encrypted vault. The background worker can also call an optional AI model chosen by the user."
    >
      <ArrowDefs />
      <NodeBox
        x={18}
        y={32}
        w={170}
        h={84}
        kicker="Website"
        title="Job page"
        sub="Posting or form"
      />
      <NodeBox
        x={236}
        y={32}
        w={170}
        h={84}
        kicker="On request"
        title="Page script"
        sub="Reads · fills"
      />
      <NodeBox
        x={454}
        y={32}
        w={170}
        h={84}
        kicker="Extension"
        title="Background worker"
        sub="Checks messages"
      />
      <NodeBox
        x={672}
        y={32}
        w={170}
        h={84}
        kicker="Interface"
        title="React side panel"
        sub="Scores · previews"
        accent
      />
      <NodeBox
        x={236}
        y={182}
        w={170}
        h={84}
        kicker="Optional AI"
        title="User’s own model"
        sub="API key or local"
      />
      <NodeBox
        x={454}
        y={182}
        w={170}
        h={84}
        kicker="On this computer"
        title="Encrypted vault"
        sub="AES-256 · IndexedDB"
      />
      <NodeBox
        x={672}
        y={182}
        w={170}
        h={84}
        kicker="Matching"
        title="Fit engine"
        sub="Rules · BM25 · vectors"
        accent
      />
      <path
        d="M 190 74 L 234 74"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 408 74 L 452 74"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 626 74 L 670 74"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <path
        d="M 776 118 L 776 180"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      {/* Side panel <-> vault */}
      <path
        d="M 712 118 L 712 149 L 560 149 L 560 180"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={636} y={142} text="Profile" />
      {/* Background worker <-> optional AI */}
      <path
        d="M 500 118 L 500 149 L 321 149 L 321 180"
        stroke="var(--muted)"
        strokeWidth="1.3"
        strokeDasharray="4 4"
        fill="none"
        markerStart="url(#arch-arrow-muted)"
        markerEnd="url(#arch-arrow-muted)"
      />
      <EdgeLabel x={410} y={142} text="Only if enabled" />
    </svg>
  );
}

function SkillScanDiagram() {
  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 860 246"
      role="img"
      aria-label="SkillScan architecture: the React Native and Expo app signs in and stores scan history with Firebase, and calls a Python Flask API. Flask gets résumé analysis from Gemini and job listings from Adzuna, then returns scores and matches to the app."
    >
      <ArrowDefs />
      <NodeBox
        x={18}
        y={82}
        w={200}
        h={84}
        kicker="Mobile Client"
        title="React Native + Expo"
        sub="Scan · Scores · Matches"
      />
      <NodeBox
        x={320}
        y={22}
        w={210}
        h={78}
        kicker="Cloud Auth &amp; DB"
        title="Firebase"
        sub="Auth &amp; scan history"
      />
      <NodeBox
        x={320}
        y={144}
        w={210}
        h={78}
        kicker="Backend Service"
        title="Python Flask API"
        sub="Parsing &amp; orchestration"
        accent
      />
      <NodeBox
        x={640}
        y={50}
        w={202}
        h={78}
        kicker="AI Evaluation"
        title="Gemini API"
        sub="ATS &amp; gap analysis"
        accent
      />
      <NodeBox
        x={640}
        y={144}
        w={202}
        h={78}
        kicker="Job Listings"
        title="Adzuna API"
        sub="Role matches"
      />
      {/* Mobile <-> Firebase */}
      <path
        d="M 220 104 L 269 104 L 269 61 L 318 61"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={269} y={50} text="Auth + history" />
      {/* Mobile <-> Flask */}
      <path
        d="M 220 142 L 269 142 L 269 183 L 318 183"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={269} y={199} text="REST" />
      {/* Flask <-> Gemini */}
      <path
        d="M 532 170 L 585 170 L 585 89 L 638 89"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={585} y={78} text="Prompts" />
      {/* Flask <-> Adzuna */}
      <path
        d="M 532 196 L 638 196"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <EdgeLabel x={585} y={212} text="Job search" />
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
    case "jobfit":
      diagram = <JobFitDiagram />;
      caption = "Matching and storage stay on the user’s computer. Personal data leaves it only when the user fills in a form or turns on a cloud AI model.";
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
      <p className="arch-diagram-hint" aria-hidden="true">
        Swipe sideways to see the whole diagram →
      </p>
      <div className="arch-diagram-frame">{diagram}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
