/**
 * What has to be settled before the first paint: the theme, the language
 * and whether to hold the first screen back for its entrance. The build
 * minifies this file into an inline script in the head of every page
 * (build/pages.mjs), because anything that arrives later is too late: a
 * module runs after the browser has painted, and would be correcting a
 * page the visitor has already seen.
 *
 * It is a classic script, so nothing is imported. `__LANGS__` becomes
 * the locale codes, in order, the default one first.
 *
 * The page's words are already in its HTML. The classes it leaves on
 * <html>:
 *   js      a script is coming. The pre-states in base.css apply, and
 *           the instruments keep their place while they wait for it.
 *   intro   plays the first screen's entrance. Not on a page about to
 *           change language: main.js adds it once the words are right.
 *   relang  the words in the HTML are not this visitor's language. They
 *           are kept out of sight until main.js has changed them.
 *
 * Holding things back on the promise of a script is only safe if the
 * promise can be taken back. If the bundle fails to load, throws while
 * starting, or has said nothing after four seconds, all three come off
 * and the page is simply shown, in the language it was written in, with
 * the instruments left out. main.js calls window.__boot() as its last
 * line to say it made it. A bundle that turns up late starts as usual.
 */
(function (root) {
  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null; // private mode, or storage switched off
    }
  }

  var theme = read("4lnsz:theme");
  if (theme === "light" || theme === "dark") root.setAttribute("data-theme", theme);

  // An address that names a language is obeyed. The root goes by what
  // the visitor chose before, then by what their browser asks for; if it
  // asks for nothing the page has, English is the likelier to be read. A
  // crawler gets the page as it was written: Google's asks for English,
  // and would file the Portuguese page under it.
  var langs = "__LANGS__".split(",");
  var page = root.getAttribute("data-page");
  var want = page;
  if (page === langs[0] && !/bot|crawl|spider/i.test(navigator.userAgent)) {
    var asked = [read("4lnsz:lang")].concat(navigator.languages || navigator.language);
    if (langs.indexOf("en") >= 0) want = "en";
    for (var i = 0; i < asked.length; i++) {
      var code = String(asked[i]).toLowerCase().split("-")[0];
      if (langs.indexOf(code) >= 0) {
        want = code;
        break;
      }
    }
  }
  root.setAttribute("data-lang", want);
  root.classList.add("js", want === page ? "intro" : "relang");

  var alive = false;
  function giveUp() {
    if (!alive) root.classList.remove("js", "intro", "relang");
  }
  function onError(e) {
    // A script that could not be fetched reports on its own element; one
    // that threw reports on the window. Images and stylesheets do not count.
    if (e.target === window || (e.target && e.target.tagName === "SCRIPT")) giveUp();
  }
  var timer = setTimeout(giveUp, 4000);
  window.addEventListener("error", onError, true);
  window.__boot = function () {
    alive = true;
    clearTimeout(timer);
    window.removeEventListener("error", onError, true);
  };
})(document.documentElement);
