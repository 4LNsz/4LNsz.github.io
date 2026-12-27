import { CONTENT, LANGS } from "../content/index.js";
import { FLAGS } from "./flags.js";
import { lang, langUrl, onLangChange, setLang, t } from "./i18n.js";

const CHEVRON = `<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5"/></svg>`;
const CHECK = `<svg class="lang__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5"/></svg>`;

/**
 * The language switch: one button naming the language in use, opening
 * a list of every language the page has, each by its flag, its code
 * and its own name. It builds itself from CONTENT, so a new locale file
 * appears in the list; its flag comes from core/flags.js by the
 * locale's `__meta.region`, and a region with no drawing shows none.
 * The flags are only in the list: the button in the header stays in the
 * page's one ink.
 *
 * It used to be a row of codes, "PT / EN". That reads well at two and
 * would not at five: the header has no room for a sentence of codes,
 * least of all on a phone. The list holds any number.
 *
 * Each entry is a link to that language's own address, so it can be
 * copied, opened in a tab, or followed with no script at all. With one,
 * a plain click changes the words in place and keeps the visitor where
 * they were on the page.
 *
 * A disclosure, not an ARIA menu: a button that shows and hides a list,
 * which needs no roles a screen reader might get wrong. The arrow keys
 * move through the list, Escape closes it and returns to the button, and
 * it closes on its own when focus or a click goes elsewhere or the page
 * scrolls (the header it hangs from can slide away).
 */
export function renderLangSwitch() {
  const host = document.getElementById("lang");
  if (!host) return;

  const items = LANGS.map((code) => {
    const m = CONTENT[code].__meta;
    const on = code === lang();
    // The flag cell is always there, empty if need be, so the codes and
    // names stay in their columns.
    const flag = FLAGS[m.region] ?? `<span class="lang__flag" aria-hidden="true"></span>`;
    return `<li><a href="${langUrl(code)}" data-code="${code}" lang="${m.htmlLang}" hreflang="${m.htmlLang}"${on ? ' aria-current="true"' : ""}>${flag}<b>${m.code}</b> <span>${m.name}</span>${on ? CHECK : ""}</a></li>`;
  }).join("");

  // The visible code stays in the button's name ("Idioma PT"), so what a
  // voice-control user reads on screen is what they can say.
  host.innerHTML = `<button type="button" class="lang__btn" aria-expanded="false" aria-controls="lang-list"><span class="vh">${t("ui.language")} </span><span class="lang__code">${CONTENT[lang()].__meta.code}</span>${CHEVRON}</button><ul class="lang__list" id="lang-list" hidden>${items}</ul>`;
}

/** Everything is bound on the host, which outlives what it holds. */
export function mountLangSwitch() {
  const host = document.getElementById("lang");
  if (!host) return;
  const btn = () => host.querySelector(".lang__btn");
  const list = () => host.querySelector(".lang__list");

  const isOpen = () => !list().hidden;
  const setOpen = (next, returnFocus) => {
    list().hidden = !next;
    btn().setAttribute("aria-expanded", String(next));
    if (next) (list().querySelector("[aria-current]") ?? list().querySelector("a"))?.focus();
    else if (returnFocus) btn().focus();
  };

  host.addEventListener("click", (e) => {
    if (e.target.closest(".lang__btn")) return setOpen(!isOpen(), false);
    const a = e.target.closest("a[data-code]");
    // A modified click asks for a tab or a window: that is the link's job.
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setLang(a.dataset.code);
    setOpen(false, true);
  });
  host.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false, true);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const items = [...list().querySelectorAll("a")];
      const i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
    }
  });
  // Only a focus that has gone somewhere closes it: Tab out of the list.
  // Safari does not focus what it clicks, so a click on an item blurs the
  // list with nowhere to go first; closing then would hide the item
  // before its click arrived. Clicks outside close it below.
  host.addEventListener("focusout", (e) => {
    if (isOpen() && e.relatedTarget && !host.contains(e.relatedTarget)) setOpen(false, false);
  });
  document.addEventListener("click", (e) => {
    if (isOpen() && !host.contains(e.target)) setOpen(false, false);
  });
  window.addEventListener("scroll", () => isOpen() && setOpen(false, false), { passive: true });

  onLangChange(renderLangSwitch);
}
