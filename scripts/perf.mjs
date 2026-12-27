// Relève les performances annuelles et les frais des ETF américains, et écrit src/perf.json : node scripts/perf.mjs
// Sources : prospectus déposés à la SEC (données publiques, fichiers « Risk/Return Summary ») et taux de change de la BCE. À relancer chaque automne.
import { execFileSync } from "node:child_process";
import { createReadStream, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { createInterface } from "node:readline";
const FIN = +(process.argv[2] || new Date().getFullYear() - 1), DEB = FIN - 9;
// Fonds suivis en plus de ceux de la page : ils servent d'équivalent aux ETF européens qui suivent le même indice.
const PLUS = ["URTH", "ACWI", "FEZ", "EEM", "EEMA", "IEUR", "IXN", "IXJ", "EUFN", "QQQM", "VOO", "IVV"];
const page = JSON.parse(readFileSync("src/etf-page.json", "utf8")).map(x => x[0]).filter(c => !/^(EURONEXT|XETR):/.test(c)).map(c => c.split(":")[1]);
const veut = new Set([...page, ...PLUS]), H = { "User-Agent": "infos-app data client" }, dir = mkdtempSync("/tmp/rr-");
const lignes = async (f, fn) => { let t; for await (const l of createInterface({ input: createReadStream(f) })) { const c = l.split("\t"); if (!t) { t = Object.fromEntries(c.map((n, i) => [n, i])); continue; } fn(k => c[t[k]] || ""); } };
const P = {}, dors = ms => new Promise(r => setTimeout(r, ms)), TAGS = ["AnnlRtrPct", "AvgAnnlRtrPct", "ExpensesOverAssets", "NetExpensesOverAssets"];
// Garde la valeur du dépôt le plus récent ; « comble » ne remplit que les années absentes.
function pose(t, n, tag, fin, q, v, j, comble) {
  const m = /^AnnualReturn(\d{4})$/.exec(tag); if (m) { fin = m[1] + "1231"; tag = "AnnlRtrPct"; }
  if (!TAGS.includes(tag) || !Number.isFinite(v)) return;
  const o = P[t] ??= { n, a: {}, moy: {}, f: {}, d: {} }, k = tag + fin + q;
  if (tag === "AnnlRtrPct") { const a = fin.slice(0, 4); if (comble ? a in o.a && (!o.vieux?.[a] || (o.d[k] || "") > j) : (o.d[k] || "") > j && !o.vieux?.[a]) return; if (comble) (o.vieux ??= {})[a] = 1; else if (o.vieux) delete o.vieux[a]; o.a[a] = v; o.d[k] = j; return; }
  if (comble || (o.d[k] || "") > j) return; o.d[k] = j;
  if (tag === "AvgAnnlRtrPct") { if (+fin.slice(0, 4) === FIN) o.moy[q] = v; } else if (j >= (o.fd || "")) { if (j > (o.fd || "")) o.f = {}; o.fd = j; o.f[tag] = v; }
}
// Le site de la SEC publie des relevés par trimestre. Ceux des années précédentes complètent les fonds qui n'y étiquettent pas dix ans.
async function trimestre(a, q, comble) {
  const r = await fetch(`https://www.sec.gov/files/dera/data/mutual-fund-prospectus-risk/return-summary-data-sets/${a}${q}_rr1.zip`, { headers: H }); if (!r.ok) return console.log(a, q, r.status);
  const d = `${dir}/${a}${q}`; writeFileSync(d + ".zip", Buffer.from(await r.arrayBuffer())); execFileSync("unzip", ["-oq", d + ".zip", "sub.tsv", "scn.tsv", "num.tsv", "-d", d]);
  const dep = {}, cl = {}, cikD = {}; await lignes(d + "/sub.tsv", g => { dep[g("adsh")] = g("filed"); cikD[g("adsh")] = g("cik"); });
  await lignes(d + "/scn.tsv", g => { const t = CL[g("classid")] || g("ticker").trim().toUpperCase(); if (!veut.has(t)) return; cl[g("adsh") + g("classid")] = [t, g("seriesname")]; CL[g("classid")] = t; CIK.add(+cikD[g("adsh")]); });
  await lignes(d + "/num.tsv", g => { const c = cl[g("adsh") + g("class")]; if (c && !g("measure") && g("value") !== "") pose(...c, g("tag"), g("ddate"), g("qtrs"), +g("value"), dep[g("adsh")] || "0", comble); });
}
// Prospectus tout récents, pas encore dans les relevés : lus un par un dans leur version balisée.
async function recents(cik) {
  const j = await (await fetch(`https://data.sec.gov/submissions/CIK${String(cik).padStart(10, "0")}.json`, { headers: H })).json(), f = j.filings.recent;
  for (let i = 0; i < f.form.length; i++) {
    if (f.form[i] !== "485BPOS" || !f.isInlineXBRL[i] || f.filingDate[i] < `${FIN + 1}-10-01`) continue; await dors(250);
    const r = await fetch(`https://www.sec.gov/Archives/edgar/data/${cik}/${f.accessionNumber[i].replace(/-/g, "")}/${f.primaryDocument[i].replace(/\.htm$/, "_htm.xml")}`, { headers: H }); if (!r.ok) { console.log(cik, f.primaryDocument[i], r.status); continue; }
    const x = await r.text(), C = {}, da = f.filingDate[i].replace(/-/g, "");
    for (const m of x.matchAll(/<(?:xbrli:)?context id="([^"]+)">([\s\S]*?)<\/(?:xbrli:)?context>/g)) {
      const c = /<xbrldi:\w+ dimension="[^"]*ClassAxis"[^>]*>[^<]*?(C\d{9})\w*</.exec(m[2])?.[1], t = CL[c]; if (!veut.has(t) || /PerformanceMeasureAxis/.test(m[2])) continue;
      const e = /endDate>([\d-]+)</.exec(m[2])?.[1] || /instant>([\d-]+)</.exec(m[2])?.[1], b = /startDate>([\d-]+)</.exec(m[2])?.[1]; if (e) C[m[1]] = [t, e.replace(/-/g, ""), b ? String(Math.round((new Date(e) - new Date(b)) / 91.31 / 864e5)) : "0"];
    }
    let n = 0; for (const m of x.matchAll(/<oef:(\w+)([^>]*)>([^<]+)</g)) { const c = C[/contextRef="([^"]+)"/.exec(m[2])?.[1]]; if (c) { pose(c[0], "", m[1], c[1], c[2], +m[3], da); n++; } }
    console.log(j.name, f.filingDate[i], n);
  }
}
const CL = {}, CIK = new Set();
// Le quatrième trimestre de l'année précédente donne les codes des fonds dont le prospectus paraît en fin d'année.
await trimestre(FIN, "q4", true);
for (const q of ["q1", "q2", "q3", "q4"]) await trimestre(FIN + 1, q);
for (const c of CIK) await recents(c);
for (const a of [FIN, FIN - 1]) for (const q of ["q1", "q2"]) await trimestre(a, q, true);
const an = Array.from({ length: 10 }, (_, i) => DEB + i), T = {}, F = {}, r4 = x => Math.round(x * 1e4) / 1e4;
for (const t of veut) {
  const o = P[t]; if (!o) { console.log("absent", t); continue; }
  const f = o.f.NetExpensesOverAssets ?? o.f.ExpensesOverAssets; if (f > 0 && f < .03) F[t] = Math.round(f * 1e6) / 1e4;
  const L = an.map(a => o.a[a] ?? null); if (L.at(-1) == null) { console.log("sans " + FIN, t); continue; }
  // Contrôle : le produit des années doit retrouver la moyenne à 5 et 10 ans donnée par le même document.
  let ok = true; for (const [n, q] of [[5, "20"], [10, "40"]]) { const m = o.moy[q], s = L.slice(10 - n); if (m == null || s.includes(null)) continue; const c = s.reduce((p, x) => p * (1 + x), 1) ** (1 / n) - 1; if (Math.abs(c - m) > .002) { console.log("écart", t, n, r4(c), m); ok = false; } }
  if (ok) T[t] = L.map(x => x == null ? null : r4(x));
}
// Un euro vaut combien de dollars, au dernier jour de chaque année.
const b = await (await fetch(`https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?startPeriod=${DEB - 1}-12-20&endPeriod=${FIN}-12-31&format=csvdata`)).text(), X = {}, [h, ...R] = b.trim().split("\n"), C = h.split(","), it = C.indexOf("TIME_PERIOD"), iv = C.indexOf("OBS_VALUE");
for (const l of R) { const c = l.split(","); if (c[it].slice(5, 7) === "12") X[c[it].slice(0, 4)] = +c[iv]; }
const E = [DEB - 1, ...an].map(a => X[a]); if (E.some(x => !(x > .5)) || Object.keys(T).length < 40) { console.error("Relevé incomplet", E, Object.keys(T).length); process.exit(1); }
writeFileSync("src/perf.json", JSON.stringify({ fin: FIN, usd: E, t: T, f: F })); console.log(Object.keys(T).length, "fonds,", Object.keys(F).length, "frais");
