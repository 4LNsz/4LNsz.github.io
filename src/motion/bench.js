import { meta, t } from "../core/i18n.js";
import { drawingIn, plateLabel, svgEl } from "../core/svg.js";
import { BUDGET_MS } from "./neighbours.js";

/**
 * Runs the bench and draws what it finds.
 *
 * The timing is done by bench.worker.js, in a thread of its own. This
 * file starts it, the first time the figure is on screen and again
 * whenever the button is pressed, and draws each size as it arrives.
 *
 * Ruby is what it is everywhere on the page: the point being measured
 * now. When the run ends, nothing in the figure is ruby.
 */
export function initBench() {
  const section = document.getElementById("bench");
  if (!section || !window.Worker) return section?.remove();

  let sizes = []; // every size this run will measure
  let rows = [];  // the ones it has; a second pass may better them
  let at = -1;    // the one being measured
  let worker = null;
  let on = -1;    // the row under the pointer

  const el = (id) => document.getElementById(id);

  /* ── the run ────────────────────────────────────────────── */
  function run() {
    if (worker) return;
    sizes = [];
    rows = [];
    on = -1;
    worker = new Worker(new URL("./bench.worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => {
      if (data.sizes) {
        // Sent again when the first choice fell short: a fresh start.
        sizes = data.sizes;
        rows = [];
      } else if (data.done) stop();
      else rows[(at = data.at)] = data.row;
      paint();
    };
    // Nothing measured is nothing to show: the figure leaves the page
    // rather than stand there empty.
    worker.onerror = () => {
      stop();
      if (!rows.length) section.hidden = true;
      else paint();
    };
    paint();
  }

  function stop() {
    worker?.terminate();
    worker = null;
  }

  /* ── the words and the table ────────────────────────────── */
  function paint() {
    const { locale } = meta();
    const whole = new Intl.NumberFormat(locale);
    const ms = (v) => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);

    [...el("bench-tab").tBodies[0].rows].forEach((tr, i) => {
      const r = rows[i];
      const cells = [sizes[i] ? whole.format(sizes[i]) : "–", r ? ms(r.all) : "–", r ? ms(r.grid) : "–"];
      cells.forEach((text, k) => (tr.cells[k].textContent = text));
      tr.classList.toggle("now", Boolean(worker) && i === at);
      tr.classList.toggle("on", i === on);
    });

    const button = el("bench-run");
    button.disabled = Boolean(worker);
    button.dataset.i18n = worker ? "bench.running" : rows.length ? "bench.again" : "bench.run";
    button.textContent = t(button.dataset.i18n);

    const last = rows.at(-1);
    el("bench-out").textContent =
      last && !worker
        ? t("bench.result", { n: whole.format(last.n), allTests: whole.format(last.allTests), gridTests: whole.format(last.gridTests), pairs: whole.format(last.pairs), all: ms(last.all), grid: ms(last.grid) })
        : "";

    draw();
  }

  /* ── the figure ─────────────────────────────────────────── */
  let marker = null;
  let xAt = () => 0;

  /**
   * Laid out for the width it is given, like the career diagram, so its
   * lettering stays the size it was set at.
   */
  function draw() {
    const host = el("bench-fig");
    const W = Math.max(260, Math.round(host.clientWidth));
    const narrow = W < 560;
    const H = Math.max(280, Math.round(host.clientHeight));
    const L = 40, R = W - (narrow ? 16 : 26), T = 26, B = H - 40;

    const nf = new Intl.NumberFormat(meta().locale, { maximumFractionDigits: 1 });
    const top = Math.max(20, ...rows.map((r) => r.all * 1.1));
    const right = sizes.at(-1) ?? 1;
    const x = (xAt = (n) => L + (n / right) * (R - L));
    const y = (v) => B - (v / top) * (B - T);

    const svg = drawingIn(host, t("bench.fig"));
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    // the scale, in milliseconds up and in sessions across
    const step = top > 40 ? 20 : top > 24 ? 10 : 5;
    for (let v = 0; v <= top; v += step) {
      svgEl(svg, "line", { class: v ? "r2" : "ax", x1: L, x2: R, y1: y(v), y2: y(v) });
      svgEl(svg, "text", { x: L - 10, y: y(v) + 5, "text-anchor": "end" }, nf.format(v));
    }
    svgEl(svg, "text", { x: L - 10, y: T - 13, "text-anchor": "end" }, "ms");
    sizes.forEach((n, i) => {
      svgEl(svg, "line", { class: "ax", x1: x(n), x2: x(n), y1: B, y2: B + 6 });
      if (!narrow || i % 2) svgEl(svg, "text", { x: x(n), y: B + 24, "text-anchor": i === sizes.length - 1 ? "end" : "middle", ...(i === sizes.length - 1 && { x: R + (narrow ? 8 : 16) }) }, nf.format(n));
    });

    marker = svgEl(svg, "line", { class: "at", y1: T, y2: B, visibility: "hidden" });

    // the frame: what either answer has to fit inside
    svgEl(svg, "line", { class: "frame", x1: L, x2: R, y1: y(BUDGET_MS), y2: y(BUDGET_MS) });
    plateLabel(svg, "note", { x: L + 5, y: y(BUDGET_MS) + 5 }, t("bench.frame", { ms: nf.format(BUDGET_MS) }).toUpperCase());

    // From nothing: no sessions cost no time, in both.
    const line = (key) => `M${x(0)} ${y(0)}` + rows.map((r) => `L${x(r.n)} ${y(r[key])}`).join("");
    for (const key of ["all", "grid"]) svgEl(svg, "path", { class: key, d: line(key) });
    rows.forEach((r, i) => {
      const now = worker && i === at ? " now" : "";
      for (const key of ["all", "grid"]) svgEl(svg, "circle", { class: key + now, cx: x(r.n), cy: y(r[key]), r: 4.5 });
    });

    // Each line is named over its end, clear of it whatever its slope.
    const last = rows.at(-1);
    if (last && !worker && !narrow) {
      plateLabel(svg, "name", { x: x(last.n) + 5, y: y(last.all) - 14, "text-anchor": "end" }, t("bench.all").toUpperCase());
      plateLabel(svg, "name", { x: x(last.n) + 5, y: y(last.grid) - 14, "text-anchor": "end" }, t("bench.grid").toUpperCase());
    }
    point();
  }

  /* ── the figure and the table read each other ───────────── */
  function point(next = on) {
    if (next !== on) {
      on = next;
      [...el("bench-tab").tBodies[0].rows].forEach((tr, i) => tr.classList.toggle("on", i === on));
    }
    const r = rows[on];
    marker?.setAttribute("visibility", r ? "visible" : "hidden");
    if (r) for (const k of ["x1", "x2"]) marker.setAttribute(k, xAt(r.n));
  }

  section.addEventListener("pointermove", (e) => {
    const tr = e.target.closest?.("#bench-tab tbody tr");
    if (tr) return point(rows[tr.sectionRowIndex] ? tr.sectionRowIndex : -1);
    const svg = e.target.closest?.("#bench-fig svg");
    if (!svg || !rows.length) return point(-1);
    const px = e.clientX - svg.getBoundingClientRect().left;
    let best = 0;
    rows.forEach((r, i) => { if (Math.abs(xAt(r.n) - px) < Math.abs(xAt(rows[best].n) - px)) best = i; });
    point(best);
  });
  section.addEventListener("pointerleave", () => point(-1));
  section.addEventListener("click", (e) => { if (e.target.closest("#bench-run")) run(); });

  draw();

  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    seen.disconnect();
    run();
  }, { threshold: 0.4 });
  seen.observe(section.querySelector(".bn__well"));

  /** After a language switch, a new width, or the fonts landing. */
  return { layout: paint };
}
