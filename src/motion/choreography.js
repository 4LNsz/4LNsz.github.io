import { reducedMotion } from "../core/env.js";

let watcher = null;

/**
 * Scroll reveals, and nothing else.
 *
 * This file used to build a pinned horizontal track, a progress rail, a
 * counter and a character-by-character headline. The sheet has none of
 * them: every section is a table or a figure that reads top to bottom,
 * so all that is left is rows settling as they come into view.
 *
 * It was GSAP and ScrollTrigger until 2026-12-27. By then the library
 * was 45 of the page's 64 KB of script, gzipped, for this fade and the
 * turn of the theme icon. The browser does both by itself: an
 * IntersectionObserver says when, and the keyframes in base.css (`rise`)
 * say how, on the compositor.
 *
 * Two classes on a row. `in` is its resting state, and stays. `rise`
 * plays the settle on the way there. A row that is only given `in` is
 * simply shown.
 *
 * Reduced motion gets the finished page, not a slower version of the
 * animated one: base.css puts every row at rest when it is asked for.
 */
export function buildScroll() {
  // A rebuild, on every language switch, must not undo reveals that have
  // already played, or blank the row being read. Stopping the watcher
  // leaves every row as it is.
  const rebuild = watcher !== null;
  watcher?.disconnect();
  if (reducedMotion) return;

  // Rows that enter together settle together, in order: the observer
  // reports whatever crossed the line in the same frame. However many
  // arrive at once, the last one starts within 0.3s.
  //
  // The top margin reaches past any page, so "crossed the line" means
  // the row's top is above it, on screen or not. Without that a jump to
  // #contact would leave every row it flew over hidden.
  watcher = new IntersectionObserver(
    (entries) => {
      const rows = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      const step = Math.min(0.06, 0.3 / rows.length);
      rows.forEach((el, i) => {
        watcher.unobserve(el);
        el.style.animationDelay = `${(i * step).toFixed(3)}s`;
        el.classList.add("in", "rise");
      });
    },
    { rootMargin: "100000px 0px -10% 0px" }
  );

  // Rows the visitor has already passed are shown as they are, not
  // animated in after the fact. On the first build that is whatever lies
  // above the viewport: a link to #path, a reload half-way down. On a
  // rebuild it is everything above the reveal line, because a language
  // switch re-renders the lists and those rows are fresh copies of ones
  // already on screen. A row a reveal has reached keeps its place.
  const line = window.innerHeight * 0.9;
  const pending = [];
  for (const el of document.querySelectorAll(".rv")) {
    if (el.classList.contains("in")) continue;
    const r = el.getBoundingClientRect();
    pending.push([el, rebuild ? r.top < line : r.bottom < 0]);
  }
  for (const [el, passed] of pending) {
    if (passed) el.classList.add("in");
    else watcher.observe(el);
  }
}
