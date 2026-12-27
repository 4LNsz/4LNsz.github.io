# 4LNsz Portfolio

Single-page personal portfolio. Vanilla JS + Vite, no framework. Deployed
as a static build to GitHub Pages.

Three documents sit beside this one. `PRODUCT.md` is who the page is for
and what may be said on it. `DESIGN.md` is the visual system, recorded
from the built page. `.impeccable/surfaces/index-html.md` is the
direction this page was built to. This file is how the code is put
together and the mistakes not to repeat.

## Commands

| | |
|---|---|
| `npm run dev` | dev server on :4000 with HMR |
| `npm run build` | production build to `dist/` |
| `npm run preview` | serve the built output on :4001 |

There are no tests and no linter. Verify changes by running `npm run build`
and checking the dev server visually.

**npm, not pnpm.** `package-lock.json` is the lockfile the Pages workflow
installs from with `npm ci`. A `pnpm-lock.yaml` and `pnpm-workspace.yaml`
used to sit alongside it, so the versions resolved locally and the ones
CI built with could drift apart without anyone noticing. Do not
reintroduce a second lockfile.

**Actions track their current major, and `.nvmrc` tracks the Node you
develop on.** The workflow pins `checkout@v7`, `setup-node@v7`,
`configure-pages@v6`, `upload-pages-artifact@v5` and `deploy-pages@v5`.
Older majors ran on Node 20, which the runners now force onto Node 24
with a deprecation warning on every build; `upload-pages-artifact@v5` is
the one that carries `upload-artifact@v7` and clears that warning at the
source. `.nvmrc` moved 20 → 24 in the same pass, because Node 20 is past
end of life and CI building on a different major from the one Alan runs
locally is the same silent-drift trap the second lockfile was.

Two build-time environment variables, both set by the Pages workflow from
`actions/configure-pages` outputs, both with local fallbacks:

- `BASE_PATH` → Vite `base`. `/` for a user page, `/<repo>/` otherwise.
- `SITE_URL` → substituted into the `__SITE_URL__` token in `index.html`
  for `canonical`, `og:url` and `og:image`. Those are fetched by crawlers
  with no page context, so they cannot be relative.

## Architecture

```
index.html              the template: markup and the mark's two drawings
                        inline, no words
404.html                the template GitHub Pages serves for a missing address
build/pages.mjs         writes the words into both, per language, and the
                        sitemap; see "The words are in the HTML"
vite.config.js          base path, SITE_URL tokens, icon versions
public/                 favicon.svg, og.png, apple-touch-icon.png, CVs
brand/                  the mark as files, for use outside this page;
                        README.md is the usage sheet
  social/               profile covers and link cards, as PNG
  png/                  the marks and lockups as transparent PNG
  pdf/                  the same as vector PDF, for a printer
  guia-da-marca.pdf     the brand on ten pages, in Portuguese, for Alan
  src/build.mjs         writes every vector in brand/ from one geometry
  src/letters.mjs       outlines the lockups' lettering into letters.json
  src/export.mjs        writes pdf/, and the seal and the icon in png/
  src/guide.mjs         writes guia-da-marca.pdf
  src/print.mjs         HTML to PDF or PNG through the installed Chrome
  src/*.html            the pages the rasters are captured from
cv/
  content.mjs           the CV's own sentences: his LinkedIn profile, verbatim
  build.mjs             writes public/cv-*.pdf from it and from the locales
src/
  head.js               inlined in every head: theme, language and entrance,
                        settled before the first paint
  main.js               boot: what only a browser can do
  prerender.js          the same renderers, run in Node by build/pages.mjs
  config.js             identity: contact channels, timezone, GitHub URL
  content/
    index.js            locale registry (import.meta.glob — automatic)
    locales/*.js        ALL user-facing prose
  core/
    i18n.js             t(), applyI18n(), setLang(), langUrl()
    langswitch.js       the language button and its list of addresses
    theme.js            dark/light, persisted to localStorage
    nav.js              mobile drawer, header scrim/auto-hide, active section
    anchors.js          anchor jump + the focus move that goes with it
    applink.js          desktop-app handoff with a web fallback
    svg.js              drawing helpers the figures share
    env.js              the reduced-motion flag
  sections/*.js         render functions — build DOM, emit data-i18n keys
    index.js            all of them, in order
  motion/
    choreography.js     scroll reveals
    field.js            the hero simulation and its three instruments
    neighbours.js       the neighbour search, both ways of doing it
    bench.js            runs the bench and draws it
    bench.worker.js     the bench's timing, off the main thread
  styles/
    main.css            @import manifest
    fonts.css           the five font files, served from this site
    tokens.css          ALL colour and theme definitions
    *.css               one file per section
```

## The design system

The world is a movement's calibre sheet: what runs under the case-back,
regulated and measured. `DESIGN.md` describes it in full. What a change
to the code has to know:

`tokens.css` is two layers.

