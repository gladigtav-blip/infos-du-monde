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
const P = {};
for (const q of ["q1", "q2", "q3", "q4"]) {
  const r = await fetch(`https://www.sec.gov/files/dera/data/mutual-fund-prospectus-risk/return-summary-data-sets/${FIN + 1}${q}_rr1.zip`, { headers: H }); if (!r.ok) { console.log(q, r.status); continue; }
  const d = `${dir}/${q}`; writeFileSync(d + ".zip", Buffer.from(await r.arrayBuffer())); execFileSync("unzip", ["-oq", d + ".zip", "sub.tsv", "scn.tsv", "num.tsv", "-d", d]);
  const dep = {}, cl = {}; await lignes(d + "/sub.tsv", g => { dep[g("adsh")] = g("filed"); });
  await lignes(d + "/scn.tsv", g => { const t = g("ticker").trim().toUpperCase(); if (veut.has(t)) cl[g("adsh") + g("classid")] = [t, g("seriesname")]; });
  await lignes(d + "/num.tsv", g => {
    const c = cl[g("adsh") + g("class")], tag = g("tag"); if (!c || !["AnnlRtrPct", "AvgAnnlRtrPct", "ExpensesOverAssets", "NetExpensesOverAssets"].includes(tag) || g("measure")) return;
    const o = P[c[0]] ??= { n: c[1], a: {}, moy: {}, f: {}, d: {} }, k = tag + g("ddate") + g("qtrs"), j = dep[g("adsh")] || "0", v = +g("value"); if ((o.d[k] || "") > j || g("value") === "") return; o.d[k] = j;
    if (tag === "AnnlRtrPct") o.a[g("ddate").slice(0, 4)] = v; else if (tag === "AvgAnnlRtrPct") o.moy[g("qtrs")] = v; else if (j >= (o.fd || "")) { if (j > (o.fd || "")) o.f = {}; o.fd = j; o.f[tag] = v; }
  });
}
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
