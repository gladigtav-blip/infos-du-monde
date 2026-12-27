// Fond détaillé de la carte de France, à refaire seulement si les sources changent.
// Départements : IGN Admin Express par france-geojson (Licence Ouverte). Fleuves : Natural Earth (domaine public).
// Usage : node scripts/fond-france.mjs departements.geojson rivieres-europe.geojson rivieres-monde.geojson
import { readFileSync, writeFileSync } from "node:fs";
const [D, E, M] = process.argv.slice(2).map(f => JSON.parse(readFileSync(f, "utf8")));
const XY = ([lo, la]) => [(lo + 10.5) * 900 / 26, (51.6 - la) / .107 * 5.2], a1 = n => Math.round(n * 10) / 10;
const dp = (L, t) => { if (L.length < 3) return L; const [a, b] = [L[0], L.at(-1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy); let m = 0, k = 0; for (let i = 1; i < L.length - 1; i++) { const d = n ? Math.abs(dy * (L[i][0] - a[0]) - dx * (L[i][1] - a[1])) / n : Math.hypot(L[i][0] - a[0], L[i][1] - a[1]); if (d > m) { m = d; k = i; } } return m > t ? [...dp(L.slice(0, k + 1), t).slice(0, -1), ...dp(L.slice(k), t)] : [a, b]; };
const trace = L => "M" + L.map(p => p.map(a1).join(" ")).join("L");
// Une limite partagée par deux départements n'est tracée qu'une fois ; le bord du pays vient déjà des régions.
const seg = new Map(), cle = (a, b) => [a.join(), b.join()].sort().join("|");
for (const f of D.features) for (const p of f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) for (const r of p) for (let i = 1; i < r.length; i++) { const k = cle(r[i - 1], r[i]); seg.set(k, seg.has(k) ? { ...seg.get(k), n: 2 } : { a: r[i - 1], b: r[i], n: 1 }); }
const V = new Map(), S = [...seg.values()].filter(s => s.n > 1); for (const s of S) for (const p of [s.a, s.b]) { const k = p.join(); (V.get(k) || V.set(k, []).get(k)).push(s); }
const lignes = [], vu = new Set(), suit = (s, p) => { const L = [p]; for (;;) { vu.add(s); p = s.a.join() === p.join() ? s.b : s.a; L.push(p); const N = V.get(p.join()); const n = N.length === 2 && N.find(x => !vu.has(x)); if (!n) return L; s = n; } };
for (const s of S) if (!vu.has(s)) for (const p of [s.a, s.b]) if (V.get(p.join()).length !== 2 && !vu.has(s)) lignes.push(suit(s, p));
for (const s of S) if (!vu.has(s)) lignes.push(suit(s, s.a));
const nomsD = D.features.map(f => { const P = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map(p => p[0].map(XY)); let best = null; for (const r of P) { let A = 0, X = 0, Y = 0; for (let i = 0; i < r.length; i++) { const [a, b] = [r[i], r[(i + 1) % r.length]], c = a[0] * b[1] - b[0] * a[1]; A += c; X += (a[0] + b[0]) * c; Y += (a[1] + b[1]) * c; } if (!best || Math.abs(A) > best[0]) best = [Math.abs(A), X / 3 / A, Y / 3 / A]; } return [f.properties.nom, f.properties.code, a1(best[1]), a1(best[2])]; });
const GRANDS = ["Seine", "Loire", "Garonne", "Rhône", "Rhin"], RIV = new Map();
for (const f of [...M.features, ...E.features]) { const g = f.geometry, n = f.properties.name_fr || f.properties.name; if (!g || !n) continue; for (const c of g.type === "LineString" ? [g.coordinates] : g.coordinates) { let L = []; const fin = () => { if (L.length > 1) (RIV.get(n) || RIV.set(n, []).get(n)).push(L); L = []; }; for (const p of c) { const dans = p[0] > -5 && p[0] < 8.3 && p[1] > 42.3 && p[1] < 51.1 && !(p[0] > 7.7 && p[1] < 47.4) && !(p[0] > 6.9 && p[1] < 46) && !(p[0] < 3.1 && p[1] < 42.45) && !(p[0] < -.8 && p[1] < 42.95) && !(p[0] > 6.4 && p[1] > 49.6) && !(p[0] > 4.9 && p[1] > 50.2); dans ? L.push(p) : fin(); } fin(); } }
const UTILES = /^(Seine|Loire|Garonne|Rhône|Rhin|Dordogne|Marne|Saône|Moselle|Meuse|Tarn|Lot|Durance|Allier|Cher|Vienne|Charente|Adour|Doubs|Isère|Oise|Somme|Vilaine|Aude|Hérault|Var|Yonne|Aveyron|Creuse|Mayenne|Sarthe|Aisne|Ariège|Gers|Drôme|Ardèche|Eure|Orne|Ill)$/;
const alias = { Mosel: "Moselle", Rhine: "Rhin", Maas: "Meuse", Rhne: "Rhône", Sane: "Saône" };
const riv = {}; for (const [n, L] of RIV) { const k = alias[n] || n; if (UTILES.test(k)) (riv[k] ??= []).push(...L.map(l => dp(l.map(XY), .5))); }
const o = { d: lignes.map(l => trace(dp(l.map(XY), .5))).join(""), n: nomsD, f: GRANDS.map(n => (riv[n] || []).map(trace).join("")).join(""), r: Object.entries(riv).filter(([n]) => !GRANDS.includes(n)).map(([, L]) => L.map(trace).join("")).join("") };
writeFileSync("src/fond-france.json", JSON.stringify(o)); console.log("départements", o.d.length, "noms", o.n.length, "fleuves", o.f.length, "rivières", o.r.length, Object.keys(riv).join(", "));
