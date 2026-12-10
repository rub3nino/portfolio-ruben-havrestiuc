/* All portfolio content lives here.
   `node build.mjs` renders it into index.html (terminal + static overview) and cv.html (classic view);
   the terminal also reads it in the browser.
   Sources for every claim: [CV] official CV · [SITO] already on the site · [REPO] public repository.
   Lines marked "DA CONFERMARE" are not published until Ruben confirms them. */

/* Two values Ruben still has to choose. Keep the placeholders until he answers; do not pick a value. */
var STUDIO_NAME = "{{STUDIO_NAME}}";       /* "Otto Studio" ([CV], otto-studio.it is 404) or "YNot Studio" (site, ynot-studio.it online). Same value on the site, GitHub and the CV PDF. */
var EMPLOYER_NAME = "{{EMPLOYER_NAME}}";   /* "Baker Tilly" or "an international audit & advisory firm" (NDA). Same value everywhere. */
var STUDIO_URL = STUDIO_NAME === "YNot Studio" ? "https://www.ynot-studio.it" : ""; /* no link for Otto Studio */
var TOOL = "ConSentinel"; /* [CV] spelling. Repo is still github.com/rub3nino/light-sentinel; the site uses "Cosentinel". */

var NAME = "Ruben Havrestiuc";
var ROLE = "Software engineer";
var JOB_TITLE = "Automation & AI Engineer"; /* title chosen by Ruben to describe the role; not a formal title */
var SUBTITLE = "I build software, run it in production and keep it secure. Backend, infrastructure and security.";
var FACTS = "Turin, Italy · Italian and Romanian (native) · English B2 · studying Cybersecurity and AI at the University of Milan";
var CV_PDF = "cv/Ruben_Havrestiuc_CV_EN.pdf"; /* The file is not in the repo yet: Ruben must add it before any push. */

var EMAIL    = "havrestiucruben@gmail.com";
var GITHUB   = "https://github.com/rub3nino";
var LINKEDIN = "https://www.linkedin.com/in/ruben-havrestiuc-87592626b/";
var NONNINA_PROOF = "https://www.linkedin.com/feed/update/urn:li:activity:7525231370324074497/"; /* Ruben's LinkedIn post on the 2nd place; LinkedIn answers 999 to bots, check by hand */
var SITE_URL = "https://rub3nino.github.io/portfolio-ruben-havrestiuc/";

/* Four numbers under the hero. Each one has a source. */
var NUMBERS = [
  ["−40%", "manual operating time at Bizzy Quadrigis"],                                   /* [CV] */
  ["~€700/month", "SaaS costs saved at Bizzy Quadrigis"],                                 /* [CV] */
  ["~8 hours → ~15 minutes", "of a consultant's actual work per engagement, with QuadraJet"], /* confirmed by Ruben (10 Dec 2026). DA CONFERMARE: ledger size it was measured on */
  ["~12,700 photos/hour", "indexing benchmark of Frames of Me, 4 workers, test photos without faces"] /* [REPO] Frames-of-Me README, "Capacità" */
];
/* Alternative QuadraJet block, [SITO]: ["15 tests", "ISA Italia 240 journal-entry tests run by QuadraJet on a full ledger"] */

var ABOUT = "I'm a software engineer from Turin. Since 2023 I have built software for small businesses and startups as co-founder of " + STUDIO_NAME + ". I now work as an " + JOB_TITLE + " at " + EMPLOYER_NAME + ", where I have a company-wide mandate to automate processes. I built QuadraJet, an audit tool that reads full general ledgers. I like to own a problem from design to production: the code, the server it runs on and its security. I study Cybersecurity and AI at the University of Milan.";

