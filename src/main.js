// The stylesheet is not imported here: index.html links it, so it is in
// place before the first paint. See the comment beside that link.

import { applyI18n, beginLang, lang, onLangChange, syncAddress } from "./core/i18n.js";
import { mountLangSwitch } from "./core/langswitch.js";
import { mountThemeToggle } from "./core/theme.js";
import { initAnchors } from "./core/anchors.js";
import { mountAppLinks } from "./core/applink.js";
import { mountNav, mountHeaderChrome } from "./core/nav.js";

import { renderPage } from "./sections/index.js";
import { fitHint } from "./sections/hero.js";
import { drawGraph } from "./sections/path.js";
import { startClock } from "./sections/clock.js";

import { buildScroll } from "./motion/choreography.js";
import { initBench } from "./motion/bench.js";
import { initField } from "./motion/field.js";

const root = document.documentElement;

// Normally a no-op: src/head.js set this before the first paint. It
// matters when it gave up waiting and took the class off again, and the
// bundle has turned up after all.
root.classList.add("js");

let field = null;
let bench = null;

/**
 * Everything that is measured, after the words it is measured from: the
 * leader lines end where the callouts did, the plates under the career
 * diagram's labels are cut to them. It runs at the start, when the words
 * change, and when the fonts land and change their size.
 */
function layout() {
  field?.layout();
  bench?.layout();
  drawGraph();
}

/** Writes the page again in the language now active. */
function translate() {
  renderPage();
  applyI18n();
  fitHint();
}

/* ── boot ────────────────────────────────────────────────── */

// The words are already in the HTML, written by the same renderers at
// build time. They are only written again for a visitor who reads
// another language than the one this address is in.
beginLang(root.dataset.lang);
if (lang() !== root.dataset.page) {
  translate();
  syncAddress();
}
fitHint();

mountLangSwitch();
mountThemeToggle();
mountNav();
mountHeaderChrome();
initAnchors();
// Delegated on document, so it survives the re-render a language
// switch performs on the doors and the channel cells.
mountAppLinks();
startClock();

// iOS Safari only applies :active to a tap when some touch listener
// exists. This one does nothing else; the press states are in the CSS.
document.addEventListener("touchstart", () => {}, { passive: true });

field = initField();
bench = initBench();
drawGraph();
document.getElementById("year").textContent = new Date().getFullYear();

// The words are right and the instruments have something to show, so the
// first screen can finish arriving (see base.css). `intro` was already
// there unless the language had to change first.
buildScroll();
root.classList.add("ready", "intro");

onLangChange(() => {
  translate();
  field?.repaint();
  layout();
  // Rows already revealed stay revealed: this shows whatever the visitor
  // has passed and arms the rest.
  buildScroll();
});

/**
 * Web fonts change text metrics, and text metrics move everything that
 * is drawn to fit a word. Nothing waits for the fonts, so it is all laid
 * out once more when they land.
 */
document.fonts?.ready.then(layout);

/**
 * The figures are laid out for the width they are given rather than
 * scaled into it, so a new width means a new drawing. Height alone
 * changes nothing they depend on, and on a phone the address bar
 * collapsing is a height change on every scroll. The dial minds its own.
 */
let resizeTimer;
let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    bench?.layout();
    drawGraph();
  }, 180);
});

/**
 * Last line on purpose. src/head.js held the first screen back on the
 * promise that this file would arrive, and it is waiting to hear that it
 * did. Anything above that throws never reaches this, and the page is
 * then shown at rest instead of staying hidden.
 */
window.__boot?.();
