// content.ts — every word on the site lives here.
// Layout code should never contain copy. To update the site, edit this file only.
//
// Highlight syntax: wrap the key metric of a sentence in [[double brackets]].
// The <Highlight> component turns [[...]] into a highlighted span (see DESIGN.md §4.4).
// Use at most one or two highlights per sentence.

export type Link = { label: string; href: string };

export type Entry = {
  slug: string;          // used for /projects/<slug> when a case study exists (key in caseStudies)
  title: string;         // lowercase by design
  when: string;          // "jun – aug 2026", "sept 2026 – now"
  sub: string;           // role / context line
  summary: string;       // one or two sentences, with [[highlight]]
  tags: string[];
  caseStudy?: boolean;   // true once a case study page exists
};

export type Level = "beginner" | "intermediate" | "advanced";

export type Project = {
  slug: string;
  name: string;
  when: string;
  desc: string;
  badge: string;         // hackathon result, "solo project", etc.
  tags: string[];
  code?: string;
  demo?: string;
  caseStudy?: boolean;
  level: Level;          // used by the filter buttons on /projects
  ring: { pos: string; gap: number }; // thumbnail texture params (DESIGN.md §4.5)
};

export type CaseStudy = {
  badge: string;
  title: string;
  lede: string;
  meta: { key: string; value: string }[];
  steps: { title: string; body: string }[];       // "how it works"; body may contain [[highlight]]
  notes?: { title: string; body: string }[];      // optional short sections after the steps
  links: Link[];
  ring: { pos: string; gap: number };
};

export type IndexLine = { key: string; value: string; href?: string; hrefLabel?: string };

export const site = {
  name: "chetan gorantla",
  intro:
    "full-stack and distributed systems engineer. cs at ut austin, class of 2028. engineering chair at texas convergent.",
  links: [
    { label: "github", href: "https://github.com/ChetanGorantla" },
    { label: "linkedin", href: "https://linkedin.com/in/chetangorantla" },
    { label: "email", href: "mailto:chetangorantla7@gmail.com" },
  ] as Link[],
  nav: [
    { label: "about", href: "/" },
    { label: "experience", href: "/experience" },
    { label: "texas convergent", href: "/convergent" },
    { label: "projects", href: "/projects" },
  ] as Link[],
};

// Small interface words used by components. Arrows (→ ↗ ←) are added by the components.
export const ui = {
  navLabel: "sections",
  caseStudy: "case study",
  code: "code",
  howItWorks: "how it works",
  levelFilter: "filter projects by level",
};

// Contribution chart on the home page. Data comes from the public github profile (rebuilt daily).
export const github = {
  username: "ChetanGorantla",
  total: (n: number) => `${n.toLocaleString("en-US")} contributions`,
  period: "in the last year",
  day: (n: number, date: string) => `${n === 0 ? "no" : n} ${n === 1 ? "contribution" : "contributions"} · ${date}`,
};

export const notFound = {
  title: "page not found",
  code: 404,
  note: "the cat went looking for this page too. it [[did not stick the landing]].",
  illustration: "a cat face-planted on the floor, tail in the air",
  back: { label: "back to about", href: "/" } as Link,
};

export const about = {
  lede: "i build backends and scalable pipelines, and i teach other engineers how to design them.",
  index: [
    { key: "industry", value: "software engineering intern at [[capital one]] and [[jpmorgan chase]]", href: "/experience", hrefLabel: "experience" },
    { key: "leading", value: "engineering chair, texas convergent · [[teaching 100+ engineers]]", href: "/convergent", hrefLabel: "convergent" },
    { key: "building", value: "[[tech lead]] on a family dollar engagement, working with their cio", href: "/convergent", hrefLabel: "convergent" },
    { key: "hackathons", value: "[[4 wins]], including best use of gemini out of 200+ teams", href: "/projects", hrefLabel: "projects" },
    { key: "stack", value: "go, c/c++, java, python, typescript · aws, gcp · postgres, cassandra, kafka, redis" },
    { key: "off the clock", value: "guitar covers, greek mythology, creative writing, training for a half-marathon" },
  ] as IndexLine[],
};

