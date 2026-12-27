import { CONTENT, LANGS, DEFAULT_LANG } from "../content/index.js";

/* The inline script in the head (src/head.js) reads this key too, to
   pick the language before the first paint. Change it in both. */
const STORAGE_KEY = "4lnsz:lang";
const listeners = new Set();

let current = DEFAULT_LANG;

/**
 * The language to begin in. In the browser src/head.js has already
 * chosen it, before the first paint, and left it in `data-lang`; at build
 * time prerender.js names each page's own. Nothing is stored and nobody
 * is told: this is a start, not a switch.
 */
export function beginLang(code) {
  if (CONTENT[code]) current = code;
}

/* ── public API ──────────────────────────────────────────── */

export const lang = () => current;
export const meta = () => CONTENT[current].__meta;

/**
 * Each language has an address of its own: the default one at the root,
 * the others under their code. `/en/` is what to send someone who reads
 * English; it opens in English whatever their browser prefers.
 */
export const langUrl = (code) => import.meta.env.BASE_URL + (code === DEFAULT_LANG ? "" : `${code}/`);

/**
 * Resolve a dotted path in the active locale, falling back to the default.
 *
 * `vars` fills `{name}` placeholders. A sentence that carries a value
 * (a channel's name, a count) is one string with the value's place
 * marked in it, never two fragments glued around the value: word order
 * and articles differ between languages ("Abrindo o Discord…",
 * "Opening Discord…", "Discord wird geöffnet…"), and only a whole
 * sentence lets each language put the value where it belongs.
 */
export function t(path, vars) {
  const dig = (obj) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const found = dig(CONTENT[current]);
  const value = found !== undefined ? found : dig(CONTENT[DEFAULT_LANG]) ?? path;
  return vars && typeof value === "string" ? value.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : value;
}

/**
 * Paint every [data-i18n] node. Text only, no DOM rebuild, so a row that
 * has settled stays settled. A node with `data-i18n-args` (JSON) fills
 * the string's placeholders from it.
 */
export function applyI18n(root = document) {
  // getAttribute and not dataset: the DOM the pages are built with does
  // not read a key with a digit in it.
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const args = el.getAttribute("data-i18n-args");
    el.textContent = t(el.getAttribute("data-i18n"), args ? JSON.parse(args) : undefined);
  });
  root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.getAttribute("data-i18n-attr").split(":");
    el.setAttribute(attr, t(key));
  });
  document.documentElement.lang = meta().htmlLang;
  // The tab's title follows the page's language too.
  if (meta().title) document.title = meta().title;
}

export function setLang(code) {
  if (!CONTENT[code] || code === current) return;
  current = code;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* private mode — fine, just don't persist */
  }
  syncAddress();
  listeners.forEach((fn) => fn(code));
}

/** The address bar names the language on the page, so what is copied
 *  from it opens the way it looks. */
export function syncAddress() {
  const url = langUrl(current);
  if (location.pathname !== url) history.replaceState(null, "", url + location.hash);
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
