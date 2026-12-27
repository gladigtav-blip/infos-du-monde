// Assemble les fichiers de src/ en une seule page.
// node scripts/construire.mjs          : site web (site/index.html)
// node scripts/construire.mjs claude   : version ouverte dans Claude (claude.html)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const site = process.argv[2] !== "claude", src = new URL("../src/", import.meta.url), lit = f => readFileSync(new URL(f, src), "utf8"), req = createRequire(src);
const json = x => JSON.stringify(x).replace(/</g, "\\u003c");
const cine = () => { try { const c = JSON.parse(readFileSync(new URL("../site/data/cine.json", import.meta.url), "utf8")); return json({ lu: c.lu, films: c.films, box: c.box, ba: c.ba.slice(0, 150) }); } catch { return "null"; } };
// Lieux à visiter : un petit fichier par pays pour le site, une sélection dans la page pour la version Claude.
const lieux = JSON.parse(lit("lieux.json")), parPays = n => { const P = {}; for (const [k, L] of Object.entries(lieux)) (P[k.slice(0, 2)] ??= {})[k.slice(2)] = L.slice(0, n); return P; };
if (site) { mkdirSync("site/data/lieux", { recursive: true }); writeFileSync("site/data/etf.json", lit("etf.json")); for (const [k, x] of Object.entries(parPays(24))) writeFileSync(`site/data/lieux/${k}.json`, JSON.stringify(x)); }
// La version Claude garde un choix par ville ; le site lit tout, ville par ville.
const sortiesC = () => { const o = JSON.parse(lit("sorties.json")), M = { ex: 70, fe: 20, sp: 25 }; for (const n in o.e) { const c = {}; o.e[n] = o.e[n].filter(x => (c[x.g] = (c[x.g] || 0) + 1) <= M[x.g]); } return o; };
// Le bouton Actualiser du site lit et range les titres avec le même code que le relevé automatique.
const actu = () => { const s = readFileSync(new URL("actualites.mjs", import.meta.url), "utf8"), i = s.indexOf("export const FLUX"), j = s.indexOf("async function charge("); if (i < 0 || j < 0) throw new Error("actualites.mjs a changé de forme"); return `(()=>{${s.slice(i, j).replace(/^export /gm, "")}\nreturn{FLUX,lire,range,mots,proche}})()`; };
const V = { FAVORIS: lit("favoris.js").trim(), MESETF: lit("mesetf.js").trim(), PROJ: lit("projection.js").trim().replace("@@PERF@@", () => json(JSON.parse(lit("perf.json")))), ETFL: site ? "null" : json(JSON.parse(lit("etf.json"))), PLANV: lit("plan.js").trim().replace("@@PLANSV@@", () => site ? "null" : json(JSON.parse(lit("plans-villes.json")))), SORTIES: lit("sorties.js").trim().replace("@@VFR@@", () => json(JSON.parse(lit("villes-france.json")))).replace("@@SORTIESF@@", () => site ? "null" : json(sortiesC())).replace("@@FONDF@@", () => json(JSON.parse(lit("fond-france.json")))), ACTIVITES: lit("activites.js").trim().replace("@@LIEUX@@", () => site && Object.keys(lieux).length ? "null" : json(parPays(15))), ACCUEIL: lit("accueil.js").trim(), PLANS: lit("plans.js").trim().replace("@@OFFRES@@", () => site ? "null" : json(JSON.parse(lit("offres.json")))), SEANCES: lit("seances.js").trim(), CINEMA: lit("cinema.js").trim().replace("@@CINE@@", () => site ? "null" : cine()), VOYAGE: lit("voyage.js").trim(), COMPAR: lit("compar.js").trim(), IA: lit("ia.js").trim(), GUIDE: lit("guide.js").trim(), GEO: lit("geo.json").replace(/</g, "\\u003c"), LAND: lit("land.txt"), FR: lit("fr.json"), CAC: json(req("./cac.js")), DATA: json(req("./data.js")), SITE: String(site), SITEJS: site ? lit("site.js").trim().replace("@@ACTU@@", actu) : "" };
let h = lit("tpl.html").replace(/@@([A-Z]+)@@/g, (m, k) => { if (!(k in V)) throw new Error("Morceau inconnu : " + k); return V[k]; });
if (site) {
  const desc = "Les actualités du jour en France et dans le monde, la météo, la bourse, le sport, le cinéma, les soldes et un guide pour préparer ses voyages.";
  h = h.replace(/<meta name="claude:search"[^>]*>/, `<meta name="description" content="${desc}">
<meta property="og:title" content="Infos du monde"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-180.png"><meta name="apple-mobile-web-app-title" content="Infos du monde">`)
    .replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/, `<style>@font-face{font-family:Figtree;src:url(figtree.woff2) format("woff2");font-weight:300 900;font-display:swap;unicode-range:U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2212}@font-face{font-family:Figtree;src:url(figtree-ext.woff2) format("woff2");font-weight:300 900;font-display:swap;unicode-range:U+100-130,U+132-151,U+154-2BA,U+1E00-1E9F}#cours[hidden]{display:none}#cours .b2{border-color:var(--line)}#cours{margin-bottom:26px}.tvw{min-height:560px;margin:12px 0}</style>`)
    .replace(/<script src="https:\/\/cdnjs[^>]*><\/script>\s*/, "");
}
writeFileSync(site ? "site/index.html" : "claude.html", h);
console.log(site ? "site/index.html" : "claude.html", Math.round(h.length / 1024), "Ko");
