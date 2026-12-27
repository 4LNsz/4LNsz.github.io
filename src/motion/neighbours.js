/**
 * Which sessions are near which.
 *
 * The one question the simulation keeps asking, answered two ways. The
 * dial (motion/field.js) uses the grid, at every frame. The bench
 * (motion/bench.worker.js) times one against the other, so the search it
 * reports on is the search the page runs, not a copy written to win.
 *
 * Both take points as `{ x, y }` inside a square of `side`, and call
 * `visit(a, b)` once for each pair no further apart than `reach`.
 */

export const BUDGET_MS = 1000 / 60; // one frame at 60Hz

/* One session per ~450px² of the disc. Fixing the count instead let a
   large dial look sparse and a phone-sized one look packed. */
export const AREA_PER_AGENT = 450;

/**
 * Link radius as a multiple of the mean spacing at rest, so each session
 * has a handful of neighbours whatever the dial measures.
 */
export const LINK_SPACING_FACTOR = 1.3;

/** mulberry32: small, fast, and good enough to place dots. */
export function prng(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** Everyone against everyone: n(n − 1) / 2 comparisons. */
export function everyPair(points, reach, visit) {
  const max = reach * reach;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    for (let j = i + 1; j < points.length; j++) {
      const b = points[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      if (dx * dx + dy * dy <= max) visit(a, b);
    }
  }
}

/** The points in cells as wide as the reach, so whoever is in reach of a
 *  point is in its own cell or one of the eight around it. */
function bucket(points, reach, side) {
  const cols = Math.max(1, Math.ceil(side / reach));
  const cells = new Array(cols * cols);
  for (const p of points) {
    const cx = Math.min(cols - 1, Math.max(0, (p.x / reach) | 0));
    const cy = Math.min(cols - 1, Math.max(0, (p.y / reach) | 0));
    (cells[cy * cols + cx] ??= []).push(p);
  }
  return { cols, cells };
}

/** Only the cells next door. The cost follows the number of points
 *  instead of its square. */
export function gridPairs(points, reach, side, visit) {
  const { cols, cells } = bucket(points, reach, side);
  const max = reach * reach;

  for (let cy = 0; cy < cols; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      const here = cells[cy * cols + cx];
      if (!here) continue;
      // Only forward neighbours, so each pair is visited once.
      for (let oy = 0; oy <= 1; oy++) {
        for (let ox = oy === 0 ? 0 : -1; ox <= 1; ox++) {
          const nx = cx + ox, ny = cy + oy;
          if (nx < 0 || nx >= cols || ny >= cols) continue;
          const there = cells[ny * cols + nx];
          if (!there) continue;
          const same = ox === 0 && oy === 0;
          for (let i = 0; i < here.length; i++) {
            const a = here[i];
            for (let j = same ? i + 1 : 0; j < there.length; j++) {
              const b = there[j];
              const dx = a.x - b.x, dy = a.y - b.y;
              if (dx * dx + dy * dy <= max) visit(a, b);
            }
          }
        }
      }
    }
  }
}

/** How many comparisons gridPairs() makes, counted apart from it so that
 *  counting costs the timed run nothing. */
export function gridComparisons(points, reach, side) {
  const { cols, cells } = bucket(points, reach, side);
  const size = (cx, cy) => (cx < 0 || cx >= cols || cy >= cols ? 0 : cells[cy * cols + cx]?.length ?? 0);
  let total = 0;
  for (let cy = 0; cy < cols; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      const n = size(cx, cy);
      total += (n * (n - 1)) / 2 + n * (size(cx + 1, cy) + size(cx - 1, cy + 1) + size(cx, cy + 1) + size(cx + 1, cy + 1));
    }
  }
  return total;
}
