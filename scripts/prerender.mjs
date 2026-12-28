// After `vite build`, write a static index.html for each case study so crawlers,
// link previews and AI agents that don't run JavaScript get page-specific
// titles, descriptions, structured data and readable text. React replaces the
// body on load, as it does for the home page.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

import { privacy } from "../src/data/privacy.js";

const SITE = "https://rachelkenyani.com";
const shell = readFileSync("dist/index.html", "utf8");

const studies = [
  {
    slug: "arithmetick",
    name: "ArithmeTick",
    description:
      "ArithmeTick case study by Rachel Kenyani, Product Designer. A maths app for Kenyan children aged 6 to 10 that plays offline on low-cost phones, designed and built in Figma, React Native and Expo.",
    lede: "A maths app for Kenyan children aged 6 to 10. Children count real bottle caps and fingers with a grown-up, and the app checks what they understood. It uses no camera, and once installed the games play without a connection on low-cost phones.",
    facts: [
      ["Role", "Sole designer and mobile developer"],
      ["Timeline", "Sep 2026 – present"],
      ["Built with", "Figma, React Native, Expo"],
      ["Status", "In closed testing on Google Play"],
    ],
    links: [
      ["Visit the ArithmeTick site", "https://arithmetick.rachelkenyani.com/"],
      ["See how it works", "https://arithmetick.rachelkenyani.com/how-it-works"],
    ],
  },
  {
    slug: "quiz-night-drama",
    name: "Quiz Night Drama",
    description:
      "Quiz Night Drama case study by Rachel Kenyani, Product Designer. A live quiz night system for a Kenyan quiz club: host dashboard, team phone app and venue screen, designed and built in Next.js, TypeScript and Supabase.",
    lede: "A quiz night system for Quiznight Drama, a quiz club in Kenya. The host plans each night with help from AI and runs it from a phone. Teams answer on their own phones, and the venue screen shows the questions and scores.",
    facts: [
      ["Client", "Quiznight Drama, Kenya"],
      ["Role", "Sole designer and developer"],
      ["Timeline", "7 weeks, from Oct 2026"],
      ["Built with", "Next.js, TypeScript, Supabase, Anthropic AI"],
      ["Status", "Live with a Kenyan quiz club"],
    ],
    links: [["Try It Out", "https://quiz-night-drama.vercel.app"]],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setMeta(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: missing ${pattern} in dist/index.html`);
  return html.replace(pattern, (_, before, after) => `${before}${esc(value)}${after}`);
}

function writePage({ path, title, description, type, ld, body }) {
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
  writeFileSync(`dist/${path}/index.html`, html);
}

for (const s of studies) {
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
  writePage({ path, title: `${s.name} case study | Rachel Kenyani, Product Designer`, description: s.description, type: "article", ld, body });
}

const policyLinks = (links = []) => (links.length ? `<ul>${links.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul>` : "");

writePage({
  path: "privacy",
  title: `${privacy.title} | Rachel Kenyani, Product Designer`,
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
        <h1>${esc(privacy.title)}</h1>
        <p>${esc(privacy.lede)}</p>
        <p>Last updated ${esc(privacy.updated)}</p>
        ${privacy.sections.map((s) => `<h2>${esc(s.title)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}${policyLinks(s.links)}`).join("")}
      </main>`,
});
console.log(`prerender: wrote ${studies.length} case study pages and the privacy page`);