1. **Primitives** — two ramps (`--graphite-*`, the dark theme;
   `--rhodium-*`, the pale sheet, the light theme), one ink (`--steel`,
   the identity's second colour and the text of the light theme) and two
   accents with two tunings each (`--brass` / `--brass-deep`, `--ruby` /
   `--ruby-deep`). Neither ramp contains a neutral grey, pure black or
   pure white. The graphite is not grey: every step sits on the brass's
   own hue at a tenth of its chroma, so the ground is the accent's
   shadow.
2. **Semantics** — each theme maps **one** ramp onto roles: `--bg`,
   `--bg-sunken`, `--surface`, `--surface-2`, `--line`, `--line-strong`,
   `--fg`, `--fg-muted`, `--fg-subtle`, `--signal`, `--measure`.

`--signal` is brass: rules, numerals, the one action. `--measure` is
ruby, and it is only ever something being measured right now — the arc
on the dial, the tick in the readout, the head of the record.

Elevation, all within the active theme:

| | |
|---|---|
| `--bg` | the sheet: every section |
| `--bg-sunken` | a well below it: the dial, the tick record, the career diagram, `#contact` |
| `--surface` | raised one step: the secondary door |
| `--surface-2` | raised two steps: hover |

Three faces, three jobs: Sofia Sans Extra Condensed for titles, Sofia
Sans Condensed for labels, numerals and controls, STIX Two Text for
prose. There is no mono face, because nothing on the page is code.

**The fonts are served from this site.** `styles/fonts.css` declares
five woff2 files, Latin subset only, out of the `@fontsource` packages
in `package.json`; the page makes no request to any other host. It used
to link Google Fonts for nine files, of which it set five. Using a
weight means declaring it there first: an undeclared weight does not
fail, the browser fakes it from the nearest one. Do not reintroduce a
font link in `index.html`.

## Hard rules

**A theme never mixes ramps.** Dark mode is graphite from top to bottom;
light mode is rhodium from top to bottom. Alan's own words for it: no
light colours in dark mode. Sections separate by *elevation*, the table
above, never by inversion.

**The dark ground is graphite, and it is the Base's graphite.** Until
2026-10-12 it was blued steel. Alan changed it after seeing the Base
design system's preview (`F:/FiveM/projetos/base`, `turbo/apps/preview`),
where this same identity is brass on a graphite derived from the brass,
with steel as the second colour. The four ground tones here are that
system's four, value for value, so the two carry one identity: brass,
the graphite born from it, steel. Do not bring the blue back as a
ground. And do not put steel in the hairlines of the dark theme: thin
saturated blue lines on warm black were mocked up and read as neon on
black, which is the look this page was built to refuse. In the dark
theme steel does not appear at all; it is the ink of the light one.

**Never hardcode a colour outside `styles/tokens.css`.** Every component
reads `var(--fg)`, `var(--signal)`, etc. Adding a colour means adding a
token — a primitive if it is a new tone, a semantic if it is a new role.
The exceptions are things that cannot read a stylesheet, or whose
colours are not the page's: the icon SVGs in `public/` and `brand/`,
the pages in `brand/src/`, the flags in `src/core/flags.js`, and the
browser's own chrome colour, which `THEME.browserColor` in `config.js` and the
`theme-color` meta in `index.html` have to state as hex. Those two
repeat `--bg` of each theme; change them with it.

**Never dim text with `opacity`.** `opacity: 0.4` is a colour decision
written where the token file cannot see it: it can't be contrast-checked,
and it fades the element's borders and children along with its text. Use
`--fg-muted` / `--fg-subtle`. Opacity is for animation state only.

Every text tone clears WCAG AA against both `--bg` and `--bg-sunken` in
both themes; the lowest is 4.8:1. The table at the top of `tokens.css`
has the figures. Re-compute it if you touch a tone: `--brass-deep` and
`--rhodium-700` were both darkened once already to clear 4.5 on the
sunken ground. `--surface-2` is not on that table: it is the hover
ground. In dark every tone still clears 4.5 on it (lowest 4.7, the
ruby); in light `--fg-subtle`, `--signal` and `--measure` fall to
4.3–4.4 there. Nothing sets any of them on it today; keep it that way.

**Ruby is never decoration.** If something is ruby, it is a live
measurement. A ruby hover state, a ruby status dot, a ruby rule: all of
them spend the one colour whose meaning the page depends on.

**State is carried by form, never by hue alone.** A control that cannot
act goes dashed. Work is a solid run in the career diagram and study a
hollow one. This is what lets the mark, and the page, work in one ink.

**No animation library.** GSAP and ScrollTrigger were 45 of the page's
64 KB of script, gzipped, for one fade on scroll and the half-turn of
the theme icon. They came out on 2026-12-27, with Alan's go-ahead, and
the page looks and behaves the same: an IntersectionObserver says when a
row is reached, two classes and the keyframes in base.css do the rest. On
a performance engineer's page that weight was an argument against him.
CSS moves things here, and the observer is the only script it needs.

**Never write a fact Alan did not supply.** Every claim in
`content/locales/*.js` — a technology, a job title, a date, a
capability, a sentence in his voice — must trace to the LinkedIn CV
(its text is kept in `cv/content.mjs`), to github.com/4LNsz, or to something Alan stated directly. The locale
files carry `[CV]` / `[GH]` / `[AL]` markers saying which. A fourth
marker, `[SIM]`, is for captions that describe what `motion/field.js`
does: they are about the page, not about him, and they have to change
when that code does. Do not add something because it sounds plausible,
because the CV implies it, or because a row looks short without it.

This has gone wrong three times: a first-person manifesto signed with
his name, a hero bio written for him, and a stack listing Redis,
Docker, Linux, CI/CD, Turborepo, pnpm, Vite and REST — none of which
appeared in either source. Three of those are on the page now, on other
grounds: on 2026-12-27 Alan asked for the tools of his current work to be
added, and what his code leans on was counted before anything went in.
What it barely uses stayed out, and so did what he has not said he would
answer for (the note above `stack` in `pt.js` names both). Being used once
in a repository is not a skill. A portfolio is evidence someone is asked about
in an interview; an invented line is a question they cannot answer.
If a fact is missing, ask for it or leave the space out.

**No availability badge.** "Disponível para projetos", a small line
with a dot under the name, came over from the page before this one
with no source behind it. Alan had it removed on 2026-10-12, in his
words because it looks like something an AI wrote. It is the stock
line of a generated portfolio, and it spoke to one of the two
audiences only. The two doors on the first screen already say how to
reach him. Do not bring back a status pill, an "open to work" line or
anything of that family.

**No process or pricing section.** A "Como trabalho" section (the steps
of a project, then the ways to hire: fixed project, monthly, one-off)
was built on 2026-10-16 from two of Alan's references and removed the
same day. Both references were companies, a studio and an AI firm, and
on a person's page that section is an agency's menu: claims any studio
writes the same way, aimed at one of the two audiences only. It is also
the same call Alan made about "Disponível para mudança": a subject for
the conversation, not for the showcase. What a person's page can add
instead is work that can be looked at, such as a documented public
repository.

**A field with no data stays empty.** The sheet has tables, and tables
tempt a row to be filled. A path row with no `note` renders an empty
cell. Nothing is written to balance it.

**Never put user-facing text in HTML or JS.** It goes in
`content/locales/*.js` and reaches the DOM through a `data-i18n`
attribute (or `data-i18n-attr="attr:key"` for attributes like
`aria-label`). `applyI18n()` only sets `textContent`; it never rebuilds
the DOM, which is what keeps a settled row settled. Identity
data that isn't prose — contact channels, handles, URLs — lives in
`config.js`. The exceptions are proper nouns that are the same in every
language: "Alan Sena", "CV", "GitHub", "PDF".

**The words are in the HTML.** The page used to be an empty shell that
the bundle filled in, with a small static card for when it never came.
Since 2026-12-27 `build/pages.mjs` runs the page's own renderers in Node
and serves the result: `/` in Portuguese, `/en/` in English, each with
its title, description and `hreflang` links, plus a sitemap. Search
engines, link previews and the tools that read a page without running it
get every word, and the first screen's text paints before any script.
`npm run dev` fills the pages the same way. What follows from it:

- A renderer in `sections/` runs in Node too. It may not measure, ask for
  `window`, or know the device; that goes in `main.js`, after the words
  (`fitHint()`, `drawGraph()`, the instruments).
- `main.js` does not render on arrival. It only writes the page again when
  the visitor's language is not the page's (`data-lang` against
  `data-page`), and on a switch.
- With no script the page is whole except for what a script brings to
  life. The list of what is left out is at the foot of `base.css`; an
  instrument added to the page has to be added there.

**No kicker above a heading, and no number beside one.** A section
opens on its name alone, and so does a cell: "Canal principal" sat over
"Discord" once and now sits under it, as a sentence. A number in a
bubble is a reference into a figure, so it appears only where there is
one to follow it into: the callouts on the dial at the widths where the
leader lines are drawn, the plates in the Stack drawing. Atuação was
numbered with no figure to point into; so were the phone Stack, where
the drawing is hidden, and the callouts under 1100px, where the leaders
are. All three lost their numbers.

**A brass field is Discord, and only Discord.** `--signal` as a *fill*
is the project door on the first screen and the featured cell in
Contato, which are the same channel twice. Anything else that needs to
be the first of a pair is filled with ink (`--fg`): `+ Carga`,
`Visualizar`, the skip link. Brass as a rule, a numeral or text is
unrestricted, and so is `::selection`: that field is the reader's own
mark on the sheet, not a control.

**No source links on the rows.** Stack and Trajetória rows carried a
"Fonte: CV / GitHub" link each until 2026-12-27. The CV is now printed
from these same rows, so it proved nothing, and the GitHub one opened a
profile that lists the same names as badges. Proof on this page is
something that can be run or opened: the dial, the bench, and a public
repository when Alan has chosen one.

**A drawing's dimensions are data or they are equal.** The plates in the
Stack drawing are as wide as their rows are long. They used to follow a
fixed sequence chosen to look varied, which made the figure say
something about the groups that nothing in the data said.

**A label never sits on the thing it labels.** The record names its two
traces in a gutter beside the plot. In the career diagram a label
inside the plot stands on a plate of the ground colour, and under 720px
the notes leave the plot for a key beneath it.

**No gears.** The world is a calibre *sheet*: tables, callouts, a
graduated ring, a dotted record. The moment it draws a cog or a
tourbillon it is an advertisement for a watch. Nothing on the page is a
picture of a movement.

**There is no preloader and no smooth-scroll library.** The page used to
open on a full-screen curtain counting 000→100 over a fixed tween — a
progress bar measuring nothing, in front of a page already painted
behind it. Lenis lerped every wheel event at 0.085, so the page kept
coasting after the gesture stopped. Both are gone at Alan's request.
Do not reintroduce either.

**Nothing may move an interactive element out from under the pointer.**
Hover feedback is background, border and colour. No element translates,
scales or tilts on hover.

**Nothing 8-bit.** No pixel lettering, no pixel marks, no retro-game
register. Alan ruled it out.

## The mark

Two names for one person, so two marks. `brand/` holds them as files,
and `brand/README.md` is the usage sheet: which file goes where, the
minimum sizes, the clear space.

- **A-quatro** (`brand/a-quatro.svg`) — the isotype. An A whose right
  leg stands upright, which is what makes it a 4 as well. Under 24px use
  the heavier cut (`a-quatro-small.svg`). It goes with the handle.
- **AS** (`brand/as.svg`) — the rubric, Alan's initials. The A-quatro
  and an S whose open side takes the 4's bar. It goes with the name.

They are never set side by side. A page may carry one at its head and
the other at its foot, as this one does.

Do not redraw either from memory, and do not edit the files: every
vector in `brand/`, and `public/favicon.svg`, is written by
`node brand/src/build.mjs` from one description of the geometry. The
page carries both drawings inline, because their colour is a theme token
and an `<img>` cannot inherit one: the A-quatro in the header and the AS
in the footer. The script prints both; paste them into `index.html`, and
the A-quatro into `brand/src/og.html`, if the drawing changes.

**The letters beside the mark are Sofia Sans Condensed, and they are
the ones Alan chose.** In the header the A-quatro stands where the 4 is
and `LNsz` follows as type (the link has `aria-label="4LNsz"`, since the
4 is not a character there); the name lockup is the AS and "Alan Sena"
in the same face. In `brand/` the two lockups are files, `wordmark*.svg`
and `name*.svg`, and there the letters are the font's own outlines:
`brand/src/letters.mjs` lays the words out as the header's CSS does,
checks itself against the browser's layout, and writes
`brand/src/letters.json` for `build.mjs` to read. Change the lettering
in `header.css` and it has to be run again.

A version with letters redrawn in the mark's own geometry was built
once, put in the header and taken out again the same day: it was a
different logo from the one he approved, and nobody had shown it to
him. He was then shown both and chose the type. Do not redraw them.

`sz` means nothing and is pure form; do not build a meaning into it.

The rasters are captures of pages, taken with a headless browser at the
size each page states in its own comment: `public/og.png` and
`public/apple-touch-icon.png` from `brand/src/og.html` and
`touch-icon.html`, `brand/sheet.png` from `brand/src/sheet.html`, and
`brand/avatar.png` from `brand/avatar.svg`. There is no build step for
them.

`brand/social/` is the same figure and the same three lines as the
social card, cut to the sizes other platforms ask for, all drawn by
`brand/src/social.html`. A cover (LinkedIn, X, Discord) carries no
mark, because the platform lays the profile picture, which is the mark,
over its lower left corner; a card stands alone and carries the
wordmark. They say what `og.html` says and nothing more: the name, the
title and the focus, from the CV. `brand/png/` is the vectors as
transparent PNG, for where an SVG is refused. If the drawing, an accent
or the graphite changes, all of these are re-captured with the rest.

## Privacy

Atuação (`practice`) describes **capability domains, not projects**.
The underlying work is under NDA. Do not add client names, server names,
repository names, or details specific enough to identify a system. If asked
to add a project, ask which one is public first.

FiveM may be named as one context. It is never the scope: Alan works in
it today, and the page presents a developer in general.

## Common tasks

**Add a language.** Copy `src/content/locales/pt.js` to `es.js`, translate,
set `__meta.order` and `__meta.region` (the country whose variant the
text is written in: `BR`, `US`). The registry globs the folder, the
switcher builds itself from `Object.keys(CONTENT)`, and the build writes
`/es/` and lists it in the sitemap. The CV needs its own pass: a text in
`cv/content.mjs` and an entry in `SITE.cv`. If the region has no
flag in `src/core/flags.js` yet, draw one there, at 30×21 and simple
enough for 20×14; without it the list shows that language with no flag.

The switcher is one button with the code in use, opening a list of
every language by code and own name (`core/langswitch.js`). Each entry
is a link to that language's address; a plain click changes the words in
place and the address with them. An address that names a language wins
over the browser's preference; the root goes by the saved choice, then
the browser, and English for someone who reads none of the languages. It was a row of codes, "PT / EN", which would not hold
five in the header. The flags are in the list only, never in the
header's button: they are the one place on the page a colour lives
outside `tokens.css`, other countries' colours, and Alan chose them
there and not in the bar (2026-10-17). They are drawn, not emoji, which
Windows prints as two letters. A sentence that carries a value is one string with
the value's place marked, `"Abrindo o {app}…"`, filled through `t(key,
vars)` or a `data-i18n-args` attribute: never two fragments glued round
the value, because word order and articles change between languages.

Every locale file is in the main bundle, about 3 KB gzipped each, so that
a switch needs no request. Past four or five it is worth loading the
others on demand; since the words are already in the HTML, that now
delays only the switch itself.

**Add a stack row or a practice row.** Add the object to *every* locale
file. The Stack drawing grows a plate per row, as wide as the row has
`items`. Say in a comment beside the row where the fact comes from.

**Add a path row.** One object in `path.rows` in *every* locale file,
with `when` (the words), `from` and `to` (`[year, month]`, the same
dates in a form the diagram can read) and `kind: "study"` if it is not
a job. Change `when` and `from` / `to` together. A job he still has takes
no `to`: the diagram runs it to the reader's own today, with a node where
it began and none where it has not ended. When it ends, give it one.
Jobs may overlap; each is entered from the last one that had finished.

**Add a profile block.** One object in `profile.blocks` in *every* locale
file, carrying either `items` (lines, for a fact that needs a clause) or
`chips` (fields, for facts that are two words each). This list reached
twenty items once and had to be cut back. If a fact already appears in
another section, it does not repeat here: "building since 2018" used to,
and it lives on the dashed run of the career diagram now.

**Add the portrait.** Put the photograph in `public/` and set
`SITE.photo = { file, width, height }` in `config.js`, with the file's
real pixel size. Perfil then sets it beside the text (above it on a
phone), 4:5, in one tone. It has to be a photograph of Alan, not an
image generated from one: on a page whose argument is that nothing on
it is invented, a generated face would be the one thing that is.

**Change the CV.** `node cv/build.mjs` writes both PDFs; it needs
`npm ci` and an installed Chrome or Edge. Roles, companies, dates, the
stack, the languages, the certificates and the contacts are read from
the locale files and `config.js`, so change them there and run it: the
page and the CV cannot disagree. A new job also needs its sentences in
`cv/content.mjs`, in both languages, and the script stops until they
exist. It carries the contacts the page carries and no others. Keep the
text extractable (one column, real type, labels tracked no wider than
they are): the first reader of a CV is often software.

**Add a contact channel.** One object in `SITE.channels` in `config.js`.
The table wraps and the last row stretches, so the count absorbs it with
no CSS change. Set `mono: true` for long, machine-ish values (an
address), and `external: false` for anything that must not open a tab
(`mailto:`). The featured channel's
`value` is set beside its name, and in the first screen's project door
after Alan's sentence: Discord's is `@4lnsz`, which he gave on
2026-10-16. While the desktop app is being asked to open, both say so
in place of their line of prose ("Abrindo o Discord…", the `app-wait`
spans, shown by `is-opening` from `core/applink.js`).

**Change an accent.** `--brass` / `--brass-deep` and `--ruby` /
`--ruby-deep` in the primitives block of `tokens.css`. The two tunings
of each are not interchangeable: the bright one carries small text on
graphite, the deep one on rhodium. Then re-compute the contrast table, and
update the hex values in the files that cannot read the tokens: the `C`
table in `brand/src/build.mjs` (then run it), and the hand-written
`brand/src/og.html`, `social.html` and `touch-icon.html` (then
re-capture them, and `brand/png/`). Then run `brand/src/export.mjs`,
`brand/src/guide.mjs` and `cv/build.mjs`, which read the tokens.

**Retune motion.** Durations and easings live in `motion/`.

## The hero simulation

`motion/field.js` runs a real simulation in the dial: each dot is a
session, and three instruments report what stepping them costs. The ring
is one lap per 16.7ms frame, with the tick as a ruby arc of it. The
record under the fold writes one dot per frame. The readout says the
same in numbers. Every figure is measured at runtime — sessions is the
array length, tick is `performance.now()` around step + draw. Nothing
there is a decorative number, and nothing may become one.

Constraints the file has to keep, because a slow hero on a performance
engineer's site argues against him:

- Neighbour search runs on a spatial grid, never all-pairs. It lives in
  `neighbours.js` because the bench times that very function; giving the
  dial a faster private copy would make the bench's caption false.
- Link radius derives from the resting density, not a fixed px value.
- The loop runs only while the dial or the record is on screen, and
  never in a hidden tab; the readout, the ring and the leader lines
  write 5×/s, not per frame; DPR is capped at 2. It used to watch the
  dial alone, and on a phone, where the record sits a screen and a half
  lower, the record stood still under a caption saying it moves.
- A resize that leaves the dial and the record their size does not
  re-seed. A phone's address bar resizes the window on the first scroll,
  and re-seeding there sent every session back to its start mid-scroll.
- `prefers-reduced-motion` measures one frame and never starts a loop.
- The run is seeded (`SEED`), so the same seed draws the same field.
- It is the same instrument on every device. Links used to be skipped on
  touch, which left a phone showing a caption about a neighbour search
  that was not running, beside a tick that cost nothing.
- Load is relative to the resting count: a step is two fifths of it, the
  ceiling four times it, never past 1600. Fixed numbers let one press
  more than double a phone-sized field.
- The field takes load on `click`, not `pointerdown`. On a phone the
  dial is as wide as the screen, and every scroll that began on it used
  to add load on the way past.
- A press never packs a patch of the field past twice the density the
  whole field has at its ceiling; the overflow lands anywhere. The
  ceiling caps the count, and cost follows density, not count: pressing
  one spot over and over used to pile the whole ceiling there and cost
  two and a half times what the same count cost from the button, past
  the whole frame on a slower machine.

The leader lines point at real things. Callout 1 ends on a session,
callout 2 on a link between two of them, callout 3 on the live end of
the ruby arc; each is re-aimed with the readout, and a session that
wanders out of reach of its callout is let go for the nearest one. A
leader that ended on empty field would be a caption about nothing.

A leader never runs through a numeral of the ring. It has to cross the
band they stand in, and where it crosses moves with the layout and with
the session it follows, so `layoutLeaders()` clips every line to the
sheet minus a box round each numeral: the line passes behind the
figure. Taking one line out of the title block was enough to put a
leader straight through the 12; do not solve that by nudging the
callouts.

On a phone `#hero-mini` repeats three figures of the readout straight
under the dial, because the readout itself is a screen and a half
further down. `paintPanel()` writes both from the same variables.

