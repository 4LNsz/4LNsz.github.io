/** One row per size measured. motion/bench.worker.js picks the sizes. */
export const BENCH_ROWS = 8;

/* The two searches are told apart by form: a thin line with hollow nodes
   and a heavier one with solid ones. The same samples head the columns,
   which makes the table the figure's key. */
const KEY = {
  all: `<svg class="bn__key" viewBox="0 0 34 12" aria-hidden="true"><path class="all" d="M1 6h32"/><circle class="all" cx="17" cy="6" r="4"/></svg>`,
  grid: `<svg class="bn__key" viewBox="0 0 34 12" aria-hidden="true"><path class="grid" d="M1 6h32"/><circle class="grid" cx="17" cy="6" r="4"/></svg>`,
};

/**
 * Bancada — the claim in Atuação, put to the test on the spot.
 *
 * The first dial shows a simulation that is cheap to run. This shows why
 * it is: the search it depends on, timed against the obvious way of doing
 * it, on whatever the visitor is holding. Nothing here is a figure
 * someone typed. Until motion/bench.js has measured one, the cells are
 * empty, and they are all there from the start so nothing moves when the
 * numbers come in.
 */
export function renderBench() {
  const row = `<tr><th scope="row">&ndash;</th><td>&ndash;</td><td>&ndash;</td></tr>`;
  document.getElementById("bench-body").innerHTML = `
    <p class="bn__say" data-i18n="bench.say"></p>
    <div class="bn__well">
      <figure class="bn__fig" id="bench-fig"></figure>
      <table class="bn__tab" id="bench-tab">
        <thead><tr>
          <th scope="col" data-i18n="bench.sessions"></th>
          <th scope="col">${KEY.all}<span data-i18n="bench.all"></span></th>
          <th scope="col">${KEY.grid}<span data-i18n="bench.grid"></span></th>
        </tr></thead>
        <tbody>${row.repeat(BENCH_ROWS)}</tbody>
      </table>
    </div>
    <div class="bn__end">
      <p class="bn__out" id="bench-out" role="status"></p>
      <button class="cv-act cv-act--pri" type="button" id="bench-run" data-i18n="bench.run"></button>
    </div>`;
}