export const experience = {
  title: "experience",
  note: "industry software engineering internships.",
  entries: [
    {
      slug: "capital-one",
      title: "capital one",
      when: "jun – aug 2026",
      sub: "software engineering intern · card tech platform",
      summary:
        "built a self-service release workflow and go/dynamodb apis, so engineers no longer edit production data by hand. release time per change went from [[3 hrs to 6 min]], and 15 engineers now use it.",
      tags: ["go", "typescript", "aws lambda", "s3", "dynamodb"],
      caseStudy: true,
    },
    {
      slug: "jpmorgan-chase",
      title: "jpmorgan chase",
      when: "jun – aug 2023",
      sub: "software engineering intern · full-stack platform",
      summary:
        "remodeled cassandra tables around the queries the app actually runs, for [[2× read throughput]] on 10m records. moved 100+ gb of legacy data to s3 with a resumable java pipeline.",
      tags: ["java", "cassandra", "s3", "parquet"],
      caseStudy: true,
    },
  ] as Entry[],
};

export const convergent = {
  title: "texas convergent",
  note: "ut austin’s largest tech org. i run engineering education and lead teams building for real companies.",
  entries: [
    {
      slug: "engineering-chair",
      title: "engineering chair",
      when: "jun 2026 – now",
      sub: "texas convergent",
      summary:
        "teach system design and cloud architecture to [[100+ engineers]] across five workshops a semester. launched the member portal (700+ applicants) and a rotating-qr check-in that ended check-in fraud.",
      tags: ["system design", "next.js", "supabase"],
      caseStudy: true,
    },
    {
      slug: "family-dollar",
      title: "tech lead · family dollar",
      when: "sept 2026 – now",
      sub: "client project through convergent",
      summary:
        "leading two projects with family dollar’s cio: out-of-stock shelf detection and pinpad skimmer detection. time to identify a skimmer went from [[~3 days to ~7 hrs]].",
      tags: ["python", "gcp", "computer vision", "gemini"],
      caseStudy: true,
    },
    {
      slug: "adtalk",
      title: "software engineer · adtalk",
      when: "sept – dec 2025",
      sub: "client project through convergent",
      summary:
        "real-time cloud run backend that links an in-store purchase to the ad that drove it, combining [[hardware and software]] using speech, point-of-sale and video data.",
      tags: ["python", "gcp", "yolov8", "opencv"],
      caseStudy: true,
    },
  ] as Entry[],
};

export const projects = {
  title: "projects",
  note: "things i built on my own and at hackathons. [[4 hackathon wins]] so far.",
  levels: ["beginner", "intermediate", "advanced"] as Level[],
  items: [
    {
      slug: "streamcombiner",
      name: "streamcombiner",
      when: "dec 2026",
      desc: "exactly-once streaming joiner for ad clicks and impressions: a deterministic c++ core over kafka, s3 and dynamodb that survives crashes without losing or double-billing a click.",
      badge: "solo project",
      tags: ["c++", "go", "kafka"],
      code: "https://github.com/ChetanGorantla/StreamCombiner",
      caseStudy: true,
      level: "advanced",
      ring: { pos: "85% 75%", gap: 11 },
    },
    {
      slug: "ontology",
      name: "ontology",
      when: "apr 2026",
      desc: "knowledge graph from a team’s pdfs, github and slack, with answers whose citations are checked.",
      badge: "winner · best use of gemini",
      tags: ["next.js", "pgvector", "gemini"],
      code: "https://github.com/ChetanGorantla/Ontology",
      demo: "https://www.loom.com/share/41fcd99e36da4e43b8a09dbc31d63298",
      caseStudy: true,
      level: "intermediate",
      ring: { pos: "30% 40%", gap: 14 },
    },
    {
      slug: "jimmysimulation",
      name: "jimmysimulation",
      when: "apr 2026",
      desc: "evacuation simulator where llama 3.1 picks routes; monte carlo runs across kafka workers at 100× gpu throughput.",
      badge: "nvidia hackathon",
      tags: ["llama 3.1", "kafka", "python"],
      code: "https://github.com/ChetanGorantla/jimmysimulation",
      caseStudy: true,
      level: "advanced",
      ring: { pos: "70% 60%", gap: 10 },
    },
    {
      slug: "diagrammr",
      name: "diagrammr",
      when: "apr 2026",
      desc: "renders a repo’s commit dag as a canvas and draws an llm architecture diagram for any commit, sending only the git diff when an ancestor is cached.",
      badge: "momentum hackathon",
      tags: ["react", "node.js", "gpt-4o"],
      code: "https://github.com/bmp0404/momentumHackathon",
      caseStudy: true,
      level: "intermediate",
      ring: { pos: "55% 35%", gap: 12 },
    },
    {
      slug: "stormops",
      name: "stormops console",
      when: "feb 2026",
      desc: "autonomous risk analysis for power grids in severe weather anywhere: agents read live weather, retrieve the right utility protocols and issue directives to operators.",
      badge: "texas venture group hackathon",
      tags: ["python", "rag", "multi-agent"],
      code: "https://github.com/ChetanGorantla/StormOps-Console",
      caseStudy: true,
      level: "intermediate",
      ring: { pos: "20% 45%", gap: 15 },
    },
    {
      slug: "redact",
      name: "redact",
      when: "jan 2026",
      desc: "flags scam screenshots: ocr pulls out the text and llama 3.3 scores it, deployed worldwide on akash. built in a 90-minute sprint.",
      badge: "4th place · akashml hackathon",
      tags: ["next.js", "easyocr", "llama 3.3"],
      code: "https://github.com/ChetanGorantla/redact",
      caseStudy: true,
      level: "beginner",
      ring: { pos: "65% 20%", gap: 9 },
    },
    {
      slug: "coffeechat",
      name: "coffeechat",
      when: "sept 2025",
      desc: "a raw-data-to-rag pipeline on palantir foundry that turns student org websites and flyers into an essay reviser, a q&a chatbot and automatic calendar invites.",
      badge: "3rd place · palantir hackathon",
      tags: ["python", "palantir foundry", "next.js"],
      code: "https://github.com/ChetanGorantla/CoffeeChat",
      demo: "https://www.loom.com/share/3f7c6a7f54494bf59201831ee79d16d9?sid=9997db3f-31f3-42f5-b532-cdbc228d69b8",
      caseStudy: true,
      level: "intermediate",
      ring: { pos: "35% 60%", gap: 16 },
    },
    {
      slug: "detectfx",
      name: "detectfx",
      when: "jul 2025",
      desc: "hears which of 13 guitar effects are on a recording and rebuilds the tone with dsp.",
      badge: "solo project",
      tags: ["python", "numpy/scipy", "ml"],
      code: "https://github.com/ChetanGorantla/DetectFX",
      caseStudy: true,
      level: "beginner",
      ring: { pos: "45% 70%", gap: 18 },
    },
  ] as Project[],
};

