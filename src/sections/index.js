import { renderLangSwitch } from "../core/langswitch.js";
import { renderHero } from "./hero.js";
import { renderProfile } from "./profile.js";
import { renderPractice } from "./practice.js";
import { renderBench } from "./bench.js";
import { renderStack } from "./stack.js";
import { renderPath } from "./path.js";
import { renderContact } from "./contact.js";

/**
 * Every list on the page, in the active language. The words that are not
 * in a list are filled in by applyI18n(), which has to come after.
 *
 * Two callers: build/pages.mjs, through prerender.js, to write the pages
 * that are served; and main.js, when a visitor's language is not the one
 * the page was written in. So nothing here may measure anything, or ask
 * what device it is on.
 */
export function renderPage() {
  renderLangSwitch();
  renderHero();
  renderProfile();
  renderPractice();
  renderBench();
  renderStack();
  renderPath();
  renderContact();
}
