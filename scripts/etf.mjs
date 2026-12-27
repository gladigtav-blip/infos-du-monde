// Relève les ETF cotés à Paris, à Francfort et aux États-Unis avec leur code ISIN, et écrit src/etf.json.
// À relancer de temps en temps pour ajouter les nouveaux fonds : node scripts/etf.mjs
// Chaque ligne : [code TradingView, nom, ISIN, frais annuels en % ou null].
import { readFileSync, writeFileSync } from "node:fs";
const COL = ["name", "description", "isin", "expense_ratio", "currency", "aum"];
async function page(marche, filtre, de) {
  const r = await fetch(`https://scanner.tradingview.com/${marche}/scan`, { method: "POST", headers: { "content-type": "application/json", "user-agent": "InfosDuMonde/1.0" }, body: JSON.stringify({ columns: COL, filter: [{ left: "typespecs", operation: "has", right: ["etf"] }, ...filtre], range: [de, de + 500], sort: { sortBy: "aum", sortOrder: "desc" } }), signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${marche} : HTTP ${r.status}`);
  return (await r.json()).data || [];
}
async function tout(marche, bourses, max) {
  const L = []; for (let i = 0; i < max; i += 500) { const p = await page(marche, [{ left: "exchange", operation: "in_range", right: bourses }], i); L.push(...p); if (p.length < 500) break; }
  console.log(marche, L.length); return L;
}
const net = s => String(s || "").replace(/\s*(-\s*)?(Capitalisation|Distribution|Accum\.? ?(Shs|Ptg)?|FCP (Parts|Units)|Parts|Shs)\b/gi, " ").replace(/\s+/g, " ").replace(/[\s-]+$/, "").trim();
const vus = new Map(), page0 = readFileSync("src/tpl.html", "utf8");
// Une seule cotation par fonds : celle que la page propose déjà, sinon Paris d'abord, puis Francfort, en euros de préférence.
for (const [L, eur] of [[await tout("france", ["EURONEXT"], 4000), true], [await tout("germany", ["XETR"], 4000), true], [await tout("america", ["AMEX", "NASDAQ", "NYSE", "CBOE"], 2500), false]])
  for (const pref of [2, 1, 0]) for (const { s, d } of L) {
    const [, nom, isin, frais, dev] = d; if (!/^[A-Z]{2}[A-Z0-9]{9}\d$/.test(isin || "") || vus.has(isin) || !nom) continue;
    if (pref === 2 && !page0.includes(`"${s}"`) || eur && pref === 1 && dev !== "EUR") continue;
    vus.set(isin, [s, net(nom).slice(0, 90), isin, typeof frais === "number" ? Math.round(frais * 100) / 100 : null]);
  }
if (vus.size < 1500) { console.error("Relevé trop court :", vus.size); process.exit(1); }
writeFileSync("src/etf.json", JSON.stringify([...vus.values()]));
console.log(vus.size, "ETF");
