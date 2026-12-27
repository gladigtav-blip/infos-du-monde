// Expositions, fêtes et spectacles du moment autour des villes de « Sorties en France », relevés une fois par jour.
// Sources : OpenAgenda (Licence Ouverte) et Que faire à Paris (Ville de Paris, ODbL). Aucun compte n'est nécessaire.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const MAX = { ex: 18, fe: 10, sp: 12 }, KM = 12;
export const jourParis = (d = new Date()) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
const plus = (j, n) => new Date(Date.parse(j) + n * 864e5).toISOString().slice(0, 10), ecart = (a, b) => (Date.parse(b) - Date.parse(a)) / 864e5;
const net = s => String(s ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&(#39|rsquo|apos);/g, "'").replace(/&(quot|laquo|raquo);/g, '"').replace(/\s+/g, " ").trim();
const court = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
const cle = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const mots = k => net(Array.isArray(k) ? k.join(" ") : k).replace(/[;,]/g, " ");
const HORS = /don du sang|collecte de sang|c[ée]libataires|rando-resto|speed.?dating|recrutement|job dating|portes? ouvertes?|conseil municipal|r[ée]union publique|permanence|webinaire|formation|saison 20\d\d.?\/|handball|basket|\bligue\b|championnat|r[ée]seau professionnel|^cours |^stage|conf[ée]rence|^visite|^ateliers?\b|ateliers? (en famille|cr[ée]atif|de)|vacances de|\bclub\b|caf[ée] lecture|[ée]veil|lectures? d|est ouvert|heure du conte|animations? enfants|\d ans\)|visites? (cont|guid|flash|en famille)|1er dimanche/i, HORSL = /ehpad|mdph|h[ôo]pital|clinique|[ée]cole (primaire|maternelle|[ée]l[ée]mentaire)|coll[èe]ge |lyc[ée]e /i;
const EXPO = /\bexpos?\b|\bexpositions?\b|r[ée]trospective|vernissage/i;
const FETE = /march[ée]s? (de no[ëe]l|nocturne|artisanal|gourmand|des cr[ée]ateurs)|\bfestival|\bfoire\b|\bsalon d|brocante|vide.?grenier|carnaval\b|f[êe]te foraine|\bf[êe]tes? d|patinoire|illuminations|parade|feux? d.artifice|village de no[ëe]l|[ée]ph[ée]m[èe]re|pop.?up store|grande roue|c[ée]l[ée]brations? du nouvel an/i;
const SPEC = /concert|spectacle|th[ée][âa]tre|op[ée]ra|ballet|danse|cirque|humour|com[ée]die|musique|one.?man|magie|stand.?up|orchestre|r[ée]cital/i;
const SALLE = /mus[ée]e|mus[ée]um|galerie|fondation|archives|centre d.art|\bfrac\b|\bcapc\b|artoth[èe]que|sucri[èe]re|centre d.interpr[ée]tation|beaux.arts/i, PHARE = /mus[ée]e|mus[ée]um|palais|fondation|bourse de commerce|pompidou|\bcapc\b|\bfrac\b|sucri[èe]re|atelier des lumi[èe]res|bassins (des|de) lumi|carri[èe]res|halle|cit[ée] d|ch[âa]teau|abbaye|grande galerie|triennale|jeu de paume/i;
// Une exposition se reconnaît à son titre, à ses mots-clés ou au début de sa présentation ; le reste doit être court pour être éphémère.
export function genre(x) {
  const t = x.t + " " + x.k, duree = ecart(x.a, x.b);
  if (HORS.test(t) || HORSL.test(x.l) || !x.t || !x.a || !x.b || x.b < x.a) return "";
  if (FETE.test(x.t) && !EXPO.test(x.t) && duree <= 130) return "fe";
  if ((EXPO.test(t) || /\bexposition\b/i.test(x.d) && duree >= 5 || (SALLE.test(x.l) || /biblioth|m[ée]diath/i.test(x.l) && /photo|collection|peint|dessin|gravure|artiste/i.test(t + x.d)) && duree >= 14 && !SPEC.test(t)) && duree <= 550) return "ex";
  if (x.bil || SPEC.test(t)) return duree <= 130 ? "sp" : "";
  return "";
}
const km = (a, b, c, d) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
// Les titres des billetteries finissent souvent par le lieu et la ville, déjà affichés à part.
const titre = (t, l) => { t = net(t).replace(/\s*[-–—,]\s*(en )?tourn[ée]e$/i, ""); const m = /^(.{6,}?)\s+[-–—]\s+([^–—]+)$/.exec(t); return m && l && cle(m[2]).split(" ").filter(w => w.length > 3).some(w => cle(l).includes(w)) ? m[1] : t; };
export function range(E, villes, J) {
  const R = {}, vues = new Map();
  for (const x of E) { x.g = genre(x); if (!x.g || x.b < J || x.a > plus(J, 30)) continue; x.t = titre(x.t, x.l); const k = cle(x.t).slice(0, 40) + "|" + cle(x.v), o = vues.get(k); if (o) { if (x.a < o.a) o.a = x.a; if (x.b > o.b) o.b = x.b; if (!o.d) o.d = x.d; } else vues.set(k, x); }
  for (const [n, la, lo] of villes) {
    const L = [...vues.values()].map(x => ({ x, km: km(la, lo, x.la, x.lo) })).filter(o => o.km <= 30), S = [];
    for (const g of ["ex", "fe", "sp"]) {
      const lieux = {}, P = L.filter(o => o.x.g === g && o.km <= KM), M = (P.length > 3 ? P : L.filter(o => o.x.g === g)).map(o => ({ ...o, dans: cle(o.x.v).startsWith(cle(n)) ? 0 : 1 }))
        // D'abord ce qui est dans la ville et déjà ouvert ou proche ; les expositions qui ferment bientôt passent devant.
        .sort((p, q) => p.dans - q.dans || (P.length > 3 ? 0 : p.km - q.km) || (g === "ex" ? PHARE.test(q.x.l) - PHARE.test(p.x.l) || (p.x.a > J) - (q.x.a > J) || p.x.b.localeCompare(q.x.b) : (p.x.a > J ? p.x.a : J).localeCompare(q.x.a > J ? q.x.a : J) || p.x.b.localeCompare(q.x.b)));
      let c = 0; for (const { x } of M) { const l = cle(x.l); if (c >= MAX[g] || (lieux[l] = (lieux[l] || 0) + 1) > 2) continue; c++; S.push({ g, t: court(x.t, 90), a: x.a, b: x.b, l: court(x.l, 60), v: x.v, d: court(x.d, 170), u: x.u, ...(x.gr ? { gr: 1 } : {}) }); }
    }
    if (S.length) R[n] = S;
  }
  return R;
}
const lit = async (u, n = 3) => { try { return await lit1(u); } catch (e) { if (n <= 1) throw e; await new Promise(z => setTimeout(z, 4000)); return lit(u, n - 1); } };
const lit1 = async u => { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (agenda des sorties)" }, signal: AbortSignal.timeout(50000) }); if (!r.ok) throw new Error("HTTP " + r.status + " " + (await r.text()).slice(0, 200)); return r.json(); };
const ville = v => net(v).toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
const J = jourParis(), lien = u => /^https:\/\/[^\s"<>]+$/.test(u || "") ? u : "";
async function openagenda() {
  const f = "title_fr,description_fr,keywords_fr,conditions_fr,firstdate_begin,lastdate_end,location_coordinates,location_name,location_city,canonicalurl,originagenda_title,status,attendancemode";
  const w = `lastdate_end >= date'${J}' and firstdate_begin <= date'${plus(J, 31)}' and firstdate_begin >= date'${plus(J, -550)}' and location_countrycode = "FR"`;
  const l = await lit("https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/evenements-publics-openagenda/exports/json?" + new URLSearchParams({ select: f, where: w }));
  const n = {}; for (const x of l) n[x.status + "/" + x.attendancemode] = (n[x.status + "/" + x.attendancemode] || 0) + 1; console.log("OpenAgenda", l.length, JSON.stringify(n));
  return l.filter(x => x.location_coordinates && !/annul|report|complet|cancel/i.test(JSON.stringify(x.status) || "") && !/^\W*(online|en ligne)/i.test(JSON.stringify(x.attendancemode) || "")).map(x => ({ t: net(x.title_fr), d: net(x.description_fr), k: mots(x.keywords_fr), a: jourParis(new Date(x.firstdate_begin)), b: jourParis(new Date(x.lastdate_end)), la: x.location_coordinates.lat, lo: x.location_coordinates.lon, l: net(x.location_name), v: ville(x.location_city), u: lien(x.canonicalurl), bil: /fnac|see ?ticket|ticketmaster/i.test(x.originagenda_title || ""), gr: /gratuit|entr[ée]e libre/i.test(net(x.conditions_fr)) }));
}
async function paris() {
  const l = await lit("https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/exports/json?" + new URLSearchParams({ select: "title,lead_text,qfap_tags,date_start,date_end,lat_lon,address_name,address_city,price_type,url", where: `date_end >= date'${J}' and date_start <= date'${plus(J, 31)}'` }));
  console.log("Paris", l.length);
  return l.filter(x => x.lat_lon && x.date_start && x.date_end).map(x => ({ t: net(x.title), d: net(x.lead_text), k: mots(x.qfap_tags), a: jourParis(new Date(x.date_start)), b: jourParis(new Date(x.date_end)), la: x.lat_lon.lat, lo: x.lat_lon.lon, l: net(x.address_name), v: ville(x.address_city || "Paris"), u: lien(x.url), gr: /gratuit/i.test(x.price_type || "") }));
}
if (process.argv[1]?.endsWith("sorties.mjs")) {
  mkdirSync("site/data", { recursive: true });
  let o = null; try { if (process.env.SORTIES) o = await lit(process.env.SORTIES, 1); } catch (e) { console.log("Pas de version précédente :", e.message); }
  if (o?.jour === J && o.complet) console.log("Déjà relevé aujourd'hui.");
  else {
    const r = await Promise.allSettled([openagenda(), paris()]); for (const x of r) if (x.status === "rejected") console.log("Échec :", x.reason.message);
    const E = r.flatMap(x => x.status === "fulfilled" ? x.value : []);
    // Si une source manque, on garde la liste précédente et on réessaie au passage suivant.
    if (E.length && (!o?.e || r.every(x => x.status === "fulfilled"))) o = { jour: J, lu: new Date().toISOString(), complet: r.every(x => x.status === "fulfilled"), e: range(E, JSON.parse(readFileSync("src/villes-france.json", "utf8")), J) };
    for (const [n, L] of Object.entries(o?.e || {})) console.log(n, ["ex", "fe", "sp"].map(g => g + " " + L.filter(x => x.g === g).length).join(", "));
  }
  if (!o?.e) process.exit(1);
  writeFileSync("site/data/sorties.json", JSON.stringify(o));
}
