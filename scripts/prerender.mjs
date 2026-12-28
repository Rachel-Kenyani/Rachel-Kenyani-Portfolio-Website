// After `vite build`, write a static index.html for each case study so crawlers,
// link previews and AI agents that don't run JavaScript get page-specific
// titles, descriptions, structured data and readable text. React replaces the
// body on load, as it does for the home page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { caseStudies } from "../src/data/caseStudies.js";
import { privacy } from "../src/data/privacy.js";
import { notFound, pageTitle, SITE } from "../src/data/site.js";
import { pageAssets } from "./pageAssets.mjs";

const shell = readFileSync("dist/index.html", "utf8");
const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
const withAssets = (html, module) => html.replace("</head>", `${pageAssets(manifest, module)}</head>`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setMeta(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: missing ${pattern} in dist/index.html`);
  return html.replace(pattern, (_, before, after) => `${before}${esc(value)}${after}`);
}

function writePage({ path, module, title, description, type, ld, body }) {
  const url = `${SITE}/${path}`;
  let html = shell;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, description);
  html = setMeta(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = setMeta(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, title);
  html = setMeta(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, description);
  html = html.replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="${type}" />`);

  // Case studies open on cream, not the home hero's night colour.
  html = html.replace("html,body{background:#1b1113}", "html,body{background:#fbf6ef}");
  html = html.replace("{display:block;color:#fbf6ef}.crawler-fallback a{color:#f4c9d2}", "{display:block}");
  html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(ld)}</script>\n  </head>`);

  if (!/<main class="crawler-fallback">[\s\S]*?<\/main>/.test(html)) throw new Error("prerender: no crawler <main> in dist/index.html");
  html = html.replace(/<main class="crawler-fallback">[\s\S]*?<\/main>/, body);

  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}/index.html`, withAssets(html, module));
}

for (const s of caseStudies) {
  const path = `projects/${s.slug}`;
  const url = `${SITE}/${path}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    url,
    name: `${s.name} case study`,
    description: s.description,
    author: { "@id": `${SITE}/#person` },
    creator: { "@id": `${SITE}/#person` },
    isPartOf: { "@id": `${SITE}/#website` },
    about: s.lede,
  };
  const body = `<main class="crawler-fallback">
        <p><a href="/">Rachel Kenyani, Product Designer</a></p>
        <h1>${esc(s.name)} case study</h1>
        <p>${esc(s.lede)}</p>
        <dl>${s.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <ul>${s.links.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul>
      </main>`;
  writePage({ path, module: s.module, title: pageTitle(`${s.name} case study`), description: s.description, type: "article", ld, body });
}

const policyLinks = (links = []) => (links.length ? `<ul>${links.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul>` : "");

writePage({
  path: "privacy",
  module: "src/pages/Privacy.jsx",
  title: pageTitle(privacy.title),
  description: privacy.description,
  type: "website",
  ld: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE}/privacy#page`,
    url: `${SITE}/privacy`,
    name: privacy.title,
    description: privacy.description,
    isPartOf: { "@id": `${SITE}/#website` },
  },
  body: `<main class="crawler-fallback">
        <p><a href="/">Rachel Kenyani, Product Designer</a></p>
        <h1>${esc(`${privacy.tagline} ${privacy.accent}`)}</h1>
        <p>${esc(privacy.lede)}</p>
        <p>Last updated ${esc(privacy.updated)}</p>
        <ul>${privacy.glance.map((g) => `<li>${esc(g.title)}: ${esc(g.text)}</li>`).join("")}</ul>
        ${privacy.sections.map((s) => `<h2>${esc(s.title)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}${policyLinks(s.links)}`).join("")}
      </main>`,
});

let missing = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(pageTitle(notFound.title))}</title>`);
missing = setMeta(missing, /(<meta name="robots" content=")[^"]*(")/, "noindex");
missing = missing.replace(/\s*<link rel="canonical"[^>]*>/, "").replace(/\s*<meta\s+(property="og:|name="(description|twitter:))[^>]*>/g, "");
missing = missing.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
missing = missing.replace("html,body{background:#1b1113}", "html,body{background:#fbf6ef}").replace("{display:block;color:#fbf6ef}.crawler-fallback a{color:#f4c9d2}", "{display:block}");
missing = missing.replace(
  /<main class="crawler-fallback">[\s\S]*?<\/main>/,
  `<main class="crawler-fallback">
        <h1>${esc(notFound.title)}</h1>
        <p>${esc(notFound.lede)}</p>
        <ul><li><a href="/">Home</a></li>${caseStudies.map((s) => `<li><a href="/projects/${s.slug}">${esc(s.name)}</a></li>`).join("")}</ul>
      </main>`,
);
writeFileSync("dist/404.html", withAssets(missing, "src/pages/NotFound.jsx"));
writeFileSync("dist/index.html", withAssets(shell, "src/features/home/Home.jsx"));
rmSync("dist/.vite", { recursive: true });
console.log(`prerender: wrote ${caseStudies.length} case study pages, the privacy page and the not found page`);
