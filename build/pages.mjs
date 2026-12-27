/* Writes the words into the pages.
 *
 * index.html and 404.html are templates: markup, and no words. This
 * plugin runs the page's own renderers over them, in Node, and puts the
 * result in the HTML that is served: index.html in the default language,
 * and one copy per further language at its own address (en/index.html).
 * So the page can be read before any script runs, by a visitor whose
 * script never does, and by the crawlers and readers that never run one.
 *
 * It is the same in `npm run dev`, where the pages are filled as they
 * are asked for, so what is checked there is what ships.
 *
 * The renderers are the browser's: src/prerender.js calls the functions
 * main.js calls, over a DOM made by linkedom. Nothing is written twice.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";
import { createServer, transformWithEsbuild } from "vite";

const HEAD = fileURLToPath(new URL("../src/head.js", import.meta.url));
const ENTRY = "/src/prerender.js";

export function pages({ siteUrl }) {
  let config;
  let runner; // the Vite server that loads src/ in Node
  let owned = false; // whether it is ours to close

  /** src/prerender.js, with every `import.meta` it needs resolved. */
  const load = () => runner.ssrLoadModule(ENTRY);

  const fill = async (html, code) => {
    const { fillPage } = await load();
    const { document } = parseHTML(html);
    fillPage(document, code, siteUrl);
    return document.toString();
  };

  /** src/head.js, small enough to go in every page. */
  const headScript = async (html) => {
    const { LANGS } = await load();
    const source = readFileSync(HEAD, "utf8").replaceAll("__LANGS__", LANGS.join(","));
    const { code } = await transformWithEsbuild(source, HEAD, { minify: true, target: "es2018", legalComments: "none" });
    return html.replace("<!-- __HEAD__ -->", () => `<script>${code.trim()}</script>`);
  };

  return {
    name: "pages",

    configResolved(resolved) {
      config = resolved;
    },

    configureServer(server) {
      runner = server;
      // /en/ is index.html, filled in English. The address asked for is
      // still in req.originalUrl, which is what the filling goes by.
      server.middlewares.use(async (req, _res, next) => {
        const { LANGS } = await load();
        const path = (req.url ?? "").split("?")[0];
        if (LANGS.slice(1).some((code) => path === `${config.base}${code}/` || path === `/${code}/`)) req.url = `${config.base}index.html`;
        next();
      });
      // The filled HTML holds the words themselves, so a change to any of
      // them is a new page and not a patch.
      server.watcher.on("change", (file) => {
        if (/[\\/]src[\\/](content|sections)[\\/]|prerender\.js$|head\.js$/.test(file)) server.ws.send({ type: "full-reload" });
      });
    },

    async buildStart() {
      if (runner || config.command !== "build") return;
      owned = true;
      runner = await createServer({
        configFile: false,
        root: config.root,
        base: config.base,
        appType: "custom",
        logLevel: "error",
        optimizeDeps: { noDiscovery: true, include: [] },
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      });
    },

    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        const { LANGS } = await load();
        const asked = (ctx.originalUrl ?? "").split("?")[0].slice(config.base.length).split("/")[0];
        return fill(await headScript(html), LANGS.includes(asked) ? asked : LANGS[0]);
      },
    },

    /** Last, when Vite has pointed the built page at its hashed files. */
    generateBundle: {
      order: "post",
      async handler(_options, bundle) {
        const { LANGS, langUrl } = await load();
        const home = bundle["index.html"];
        // Comments are for whoever edits the template.
        const tidy = (html) => html.replace(/<!--[\s\S]*?-->/g, "").replace(/\n\s*\n+/g, "\n");
        for (const code of LANGS.slice(1)) {
          this.emitFile({ type: "asset", fileName: `${code}/index.html`, source: tidy(await fill(home.source, code)) });
        }
        for (const file of Object.values(bundle)) if (file.fileName.endsWith(".html") && typeof file.source === "string") file.source = tidy(file.source);

        const at = (code) => siteUrl + langUrl(code).slice(config.base.length);
        const alternates = LANGS.map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${at(code)}"/>`).join("");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.map((code) => `<url><loc>${at(code)}</loc>${alternates}</url>`).join("\n")}\n</urlset>\n`,
        });
        this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n` });
      },
    },

    async closeBundle() {
      if (owned) await runner?.close();
      runner = owned ? undefined : runner;
    },
  };
}
