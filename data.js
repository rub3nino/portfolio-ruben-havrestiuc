/* All portfolio content lives here: index.html (terminal) and cv.html both read it. */

var ROLE = "Full-Stack Engineer · AI Automation · IT Audit & Security";

var HIGHLIGHTS = [
  "2nd place at the Cursor × Sandbox Founders Hackathon, Stuttgart (Nonnina)",
  "QuadraJet in production at Baker Tilly: ~150 users across 30 offices",
  "Cosentinel, my open-source security tool, is live and used by SMEs"
];

var PROJECTS = [
  {
    key:"quadra", icon:"search", name:"QuadraJet", tag:"Baker Tilly · in production",
    desc:"Audit tool that reads a client's full general ledger, runs 15 journal-entry tests (ISA Italia 240) and prepares the working paper — about a day of manual checks down to ~15 minutes. Built end to end, including the company server it runs on and its security. ~150 users across 30 Italian offices.",
    stack:["React","FastAPI","Ollama (local LLM)","PostgreSQL","Docker"],
    links:[["https://quadra.co-sentinel.com","quadra.co-sentinel.com"]], note:"under a confidentiality agreement"
  },
  {
    key:"cosentinel", icon:"shield", name:"Cosentinel", tag:"open-source · used by SMEs",
    desc:"Security tool that orchestrates nine scanners (Nmap, Nuclei, Lynis, OWASP ZAP, sqlmap…) into one prioritised verdict: an open port, a weak config and a known CVE become a single named risk. Runs on your laptop, connects over SSH to machines you own and keeps everything in a local SQLite file. Safe by construction: allowlist, intensity levels, active tests only behind explicit --confirm.",
    stack:["Python","SQLite","SSH","Nmap · Nuclei · ZAP"],
    links:[["https://rub3nino.github.io/Cosentinel-site/","website"],["https://github.com/rub3nino/CoSentinel","source code"]]
  },
  {
    key:"nonnina", icon:"phone", name:"Nonnina", tag:"2nd place · Stuttgart hackathon",
    desc:"Voice companion for older people living alone. One big button to talk to Lina (German or Italian); needs become actions for the family, emergencies reach a relative in seconds, verified local helpers run the errands. Built at the Cursor × Sandbox Founders Hackathon, now live.",
    stack:["Next.js","ElevenLabs","Supabase","Twilio","TypeScript"],
    links:[["https://www.nonnina.eu","nonnina.eu"],["https://github.com/nonnina-eu/nonnina","source code"]]
  },
  {
    key:"tiivo", icon:"doc", name:"Tiivo", tag:"B2B SaaS · co-founder",
    desc:"Tracks how a recipient interacts with a sales quote, so sellers see how clients engage with offers. Architecture and development mine; data encrypted with Google Cloud KMS; GDPR by design.",
    stack:["Angular","NestJS","PostgreSQL","Redis · BullMQ","Google Cloud KMS"],
    links:[["https://tiivo.it","tiivo.it"]]
  },
  {
    /* ponytail: framesofme.com had no DNS record on 10 Dec 2026; add links:[["https://framesofme.com","framesofme.com"]] once it resolves */
    key:"frames", icon:"camera", name:"Frames of Me", tag:"event tech · privacy-first",
    desc:"Event photo gallery where everyone finds their own photos starting from a selfie, with self-hosted facial recognition. The selfie is never stored, only the face vector. Used for the Tabăra Restart galleries.",
    stack:["Angular","NestJS","FastAPI","InsightFace","HNSW"],
    links:[]
  },
  {
    key:"restart", icon:"tent", name:"Tabăra Restart", tag:"non-profit · ~150 participants",
    desc:"Platform for a youth camp: website, registration form with places and deposits, automated emails and an organiser panel — a custom CRM that carried an event from sign-ups to on-site logistics. Photo galleries run on Frames of Me. Now being generalised into Muster, a free self-hosted registration module (in progress).",
    stack:["Node.js (zero dependencies)","Resend","Rust · SQLite (Muster)"],
    links:[["https://tabararestart.it","tabararestart.it"],["https://github.com/rub3nino/Muster","Muster"]]
  },
  {
    key:"bizzy", icon:"users", name:"BizzyQuadrigis", tag:"recruitment CRM · lead dev",
    desc:"Turned a recruitment agency's process into a complete system: public website plus an internal CRM from candidates to client invoicing. −40% manual operating time and about €700/month saved on SaaS. Candidate data under GDPR.",
    stack:["React","Node.js","Fastify","PostgreSQL"],
    links:[["https://www.bizzyquadrigis.com","bizzyquadrigis.com"]]
  },
  {
    key:"steelyes", icon:"cube", name:"SteelYes", tag:"UK client",
    desc:"Real-time 3D gate configurator with an admin panel on a headless architecture, plus automation and security hardening of the client's business processes.",
    stack:["Next.js","Three.js (3D)","Supabase","AWS S3"],
    links:[["https://www.steelyes.co.uk/configurator","steelyes.co.uk/configurator"]]
  },
  {
    key:"ebenezer", icon:"music", name:"Ebenezer — DaCor & Orchestra", tag:"non-profit · lead dev (team of 5)",
    desc:"Web apps for musicians. DaCor helps choir directors clean up score PDFs and manage repertoire; Orchestra helps musicians study and organise from home.",
    stack:["React","FastAPI","PyMuPDF","Astro","Docker"],
    links:[]
  }
];