/* featured: Problem · What I built · Stack · Result · Links. note (optional) is shown next to the links. */
var PROJECTS = [
  {
    key:"quadra", featured:true, icon:"search", name:"QuadraJet", tag:"Audit tool, in production at " + EMPLOYER_NAME,
    problem:"Auditors sample a general ledger by hand, and client data cannot leave the firm.",
    built:"A tool that reads the full ledger, runs 15 journal-entry tests (ISA Italia 240) and prepares the working paper. Client data is anonymised before a local language model sees it, and the model runs on the firm's own server. I also built and secured that server.",
    stack:["Python","FastAPI","PostgreSQL","Ollama","RAG","React","Docker"],
    result:"In production at " + EMPLOYER_NAME + ". A consultant's task went from about 8 hours to about 15 minutes of actual work per engagement.", /* metric confirmed by Ruben */
    /* DA CONFERMARE: "~150 people in 30 Italian offices" appears in the GitHub profile README: true? If not confirmed, do not use it. */
    note:"Source code is private, under NDA.",
    links:[["https://quadra.co-sentinel.com","Product page"]]
  },
  {
    key:"frames", featured:true, icon:"camera", name:"Frames of Me", tag:"Find your photos from a selfie",
    problem:"After an event, nobody wants to scroll through thousands of photos to find the ones they appear in.",
    built:"Attendees give consent, take a selfie and receive a personal gallery by email. A Python service (InsightFace) computes 512-dimension face embeddings. PostgreSQL with pgvector and HNSW indexes searches them. Workers read a job queue stored in Postgres. The selfie file is deleted after the search, consent can be withdrawn and retention runs automatically.",
    stack:["Python","InsightFace","PostgreSQL","pgvector (HNSW)","Hono","Angular","Docker","Coolify"],
    result:"Measured: about 12,700 photos per hour indexed with 4 workers (test photos without faces, on a laptop). The design target is 150,000 photos and 6,000 attendees per event; it is not verified yet.", /* [REPO] README, "Capacità: cosa è misurato e cosa è un obiettivo" */
    /* DA CONFERMARE: used for the Tabăra Restart galleries? how many photos/attendees were real? Until confirmed, do not write "used at Tabăra Restart".
       framesofme.com had no DNS record on 10 Dec 2026: do not link it until it resolves. */
    links:[["https://github.com/rub3nino/Frames-of-Me","Repository"]]
  },
  {
    key:"cosentinel", featured:true, icon:"shield", name:TOOL, tag:"Open-source security scanner orchestrator",
    problem:"Nine security scanners give nine separate reports, and small companies cannot tell what matters.",
    built:TOOL + " runs on your laptop and connects over SSH to machines you own. It drives nine scanners, including Nmap, Nuclei, Lynis, OWASP ZAP and sqlmap, and merges the results into one prioritised list of risks in a local SQLite file. Targets must be on an allowlist, and active tests run only behind an explicit --confirm flag.",
    stack:["Python","SQLite","SSH"],
    result:"Open source (MIT). 64 automated tests.", /* [REPO] pyproject.toml declares MIT; 64 test functions counted in tests/ on 10 Dec 2026 */
    /* DA CONFERMARE: "used by SMEs": how many, with what permission? Until confirmed, do not claim it.
       Update the repository link after the rename light-sentinel → ConSentinel. */
    links:[["https://rub3nino.github.io/Cosentinel-site/","Website"],["https://github.com/rub3nino/light-sentinel","Repository"]]
  },
  {
    key:"bizzy", featured:true, icon:"users", name:"Bizzy Quadrigis", tag:"Recruitment website and internal CRM · Milan, hybrid · Dec 2025 – Apr 2026",
    problem:"A recruitment agency ran daily work by hand and on paid SaaS tools.", /* DA CONFERMARE: exact problem statement */
    built:"As lead full-stack developer I built the public website and an internal CRM that covers the path from candidates to invoicing.",
    stack:["React","Fastify","PostgreSQL"],
    result:"−40% manual operating time and about €700 per month saved on SaaS.", /* [CV]. DA CONFERMARE: how were −40% and €700 measured? */
    links:[["https://www.bizzyquadrigis.com","Website"]]
  },
  {
    key:"tiivo", icon:"doc", name:"Tiivo", tag:"Completed project · shipped · Co-founder, 2025 – October 2026",
    desc:"I co-founded and shipped Tiivo, a SaaS that shows how a client reads a commercial proposal and writes the call script. It is built for professionals with confidentiality duties: data is encrypted with Google Cloud KMS and handled under GDPR.", /* [CV] co-founder, KMS, GDPR; end date from Ruben; description from tiivo.it */
    stack:["Google Cloud KMS"], /* DA CONFERMARE: full stack */
    links:[["https://tiivo.it","tiivo.it"]]
  },
  {
    key:"muster", icon:"doc", name:"Muster and iscrizioni", tag:"Registration software for camps and events",
    desc:"iscrizioni is a single Rust binary with one SQLite file, an embeddable form and an admin panel; CI runs cargo test and a secret scan. Muster holds the design system and every screen in English, Italian and Romanian; the server is being ported onto it.", /* [REPO] */
    stack:["Rust","SQLite","Axum","Docker"],
    links:[["https://github.com/rub3nino/iscrizioni","iscrizioni"],["https://github.com/rub3nino/Muster","Muster"]]
  },
  {
    key:"decision", icon:"branch", name:"Decision Brain", tag:"Hackathon project · Turin, 2026",
    desc:"A rule engine that records the source and validity window of every rule, keeps superseded versions visible and flags contradictions for a human. Working prototype on synthetic insurance-claim data. MIT licence.", /* [SITO] [REPO] */
    stack:["Node.js","Zen rules","Angular"],
    /* Repository name is KVA-HACKATHON today; update the link after the rename to decision-brain. */
    links:[["https://github.com/rub3nino/KVA-HACKATHON","Repository"]]
  },
  {
    key:"nonnina", icon:"phone", name:"Nonnina", tag:"Voice companion · 2nd place, Stuttgart",
    desc:"A voice companion for older people living alone: one button to talk, and the family is told what is needed. Built at the Cursor × Sandbox Founders Hackathon in Stuttgart (2nd place) and tested with a couple of families between Romania and Italy.", /* [SITO]; proof: LinkedIn post below */
    stack:["Next.js","ElevenLabs","Supabase","Twilio"],
    links:[["https://www.nonnina.eu","nonnina.eu"],["https://github.com/nonnina-eu/nonnina","Repository"],[NONNINA_PROOF,"Proof of the 2nd place"]]
  },
  {
    key:"steelyes", icon:"cube", name:"SteelYes", tag:"3D configurator for a UK manufacturer",
    desc:"Real-time 3D gate configurator with an admin panel, for a UK manufacturer. Files are stored on AWS S3.", /* [CV] [SITO] */
    stack:["Next.js","Three.js","Supabase","AWS S3"],
    links:[["https://www.steelyes.co.uk/configurator","steelyes.co.uk"]]
  },
  {
    key:"restart", icon:"tent", name:"Tabăra Restart", tag:"Non-profit",
    desc:"Website, registrations, deposits, automated emails and organiser panel for a youth camp.", /* [SITO]. DA CONFERMARE: "~150 participants" from the GitHub profile README */
    stack:["Node.js","Rust","SQLite"],
    links:[["https://tabararestart.it","tabararestart.it"]]
  },
  {
    key:"ebenezer", icon:"music", name:"DaCor and Orchestra (Ebenezer)", tag:"Lead developer in a team of 5",
    desc:"Tools for a choir and an orchestra: cleaning up score PDFs and managing repertoire for choir directors, and a study tool for musicians.", /* [SITO]. No public repository. */
    stack:["React","FastAPI","PyMuPDF","Astro"],
    links:[]
  }
];