// Case studies, keyed by slug. Each is served under the section that lists it
// (/projects/<slug>, /experience/<slug>, /convergent/<slug>) once that item sets caseStudy: true.
export const caseStudies: Record<string, CaseStudy> = {
  streamcombiner: {
    badge: "solo project",
    title: "streamcombiner",
    lede: "a fault-tolerant distributed joiner that matches ad clicks to their impressions exactly once across a fleet of workers, so advertisers pay for every valid click and never twice, even when workers crash, freeze, rebalance or replay.",
    meta: [
      { key: "when", value: "dec 2026" },
      { key: "context", value: "solo project" },
      { key: "results", value: "byte-identical through 64 crashes · p99 2.4 s on aws · recovery 18.9 s" },
      { key: "stack", value: "c++ · go · kafka · s3 · dynamodb · redis · aws" },
    ],
    steps: [
      { title: "partition", body: "impressions and clicks are co-partitioned by impression id across 16 kafka partitions, so each partition is owned by one worker and never needs coordination. when a worker dies, the survivors take over its partitions and restore their state from s3 checkpoints in parallel." },
      { title: "join", body: "a pure c++ state machine per partition merges the two streams in a fixed order and bills only the first valid click per impression. it has no wall clock, threads or i/o, so replaying the same input always yields the same bytes." },
      { title: "commit", body: "there is no distributed transaction spanning kafka, s3, dynamodb and redis. instead, each batch is written in order: an immutable s3 file with a conditional put (a replay gets a 412 and is checked by md5), then the batch’s spend to redis, then a delta checkpoint of state and kafka offsets. the checkpoint pointer is the single commit point. a crash anywhere replays from it and rewrites identical files." },
      { title: "fence", body: "every partition claim bumps a generation number in dynamodb. the checkpoint pointer and redis’s lua script reject stale generations and duplicate batches, so a frozen worker that wakes up after reassignment cannot write. redis stays off the correctness path and can be rebuilt from s3." },
    ],
    notes: [
      { title: "the hard part", body: "making failure invisible across machines. a crash, a frozen worker, a rebalance or a replay must leave the output exactly as if nothing happened, without two-phase commit. exactly-once comes from four pieces: deterministic replay, idempotent writes, fencing tokens and one commit point per batch. the replay test compares a clean run with one [[crashed 64 times across 3 workers]]: same files, byte for byte, and the same redis spend. a worker frozen for 30 s is fenced out on waking. on aws, a lambda reconciler using athena audited [[18m joined events with zero duplicate bills]]." },
      { title: "what i learned", body: "distributed failures compound, and a local stack hides them. on aws, each crash triggered a rebalance, and the restart triggered another. the memory allocator kept what each one freed until workers were oom-killed in a loop. parallel restore had made recovery faster but the memory worse. returning freed heap to the os after each rebalance took memory from [[~690 to ~320 bytes per event]], and recovery from [[31.5 s to 18.9 s]] at ~15m stored events. locally, localstack serialized s3 reads and hid both effects. the lesson: measure on real infrastructure." },
    ],
    links: [{ label: "code", href: "https://github.com/ChetanGorantla/StreamCombiner" }],
    ring: { pos: "30% 25%", gap: 11 },
  },
  ontology: {
    badge: "winner · best use of gemini · 200+ teams",
    title: "ontology",
    lede: "turns a team’s pdfs, github and slack into one knowledge graph, then answers questions with citations it checks against the source.",
    meta: [
      { key: "when", value: "apr 2026" },
      { key: "event", value: "ut austin hackathon" },
      { key: "field", value: "200+ teams" },
      { key: "stack", value: "next.js · typescript · pgvector · gemini" },
    ],
    steps: [
      { title: "ingest", body: "pulls documents from pdfs, github repositories and slack channels." },
      { title: "index", body: "stores embeddings in postgres with pgvector and links related entities into a graph." },
      { title: "answer", body: "gemini 2.5 answers in a tool-calling rag loop, using the most relevant nodes as context." },
      { title: "validate", body: "each answer cites the source chunks it came from; citations to chunks outside the workspace are dropped before it’s shown." },
    ],
    notes: [
      { title: "the hard part", body: "duplicate information is common and wastes tokens. people and projects show up across pdfs, repos and slack under slightly different names. i matched them with cosine similarity on embeddings, then merged matches with union-find, so near-duplicates linked only through a chain still become one node." },
      { title: "what i learned", body: "agree on the seams first. we wrote specs and a schema doc before any code and stubbed the ai functions with fixed signatures, so frontend, backend and ai work ran in parallel: [[4 teammates, one weekend]]. next time i’d also check that a quoted citation actually appears in its chunk, not just that the chunk exists." },
    ],
    links: [
      { label: "watch the demo", href: "https://www.loom.com/share/41fcd99e36da4e43b8a09dbc31d63298" },
      { label: "code", href: "https://github.com/ChetanGorantla/Ontology" },
    ],
    ring: { pos: "22% 70%", gap: 14 },
  },
  jimmysimulation: {
    badge: "nvidia hackathon",
    title: "jimmysimulation",
    lede: "an evacuation simulator where llama 3.1 plays the occupants, who know only some of the exits, follow the crowd or turn back, while a deterministic engine keeps the physics honest.",
    meta: [
      { key: "when", value: "may 2026" },
      { key: "event", value: "nvidia hackathon" },
      { key: "throughput", value: "100× gpu · 17k tokens/sec" },
      { key: "stack", value: "python · llama 3.1 · kafka · graph search" },
    ],
    steps: [
      { title: "simulate", body: "a deterministic engine owns movement, queueing, timing and behavior archetypes. hazards, multi-floor buildings and ifc import came after the hackathon." },
      { title: "route", body: "a weighted graph search ranks the k shortest routes to each exit by hazard, congestion and crowd popularity." },
      { title: "decide", body: "llama 3.1 plays each occupant and picks from those routes: [[6 routing decisions per tick]]." },
      { title: "scale", body: "monte carlo trials run across kafka consumer-group workers to find where the crowd jams." },
    ],
    notes: [
      { title: "the hard part", body: "llms will route people through walls. graph-grounded guardrails check every proposed route and reject hallucinated or discontinuous ones. and 6 decisions per tick only works if inference keeps up, so gpu throughput had to go from 1× to [[100×]]." },
      { title: "what i learned", body: "plan for network partitions and rate limiting. calls time out and small models return malformed json, so every decision has a deterministic fallback. next time i’d build the llm-off baseline first: it’s the one comparison the project exists for." },
    ],
    links: [{ label: "code", href: "https://github.com/ChetanGorantla/jimmysimulation" }],
    ring: { pos: "80% 30%", gap: 10 },
  },
  diagrammr: {
    badge: "momentum hackathon",
    title: "diagrammr",
    lede: "shows how a codebase’s architecture changed over its git history. the commit dag is an interactive canvas, and any commit can be turned into an llm-generated architecture diagram.",
    meta: [
      { key: "when", value: "apr 2026" },
      { key: "event", value: "momentum hackathon" },
      { key: "context", value: "3-person team" },
      { key: "stack", value: "react · react flow · node.js · gpt-4o" },
    ],
    steps: [
      { title: "graph", body: "the full commit dag renders as a react flow canvas, laid out with dagre. branches and merges are visible, and every commit is clickable." },
      { title: "snapshot", body: "a detached git worktree checks out the commit without touching the working tree. entry points and configs are read first, up to a ~50k-token budget." },
      { title: "diagram", body: "gpt-4o returns typed nodes and edges (services, databases, queues, auth). the result is cached on disk, so each commit is generated once, ever." },
      { title: "compare", body: "pick a base and a head commit to see both diagrams side by side, with added, removed and changed components highlighted and a plain-english summary of what changed." },
    ],
    notes: [
      { title: "the hard part", body: "caching state incrementally. regenerating from scratch for every commit was expensive, and it drifted: two diagrams of nearly identical code came back with different nodes, so versions didn’t line up. now a breadth-first search walks the dag from the target commit to the nearest ancestor with a cached diagram. gpt-4o gets that diagram plus only the git diff between the two commits and updates just the parts the diff touches. a full worktree generation runs only when no cached ancestor exists." },
      { title: "what i learned", body: "a cache key is a design decision. keying diagrams by commit hash and anchoring updates to ancestors made the cache double as a consistency mechanism, not just a cost saver. next time i’d cap bfs distance, since a diff across hundreds of commits gets truncated and a fresh generation would be more accurate." },
    ],
    links: [{ label: "code", href: "https://github.com/bmp0404/momentumHackathon" }],
    ring: { pos: "35% 20%", gap: 12 },
  },
  stormops: {
    badge: "texas venture group hackathon",
    title: "stormops console",
    lede: "autonomous risk analysis for energy grids in inclement weather, anywhere in the world. it watches live weather, scores the risk to the grid, and issues directives to grid, field and comms teams, grounded in real utility protocols.",
    meta: [
      { key: "when", value: "feb 2026" },
      { key: "event", value: "texas venture group hackathon" },
      { key: "corpus", value: "329 tagged protocol chunks" },
      { key: "stack", value: "python · fastapi · openai · next.js · google maps" },
    ],
    steps: [
      { title: "detect", body: "an orchestrator pulls live forecasts and active alerts from weather apis and places them on the map with a maps api. a deterministic trigger engine maps them to an event type (heat, wind, storm or critical) and a severity level." },
      { title: "score", body: "a deterministic risk engine scores load stress, outage likelihood, restoration difficulty, crew urgency and public safety from 0 to 100. no llm touches the numbers." },
      { title: "retrieve", body: "a rag pipeline chunks and embeds utility protocols (nerc’s 2025 reliability assessment plus storm, heat and tornado response plans) into a vector database. gpt-4o-mini tags each chunk with event types, a minimum severity and an owning role, and near-duplicates above 0.92 cosine similarity are dropped at ingest, leaving 329 chunks. new documents upsert without a rebuild." },
      { title: "decide", body: "grid ops, field ops and comms agents run in parallel, each with its own context window. a synchronization layer waits on all three, then an aggregator merges their recommendations into one action plan so directives don’t conflict. the map colors each region by risk." },
    ],
    notes: [
      { title: "the hard part", body: "retrieval that respects the situation. similarity alone surfaced whatever sounded closest, so a heat-wave procedure could answer a tornado warning. i filter on metadata first: the chunk’s event type has to match, the scenario has to meet the chunk’s severity floor, and the role has to fit the agent. if nothing passes, the filter widens to broader event tags. only then does cosine similarity rank what’s left, and each agent gets only its own role’s snippets plus general ones." },
      { title: "what i learned", body: "keep the llm away from the numbers. triggers and risk scores are deterministic, so every playbook traces back to values an operator can check, and the model only writes the language. next time i’d balance the corpus: 323 of the 329 chunks were tagged grid ops, so the field ops and comms agents had little written for their own roles." },
    ],
    links: [{ label: "code", href: "https://github.com/ChetanGorantla/StormOps-Console" }],
    ring: { pos: "70% 75%", gap: 15 },
  },
  redact: {
    badge: "4th place · akashml hackathon · 90-minute sprint",
    title: "redact",
    lede: "scam texts and fake invoices usually arrive as screenshots. redact reads the text out of an image and says how likely it is to be a scam, why, and what to do next.",
    meta: [
      { key: "when", value: "jan 2026" },
      { key: "event", value: "akashml hackathon" },
      { key: "time limit", value: "90 minutes" },
      { key: "stack", value: "next.js · easyocr · llama 3.3 · akash" },
    ],
    steps: [
      { title: "extract", body: "a python service runs easyocr on the uploaded screenshot to pull out its text. pasted text skips this step." },
      { title: "infer", body: "llama 3.3 on akashml reads the text with a fixed-format prompt: scam likelihood, category (phishing, social engineering, financial, tech support), confidence, red flags and recommended actions." },
      { title: "parse", body: "the response is parsed into structured json with scores clamped to 0–1. if the model drifts from the format, keyword heuristics set a fallback score instead of failing the request." },
      { title: "deploy", body: "containerized and deployed on akash console with global placement, so it runs on decentralized compute worldwide." },
    ],
    notes: [
      { title: "the hard part", body: "90 minutes, end to end. there was no time to train a classifier, so the prompt’s output format became the contract between the model and the app. i pinned the format in the prompt and wrote a parser that tolerates drift, so a slightly off response still produces a verdict." },
      { title: "what i learned", body: "in a sprint, scope is the product. i shipped one path, screenshot → text → verdict, and made it work every time in the demo. next time i’d ask the model for json and validate it against a schema instead of parsing free text with regex." },
    ],
    links: [{ label: "code", href: "https://github.com/ChetanGorantla/redact" }],
    ring: { pos: "25% 80%", gap: 9 },
  },
  coffeechat: {
    badge: "3rd place · palantir hackathon",
    title: "coffeechat",
    lede: "joining a student org means digging through websites, flyers and application essays. coffeechat turns an org’s raw web pages and flyers into a rag knowledge base, then uses it to help prospective members write applications, answer their questions and get invited to new events.",
    meta: [
      { key: "when", value: "sept 2025" },
      { key: "event", value: "palantir hackathon" },
      { key: "sources", value: "org websites · event flyers" },
      { key: "stack", value: "python · palantir foundry · firecrawl · next.js · supabase" },
    ],
    steps: [
      { title: "scrape", body: "firecrawl scrapes specific org websites, and event flyers are uploaded as images. both land as raw files in foundry datasets." },
      { title: "partition", body: "a foundry pipeline uses nlp to split the raw text into 4 tables: q&a, summaries, general info and events. text extracted from flyers feeds the same events table." },
      { title: "answer", body: "foundry’s ontology over those tables backs a q&a chatbot and an essay builder that drafts and revises applications around what the org says it values." },
      { title: "notify", body: "a batch-scheduled job watches the events table and sends google calendar invites to prospective members whenever a new event is posted." },
    ],
    notes: [
      { title: "the hard part", body: "foundry builds are asynchronous. uploading a file doesn’t say when its rows are ready, so the backend triggers the build schedule, then polls the output tables until rows tagged with that exact file or flyer appear, with a timeout so one stuck build can’t hang a request." },
      { title: "what i learned", body: "partition before you retrieve. splitting raw text into typed tables up front meant the chatbot, essay reviser and notifier each read only the table they needed, instead of searching one pile of scraped text. next time i’d make ingestion event-driven, so new events reach members without waiting on a batch." },
    ],
    links: [
      { label: "watch the demo", href: "https://www.loom.com/share/3f7c6a7f54494bf59201831ee79d16d9?sid=9997db3f-31f3-42f5-b532-cdbc228d69b8" },
      { label: "code", href: "https://github.com/ChetanGorantla/CoffeeChat" },
    ],
    ring: { pos: "50% 50%", gap: 16 },
  },
  detectfx: {
    badge: "solo project",
    title: "detectfx",
    lede: "hears which of 13 guitar effects are on a recording and rebuilds the tone with dsp i wrote in numpy and scipy, so learning a song doesn’t mean buying pedals until something sounds right.",
    meta: [
      { key: "when", value: "jul 2025" },
      { key: "context", value: "solo project" },
      { key: "tone match", value: "82% replication accuracy" },
      { key: "stack", value: "python · numpy/scipy · fastapi · supabase" },
    ],
    steps: [
      { title: "classify", body: "a 13-class effect classifier, trained on the egfxset dataset, names the effects on the recording." },
      { title: "measure", body: "fft analysis turns the recording into an 18-dimensional audio feature delta." },
      { title: "recreate", body: "calibrated rules map that delta to 9 conditional effects, drawn from [[10 dsp effects]] i built: filters, feedback delay networks and waveshaping." },
      { title: "serve", body: "a fastapi backend runs the whole pipeline inside a single 512 mb heroku dyno." },
    ],
    notes: [
      { title: "the hard part", body: "inference had to fit in a 512 mb heroku dyno, which got bloated quickly when working with audio libraries. to address this, i profiled memory one stage at a time using a watchdog. one early find: the 47 mb classifier was being loaded from disk on every request - so i cached it in memory." },
      { title: "what i learned", body: "measure first, then fix. my deploy-day commits were mostly guesses until i logged memory after every stage. next time i’d index features by name: the rules read the feature vector by position, and the rule labeled “rms” actually reads spectral rolloff." },
    ],
    links: [{ label: "code", href: "https://github.com/ChetanGorantla/DetectFX" }],
    ring: { pos: "60% 25%", gap: 18 },
  },

  // ---- experience ----
  "capital-one": {
    badge: "release time · 3 hrs → 6 min",
    title: "capital one",
    lede: "releasing a new card benefit took 3 hours of an engineer’s time and direct production database access. i built the apis and self-service workflow that made it a 6-minute step.",
    meta: [
      { key: "when", value: "jun – aug 2026" },
      { key: "team", value: "card tech platform" },
      { key: "adoption", value: "15 engineers use it" },
      { key: "stack", value: "go · typescript · aws lambda · dynamodb" },
    ],
    steps: [
      { title: "apis", body: "go/dynamodb crud apis over the system-of-record tables replaced direct database access." },
      { title: "workflow", body: "a node.js self-service workflow promotes changes from staging to production." },
      { title: "pipeline", body: "a cross-account pipeline carries each release: qa manifest → lambda → production go api." },
    ],
    notes: [
      { title: "the hard part", body: "entries depend on each other, so promoting one alone leaves production “written but wrong.” the api upserts each linked set atomically: all of it lands or none does. failed writes page the team through cloudwatch → splunk." },
      { title: "what i learned", body: "many downstream teams depended on this service, and several pushed back. i met with senior engineers across the org to understand their constraints, and went through [[5 architecture iterations]] before landing the design that runs today." },
    ],
    links: [],
    ring: { pos: "25% 30%", gap: 12 },
  },
  "jpmorgan-chase": {
    badge: "2× read throughput · 10m records",
    title: "jpmorgan chase",
    lede: "a dashboard was reading customer trade data slowly. i doubled cassandra read throughput on 10m records, then moved 100+ gb of legacy data to s3 with a pipeline that resumes where it left off.",
    meta: [
      { key: "when", value: "jun – aug 2023" },
      { key: "team", value: "full-stack platform" },
      { key: "migrated", value: "100+ gb to s3 as parquet" },
      { key: "stack", value: "java · cassandra · s3 · parquet" },
    ],
    steps: [
      { title: "model", body: "tables shaped to the queries: row widths matched to access patterns, plus denormalized tables so each common query reads from one built for it." },
      { title: "route", body: "prepared statements and token-aware routing send each request straight to a node that owns the data." },
      { title: "migrate", body: "a java thread-pool pipeline moves legacy cassandra data to s3 with concurrent multipart uploads." },
    ],
    notes: [
      { title: "the hard part", body: "at 100+ gb, something breaks partway through. checkpointed retries resume from the last good point, idempotent writes make a retried chunk safe, and tuned backpressure keeps the pool from reading faster than it can upload." },
      { title: "what i learned", body: "cassandra rewards designing tables around your reads; that’s the reason to choose it over other nosql stores. batch jobs need precise failure handling and rollbacks. next time i’d add a watchdog that observes running batches instead of waiting for status reports." },
    ],
    links: [],
    ring: { pos: "75% 65%", gap: 16 },
  },

  // ---- texas convergent ----
  "engineering-chair": {
    badge: "100+ engineers · 5 workshops a semester",
    title: "engineering chair",
    lede: "i lead the curriculum for texas convergent’s 100+ member engineering org, teaching system design and cloud architecture, and built the tools the org runs on.",
    meta: [
      { key: "when", value: "jun 2026 – now" },
      { key: "org", value: "texas convergent" },
      { key: "member portal", value: "700+ applicants" },
      { key: "stack", value: "next.js · supabase · postgresql" },
    ],
    steps: [
      { title: "teach", body: "five workshops a semester. each concept goes from motivation and high-level design, to the tradeoffs behind it, to real-world examples, then members brainstorm their own use cases." },
      { title: "portal", body: "a secure member portal on next.js, supabase and postgresql, serving [[700+ applicants]]." },
      { title: "check-in", body: "qr tokens that rotate every second ended replay-attack check-in fraud." },
    ],
    notes: [
      { title: "the hard part", body: "teaching peers. being confident is one thing; knowing enough to back up a presentation when the questions start is another. i research each topic thoroughly and build as much intuition as i can first." },
      { title: "what i learned", body: "teaching is the best way to learn. studying systems to teach them has sharpened my engineering intuition, and owning the curriculum has improved my communication and leadership. next, i want to treat it as a feedback loop and tailor topics to what members want." },
    ],
    links: [{ label: "texas convergent", href: "https://txconvergent.org/" }],
    ring: { pos: "40% 80%", gap: 14 },
  },
  // TODO(chetan): update with where the two projects stand now.
  "family-dollar": {
    badge: "skimmer detection · ~3 days → ~7 hrs",
    title: "tech lead · family dollar",
    lede: "i lead engineering on two projects in convergent’s forge partnership with family dollar, working directly with their cio: out-of-stock shelves and pinpad skimmers.",
    meta: [
      { key: "when", value: "sept 2026 – now" },
      { key: "role", value: "tech lead" },
      { key: "partner", value: "family dollar · cio" },
      { key: "stack", value: "python · gcp · computer vision · gemini" },
    ],
    steps: [
      { title: "shelves", body: "out-of-stock shelves hurt store efficiency and sell rate. we find high-risk shelves, derive fullness scores and track the trend over time via a Python script serving BigQuery." },
      { title: "skimmers", body: "skimmers target ebt cardholders, who get less protection than credit card customers. two-pass object detection first locates the pinpad, then checks it for telltale characteristics." },
      { title: "verify", body: "both are checked against hand-labeled data for accuracy." },
    ],
    notes: [
      { title: "the hard part", body: "a real store is far more constrained than a personal project. balancing cost, security and feasibility is harder than the code, and agreeing on the tradeoffs takes communication across company stakeholders." },
      { title: "what i’ve learned so far", body: "leading a team means defending its decisions, weighing outcomes on the fly and knowing what’s going on at every step. keeping morale high when we hit problems is hard, but necessary." },
    ],
    links: [],
    ring: { pos: "85% 40%", gap: 11 },
  },
  adtalk: {
    badge: "combining hardware + software",
    title: "software engineer · adtalk",
    lede: "every major retailer wants to know how effective their advertising is. this real-time backend measures them, matching each sale to the ad that drove it.",
    meta: [
      { key: "when", value: "sept – dec 2025" },
      { key: "client", value: "adtalk, through convergent" },
      { key: "inputs", value: "speech · point of sale · video" },
      { key: "stack", value: "python · cloud run · yolov8 · opencv" },
    ],
    steps: [
      { title: "ingest", body: "a lightweight c++ program on a raspberry pi records audible cashier interactions. three rest apis on cloud run combine real-time speech, point-of-sale and video data." },
      { title: "listen", body: "an openai classifier extracts upsell intent and product mentions from the speech." },
      { title: "watch", body: "a yolov8/opencv pipeline with calibrated proximity scoring verifies cashier-customer interactions." },
      { title: "match", body: "each transaction is matched to an ad impression within a [[2-minute window]]." },
    ],
    notes: [
      { title: "the hard part", body: "input and output validation is crucial. speech is untrusted input: transcripts end up inside a prompt, so extraction had to resist prompt injection. and being close isn’t interacting: proximity scoring had to be calibrated before it could verify a real interaction." },
      { title: "what i learned", body: "splitting work between hardware and software is a memory-versus-compute tradeoff. the raspberry pi’s memory limits led me to keep the hardware light and move accuracy-critical inference to the backend. next, i’d field-test it to see how cost scales in production." },
    ],
    links: [],
    ring: { pos: "15% 55%", gap: 13 },
  },
};
