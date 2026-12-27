/* Writes brand/guia-da-marca.pdf, the brand on ten pages, in Portuguese.
 *
 *   node brand/src/guide.mjs     (after build.mjs and export.mjs)
 *
 * README.md is the same sheet for whoever works in this repository. The
 * guide is for Alan to open, print or send to someone who will not: it
 * adds the typefaces, the colours in every notation and his details.
 *
 * Nothing in it is typed twice. The drawings are the SVG files, the
 * colours come from src/styles/tokens.css, the details from
 * src/config.js and the Portuguese locale.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FONTS, printPdf, tone } from "./print.mjs";
import { SITE } from "../../src/config.js";
import pt from "../../src/content/locales/pt.js";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = (name) => readFileSync(join(OUT, `${name}.svg`), "utf8").replace(/<!--[\s\S]*?-->/g, "");
const img = (path) => pathToFileURL(join(OUT, path)).href;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hsl = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => v / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l = (hi + lo) / 2;
  const h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return `${Math.round(h * 60)}° ${Math.round((d ? d / (1 - Math.abs(2 * l - 1)) : 0) * 100)}% ${Math.round(l * 100)}%`;
};

const STYLE = `
${FONTS}
@page { size: 297mm 210mm; margin: 0; }
:root { --brass: ${tone("brass")}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 400 12pt/1.42 var(--f-text); -webkit-print-color-adjust: exact; }
.dk { --bg: ${tone("graphite-900")}; --well: ${tone("graphite-950")}; --line: ${tone("graphite-600")}; --fg: ${tone("graphite-100")}; --muted: ${tone("graphite-200")}; --subtle: ${tone("graphite-300")}; --mark: ${tone("brass")}; background: var(--bg); color: var(--fg); }
.pg { position: relative; width: 297mm; height: 210mm; padding: 16mm 18mm 18mm; overflow: hidden; break-after: page; }
.pg:last-child { break-after: auto; }
.lt { --bg: ${tone("rhodium-100")}; --well: ${tone("rhodium-200")}; --line: ${tone("rhodium-400")}; --fg: ${tone("steel")}; --muted: ${tone("rhodium-800")}; --subtle: ${tone("rhodium-700")}; --mark: ${tone("brass-deep")}; background: var(--bg); color: var(--fg); }
svg { display: block; color: var(--mark); }
h1, h2 { font-family: var(--f-display); font-weight: 800; letter-spacing: 0.012em; text-transform: uppercase; }
h2 { font-size: 34pt; line-height: 0.9; }
.top { display: grid; grid-template-columns: 92mm 1fr; column-gap: 12mm; align-items: end; padding-bottom: 5mm; border-bottom: 0.5mm solid var(--mark); }
.top p { color: var(--muted); max-width: 40em; }
h3, dt, th { font: 700 11pt/1.25 var(--f-label); letter-spacing: 0.08em; text-transform: uppercase; }
.muted, dd, td { color: var(--muted); }
code { font: 600 10.5pt/1.4 var(--f-label); letter-spacing: 0.03em; color: var(--mark); }
.n { position: absolute; right: 18mm; bottom: 8mm; font: 600 9.5pt/1 var(--f-label); letter-spacing: 0.04em; color: var(--subtle); }
.cols { display: grid; height: calc(100% - 26mm); }
.cols > div { display: flex; flex-direction: column; padding: 8mm 8mm 0; }
.cols > div:first-child { padding-left: 0; }
.cols > div + div { border-left: 0.25mm solid var(--line); }
.fig { flex: 1; display: flex; align-items: center; min-height: 0; }
.cols h3 { margin-bottom: 1.4mm; }
.cols code { display: block; margin-top: 2.4mm; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 2.15mm 6mm 1.9mm 0; border-bottom: 0.25mm solid var(--line); text-align: left; vertical-align: baseline; }
td { font-size: 11.5pt; line-height: 1.3; }
.tb td:first-child { width: 88mm; font: 600 12pt/1.3 var(--f-label); letter-spacing: 0.02em; color: var(--fg); }
.tb td:last-child { width: 40mm; padding-right: 0; }

.well { background: var(--well); }
.cover { display: grid; align-content: end; }
.cover .seal { position: absolute; right: -34mm; top: -14mm; width: 214mm; }
.cover h1 { font-size: 92pt; line-height: 0.84; }
.cover p { margin-top: 6mm; font: 600 16pt/1.4 var(--f-label); letter-spacing: 0.02em; color: var(--muted); }

.half { margin: 0 -18mm; padding: 11mm 18mm 0; height: 83mm; }
.half.lt { height: 110mm; }
.locks { display: grid; grid-template-columns: 1fr 1.35fr; align-items: center; height: 40mm; }
.locks svg { height: 24mm; }
.caps { display: grid; grid-template-columns: 1fr 1.35fr; }
.caps p { max-width: 25em; }
.caps code { display: block; margin-top: 1.5mm; }

.sizes { display: flex; align-items: flex-end; gap: 9mm; }
.sizes svg { width: auto; }
.sizes b { display: block; margin-top: 3mm; font: 700 11pt/1.2 var(--f-label); }
.sizes i { font: 500 10pt/1.2 var(--f-label); color: var(--subtle); }
.clear { position: relative; padding: 11mm; border: 0.3mm dashed var(--subtle); }
.clear svg { height: 44mm; }
.clear b { position: absolute; left: 4.5mm; top: 3mm; font: 600 11pt/1 var(--f-label); color: var(--subtle); }
.no li { list-style: none; padding: 2.1mm 0 1.9mm; border-bottom: 0.25mm solid var(--line); color: var(--muted); }

.sw { display: grid; grid-template-columns: repeat(4, 1fr); column-gap: 6mm; row-gap: 6mm; margin-top: 8mm; }
.sw i { display: block; height: 31mm; border: 0.25mm solid var(--line); }
.sw h3 { margin-top: 2.6mm; }
.sw p { font: 500 10.5pt/1.42 var(--f-label); letter-spacing: 0.02em; color: var(--muted); }
.sw p + p { margin-top: 0.6mm; font: 400 10.5pt/1.32 var(--f-text); letter-spacing: 0; }

.ty { display: grid; grid-template-columns: 1fr 82mm; column-gap: 10mm; align-items: center; padding: 9mm 0; border-bottom: 0.25mm solid var(--line); }
.ty p.muted { margin-top: 1.4mm; }

.soc { display: grid; grid-template-columns: 1.62fr 1fr; column-gap: 12mm; margin-top: 7mm; }
.soc > div { display: grid; row-gap: 4mm; align-content: start; }
.soc img { display: block; border: 0.25mm solid var(--line); }
.soc p { margin-top: 1.4mm; font: 600 10.5pt/1.3 var(--f-label); letter-spacing: 0.02em; color: var(--muted); }
.soc b { color: var(--fg); }

.data { display: grid; grid-template-columns: 1fr 74mm; column-gap: 14mm; margin-top: 7mm; }
.data dl { display: grid; grid-template-columns: 46mm 1fr; }
.data dt, .data dd { padding: 2.6mm 0 2.3mm; border-bottom: 0.25mm solid var(--line); }
.data dt { font-weight: 600; font-size: 10.5pt; line-height: 1.75; color: var(--subtle); }
.data dd { color: var(--fg); }
.data a { color: inherit; text-decoration: none; }
`;

const top = (title, text) => `<div class="top"><h2>${title}</h2><p>${text}</p></div>`;
const sizes = [[16, "a-quatro-small", "corte pequeno"], [20, "a-quatro-small", "corte pequeno"], [24, "a-quatro", "normal"], [32, "a-quatro", "normal"], [48, "a-quatro", "normal"], [72, "a-quatro", "normal"]]
  .map(([px, file, cut]) => `<div>${svg(file).replace("<svg", `<svg style="height:${px}px"`)}<b>${px} px</b><i>${cut}</i></div>`).join("");
const swatch = (name, token, use) => { const h = tone(token); return `<div><i style="background:${h}"></i><h3>${name}</h3><p>${h}<br>RGB ${rgb(h).join(" ")}<br>HSL ${hsl(h)}</p><p>${use}</p></div>`; };
const row = (...c) => `<tr>${c.map((x) => `<td>${x}</td>`).join("")}</tr>`;
const social = (file, name, size, w) => `<div><img src="${img(`social/${file}`)}" style="width:${w}"><p><b>${name}</b> ${size}<br>${file}</p></div>`;

const url = "https://4lnsz.github.io/";
const links = SITE.channels.map((c) => [c.label, c.url, c.value]);

const pages = [
  `<div class="pg well cover"><div class="seal">${svg("seal")}</div><h1>Guia<br>da marca</h1><p>${SITE.name}, ${SITE.handle}</p></div>`,

  `<div class="pg">${top("Duas marcas", "São dois nomes para uma pessoa, então são duas marcas. Elas nunca aparecem lado a lado: uma página pode ter uma no topo e a outra no rodapé, como o site faz.")}
  <div class="cols" style="grid-template-columns:1fr 1fr">
    <div><div class="fig">${svg("a-quatro").replace("<svg", '<svg style="height:82mm"')}</div><h3>A-quatro</h3><p class="muted">Vai com o apelido, ${SITE.handle}. É um A com a perna direita em pé, o que faz dele também um 4.</p><code>a-quatro.svg</code></div>
    <div><div class="fig">${svg("as").replace("<svg", '<svg style="height:82mm"')}</div><h3>AS</h3><p class="muted">A rubrica. Vai com o nome, ${SITE.name}. A barra do 4 entra no lado aberto do S.</p><code>as.svg</code></div>
  </div><span class="n">2</span></div>`,

  `<div class="pg">${top("Assinaturas", "A marca com a palavra ao lado, em Sofia Sans Condensed. As letras já estão em curva, então não é preciso instalar a fonte.")}
  ${["on-dark", "on-light"].map((s, i) => `<div class="half ${i ? "lt" : "dk"}"><h3 class="muted">${i ? "Em fundo claro" : "Em fundo escuro"}</h3>
    <div class="locks">${svg(`wordmark-${s}`)}${svg(`name-${s}`)}</div>
    <div class="caps"><div><p class="muted">${i ? "O latão escurece. O desenho não muda." : "O A-quatro fica no lugar do 4."}</p><code>wordmark-${s}.svg</code></div><div><p class="muted">${i ? "A palavra vai em aço, a tinta do tema claro." : "A rubrica e o nome, centralizados."}</p><code>name-${s}.svg</code></div></div>${i ? '<span class="n">3</span>' : ""}</div>`).join("")}</div>`,

  `<div class="pg well">${top("Avatar, ícone e selo", "Os três já trazem o próprio fundo ou anel, então não precisam de área de respiro.")}
  <div class="cols" style="grid-template-columns:1fr 1fr 1fr">
    <div><div class="fig">${svg("avatar").replace("<svg", '<svg style="width:62mm;border-radius:50%"')}</div><h3>Avatar</h3><p class="muted">Fotos de perfil. O arquivo é um quadrado cheio; cada rede corta o próprio círculo.</p><code>avatar.png, avatar.svg</code></div>
    <div><div class="fig">${svg("icon").replace("<svg", '<svg style="width:62mm"')}</div><h3>Ícone</h3><p class="muted">Aba do navegador, aplicativo e tela inicial. A partir de 16 px.</p><code>icon.svg, png/icon.png</code></div>
    <div><div class="fig">${svg("seal").replace("<svg", '<svg style="width:66mm"')}</div><h3>Selo</h3><p class="muted">Para o que é vendido ou entregue com a sua autoria. A partir de 48 px.</p><code>seal.svg, png/seal-on-dark.png</code></div>
  </div><span class="n">4</span></div>`,

  `<div class="pg">${top("Tamanho e respiro", "Abaixo de 24 px o vão do A-quatro fecha, e o corte pequeno entra no lugar: traço mais grosso e sem vão. Nada é desenhado abaixo de 16 px.")}
  <div style="display:grid;grid-template-columns:1fr 92mm;column-gap:14mm;margin-top:10mm">
    <div><div class="sizes">${sizes}</div>
      <div style="display:grid;grid-template-columns:auto 1fr;column-gap:9mm;align-items:center;margin-top:14mm"><div class="clear">${svg("a-quatro")}<b>x</b></div><p class="muted">O x é um quarto da altura da marca. Esse espaço fica livre dos quatro lados, sem texto, borda ou outro logo.</p></div></div>
    <div class="no"><h3 style="padding-bottom:2.4mm;border-bottom:0.5mm solid var(--mark)">Não fazer</h3><ul>
      <li>Redesenhar, contornar, inclinar ou arredondar.</li><li>Versão em pixel. Não existe e não vai existir.</li><li>Usar as duas marcas lado a lado.</li><li>Pintar a marca de rubi. No site, rubi é só o que está sendo medido.</li><li>Trocar a letra das assinaturas por outra fonte.</li><li>Pôr sombra, brilho ou degradê.</li><li>Esticar ou cortar uma capa à mão.</li></ul></div>
  </div><span class="n">5</span></div>`,

  `<div class="pg">${top("Cores", "O desenho tem uma cor só: latão no escuro, latão escuro no claro, ou a cor do texto em volta. O grafite nasce do latão, por isso não é um cinza neutro.")}
  <div class="sw">${[
    swatch("Latão", "brass", "A marca, em fundo escuro."), swatch("Grafite 900", "graphite-900", "O fundo escuro."), swatch("Grafite 800", "graphite-800", "A placa do ícone e do avatar."), swatch("Grafite 100", "graphite-100", "Texto em fundo escuro."),
    swatch("Latão escuro", "brass-deep", "A marca, em fundo claro."), swatch("Ródio", "rhodium-100", "O fundo claro."), swatch("Aço", "steel", "Texto em fundo claro."), swatch("Rubi", "ruby", "Só no site, para medição. Nunca na marca."),
  ].join("")}</div><span class="n">6</span></div>`,

  `<div class="pg lt">${top("Tipografia", "Três famílias, cada uma com uma função. As três são gratuitas, têm licença aberta (OFL) e estão no Google Fonts.")}
  <div class="ty"><p style="font:800 84pt/0.86 var(--f-display);letter-spacing:0.012em;text-transform:uppercase">Folha de calibre</p><div><h3>Sofia Sans Extra Condensed</h3><p class="muted">Títulos, em maiúsculas. Peso 800.</p></div></div>
  <div class="ty"><p style="font:600 34pt/1.2 var(--f-label);letter-spacing:0.02em">Rótulos, números e botões<br>0123456789</p><div><h3>Sofia Sans Condensed</h3><p class="muted">Tudo o que é pequeno e técnico, e as letras das assinaturas. Pesos 500, 600 e 700.</p></div></div>
  <div class="ty"><p style="font-size:24pt;line-height:1.34">${pt.hero.statement}</p><div><h3>STIX Two Text</h3><p class="muted">Frases e parágrafos. Peso 400.</p></div></div>
  <span class="n">7</span></div>`,

  `<div class="pg lt">${top("Capas e cartões", "Suba cada imagem no tamanho em que está. A capa não leva a marca, porque a rede põe a sua foto de perfil, que já é a marca, por cima do canto esquerdo.")}
  <div class="soc"><div>${social("cover-linkedin.png", "LinkedIn", "1584 × 396", "128mm")}${social("cover-x.png", "X", "1500 × 500", "110mm")}${social("cover-discord.png", "Discord", "1360 × 480", "92mm")}</div>
  <div>${social("card-github.png", "Cartão de repositório", "1280 × 640", "98mm")}${social("card-square.png", "Publicação quadrada", "1080 × 1080", "62mm")}</div></div><span class="n">8</span></div>`,

  `<div class="pg">${top("Qual arquivo usar", "Tudo está na pasta brand/ do repositório do site. SVG é o preferido. PDF é para gráfica e PNG é para onde o SVG não é aceito.")}
  <table class="tb"><tbody>
  ${row("Foto de perfil", "avatar.png", "qualquer")}${row("Capa de perfil", "social/cover-linkedin.png, cover-x.png, cover-discord.png", "tamanho cheio")}${row("Prévia de repositório e publicação", "social/card-github.png, card-square.png", "tamanho cheio")}${row("Aba do navegador e aplicativo", "icon.svg, png/icon.png", "16 px")}${row("Crédito numa NUI ou na HUD", "a-quatro.svg, e a-quatro-small.svg abaixo de 24 px", "16 px")}${row("Tela de carregamento", "wordmark.svg, ou seal.svg sozinho", "20 px ou 48 px")}${row("Console do servidor", "console.txt", "seis linhas")}${row("Topo de README", "wordmark-on-dark.svg com wordmark-on-light.svg", "20 px")}${row("Currículo, proposta e rodapé", "name.svg, ou as.svg sozinho", "24 px")}${row("Produto à venda", "seal.svg", "48 px")}${row("Gráfica, bordado, papelaria", "pasta pdf/, vetor sem fundo", "sem limite")}
  </tbody></table><span class="n">9</span></div>`,

  `<div class="pg">${top("Dados", "Os mesmos que o site publica. Mudou lá, é só gerar este guia de novo.")}
  <div class="data"><dl><dt>Nome</dt><dd>${SITE.name}</dd><dt>Apelido</dt><dd>${SITE.handle}</dd><dt>Função</dt><dd>${pt.hero.role}, ${pt.hero.spec}</dd><dt>Foco</dt><dd>${pt.hero.focus}</dd><dt>${pt.meta.based}</dt><dd>${pt.hero.based}</dd><dt>Site</dt><dd><a href="${url}">4lnsz.github.io</a></dd>${links.map(([k, u, v]) => `<dt>${k}</dt><dd><a href="${u}">${v}</a></dd>`).join("")}</dl>
  <div>${svg("as").replace("<svg", '<svg style="width:74mm"')}<p class="muted" style="margin-top:8mm">Currículo em PDF, na pasta public/:</p>${SITE.cv.map((c) => `<code style="display:block;margin-top:1.4mm">${c.file}</code>`).join("")}</div></div><span class="n">10</span></div>`,
];

printPdf(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${SITE.name}, ${SITE.handle}: guia da marca</title><style>${STYLE}</style></head><body>${pages.map((p) => (p.startsWith('<div class="pg lt') ? p : p.replace('<div class="pg', '<div class="dk pg'))).join("\n")}</body></html>`, join(OUT, "guia-da-marca.pdf"));
