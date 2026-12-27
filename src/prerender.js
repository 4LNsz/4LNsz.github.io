import { applyI18n, beginLang, lang, langUrl, meta } from "./core/i18n.js";
import { LANGS } from "./content/index.js";
import { renderPage } from "./sections/index.js";

export { LANGS, langUrl };

/**
 * Writes one language into a page, in Node (build/pages.mjs calls it).
 *
 * It runs the renderers the browser runs, so there is one description of
 * the page. What it leaves out is what only a browser can know: the size
 * of a word, the clock, the instruments. main.js adds those.
 *
 * The renderers look for a global `document`, as they do in a browser.
 * A page is filled from start to end without waiting for anything, so
 * two pages cannot find each other's.
 */
export function fillPage(document, code, siteUrl) {
  globalThis.document = document;
  try {
    beginLang(code);
    const root = document.documentElement;
    root.dataset.page = code;

    // The 404 page has none of the sections, only words to fill in.
    if (document.getElementById("hero")) {
      renderPage();
      head(document, siteUrl);
      // The year it was built; main.js puts the visitor's own.
      document.getElementById("year").textContent = new Date().getFullYear();
    }
    applyI18n();
  } finally {
    delete globalThis.document;
  }
}

/** The head of a page that has an address: what a search result and a
 *  shared link say, in the page's language. */
function head(document, siteUrl) {
  // Not `import.meta.env.BASE_URL`: Vite's server transform takes the
  // `meta` in it for the function of that name imported above.
  const base = langUrl(LANGS[0]);
  const at = (code) => siteUrl + langUrl(code).slice(base.length);
  const m = meta();
  const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value);

  set('meta[name="description"]', "content", m.description);
  set('link[rel="canonical"]', "href", at(lang()));
  set('meta[property="og:url"]', "content", at(lang()));
  set('meta[property="og:title"]', "content", m.title);
  set('meta[property="og:description"]', "content", m.description);
  set('meta[property="og:locale"]', "content", m.locale.replace("-", "_"));

  for (const el of document.querySelectorAll('link[rel="alternate"]')) el.remove();
  // The language alone, not its country: /en/ is for anyone who reads it,
  // and for whoever reads none of these, as in src/head.js.
  const alternates = [...LANGS.map((code) => [code, code]), ["x-default", LANGS.includes("en") ? "en" : LANGS[0]]];
  document.querySelector('link[rel="canonical"]').insertAdjacentHTML(
    "afterend",
    alternates.map(([hreflang, code]) => `\n<link rel="alternate" hreflang="${hreflang}" href="${at(code)}">`).join("")
  );
}