var EXPERIENCE = [
  {role:JOB_TITLE, org:EMPLOYER_NAME, where:"", when:"Sep 2026 – present", bullets:[ /* [SITO] for the date; title chosen by Ruben. Align the CV PDF. */
    "I automate processes across the whole company, with a company-wide mandate to do so.",
    "Built QuadraJet, an audit tool that runs 15 journal-entry tests on full general ledgers. A consultant's task went from about 8 hours to about 15 minutes of actual work per engagement.",
    "Rebuilt the firm's on-prem server. Several internal projects run on it, with monitoring and security events in Wazuh, Grafana and Loki.",
    "Anonymise client data before it reaches a local language model, so it stays on the firm's server."]},
  {role:"Co-founder and Lead Full-Stack Developer", org:STUDIO_NAME, where:"Turin", when:"2023 – present", bullets:[ /* [CV] */
    "Software for small businesses and startups, from requirements to production. Clients include a UK manufacturer, a transport company and a training company.", /* DA CONFERMARE: permission to name clients. If yes: "Clients include SteelYes (UK), Trasporti Balaur and CDC Formazione." [CV] */
    "Application security: OWASP, security headers, DNS and email security. GDPR-compliant data handling."]},
  {role:"Lead Full-Stack Developer", org:"Bizzy Quadrigis", where:"Milan (hybrid)", when:"Dec 2025 – Apr 2026", bullets:[ /* [CV] */
    "Built the recruitment website and the internal CRM, from candidates to invoicing.",
    "Cut manual operating time by 40% and saved about €700 per month on SaaS."]}, /* DA CONFERMARE: measurement method */
  {role:"Co-founder", org:"Tiivo", where:"", when:"2025 – Oct 2026", bullets:[ /* [CV] for the start; end date from Ruben */
    "Co-founded and shipped a SaaS for commercial proposals, built for professionals with confidentiality duties. Data is encrypted with Google Cloud KMS and handled under GDPR."]}
];

