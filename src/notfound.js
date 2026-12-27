import { applyI18n, beginLang, langUrl, t } from "./core/i18n.js";

/**
 * The 404 page. The address asked for does not exist; the page says so
 * in the visitor's language, picked the way the home page picks it, and
 * points home. It loads none of the home page's motion or simulation.
 */
const root = document.documentElement;
beginLang(root.dataset.lang);
applyI18n();
document.title = `${t("notFound.title")} — Alan Sena`;

// Home is the base path, which on a project page is not "/", and it is
// the home page of the language being read.
for (const a of document.querySelectorAll('a[href="/"]')) a.href = langUrl(root.dataset.lang);
root.classList.add("ready");
window.__boot?.();