Three things in it are stated in words elsewhere and have to move
together:

- `TRACE_MAX_MS` is the top of the record's scale. `hero.strip.scale` in
  the locale files says how many times the frame budget sits above it.
- The four callouts in `hero.fig` describe the simulation. Change what
  it does and they are wrong.
- The record is on a square-root scale, on purpose: at rest a tick is a
  fifth of a millisecond, and on a linear 0–2 it would sit in the bottom
  tenth. The unevenly spaced rules are what say so. Do not "fix" them.
- A stretch above the top of that scale is drawn as one hollow bar on
  the top rule, not as dots: it went off the sheet, and a flat run of
  dots along the top read as a measurement of exactly 2 ms. On a slow
  machine this happens at rest too, which is the truth.
- The load marks give the newest the right of way. Walking back from
  it, each older label has to end before the next mark's rule; it gives
  way to its count alone, then to its rule alone. A few presses in a
  row used to write the labels over each other.
- `hero.press` is the caption under the dial ("Clique no círculo para
  adicionar sessões"), with a `tap` variant that sections/hero.js picks
  on a coarse pointer. Before it, the only sign the field took load was
  a crosshair cursor, and almost nobody found the page's best moment.

## The bench

`#bench` (Bancada) is the claim in Atuação put to the test: the search
the dial runs against comparing everyone with everyone, timed in the
visitor's browser, in a worker, the first time it is on screen. It was
added on 2026-12-27, when Alan gave leave to build new things, because
the page had four paragraphs about performance and nothing to show for
them that did not depend on a client's code.

- **Every number is measured or counted there.** The sentence under the
  figure is a template in the locale files; do not write a figure into it,
  and do not quote one elsewhere on the page. It would be someone else's
  machine.
- **The sizes come from the machine.** A first run finds where
  all-against-all costs a whole frame, and the eight sizes lead a little
  past it, so a phone and a desktop both show the crossing. If the
  machine was busy during that first run the sizes fall short; the worker
  sees it at the end and chooses again, up to three times.
- **Density is held.** The field grows with the sessions. At a fixed area
  the grid is quadratic too, only cheaper, and the caption would be wrong.
- **The two searches must agree.** The worker throws if they count
  different pairs, and with no rows measured the section leaves the page.
- A cost is the cheapest of its batches, over two passes through the
  sizes. A batch lasts at least 8 ms, because the clock is as coarse as
  1 ms in some browsers; the cheapest, because other work only ever makes
  a search slower. A size that still comes out dearer than the one after
  it was interrupted, since more sessions are more work, and is measured
  again; every figure shown is a time that was really taken.
- The eight rows are in the HTML from the start, empty, so nothing moves
  when the figures arrive.
- Ruby is the size being measured. When the run ends, none is left.

## Gotchas

- The order in `translate()` in `main.js` is load-bearing: render lists →
  `applyI18n()`, and anything that *measures* text comes after both. The
  leader lines on the dial are drawn from where the callouts ended up,
  which depends on how long their words are in the language applied.
- The mark is inline SVG, not a `<use>` of a `<symbol>`. A use is laid
  out from 0,0 of the referencing `<svg>` whatever the symbol's own
  `viewBox` says, so a symbol with a negative origin shifts and clips.
  Each drawing is used once, so there is nothing for a sprite to save.
- A rule that sets `grid-column` on a class used in two sections gives
  one of them an implicit column. `.src` did exactly that to the
  Trajetória rows on phones; it is scoped to `.part` now.
- The first screen's entrance is CSS keyframes (`html.intro` in
  base.css), not a script timeline. A script timeline runs on the main
  thread, which is the busiest thing on the page in that second; opacity
  and transform keyframes run on the compositor and keep their pace.
  Measured by main-thread frames the two look the same, because that
  measure cannot see the compositor; the difference is that the CSS one
  does not stall when the main thread does. The scroll reveals below
  use the same keyframes.
