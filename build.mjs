#!/usr/bin/env node
/* Builds the static parts of the site from data.js.
   Usage: node build.mjs            (Node >= 18, no dependencies)
          node build.mjs --pdf      also prints cv.html to cv/Ruben_Havrestiuc_CV_EN.pdf with headless Chrome
   - cv.html:    every section between <!-- BUILD:start --> and <!-- BUILD:end -->
   - index.html: the hidden static overview and the JSON-LD between the same markers,
                 plus the data.js?v=<hash> cache-buster of the terminal script
   - fails if a banned word, an unconfirmed marker or a {{placeholder}} leaks into the generated HTML
   - --pdf: A4, 12 mm margins, backgrounds on, no header/footer; the print stylesheet of cv.html
     hides the nav, the footer and the buttons. Chrome is looked up in $CHROME, then the usual paths. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dataSrc = readFileSync(new URL("./data.js", import.meta.url), "utf8");
const D = createContext({});
runInContext(dataSrc, D);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (href) => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";

const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
  shield:'<path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users:'<circle cx="9" cy="8" r="3.1"/><path d="M3.7 20a5.3 5.3 0 0 1 10.6 0"/><path d="M16 5.2a3.1 3.1 0 0 1 0 5.6"/><path d="M18.3 20a5.3 5.3 0 0 0-2.6-4.6"/>',
  camera:'<path d="M3 8.5A2 2 0 0 1 5 6.5h1.6l1.1-1.5a1 1 0 0 1 .8-.4h5a1 1 0 0 1 .8.4l1.1 1.5H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.4" r="3.1"/>',
  cube:'<path d="M12 2.5l8 4.5v9l-8 4.5-8-4.5v-9z"/><path d="M4 7l8 4.5 8-4.5"/><path d="M12 11.5V21"/>',
  music:'<path d="M9 18V6l10-2v12"/><circle cx="6.4" cy="18" r="2.4"/><circle cx="16.4" cy="16" r="2.4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="M3.6 6.8l8.4 5.8 8.4-5.8"/>',
  phone:'<path d="M6.5 3.7l2 .3c.6.1 1.1.5 1.2 1.1l.5 2.1c.1.5-.1 1.1-.6 1.4L8 10a12 12 0 0 0 6 6l1.4-1.6c.3-.4.9-.6 1.4-.5l2.1.5c.6.1 1 .6 1.1 1.2l.3 2c.1.9-.6 1.8-1.6 1.8A15.5 15.5 0 0 1 4.7 5.3c0-1 .8-1.7 1.8-1.6z"/>',
  branch:'<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6"/><path d="M18 10.2c0 4.3-6 3.8-11 5.8"/>',
  tent:'<path d="M3 20L12 4l9 16z"/><path d="M12 13l-4 7M12 13l4 7"/>',
  link:'<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  download:'<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M4 19h16"/>'
};
const BRAND = {
  github:'<path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"/>',
  linkedin:'<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>'
};
const ic = (n) => BRAND[n]
  ? `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${BRAND[n]}</svg>`
  : `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

const stack = (list) => `<ul class="stack" aria-label="Stack">${list.map((s) => `<li class="st">${esc(s)}</li>`).join("")}</ul>`;
const links = (p) => {
  const a = p.links.map(([href, label]) => `<a href="${esc(href)}"${ext(href)}>${esc(label)} ${ic("link")}</a>`);
  if (p.note) a.push(`<span class="note">${esc(p.note)}</span>`);
  return a.length ? `<div class="pl">${a.join("")}</div>` : "";
};
const featured = (p) => `
      <article class="proj" id="p-${esc(p.key)}">
        <div class="pt"><span class="pic">${ic(p.icon)}</span><h3>${esc(p.name)}</h3><span class="tag">${esc(p.tag)}</span></div>
        <dl>
          <dt>Problem</dt><dd>${esc(p.problem)}</dd>
          <dt>What I built</dt><dd>${esc(p.built)}</dd>
          <dt>Stack</dt><dd>${esc(p.stack.join(" · "))}</dd>
          <dt>Result</dt><dd>${esc(p.result)}</dd>
        </dl>
        ${links(p)}
      </article>`;
const compact = (p) => `
      <article class="proj" id="p-${esc(p.key)}">
        <div class="pt"><span class="pic">${ic(p.icon)}</span><h3>${esc(p.name)}</h3><span class="tag">${esc(p.tag)}</span></div>
        <p class="pd">${esc(p.desc)}</p>
        ${stack(p.stack)}
        ${links(p)}
      </article>`;

/* ---------- cv.html: the classic view ---------- */
const cvHtml = `
    <header class="hero">
      <h1>${esc(D.NAME)}</h1>
      <p class="role">${esc(D.ROLE)}</p>
      <p class="tag">${esc(D.SUBTITLE)}</p>
      <div class="actions">
        <a class="btn primary" href="${esc(D.CV_PDF)}" download>${ic("download")} Download CV (PDF)</a>
        <a class="btn" href="${esc(D.GITHUB)}" target="_blank" rel="noopener">${ic("github")} GitHub</a>
        <a class="btn" href="${esc(D.LINKEDIN)}" target="_blank" rel="noopener">${ic("linkedin")} LinkedIn</a>
        <a class="btn" href="mailto:${esc(D.EMAIL)}">${ic("mail")} Email</a>
      </div>
      <p class="facts">${esc(D.FACTS)}</p>
    </header>

    <ul class="numbers" aria-label="Key numbers">${D.NUMBERS.map(([n, d]) => `
      <li><div class="n">${esc(n)}</div><div class="d">${esc(d)}</div></li>`).join("")}
    </ul>

    <section id="about">
      <h2>About</h2>
      <p class="lead">${esc(D.ABOUT)}</p>
    </section>

    <section id="projects">
      <h2>Selected work</h2>
      <div class="cases">${D.PROJECTS.filter((p) => p.featured).map(featured).join("")}
      </div>
      <h2 class="sub" id="more-projects">More projects</h2>
      <div class="pgrid">${D.PROJECTS.filter((p) => !p.featured).map(compact).join("")}
      </div>
    </section>

    <section id="experience">
      <h2>Experience</h2>${D.EXPERIENCE.map((e) => `
      <div class="exp">
        <div class="when">${esc(e.when)}</div>
        <div>
          <h3>${e.org === D.STUDIO_NAME && D.STUDIO_URL ? `<a href="${esc(D.STUDIO_URL)}"${ext(D.STUDIO_URL)}>${esc(e.org)}</a>` : esc(e.org)}</h3>
          <div class="pos">${esc(e.role)}${e.where ? " · " + esc(e.where) : ""}</div>
          <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
      </div>`).join("")}
    </section>

    <section id="skills">
      <h2>Skills</h2>
      <div class="skills">${D.SKILLS.map(([g, items]) => `
        <div><h3>${esc(g)}</h3><ul>${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
      </div>
    </section>

    <section id="ai">
      <h2>How I work with AI</h2>
      <ul class="lines">${D.AI_WAYS.map((l) => `
        <li>${esc(l)}</li>`).join("")}
      </ul>
    </section>

    <section id="hackathons">
      <h2>Hackathons &amp; awards</h2>
      <ul class="hl">${D.HACKATHONS.map(([a, b, proof]) => `
        <li><b>${esc(a)}</b> — ${esc(b)}${proof ? ` · <a href="${esc(proof[0])}"${ext(proof[0])}>${esc(proof[1])} ${ic("link")}</a>` : ""}</li>`).join("")}
      </ul>
    </section>

    <section id="education">
      <h2>Education &amp; certifications</h2>${D.EDUCATION.map(([when, school, deg]) => `
      <div class="edu">
        <div class="when">${esc(when)}</div>
        <div><h3>${esc(school)}</h3><div class="sch">${esc(deg)}</div></div>
      </div>`).join("")}
      <div class="edu">
        <div class="when">Certifications</div>
        <div><ul>${D.CERTIFICATIONS.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
      </div>
      <div class="edu">
        <div class="when">Languages</div>
        <div><div class="sch">${esc(D.LANGUAGES)}</div></div>
      </div>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p class="lead">${esc(D.CONTACT_TEXT)} ${esc(D.CONTACT_PLACE)}</p>
      <ul class="contacts">
        <li><a href="mailto:${esc(D.EMAIL)}">${ic("mail")} ${esc(D.EMAIL)}</a></li>
        <li><a href="${esc(D.LINKEDIN)}" target="_blank" rel="noopener">${ic("linkedin")} LinkedIn</a></li>
        <li><a href="${esc(D.GITHUB)}" target="_blank" rel="noopener">${ic("github")} github.com/rub3nino</a></li>
      </ul>
    </section>
`;

/* ---------- index.html: hidden static overview + JSON-LD ---------- */
const person = {
  "@context": "https://schema.org", "@type": "Person", name: D.NAME, jobTitle: D.ROLE, url: D.SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Turin", addressCountry: "IT" },
  ...(D.EMPLOYER_NAME === "Baker Tilly" ? { worksFor: { "@type": "Organization", name: "Baker Tilly" } } : {}),
  alumniOf: [{ "@type": "EducationalOrganization", name: 'ITC "G. Sommeiller"' }, { "@type": "CollegeOrUniversity", name: "University of Milan" }],
  sameAs: [D.GITHUB, D.LINKEDIN].concat(D.STUDIO_URL ? [D.STUDIO_URL] : []),
  knowsAbout: ["Python", "TypeScript", "Rust", "PostgreSQL", "Application security", "GDPR"]
};
const overview = `
  <script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>
  <section id="static-overview" class="visually-hidden" aria-label="Overview">
    <h1>${esc(D.NAME)}</h1>
    <p><b>${esc(D.ROLE)}</b> · ${esc(D.SUBTITLE)}</p>
    <p>${esc(D.FACTS)}</p>
    <h2>Key numbers</h2>
    <ul>${D.NUMBERS.map(([n, d]) => `<li><b>${esc(n)}</b> · ${esc(d)}</li>`).join("")}</ul>
    <h2 id="projects">Selected work</h2>
    <ul>${D.PROJECTS.filter((p) => p.featured).map((p) => `<li><b>${esc(p.name)}</b> — ${esc(p.tag)}. ${esc(p.problem)}</li>`).join("")}</ul>
    <p><a class="link" href="cv.html">Full CV and all projects (classic view)</a> · <a class="link" href="${esc(D.CV_PDF)}" download>Download CV (PDF)</a> · <a class="link" href="${esc(D.GITHUB)}" target="_blank" rel="noopener">GitHub</a></p>
  </section>
`;

/* guards: nothing unconfirmed and no banned word reaches a page */
const banned = /DA CONFERMARE|passionate|driven|cutting-edge|leverage|seamless|robust|innovative|world-class|free rein|nerd|Data Engineer|data pipelines|vector search|privacy-first|full day|one day|formerly/i;
for (const [name, html] of [["cv.html", cvHtml], ["index.html", overview]]) {
  const m = html.match(banned);
  if (m) { console.error(`build.mjs: forbidden text in generated ${name}: "${m[0]}"`); process.exit(1); }
}
if (/\{\{/.test(cvHtml + overview)) { console.error("build.mjs: a {{placeholder}} is still in data.js"); process.exit(1); }

const re = /(<!-- BUILD:start -->)[\s\S]*?(<!-- BUILD:end -->)/;
function inject(file, html, extra) {
  const url = new URL(`./${file}`, import.meta.url);
  let s = readFileSync(url, "utf8");
  if (!re.test(s)) { console.error(`build.mjs: BUILD markers not found in ${file}`); process.exit(1); }
  s = s.replace(re, (_, a, b) => `${a}${html}${b}`);
  if (extra) s = extra(s);
  writeFileSync(url, s);
}
const hash = createHash("sha1").update(dataSrc).digest("hex").slice(0, 8);
inject("cv.html", cvHtml);
inject("index.html", overview, (s) => s.replace(/data\.js\?v=[0-9a-f]+/, `data.js?v=${hash}`));
console.log(`built cv.html (${D.PROJECTS.length} projects, ${D.EXPERIENCE.length} roles) and index.html overview; data.js?v=${hash}`);

/* --pdf: print cv.html to the CV PDF through the DevTools protocol over --remote-debugging-pipe */
if (process.argv.includes("--pdf")) await printPdf();

async function printPdf() {
  const here = dirname(fileURLToPath(import.meta.url));
  const chrome = [process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser"
  ].find((p) => p && existsSync(p));
  if (!chrome) { console.error("build.mjs: Chrome not found; set CHROME=/path/to/chrome"); process.exit(1); }
  const profile = mkdtempSync(join(tmpdir(), "portfolio-pdf-"));
  const proc = spawn(chrome, ["--headless=new", "--remote-debugging-pipe", "--no-first-run", "--no-default-browser-check",
    "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${profile}`, "about:blank"],
    { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
  const toChrome = proc.stdio[3], fromChrome = proc.stdio[4];
  let nextId = 0, buf = "";
  const pending = new Map(), listeners = [];
  fromChrome.on("data", (d) => {
    buf += d.toString();
    let i;
    while ((i = buf.indexOf("\0")) >= 0) {
      const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
      if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); }
      else listeners.forEach((l) => l(m));
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const msg = { id: ++nextId, method, params }; if (sessionId) msg.sessionId = sessionId;
    pending.set(msg.id, { resolve, reject }); toChrome.write(JSON.stringify(msg) + "\0");
  });
  const timer = setTimeout(() => { console.error("build.mjs: Chrome did not answer in 60 s"); proc.kill(); process.exit(1); }, 60000);
  try {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    const loaded = new Promise((r) => listeners.push((m) => { if (m.method === "Page.loadEventFired" && m.sessionId === sessionId) r(); }));
    await send("Page.navigate", { url: pathToFileURL(join(here, "cv.html")).href }, sessionId);
    await loaded;
    await send("Runtime.evaluate", { expression: `document.title = ${JSON.stringify(D.PDF_TITLE)}; document.fonts ? document.fonts.ready : null`, awaitPromise: true }, sessionId);
    const mm = 12 / 25.4;
    const { data } = await send("Page.printToPDF", {
      paperWidth: 8.27, paperHeight: 11.69, marginTop: mm, marginBottom: mm, marginLeft: mm, marginRight: mm,
      printBackground: true, displayHeaderFooter: false, preferCSSPageSize: false, scale: 1
    }, sessionId);
    const pdf = Buffer.from(data, "base64");
    const out = join(here, D.CV_PDF);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, pdf);
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`printed ${D.CV_PDF} (${pages} page${pages === 1 ? "" : "s"}, ${(pdf.length / 1024).toFixed(0)} KB, title "${D.PDF_TITLE}")`);
    if (pages > 2) { console.error("build.mjs: the CV PDF must fit on 2 pages"); process.exitCode = 1; }
    const exited = new Promise((r) => proc.on("exit", r));
    await send("Browser.close");
    await Promise.race([exited, new Promise((r) => setTimeout(r, 5000))]);
  } finally {
    clearTimeout(timer);
    if (proc.exitCode === null) proc.kill();
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  }
}
