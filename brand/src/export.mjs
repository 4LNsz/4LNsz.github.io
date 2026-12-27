/* Writes the marks as vector PDF, and the PNGs of the seal and the icon.
 *
 *   node brand/src/export.mjs    (after build.mjs; it needs Chrome or Edge)
 *
 * It reads the SVG files and draws nothing of its own. A PDF is what a
 * printer, an embroiderer or an office suite asks for when it will not
 * take an SVG; each one is the drawing at 100mm high on no ground, still
 * vector, with nothing to install. The page is 5mm larger on every side:
 * the browser rounds a page size down, and a page cut to the drawing
 * lost a fifth of a millimetre off the mark's feet.
 *
 * The other files in png/ are captures of the same vectors, made before
 * this script existed. They are right as they are.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { printPdf, shootPng, tone } from "./print.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TONES = { "on-dark": tone("brass"), "on-light": tone("brass-deep") };
const read = (name) => readFileSync(join(OUT, `${name}.svg`), "utf8").replace(/<!--[\s\S]*?-->/g, "");
const box = (svg) => svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);

const page = (svg, color, w, h, unit, pad = 0) => `<!doctype html><meta charset="utf-8"><title>4LNsz</title><style>
@page { size: ${w + pad * 2}${unit} ${h + pad * 2}${unit}; margin: 0; }
* { margin: 0; padding: 0; }
html, body { overflow: hidden; }
svg { position: absolute; left: ${pad}${unit}; top: ${pad}${unit}; width: ${w}${unit}; height: ${h}${unit}; color: ${color}; }
</style>${svg}`;

/** [file it is saved as, SVG it is read from, colour of the drawing] */
const jobs = [];
for (const [ground, color] of Object.entries(TONES)) {
  for (const mark of ["a-quatro", "as", "seal"]) jobs.push([`${mark}-${ground}`, mark, color]);
  for (const lockup of ["wordmark", "name"]) jobs.push([`${lockup}-${ground}`, `${lockup}-${ground}`, color]);
}
for (const plate of ["icon", "avatar"]) jobs.push([plate, plate, "#000"]);

mkdirSync(join(OUT, "pdf"), { recursive: true });
for (const [file, from, color] of jobs) {
  const svg = read(from), [w, h] = box(svg);
  printPdf(page(svg, color, Math.round((w / h) * 10000) / 100, 100, "mm", 5), join(OUT, "pdf", `${file}.pdf`));
}

for (const [ground, color] of Object.entries(TONES)) shootPng(page(read("seal"), color, 800, 800, "px"), join(OUT, "png", `seal-${ground}.png`), 800, 800);
shootPng(page(read("icon"), "#000", 512, 512, "px"), join(OUT, "png", "icon.png"), 512, 512);
