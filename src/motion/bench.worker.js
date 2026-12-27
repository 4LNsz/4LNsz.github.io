import { AREA_PER_AGENT, BUDGET_MS, LINK_SPACING_FACTOR, everyPair, gridComparisons, gridPairs, prng } from "./neighbours.js";
import { BENCH_ROWS } from "../sections/bench.js";

/**
 * The bench's measuring, in a thread of its own: a run that is meant to
 * outgrow a frame must not take the page's frames to do it, and nothing
 * the page does lands in the figures.
 *
 * The field grows with the sessions, so each keeps the same handful of
 * neighbours: the density of the dial at rest, at every size. What
 * changes is the count, and only that.
 *
 * How far to go depends on the machine. A first run says how long this
 * one takes to compare everyone with everyone, and the sizes are eight
 * even steps up to a little past the point where that costs a whole
 * frame. So the figure shows the crossing on a fast desktop and on an
 * old phone alike, and asks neither for more than it can give.
 */
const FIRST = 1000;
const PAST = 1.12;
const TRIES = 3;
const SEED = 40426;
const REACH = Math.sqrt(AREA_PER_AGENT) * LINK_SPACING_FACTOR;

/* A browser reports time in steps as coarse as a millisecond, and the
   grid answers in a fraction of one. So a search is run over and over
   until a batch has taken at least this long, and the time shared out.
   The figure is the cheapest of the batches. Nothing makes a search run
   faster than it can; whatever else the machine stopped to do only makes
   it slower. An interruption can outlast every batch of one size, so the
   sizes are gone through twice, and each keeps its better time. */
const BATCH_MS = 8;
const BATCHES = 3;
const PASSES = 2;
const AGAIN = 4;

function place(n) {
  const side = Math.sqrt(n * AREA_PER_AGENT);
  const rand = prng(SEED);
  return { side, points: Array.from({ length: n }, () => ({ x: rand() * side, y: rand() * side })) };
}

/** What one search costs, and how many pairs it found. */
function cost(search) {
  let pairs = 0;
  const visit = () => { pairs++; };
  let ms = Infinity;
  for (let b = 0; b < BATCHES; b++) {
    const t0 = performance.now();
    let runs = 0, spent = 0;
    do {
      pairs = 0;
      search(visit);
      runs++;
      spent = performance.now() - t0;
    } while (spent < BATCH_MS);
    ms = Math.min(ms, spent / runs);
  }
  return { ms, pairs };
}

const measure = (n) => {
  const { points, side } = place(n);
  const all = cost((visit) => everyPair(points, REACH, visit));
  const grid = cost((visit) => gridPairs(points, REACH, side, visit));
  // Two answers to one question. If they ever differ the figure is worth
  // nothing, and it is better not drawn.
  if (all.pairs !== grid.pairs) throw new Error(`The searches disagree at ${n}: ${all.pairs} and ${grid.pairs}`);
  return { n, all: all.ms, grid: grid.ms, pairs: grid.pairs, allTests: (n * (n - 1)) / 2, gridTests: gridComparisons(points, REACH, side) };
};

/** The eight sizes for a machine that compares `n` with `n` in `ms`. */
function sizesFrom({ n, all }) {
  const crossing = n * Math.sqrt(BUDGET_MS / all);
  const step = Math.max(100, Math.ceil((crossing * PAST) / BENCH_ROWS / 100) * 100);
  return Array.from({ length: BENCH_ROWS }, (_, i) => step * (i + 1));
}

/** Both passes over one set of sizes, telling the page as it goes. */
function run(sizes) {
  const best = [];
  const time = (n, i) => {
    const row = measure(n);
    const was = best[i] ?? row;
    best[i] = { ...row, all: Math.min(row.all, was.all), grid: Math.min(row.grid, was.grid) };
    postMessage({ at: i, row: best[i] });
  };

  postMessage({ sizes });
  for (let pass = 0; pass < PASSES; pass++) sizes.forEach(time);

  // More sessions are more work, in both searches. A size that came out
  // dearer than the one after it was interrupted, not slower, and it
  // alone is measured again.
  const off = (i) => i + 1 < best.length && (best[i].all > best[i + 1].all || best[i].grid > best[i + 1].grid);
  for (let more = 0; more < AGAIN && best.some((_, i) => off(i)); more++) sizes.forEach((n, i) => off(i) && time(n, i));
  return best.at(-1);
}

// The first runs of any code are slow, before the engine has compiled it,
// so the size that sets the scale is measured twice and read once.
measure(FIRST);
let last = measure(FIRST);

// A machine that was busy just then looks slower than it is, and the
// sizes stop short of a frame. The largest one has now said how fast it
// really is, so they are chosen again from that.
for (let tries = 0; tries < TRIES; tries++) {
  last = run(sizesFrom(last));
  if (last.all >= BUDGET_MS) break;
}
postMessage({ done: true });