- In the simulation, a grid of reused typed arrays was tried for the
  neighbour search and measured in the browser against the array of
  arrays it would have replaced: no faster, slightly slower if anything.
  The search is a fraction of a millisecond; the drawing is the cost.
  Do not try it again without measuring. What did go in: the record's
  running mean is summed in place instead of sliced every frame, the
  record's two names are made once per language, and the leader that
  follows a link looks for its pair among the eight sessions nearest
  its pin instead of the whole field.
- There is a 404 page (404.html, built as Vite's second input). It
  reuses the stylesheet and the locales, carries no Person data, is
  `noindex`, and resolves its links in script to the home page of the
  language being read, base path included.
- `src/prerender.js` must not use `import.meta` in the same file as the
  imported `meta()`: Vite's server transform rewrites one as the other
  and the build stops on "Cannot split a chunk". And `applyI18n()` reads
  `getAttribute("data-i18n")`, not `dataset.i18n`: linkedom, the DOM the
  pages are built with, does not read a key with a digit in it.
- `package.json` overrides linkedom's `htmlparser2`, whose pinned version
  drags in a flagged `domutils`. Drop it when linkedom moves on.
- The career diagram is laid out for the width it is given rather than
  scaled into it, so its lettering stays the size it was set at.
  `drawGraph()` runs again on a width change and when the fonts land:
  the plates under its labels are cut to the measured box of the words
  (`getBBox`), and a fallback font measures differently.
- The header is fixed and floats over content. It takes a scrim
  (`.is-stuck`) once scrolled and leaves entirely (`.is-hidden`) while
  scrolling down, both driven from `mountHeaderChrome()` in `nav.js`.
  The scrim is the ground itself, opaque: at 92% the text scrolling
  under it showed through the wordmark. On a screen wider than the
  sheet the bar's ends line up with the sheet's edges, not the window's.
- On a laptop screen 820px high or less (1366×768 is the common one) the
  dial, the name and the gaps beside it shrink a little, so the record's
  "+ Carga" stays on the first screen. The readout's column, not the
  plot, sets the record's height; shrinking the plot did nothing.
- The first screen's role is three lines, all `[CV]`: the title, the
  specialty from the CV headline ("Especialista em Lua", which moved
  there from Perfil's Especialidades and is not repeated), and the
  focus. On a phone the hero's gaps are tight so both doors still fit a
  390×844 first screen; add a line above them and check that again.
- The tab title follows the language (`__meta.title` in each locale).
  `vite.config.js` also writes a schema.org Person into the head, from
  config.js, so a search for the name can be tied to the page and to his
  profiles; it says nothing the page does not.
  `--header-h` feeds the hero's top padding and every section's
  `scroll-margin-top`; change it there, not per component.
- The reveal observer's top margin is 100000px on purpose. It makes "is
  intersecting" mean "its top is above the reveal line, on screen or
  not"; with an ordinary margin, a jump to #contact leaves every row it
  flew over invisible until someone scrolls back up to it.
- `#theme svg` keeps its transition through `html.theming` with an
  `!important` of its own. That class holds every other transition off
  while a theme lands, and the icon turning is the answer to the press.
- Hover styling is wrapped in `@media (hover: hover)`, every rule of it,
  `:focus-visible` beside it outside. On touch, `:hover` latches after a
  tap and the element stays lit until you tap elsewhere. A tap's
  feedback is `:active`, beside each control's hover: the same tokens,
  applied at once (`transition-duration: 0s`), easing back on release.
  The browser's own tap flash is off, and main.js keeps one empty
  `touchstart` listener because iOS Safari ignores `:active` without one.
- `buildScroll()` replaces its observer on a rebuild and touches no row.
  It once put every finished row back to its pre-state, so a language
  switch blanked the row being read for a second while all the rows
  above it replayed. Rows already passed (above the viewport on
  the first build, above the reveal line on a rebuild) are set straight
  to their end state, and a batch's stagger is capped at 0.3s in total,
  so a link straight to #path does not open on an empty section.
- An anchor jump holds the header in place. The header hides while the
  page moves down, and a jump down is that; it used to land the section
  under an empty band. anchors.js sets `html.jumping` until `scrollend`.
- A theme change is instant. It was a 0.45s colour fade on every themed
  surface, and every frame of it restyled and repainted the whole page:
  measured with the CPU slowed four times, ten to twelve frames dropped
  over the half-second, with the simulation stopped as much as running,
  so the stutter was the fade and not the tick loop. A View Transition
  cross-fade was tried next and cost more again. Now `html.theming`
  turns every transition off, the new colours land in one frame, and the
  class comes off two frames later; slowed four times, two frames drop
  and none at normal speed. Do not bring back a colour transition on the
  themed surfaces. A saved theme is set by the inline script in the
  head, before the first paint, from the same localStorage key theme.js
  uses; a visitor who had chosen light used to get the dark page first.
- The hero's pre-animation state lives in `base.css` under `html.js`, and
  `html.js` is set by `src/head.js`, inlined in the head — not by
  `main.js`. A deferred module can run after the browser's first paint,
  which would show the hero settled for one frame before yanking it back
  down to animate it in.
- Hiding the hero on the promise of a script is only safe if the promise
  can be taken back, and for a while it could not: a bundle that failed
  to load left the first screen invisible for good. `head.js` watches for
  that. The classes on `<html>`: `js` (a script is coming; pre-states
  apply), `intro` (the entrance plays), `relang` (the words are not this
  visitor's language and stay out of sight until they are), `ready`
  (main.js has the words right and the instruments running). If the
  bundle fails to load, throws while starting, or is silent for four
  seconds, the first three come off and the page is shown at rest,
  without its instruments. `main.js` ends with `window.__boot?.()`, which
  is how it says it made it; keep that the last line. A bundle that
  arrives late re-adds `js` and starts as usual. Every branch of this was
  checked in the build: blocked bundle, scripting off, a throw while
  starting, and a bundle five seconds late.
- The instruments wait for `ready` to fade in, the words do not. A readout
  shows a dash until it has measured: a zero would be a figure nobody
  measured.
- The stylesheet is a `<link>` in the head of `index.html`, not an import
  in `main.js`. The built site looks the same either way, because Vite
  hoists an imported stylesheet into a link; the dev server does not,
  and every reload there painted the bare markup first. Alan saw it as
  "a huge 4": the header's A-quatro with no CSS to size it. The inline
  SVGs carry `width` and `height` attributes for the same reason, so a
  page that ever does paint without its stylesheet stays in proportion.
- A browser never asks again for a tab icon it has already fetched from
  the same address; a forced reload does not clear it. When the mark
  replaced the old icon at `/favicon.svg`, the deploy was right and
  Alan's tab still showed the old one. `vite.config.js` now appends the
  file's own hash to the two icon links (`favicon.svg?v=…`), so changing
  an icon changes its address. Do not type a version into `index.html`
  by hand; the links there stay bare.
- The dial is measured with `offsetWidth`, never `getBoundingClientRect()`.
  The entrance scales it from 0.97, and the re-measure the fonts trigger
  usually lands inside that second, so the bounding box was the scaled
  one: the field was sized 2% small and every leader stopped a few
  pixels short of its session. It shipped that way. Positions taken from
  the dial's rect have to come from its centre, which a scale about the
  centre does not move.
- `document.fonts.ready` triggers one re-measure: the leader lines, the
  career diagram, the bench, and the lettering the record draws on its
  canvas. Nothing waits for the font files, so everything
  is first measured against fallback metrics.
- `opentype.js` is a dev dependency for one script,
  `brand/src/letters.mjs`, and 2.0 gets three things wrong with this
  font: it cannot read its kerning (a GPOS extension lookup), it stops
  on the `ccmp` feature when handed a whole string, and it prints some
  valid coordinates as "NaN", which once shipped "Alan Sena" as "Al".
  The script works round each where it happens and proves the result
  against the browser's layout. Read those comments before simplifying
  it or upgrading the library.
- A browser reports time in 0.1ms steps unless the page is cross-origin
  isolated. A 0.2ms tick read through that clock lands on three values,
  which is why each dot of the record is a short running mean.
