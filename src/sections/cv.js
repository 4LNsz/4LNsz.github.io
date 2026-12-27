import { SITE } from "../config.js";
import { lang } from "../core/i18n.js";

/** The CV for the language the page is in, falling back to the first. */
export function cvHref() {
  const active = lang().toUpperCase();
  const c = SITE.cv.find((x) => x.code === active) ?? SITE.cv[0];
  // Built from BASE_URL: a root-relative path breaks on a project-page
  // deploy, where the site is served from /<repo>/.
  return `${import.meta.env.BASE_URL}${c.file}`;
}