var SKILLS = [
  ["Languages", ["Python","TypeScript","JavaScript","Rust","SQL"]],
  ["Backend", ["Node.js","FastAPI","Fastify","Hono","REST APIs"]],
  ["Data", ["PostgreSQL","pgvector (HNSW)","SQLite"]],
  ["Frontend", ["React","Next.js","Angular"]],
  ["Infrastructure", ["Docker","Linux","Coolify","AWS S3","monitoring with Grafana and Loki","Wazuh"]],
  ["Security", ["OWASP","penetration testing (Nmap, Nuclei, OWASP ZAP)","hardening","GDPR","Google Cloud KMS"]],
  ["AI", ["Local models with Ollama","RAG","face embeddings (InsightFace)","Claude and Cursor in daily work"]]
];

var AI_WAYS = [
  "I use Claude and Cursor every day for design, code, tests and documentation, and I review everything they write.",
  "When data is sensitive, it is anonymised first and handled by local models on servers I control.",
  "Where a mistake costs money, deterministic code checks the result and a person signs off."
];

/* [event, result, optional proof link] */
var HACKATHONS = [
  ["Cursor × Sandbox Founders Hackathon, Stuttgart, 2026", "2nd place with Nonnina", [NONNINA_PROOF, "LinkedIn post"]], /* [SITO] + proof */
  ["KVA “AI brain for industry” Hackathon, Turin, 2026", "built Decision Brain"], /* [SITO] [REPO] */
  ["AI for Security – RedCarbon Hackathon, OGR Torino, 2026", "AI-based security tools, international teams"], /* [CV] */
  ["MeetHack, 2025", "ethical hacking and CTF"] /* [CV] */
  /* DA CONFERMARE: Yellow Tech AI Hackathon: year and result. Omitted until Ruben provides them. */
];

var EDUCATION = [
  ["Sep 2026 – present", "University of Milan", "Cybersecurity and Artificial Intelligence"], /* [SITO]. DA CONFERMARE: bachelor's or master's degree */
  ["2021 – 2026", "ITC “G. Sommeiller”, Turin", "Technical diploma, Business Information Systems (Sistemi Informativi Aziendali) · 80/100"] /* [CV] */
];
var CERTIFICATIONS = [
  "Cambridge English: First (FCE), CEFR B2, grade C, 160/190 · May 2025", /* [CV] */
  "Cisco Networking Academy: Cybersecurity, Intermediate (2024) and Advanced (2025)", /* [CV] */
  "Google cybersecurity certification; member of GDG Turin" /* [CV] */
];
var LANGUAGES = "Italian and Romanian (native) · English B2";

var CONTACT_TEXT = "The best way to reach me is email.";
var CONTACT_PLACE = "Based in Turin, Italy."; /* DA CONFERMARE: add "Open to relocate to Milan." only if true */
