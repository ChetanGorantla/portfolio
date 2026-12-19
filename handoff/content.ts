// content.ts — every word on the site lives here.
// Layout code should never contain copy. To update the site, edit this file only.
//
// Highlight syntax: wrap the key metric of a sentence in [[double brackets]].
// The <Summary> renderer turns [[...]] into a <Highlight> span (see DESIGN.md §4.4).
// Use at most one or two highlights per sentence.

export type Link = { label: string; href: string };

export type Entry = {
  slug: string;          // used for /case-studies/<slug> when a case study exists
  title: string;         // lowercase by design
  when: string;          // "jun – aug 2026", "sept 2026 – now"
  sub: string;           // role / context line
  summary: string;       // one or two sentences, with [[highlight]]
  tags: string[];
  caseStudy?: boolean;   // true once a case study page exists
};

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
  ring: { pos: string; gap: number }; // thumbnail texture params (DESIGN.md §4.5)
};

export type IndexLine = { key: string; value: string; href?: string; hrefLabel?: string };

export const site = {
  name: "chetan gorantla",
  intro:
    "backend and distributed systems engineer. cs at ut austin, class of 2028. engineering chair at texas convergent.",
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

export const about = {
  lede: "i build backends and data systems, and i teach other engineers how to design them.",
  index: [
    { key: "industry", value: "software engineering intern at capital one and jpmorgan chase", href: "/experience", hrefLabel: "experience" },
    { key: "leading", value: "engineering chair, texas convergent · teaching 100+ engineers", href: "/convergent", hrefLabel: "convergent" },
    { key: "building", value: "tech lead on a family dollar engagement, working with their cio", href: "/convergent", hrefLabel: "convergent" },
    { key: "hackathons", value: "4 wins, including best use of gemini out of 200+ teams", href: "/projects", hrefLabel: "projects" },
    { key: "stack", value: "go, java, python, typescript · aws, gcp · postgres, cassandra, kafka" },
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
      tags: ["go", "node.js", "aws lambda", "dynamodb"],
      caseStudy: false,
    },
    {
      slug: "jpmorgan-chase",
      title: "jpmorgan chase",
      when: "jun – aug 2023",
      sub: "software engineering intern · full-stack platform",
      summary:
        "remodeled cassandra tables around the queries the app actually runs, for [[2× read throughput]] on 10m records. moved 100+ gb of legacy data to s3 with a resumable java pipeline.",
      tags: ["java", "cassandra", "s3", "parquet"],
      caseStudy: false,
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
      caseStudy: false,
    },
    {
      slug: "family-dollar",
      title: "tech lead · family dollar",
      when: "sept 2026 – now",
      sub: "client project through convergent",
      summary:
        "leading two projects with family dollar’s cio: out-of-stock shelf detection and pinpad skimmer detection. time to identify a skimmer went from [[~3 days to ~7 hrs]].",
      tags: ["python", "gcp", "computer vision", "gemini"],
      caseStudy: false,
    },
    {
      slug: "adtalk",
      title: "software engineer · adtalk",
      when: "sept – dec 2025",
      sub: "client project through convergent",
      summary:
        "real-time cloud run backend that links an in-store purchase to the ad that drove it, within a [[2-minute match window]], using speech, point-of-sale and video data.",
      tags: ["python", "gcp", "yolov8", "opencv"],
      caseStudy: false,
    },
  ] as Entry[],
};

export const projects = {
  title: "projects",
  note: "things i built on my own and at hackathons. [[4 hackathon wins]] so far.",
  items: [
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
      ring: { pos: "30% 40%", gap: 14 },
    },
    {
      slug: "jimmysimulation",
      name: "jimmysimulation",
      when: "may 2026",
      desc: "evacuation simulator where llama 3.1 picks routes; monte carlo runs across kafka workers at 100× gpu throughput.",
      badge: "nvidia hackathon",
      tags: ["llama 3.1", "kafka", "python"],
      code: "https://github.com/ChetanGorantla/jimmysimulation",
      caseStudy: false,
      ring: { pos: "70% 60%", gap: 10 },
    },
    {
      slug: "detectfx",
      name: "detectfx",
      when: "jul 2025",
      desc: "hears which of 13 guitar effects are on a recording and rebuilds the tone with dsp.",
      badge: "solo project",
      tags: ["python", "numpy/scipy", "ml"],
      code: "https://github.com/ChetanGorantla/DetectFX",
      caseStudy: false,
      ring: { pos: "45% 70%", gap: 18 },
    },
  ] as Project[],
};

// Case studies. Only "ontology" exists so far; add more with the same shape.
export const caseStudies = {
  ontology: {
    badge: "winner · best use of gemini · 200+ teams",
    title: "ontology",
    lede: "turns a team’s pdfs, github and slack into one knowledge graph, then answers questions with citations it checks against the source.",
    meta: [
      { key: "when", value: "apr 2026" },
      { key: "event", value: "ut austin hackathon" },
      { key: "my role", value: "[what you owned]" }, // TODO(chetan): fill in
      { key: "stack", value: "next.js · typescript · pgvector · gemini" },
    ],
    // TODO(chetan): confirm these steps match how it was actually built.
    steps: [
      { title: "ingest", body: "pulls documents from pdfs, github repositories and slack channels." },
      { title: "index", body: "stores embeddings in postgres with pgvector and links related entities into a graph." },
      { title: "answer", body: "gemini answers questions using the most relevant nodes as context." },
      { title: "validate", body: "every citation is checked against its source before the answer is shown." },
    ],
    links: [
      { label: "watch the demo", href: "https://www.loom.com/share/41fcd99e36da4e43b8a09dbc31d63298" },
      { label: "code", href: "https://github.com/ChetanGorantla/Ontology" },
    ] as Link[],
    ring: { pos: "22% 70%", gap: 14 },
  },
};
