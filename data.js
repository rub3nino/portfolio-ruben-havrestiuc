/* All portfolio content lives here: index.html (terminal) and cv.html both read it. */

var ROLE = "Software / Data Engineer — data pipelines, vector search, privacy-first AI";
var SUBTITLE = "I turn sensitive documents into data you can trust, with GDPR built in from the first step.";
var CV_PDF = "cv/Ruben_Havrestiuc_CV_EN.pdf";

var HIGHLIGHTS = [
  "Rebuilt Baker Tilly's on-prem server, which now runs several of the firm's projects",
  "QuadraJet, my audit tool, in production at Baker Tilly: client data is anonymised before a local model sees it",
  "My own servers, including one where my AI agents work with free rein on isolated instances",
  "2nd place at the Cursor × Sandbox Founders Hackathon, Stuttgart (Nonnina)",
  "ConSentinel, my open-source security tool, live and used by SMEs"
];

/* featured: problem → architecture → my role → result/status → repo */
var PROJECTS = [
  {
    key:"pipeline", featured:true, icon:"doc", name:"Legal Document Pipeline", tag:"In progress",
    problem:"Italian legal documents are full of personal data, so they cannot be searched or analysed as they are.",
    desc:"OCR → text extraction → anonymisation of Italian PII (codice fiscale, IBAN, P.IVA) → metadata tagging → embeddings in a vector database, with monitoring and data-quality tests.",
    stack:["Python","OCR","GCP","BigQuery","dbt","vector database"],
    role:"Design and development.",
    status:"In progress. BigQuery, dbt and OCR are what I am learning by building it.",
    links:[], repo:"repository not public yet"
  },
  {
    key:"frames", featured:true, icon:"camera", name:"Frames of Me", tag:"face search · privacy-first",
    problem:"After an event, nobody wants to scroll through thousands of photos to find the ones they are in.",
    desc:"A Python service computes face embeddings (InsightFace). PostgreSQL + pgvector searches them through HNSW indexes, one per album. Workers consume a job queue kept in Postgres. Consent can be withdrawn and retention runs automatically.",
    stack:["Python","InsightFace","PostgreSQL","pgvector · HNSW","Hono","Angular","Docker"],
    role:"Architecture and development.",
    status:"The selfie is deleted after the search. Used for the Tabăra Restart galleries.",
    /* framesofme.com had no DNS record on 10 Dec 2026: add its link here once it resolves */
    links:[["https://github.com/rub3nino/Frames-of-Me","repository"]]
  },
  {
    key:"decision", featured:true, icon:"branch", name:"Decision Brain", tag:"hackathon · Turin",
    problem:"Which rule was valid on the day of the case, who said so, and does another rule contradict it? It is the same problem as knowing whether a law is in force.",
    desc:"A deterministic, explainable engine: every rule carries its source provenance and a validity window; superseded versions are still shown next to the one that replaced them; contradictions are detected and sent to a human.",
    stack:["Node.js","Zen rules (JDM)","Angular"],
    role:"Rule memory, decision engine and interface.",
    status:"Working prototype on synthetic insurance-claim data, MIT licence.",
    links:[["https://github.com/rub3nino/KVA-HACKATHON","repository"]]
  },
  {
    key:"quadra", featured:true, icon:"search", name:"QuadraJet", tag:"private, under NDA",
    problem:"Auditors can only sample a general ledger by hand, and the data is too sensitive to leave the firm.",
    desc:"Reads the full ledger, runs 15 journal-entry tests (ISA Italia 240) and prepares the working paper. Client data is anonymised before it reaches the model. The model runs locally, and a small RAG layer gives it the context it needs to understand the ledger. Nothing leaves the firm's server.",
    stack:["Python","FastAPI","PostgreSQL","Ollama","RAG","React","Docker"],
    role:"Built end to end, including the server it runs on and its security.",
    status:"In production. Users: [DA CONFERMARE] · offices: [DA CONFERMARE] · time saved: [DA CONFERMARE].",
    links:[["https://quadra.co-sentinel.com","quadra.co-sentinel.com"]], repo:"private, under NDA"
  },
  {
    key:"consentinel", featured:true, icon:"shield", name:"ConSentinel", tag:"open-source · used by SMEs",
    problem:"Nine security scanners give nine separate reports, and small companies cannot tell what matters.",
    desc:"Runs on your laptop, connects over SSH to machines you own and merges the results into one prioritised verdict in a local SQLite file. Allowlist, intensity levels, active tests only behind explicit --confirm.",
    stack:["Python","SQLite","SSH","Nmap · Nuclei · ZAP"],
    role:"Author.",
    status:"Live and used by SMEs.",
    links:[["https://rub3nino.github.io/Cosentinel-site/","website"],["https://github.com/rub3nino/light-sentinel","repository"]]
  },
  {
    key:"nonnina", icon:"phone", name:"Nonnina", tag:"2nd place · Stuttgart",
    desc:"A voice companion for older people living alone: one button to talk, and the family is told what is needed. Development has slowed down since the hackathon, but we put it to the test and it is helping a couple of families between Romania and Italy. I am still in touch with them.",
    stack:["Next.js","ElevenLabs","Supabase","Twilio"],
    links:[["https://www.nonnina.eu","nonnina.eu"],["https://github.com/nonnina-eu/nonnina","repository"]]
  },
  {
    key:"restart", icon:"tent", name:"Tabăra Restart", tag:"non-profit",
    desc:"Website, registrations, deposits, automated emails and organiser panel for a youth camp. Being generalised into Muster, a free self-hosted registration module in Rust (in progress).",
    stack:["Node.js","Rust","SQLite"],
    links:[["https://tabararestart.it","tabararestart.it"],["https://github.com/rub3nino/Muster","Muster"]]
  },
  {
    key:"bizzy", icon:"users", name:"BizzyQuadrigis", tag:"recruitment CRM · lead dev",
    desc:"Public website and internal CRM, from candidates to invoicing. −40% manual operating time, about €700/month saved on SaaS.",
    stack:["React","Fastify","PostgreSQL"],
    links:[["https://www.bizzyquadrigis.com","bizzyquadrigis.com"]]
  },
  {
    key:"steelyes", icon:"cube", name:"SteelYes", tag:"UK client",
    desc:"Real-time 3D gate configurator with admin panel, plus automation and security hardening for the client.",
    stack:["Next.js","Three.js","Supabase","AWS S3"],
    links:[["https://www.steelyes.co.uk/configurator","steelyes.co.uk"]]
  },
  {
    key:"ebenezer", icon:"music", name:"Ebenezer — DaCor & Orchestra", tag:"non-profit · lead dev (team of 5)",
    desc:"DaCor helps choir directors clean up score PDFs and manage repertoire; Orchestra helps musicians study from home.",
    stack:["React","FastAPI","PyMuPDF","Astro"],
    links:[]
  }
];

