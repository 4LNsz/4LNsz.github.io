/* Writes the two CVs the page offers, into public/.
 *
 *   node cv/build.mjs            (run npm ci first; it needs Chrome or Edge)
 *
 * One column, real text, headings in order: a recruiter reads it on a
 * screen or on paper, and the software in front of the recruiter reads
 * it as text. So the mark is the only drawing, and it stands apart from
 * the name, which is set as type. It is the light theme on white paper:
 * steel ink, deep brass rules, no ground to print.
 *
 * The words come from cv/content.mjs, and everything the page already
 * states comes from the page: see the note at the top of that file.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { FONTS, printPdf, tone } from "../brand/src/print.mjs";
import { SITE } from "../src/config.js";
import pt from "../src/content/locales/pt.js";
import en from "../src/content/locales/en.js";
import CV from "./content.mjs";

const LOCALES = { pt, en };
const SITE_URL = "https://4lnsz.github.io/";
const AS = readFileSync(new URL("../brand/as.svg", import.meta.url), "utf8").replace(/<!--[\s\S]*?-->/g, "");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const link = (url, text) => `<a href="${url}">${esc(text)}</a>`;
const bare = (url) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const STYLE = `
${FONTS}
@page { size: A4; margin: 15mm 17mm 16mm; }
@page { @bottom-right { content: counter(page) " / " counter(pages); font: 600 8.5pt "Sofia Sans Condensed"; color: ${tone("rhodium-700")}; } }
/* The light theme's roles. */
:root { --ink: ${tone("steel")}; --muted: ${tone("rhodium-800")}; --subtle: ${tone("rhodium-700")}; --brass: ${tone("brass-deep")}; --line: ${tone("rhodium-400")}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { color: var(--ink); font: 400 10pt/1.42 var(--f-text); -webkit-print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
header { display: flex; justify-content: space-between; align-items: flex-start; }
header svg { height: 13mm; color: var(--brass); }
h1 { font: 800 40pt/0.86 var(--f-display); letter-spacing: 0.012em; text-transform: uppercase; }
.headline { margin-top: 3mm; font: 600 11.5pt/1.35 var(--f-label); letter-spacing: 0.02em; }
.headline span + span::before { content: "| "; color: var(--brass); }
dl { display: grid; grid-template-columns: 30mm 1fr; }
dt, dd { padding: 1.2mm 0 1mm; border-bottom: 0.25mm solid var(--line); }
/* Tracked less than on the page, and with no kerning: the gaps the two
   made between them read as spaces to a text extractor ("PL ATFORM"). */
dt { font: 600 8.5pt/1.65 var(--f-label); letter-spacing: 0.05em; font-kerning: none; text-transform: uppercase; color: var(--subtle); }
.facts { grid-template-columns: 20mm 1.25fr 20mm 1fr; margin-top: 5mm; border-top: 0.45mm solid var(--brass); }
section { margin-top: 6.5mm; }
h2 { padding-bottom: 1.4mm; border-bottom: 0.45mm solid var(--brass); font: 800 19pt/0.95 var(--f-display); letter-spacing: 0.014em; text-transform: uppercase; break-after: avoid; }
section > p { margin-top: 2.4mm; }
ul { list-style: none; margin-top: 1.6mm; }
li { position: relative; padding-left: 4.2mm; margin-top: 0.9mm; break-inside: avoid; }
li::before { content: ""; position: absolute; left: 0; top: 0.62em; width: 2.1mm; border-top: 0.35mm solid var(--brass); }
p { orphans: 3; widows: 3; }
.job { margin-top: 3.6mm; }
.job + .job { padding-top: 3.4mm; border-top: 0.25mm solid var(--line); }
.job__h { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; break-after: avoid; }
h3 { font: 700 12.5pt/1.2 var(--f-label); letter-spacing: 0.01em; }
h3 span { color: var(--brass); font-weight: 600; }
.when { font: 600 10.5pt/1.2 var(--f-label); letter-spacing: 0.02em; color: var(--muted); white-space: nowrap; }
.job > p { margin-top: 1.4mm; }
section > dl { margin-top: 0; }
`;

function html(code) {
  const c = CV[code], L = LOCALES[code];
  const missing = L.path.rows.filter((r) => r.kind !== "study" && !c.jobs[r.org]).map((r) => r.org);
  if (missing.length) throw new Error(`cv/content.mjs (${code}) has no text for: ${missing.join(", ")}`);

  const channel = (label) => SITE.channels.find((x) => x.label === label);
  const mail = channel("E-mail");
  const block = (test) => L.profile.blocks.find(test);
  // Found by what they hold, not by their titles, which are translated.
  const languages = block((b) => b.chips?.some((x) => x.startsWith("PT")));
  const modes = block((b) => b.chips?.length === 3 && b !== languages);
  const certs = L.profile.blocks.at(-1);
  // The page says it in a chip, "PT · nativo"; here the
  // language is spelled out, in the language of the document.
  const named = new Intl.DisplayNames([L.__meta.locale], { type: "language" });
  const spoken = languages.chips.map((x) => x.split(" · ")).map(([l, level]) => `${named.of(l.toLowerCase())} (${level})`);
  const sentence = (items) => items.join(", ").replace(/^./, (x) => x.toUpperCase());

  const facts = [
    [c.heads.name, esc(c.fullName)],
    [c.heads.place, esc(L.hero.based)],
    [mail.label, link(mail.url, mail.value)],
    [c.heads.site, link(SITE_URL, bare(SITE_URL))],
    ["LinkedIn", link(channel("LinkedIn").url, bare(channel("LinkedIn").url))],
    ["GitHub", link(SITE.github, bare(SITE.github))],
  ];
  const dl = (rows) => rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("");

  const job = (r) => {
    const x = c.jobs[r.org];
    return `<div class="job"><div class="job__h"><h3>${esc(r.role)}, <span>${esc(r.org)}</span></h3><p class="when">${esc(r.when)}</p></div>${x.lead ? `<p>${esc(x.lead)}</p>` : ""}${list(x.points)}</div>`;
  };
  const study = (r) => {
    const [school, degree] = r.org.split(" — ");
    return `<div class="job"><div class="job__h"><h3>${esc(r.role)}${degree ? ` (${esc(degree)})` : ""}, <span>${esc(school)}</span></h3><p class="when">${esc(r.when)}</p></div></div>`;
  };
  const jobs = L.path.rows.filter((r) => r.kind !== "study");
  const studies = L.path.rows.filter((r) => r.kind === "study");

  return `<!doctype html>
<html lang="${L.__meta.locale}"><head><meta charset="utf-8"><title>${SITE.name}: ${c.doc}</title><style>${STYLE}</style></head><body>
<header><div><h1>${SITE.name}</h1></div>${AS}</header>
<p class="headline">${c.headline.map((x) => `<span>${esc(x)} </span>`).join("")}</p>
<dl class="facts">${dl(facts)}</dl>
<section><h2>${c.heads.summary}</h2>${c.summary.map((p) => `<p>${esc(p)}</p>`).join("")}${list(c.points)}</section>
<section><h2>${c.heads.work}</h2>${jobs.map(job).join("")}</section>
<section><h2>${L.nav.stack}</h2><dl>${dl(L.stack.rows.map((r) => [r.name, esc(r.items.join(", "))]))}</dl></section>
<section><h2>${c.heads.study}</h2>${studies.map(study).join("")}<dl style="margin-top:3.4mm;border-top:0.25mm solid var(--line)">${dl([
    [certs.title, esc(certs.items.join("; "))],
    [languages.title, esc(sentence(spoken))],
    [modes.title, esc(sentence(modes.chips.map((x) => x.toLowerCase())))],
  ])}</dl></section>
</body></html>`;
}

for (const { code, file } of SITE.cv) {
  printPdf(html(code.toLowerCase()), fileURLToPath(new URL(`../public/${file}`, import.meta.url)));
}
