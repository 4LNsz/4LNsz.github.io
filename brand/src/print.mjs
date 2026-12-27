/* Prints an HTML string to a PDF, or shoots it as a PNG, with whatever
 * Chrome is installed.
 *
 * Used by cv/build.mjs, brand/src/export.mjs and brand/src/guide.mjs. It needs no package: it
 * runs the browser's own headless print, so text stays text, drawings
 * stay vectors and the fonts are embedded. Set CHROME_PATH if the
 * browser is not in one of the places below.
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const env = process.env;
const PLACES = [
  env.CHROME_PATH,
  ...[env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [
    join(d, "Google/Chrome/Application/chrome.exe"),
    join(d, "Microsoft/Edge/Application/msedge.exe"),
  ]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/opt/pw-browsers/chromium",
];

const MODULES = new URL("../../node_modules/@fontsource/", import.meta.url).href;
const face = (family, pkg, weight) =>
  `@font-face { font-family: "${family}"; font-weight: ${weight}; src: url("${MODULES}${pkg}/files/${pkg}-latin-${weight}-normal.woff2") format("woff2"); }`;

/** The site's five font files, for the head of a page to be printed. */
export const FONTS = [
  face("Sofia Sans Condensed", "sofia-sans-condensed", 500),
  face("Sofia Sans Condensed", "sofia-sans-condensed", 600),
  face("Sofia Sans Condensed", "sofia-sans-condensed", 700),
  face("Sofia Sans Extra Condensed", "sofia-sans-extra-condensed", 800),
  face("STIX Two Text", "stix-two-text", 400),
  `:root { --f-display: "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif; --f-label: "Sofia Sans Condensed", "Arial Narrow", sans-serif; --f-text: "STIX Two Text", Georgia, serif; }`,
].join("\n");

const TOKENS = readFileSync(new URL("../../src/styles/tokens.css", import.meta.url), "utf8");
/** A primitive's value from the site's tokens, by name: tone("brass"). */
export function tone(name) {
  const hit = TOKENS.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`));
  if (!hit) throw new Error(`No --${name} in tokens.css`);
  return hit[1];
}

/** Runs the browser on one page and hands back the file it wrote. */
function run(html, name, args, out) {
  if (!existsSync(new URL("sofia-sans-condensed", MODULES))) throw new Error("Fonts missing: run npm ci first.");
  const chrome = PLACES.find((p) => p && existsSync(p));
  if (!chrome) throw new Error("No Chrome or Edge found. Set CHROME_PATH to its executable.");

  const dir = mkdtempSync(join(tmpdir(), "print-"));
  try {
    const page = join(dir, "page.html");
    const made = join(dir, name);
    writeFileSync(page, html);
    // A root shell, which is what a container is, refuses to sandbox.
    const root = process.getuid?.() === 0 ? ["--no-sandbox"] : [];
    const quiet = ["--headless", "--disable-gpu", "--no-first-run", "--disable-background-networking", "--disable-component-update"];
    const did = spawnSync(chrome, [...root, ...quiet, `--user-data-dir=${join(dir, "profile")}`, "--allow-file-access-from-files", "--virtual-time-budget=4000", ...args(made), pathToFileURL(page).href], { encoding: "utf8", timeout: 60000 });
    if (!existsSync(made)) throw new Error(`The browser wrote nothing.\n${did.stderr ?? did.error}`);
    // Copied only once it exists: a failed run leaves the old file.
    copyFileSync(made, out);
    console.log(`wrote ${out} (${Math.ceil(statSync(out).size / 1024)} KB)`);
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

/** To a PDF. The page's size comes from its own `@page` rule. */
export const printPdf = (html, out) => run(html, "out.pdf", (made) => ["--no-pdf-header-footer", `--print-to-pdf=${made}`], out);

/** To a PNG of `w` by `h`, on no ground: what the page leaves unpainted is transparent. */
export const shootPng = (html, out, w, h) => run(html, "out.png", (made) => ["--hide-scrollbars", "--force-device-scale-factor=1", "--default-background-color=00000000", `--window-size=${w},${h}`, `--screenshot=${made}`], out);