/* servers and labs I built and run: shown as "Infrastructure I run" (CV) and `infra` (terminal) */
var INFRA = [
  ["My own server","I built a physical server of my own and run it myself. My main projects live on it."],
  ["Baker Tilly's server, rebuilt","Having built my own, I got the chance to rebuild the firm's on-prem server. Several of Baker Tilly's internal projects run on it today, QuadraJet included, with hardening and monitoring (Wazuh, Grafana, Loki)."],
  ["A server where my agents live","Separate machines where my AI agents, running on the Claude API, have free rein. They talk to each other and reach isolated instances over SSH, so they can build and test without touching anything that matters."],
  ["An offline security lab","Open-weight models (Qwen, 27B, quantised) run locally through Ollama and drive penetration-testing agents such as PentAGI. Targets, findings and prompts stay in the lab."]
];

var AI_WAYS = [
  ["The data decides where the model runs","Client data is anonymised first and stays on local models (Ollama) on servers I set up; a small RAG layer gives the model the context it needs. Nothing leaves the building."],
  ["The model proposes, code decides","Where a mistake costs money, deterministic code validates and a person signs."],
  ["Sometimes the right interface is a voice","In Nonnina an older person presses one button and talks. No menus, no apps."],
  ["Agents as teammates","Claude and Cursor every day, with tools, RAG and checks around them."]
];

var NOTES = [
  ["Anonymising Italian legal documents: what off-the-shelf tools miss","coming soon"]
];

var EXPERIENCE = [
  {role:"Developer", org:"Baker Tilly Revisa S.p.A.", when:"Sep 2026 – present", bullets:[
    "Automate the firm's repetitive work, so auditors can focus where human judgement is needed.",
    "Rebuilt the firm's on-prem server, which now runs several of its internal projects.",
    "Built and run QuadraJet: client data is anonymised before a local model sees it, and a small RAG layer gives the model its context.",
    "Monitoring and security events with Wazuh, Grafana and Loki."]},
  {role:"In parallel with development", org:"IT Audit & Penetration Testing", when:"ongoing", bullets:[
    "Assessment of servers, networks and applications, vulnerability findings and remediation."]},
  {role:"Co-founder & Lead Full-Stack Developer", org:"Otto Studio", when:"Turin · 2023 – present", bullets:[
    "Software and AI automation for SMEs, from requirements and architecture to production.",
    "Application security (OWASP, DNS/email security, security headers) and GDPR-compliant data handling."]}
];

var HACKATHONS = [
  ["Cursor × Sandbox Founders Hackathon, Stuttgart (2026)", "2nd place with Nonnina"],
  ["KVA “AI brain for industry” Hackathon, Turin (2026)", "Decision Brain"],
  ["AI for Security — RedCarbon Hackathon, OGR Torino (2026)", "AI-based security tools, international teams"],
  ["Yellow Tech AI Hackathon", "AI product building"],
  ["MeetHack (2025)", "ethical hacking and CTF"]
];

var SKILLS = {
  "Data & Pipelines":["Python","SQL","PostgreSQL","pgvector / vector databases","ETL","data anonymisation","Docker","monitoring (Grafana, Loki)","BigQuery (learning)","dbt (learning)","OCR (learning)"],
  "Security & Privacy":["GDPR","encryption / KMS","OWASP","penetration testing","IT audit","PentAGI with local models","Wazuh"],
  "Infrastructure":["self-built physical servers","on-prem server rebuild (Baker Tilly)","Linux","SSH","server and network hardening","VLAN segmentation"],
  "AI":["Claude","Cursor","local open-weight models (Ollama, Qwen)","RAG and tool calling","self-hosted multi-agent setup (Claude API, SSH)","voice agents (ElevenLabs)"],
  "Software":["TypeScript","Rust","Node.js","React","Next.js","Angular","SQLite","REST APIs","AWS S3"]
};

var LANGUAGES = "Italian, Romanian (native) · English (B2, Cambridge FCE)";