var EXPERIENCE = [
  {role:"Developer", org:"Baker Tilly Revisa S.p.A.", when:"Sep 2026 – present", bullets:[
    "Automate the firm's repetitive work, so auditors can focus where human judgement is needed.",
    "Built and run QuadraJet, including its hardened production server.",
    "Set up an on-prem AI server bringing private, self-hosted models to ~50 people: prompts and documents never leave the building."]},
  {role:"In parallel with development", org:"IT Audit & Penetration Testing", when:"ongoing", bullets:[
    "IT audit and penetration testing: assessment of servers, networks and applications, vulnerability findings and remediation."]},
  {role:"Co-founder & Lead Full-Stack Developer", org:"YNot Studio", when:"Turin · 2023 – present", bullets:[
    "Software house building for SMEs and startups: the whole lifecycle, from requirements and architecture to production.",
    "Application security in every project (OWASP, DNS/email security, security headers) and GDPR-compliant data handling."]},
  {role:"Co-founder & Lead Developer", org:"Tiivo", when:"Turin · 2025 – present", bullets:[
    "B2B SaaS for sales quotes: architecture, development, encryption with Google Cloud KMS and GDPR by design."]}
];

var HACKATHONS = [
  ["Cursor × Sandbox Founders Hackathon, Stuttgart (2026)", "2nd place with Nonnina"],
  ["KVA “AI brain for industry” Hackathon, Turin (2026)", "explainable decision engine for insurance claims"],
  ["AI for Security — RedCarbon Hackathon, OGR Torino (2026)", "AI-based security tools, international teams"],
  ["Yellow Tech AI Hackathon", "AI product building"],
  ["MeetHack (2025)", "ethical hacking and CTF"]
];

var SKILLS = {
  "Languages & stack":["TypeScript","Python","Rust","Node.js","React","Next.js","Angular","PostgreSQL","SQLite","REST APIs"],
  "AI & agents":["Claude","Cursor","Local models (Ollama)","Voice agents (ElevenLabs)","Agentic AI · RAG · tool calling","DataSnipper agents"],
  "Infrastructure":["On-prem & home servers","Docker","VLAN segmentation","Monitoring (Wazuh)","AWS S3","Google Cloud KMS"],
  "Security & audit":["IT audit","Penetration testing","Vulnerability assessment","Server/network hardening","OWASP","GDPR · encryption"]
};
