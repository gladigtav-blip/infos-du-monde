// Prépare site/data/seances/ : horaires des cinémas indépendants (données ouvertes du SCARE, Licence Ouverte 2.0).
import { writeFileSync, mkdirSync } from "node:fs";
import { norm, texte, jourP } from "./actualites.mjs";

const API = "https://datacinesindes.fr/data-fair/api/v1/datasets/programmation-cinemas/lines?size=5000&select=filmtitle,showstart,duree,evenement,filmversion,showurl,cineid,cinenom,cinecp,cineadresse,cineville,_coords.lat,_coords.lon";
const JOURS = 21, HEURES = 4;
const VERS = { VF: "VF", VERSION_LOCAL: "VF", VO: "VO", VERSION_ORIGINAL: "VO", VOST: "VOST", VOSTF: "VOST", VERSION_ORIGINAL_LOCAL: "VOST", VERSION_MUET: "Muet" };
// Certaines caisses envoient des accents encodés deux fois.
const propre = s => { s = texte(s); if (/Ã.|Â./.test(s)) try { s = new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(s, c => { const n = c.charCodeAt(0); if (n > 255) throw 0; return n; })); } catch {} return s === "null" ? "" : s; };
const ville = s => { s = propre(s).replace(/\s+\d+(?:er|e) arrondissement$/i, "").replace(/' /g, "'"); return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, x => x.toUpperCase()) : s; };
const crie = t => (t.match(/\p{Lu}/gu) || []).length > 2 * (t.match(/\p{Ll}/gu) || []).length;
const paris = s => /[+-]\d\d:?\d\d$/.test(s) && !/\+0[12]:?00$/.test(s) ? new Date(s).toLocaleString("sv-SE", { timeZone: "Europe/Paris" }).replace(" ", "T") : s;

export function range(lignes, J) {
  const fin = new Date(Date.parse(J + "T12:00:00Z") + JOURS * 864e5).toISOString().slice(0, 10), C = new Map(), titres = new Map(), noms = new Map(), ids = new Map();
  // Un même cinéma arrive parfois sans numéro ou sous deux noms : on garde le nom le plus fréquent de chaque numéro.
  const lieu = x => x.cinecp && x.cinenom ? norm(propre(x.cinenom)) + " " + String(x.cinecp).padStart(5, "0") : "";
  for (const x of lignes) { const l = lieu(x); if (!l || !x.cineid) continue; const m = noms.get(x.cineid) || noms.set(x.cineid, new Map()).get(x.cineid); m.set(l, (m.get(l) || 0) + 1); }
  for (const m of noms.values()) { const [[p], ...L] = [...m].sort((a, b) => b[1] - a[1]); for (const [l] of L) if (m.get(l) < m.get(p) / 4) ids.set(l, p); }
  for (const x of lignes) {
    const s = paris(String(x.showstart || "")), d = s.slice(0, 10), h = s.slice(11, 16), t = propre(x.filmtitle), n = propre(x.cinenom), l0 = lieu(x), cle = ids.get(l0) || l0; if (!t || !cle || !/^\d{4}-\d\d-\d\d$/.test(d) || !/^\d\d:\d\d$/.test(h) || d < J || d > fin) continue;
    const cp = String(x.cinecp).padStart(5, "0"), k = norm(t); let c = C.get(cle);
    if (!c) C.set(cle, c = { id: cle.replace(/ /g, "-"), n, v: ville(x.cineville), cp, a: propre(x.cineadresse), la: x["_coords.lat"] ?? null, lo: x["_coords.lon"] ?? null, f: new Map() });
    if (!titres.has(k) || crie(titres.get(k)) && !crie(t)) titres.set(k, t);
    let f = c.f.get(k); if (!f) c.f.set(k, f = { k, m: 0, j: {} }); if (+x.duree > 20 && +x.duree < 500) f.m = +x.duree;
    const L = f.j[d] ??= [], v = VERS[x.filmversion] || ""; if (L.some(y => y[0] === h && y[1] === v)) continue;
    L.push([h, v, /^https:\/\//.test(x.showurl || "") ? x.showurl : "", propre(x.evenement).slice(0, 60)]);
  }
  const titre = k => { const t = titres.get(k); return crie(t) ? t[0] + t.slice(1).toLowerCase() : t; };
  return [...C.values()].map(({ f, ...c }) => ({ ...c, f: [...f.values()].map(({ k, ...x }) => { for (const l of Object.values(x.j)) l.sort((a, b) => a[0].localeCompare(b[0])); return { t: titre(k), ...x }; }) })).sort((a, b) => a.v.localeCompare(b.v, "fr") || a.n.localeCompare(b.n, "fr"));
}

async function charge() {
  const L = []; let u = API;
  for (let i = 0; i < 30 && u; i++) { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (horaires de cinéma)" }, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error("HTTP " + r.status); const j = await r.json(); L.push(...j.results); u = j.results.length ? j.next : null; if (u && !u.startsWith("https://datacinesindes.fr/")) throw new Error("adresse inattendue"); }
  return L;
}

if (process.argv[1]?.endsWith("seances.mjs")) {
  let r = null; try { if (process.env.SEANCES) { const x = await fetch(process.env.SEANCES, { signal: AbortSignal.timeout(30000) }); if (x.ok) r = await x.json(); } } catch (e) { console.log("Pas de version précédente :", e.message); }
  // Les horaires sont relus toutes les quatre heures ; entre-temps, ou en cas de panne, la version précédente est gardée.
  if (!r?.c?.length || Date.now() - Date.parse(r.lu) > HEURES * 36e5) try { const c = range(await charge(), jourP(Date.now())); if (c.length < 40) throw new Error("trop peu de cinémas : " + c.length); r = { lu: new Date().toISOString(), c }; } catch (e) { console.log("Séances non actualisées :", e.message); }
  if (r?.c?.length) {
    mkdirSync("site/data/seances", { recursive: true }); writeFileSync("site/data/seances/tout.json", JSON.stringify(r));
    writeFileSync("site/data/seances/cinemas.json", JSON.stringify({ lu: r.lu, c: r.c.map(({ f, a, ...c }) => c) }));
    for (const c of r.c) writeFileSync(`site/data/seances/${c.id}.json`, JSON.stringify({ lu: r.lu, ...c }));
    console.log(r.c.length, "cinémas,", r.c.reduce((n, c) => n + c.f.reduce((m, f) => m + Object.values(f.j).flat().length, 0), 0), "séances");
  }
}
