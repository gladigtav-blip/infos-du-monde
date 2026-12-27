// Dresse la liste des ETF retrouvables par leur code ISIN et écrit src/etf.json : node scripts/etf.mjs
// Sources ouvertes : registre FIRDS de l'ESMA (codes ISIN et noms officiels) et OpenFIGI (codes de Bourse).
// Chaque ligne : [code affiché par le graphique, nom, ISIN]. Sans clé OpenFIGI, compter une demi-heure.
import { execFileSync, spawn } from "node:child_process";
import { createWriteStream, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
const dors = ms => new Promise(r => setTimeout(r, ms)), jour = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const q = `https://registers.esma.europa.eu/solr/esma_registers_firds_files/select?q=*&fq=publication_date:%5B${jour(10)}T00:00:00Z%20TO%20${jour(0)}T23:59:59Z%5D&wt=json&rows=1000`;
const docs = (await (await fetch(q, { signal: AbortSignal.timeout(30000) })).json()).response.docs.filter(d => /^FULINS_C_/.test(d.file_name));
const der = docs.map(d => d.file_name.slice(9, 17)).sort().pop(), F = docs.filter(d => d.file_name.includes(der)); if (!F.length) throw new Error("Aucun fichier FIRDS récent");
const E = new Map(), dir = mkdtempSync("/tmp/firds-"), dec = s => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&apos;/g, "'").replace(/&quot;/g, '"');
for (const f of F) {
  const z = `${dir}/${f.file_name}`; await pipeline(Readable.fromWeb((await fetch(f.download_link)).body), createWriteStream(z)); execFileSync("unzip", ["-tqq", z]);
  const p = spawn("unzip", ["-p", z]); p.stdout.setEncoding("utf8"); let b = "";
  for await (const c of p.stdout) {
    b += c; let i; while ((i = b.indexOf("</RefData>")) >= 0) {
      const x = b.slice(0, i); b = b.slice(i + 10); const v = k => (x.match(new RegExp(`<${k}>([^<]*)<`)) || [])[1] || "";
      if (!v("ClssfctnTp").startsWith("CE")) continue;
      const isin = v("Id"), mic = (x.match(/<TradgVnRltdAttrbts>\s*<Id>([^<]*)</) || [])[1], fin = v("TermntnDt"); if (fin && fin.slice(0, 10) < jour(0)) continue;
      const e = E.get(isin) || { n: new Set(), m: new Set() }; e.n.add(dec(v("FullNm"))); e.m.add(mic); E.set(isin, e);
    }
  }
  console.log(f.file_name, E.size);
}
// Le nom change d'une Bourse à l'autre et certaines l'abrègent : on garde le plus lisible.
const propre = n => n.replace(/\s+(ETFS|CMN\s+CLASS ETF|Act\.? ?(au )?(Nom|Port)\..*)$/i, "").replace(/\s*Registered Shares.*$/i, "").replace(/\s+/g, " ").trim();
const note = n => (/UCITS ETF/i.test(n) ? 40 : 0) - 15 * (n.match(/[A-Za-z]\.(?=[A-Z ]|$)/g) || []).length - (n === n.toUpperCase() ? 12 : 0) - (/PLC|SICAV|ICAV/i.test(n) ? 8 : 0) - Math.abs(n.length - 45) / 4;
const nom = L => [...new Set(L.filter(Boolean).map(propre))].sort((a, b) => note(b) - note(a))[0].slice(0, 90);
const  xetra = e => ["XETA", "XETB", "XETR", "XETU"].some(m => e.m.has(m));
// Fonds cotés à Paris, Amsterdam, Bruxelles, Lisbonne, Milan ou sur une place allemande.
const PLACES = /^(XPAR|XAMS|XBRU|XLIS|XMIL|ETFP|MTAA|XETA|XETB|XETR|XETU|XFRA|FRAA|XSTU|STUA|XMUN|MUNA|XDUS|DUSA|XHAM|HAMA|XBER|BERA|XHAN|HANA|GETX)$/;
const L = [...E].filter(([, e]) => [...e.m].some(m => PLACES.test(m))); if (process.env.ESSAI) L.length = 30;
console.log("à coder", L.length);
// Une seule demande par fonds : OpenFIGI répond avec toutes ses cotations, on garde Francfort, dont les codes sont sans ambiguïté, sinon Paris.
const code = {}; for (let i = 0; i < L.length; i += 10) {
  const lot = L.slice(i, i + 10); let r; for (let n = 0; n < 6; n++) { r = await fetch("https://api.openfigi.com/v3/mapping", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lot.map(([v]) => ({ idType: "ID_ISIN", idValue: v }))), signal: AbortSignal.timeout(30000) }).catch(e => ({ status: e.message })); if (r.ok) break; await dors((+r.headers?.get("ratelimit-reset") || 10) * 1000 + 1000); }
  if (!r.ok) throw new Error("OpenFIGI " + r.status);
  (await r.json()).forEach((x, k) => { const D = x.data || [], [v, e] = lot[k], t = c => D.find(d => d.exchCode === c)?.ticker; if (i + k < 3) console.log(v, D.map(d => d.exchCode + ":" + d.ticker).join(" ").slice(0, 300)); if (D[0]?.name) e.n.add(D[0].name); const g = t("GY") || xetra(e) && t("GR"), f = t("FP") || e.m.has("XAMS") && t("NA"); if (g) code[v] = "XETR:" + g; else if (f) code[v] = "EURONEXT:" + f; }); await dors(2450);
}
const T = L.filter(([i]) => code[i]).map(([i, e]) => [code[i].replace("/", "."), nom([...e.n]), i]).sort((a, b) => a[1].localeCompare(b[1]));
// Les ETF proposés par la page gardent le code de leur graphique ; ceux que le registre européen n'a pas (fonds américains, or) sont ajoutés.
const page = JSON.parse(readFileSync("src/etf-page.json", "utf8")), M = new Map(T.map(x => [x[2], x])); for (const [c, n, i] of page) M.set(i, [c, M.get(i)?.[1] || n, i]);
const S = [...M.values()].sort((a, b) => a[1].localeCompare(b[1]));
if (!process.env.ESSAI && S.length < 1000) { console.error("Relevé trop court :", S.length); process.exit(1); }
writeFileSync("src/etf.json", JSON.stringify(S)); console.log(S.length, "ETF codés");
