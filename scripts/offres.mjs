// Prépare site/data/offres.json : les offres repérées par des médias, lues dans leurs flux publics (titre et lien seulement).
import { writeFileSync, mkdirSync } from "node:fs";
import { lire, norm } from "./actualites.mjs";
const FLUX = [["Frandroid", "https://www.frandroid.com/bons-plans/feed"], ["01net", "https://www.01net.com/bons-plans/feed/"], ["Les Numériques", "https://www.lesnumeriques.com/bon-plan/rss.xml"], ["Clubic", "https://www.clubic.com/feed/bons-plans.rss"], ["Phonandroid", "https://www.phonandroid.com/feed"]];
const JOURS = 4, PRIX = /\d\s?(€|euros?)|\d\s?%|promo|solde|remise|brad|prix (cass|en chute|mini)|moins cher/i;
// Un même flux mêle offres et articles : on garde ce que le média classe lui-même en bon plan, ou un titre avec un rabais clair.
const estOffre = a => /\/bons?-plans?[\/-]|\/[^/]*bon-plan-/.test(new URL(a.url).pathname) && PRIX.test(a.titre) || /^bon plan/i.test(a.titre) || /(à|de) -\s?\d+\s?%|€ de remise/i.test(a.titre);
const THEMES = [
  ["jeux", /\b(ps5|ps6|playstation|xbox|nintendo|switch|manette|jeu video|jeux video|steam|console)\b/], ["jouets", /\b(lego|playmobil|jouets?|peluche|figurine)\b/],
  ["electro", /aspirateur|air ?fryer|friteuse|robot (laveur|cuiseur|patissier|tondeuse)|lave |frigo|refrigerateur|cafetiere|machine a cafe|micro ondes|climatiseur|purificateur|radiateur|dyson|ecovacs|roborock|dreame|deebot|moulinex/],
  ["sport", /\b(velo|trottinette|tapis de course|garmin|fitness|musculation)\b/], ["mode", /\b(chaussures|baskets|sneakers|veste|manteau|vetements?)\b/], ["beaute", /\b(rasoir|tondeuse|seche cheveux|parfum|epilateur|brosse a dents|masque led)\b/],
  ["maison", /\b(matelas|canape|perceuse|ampoules?|luminaire|outils?|visseuse|bureau assis)\b/], ["voyage", /\b(esim|valise|voyage|vols?)\b/]];
export const theme = t => THEMES.find(([, r]) => r.test(norm(t)))?.[0] || "tech";
export function range(lus, now = Date.now()) {
  const vu = new Set();
  return lus.flatMap(([s, L]) => L.filter(a => a.t <= now + 36e5 && now - a.t < JOURS * 864e5 && estOffre(a) && !/codes? promo les plus/i.test(a.titre)).map(a => ({ t: a.titre.replace(/^bon plan\s*:\s*/i, "").replace(/\s*[\p{Extended_Pictographic}\uFE0F]+\s*$/u, "").replace(/^./, c => c.toUpperCase()), u: a.url.replace(/#xtor.*$/, ""), s, d: new Date(a.t).toISOString(), k: theme(a.titre) })))
    .sort((a, b) => b.d.localeCompare(a.d)).filter(a => !vu.has(a.u) && vu.add(a.u)).slice(0, 80);
}
// Nom exact du produit : la marque et les mots du modèle qui la suivent, seulement si un chiffre le précise.
const MARQUES = "Samsung|Galaxy|Apple|iPhone|iPad|MacBook|AirPods|Sony|JBL|Bose|Google Pixel|Pixel|Xiaomi|Redmi|Poco|Honor|Oppo|OnePlus|Nothing Phone|Motorola|Anker|Ugreen|Fujifilm|Instax|Canon|Nikon|GoPro|DJI|Garmin|Fitbit|HP|Dell|Lenovo|Asus|Acer|MSI|Microsoft|Surface|Xbox|PlayStation|PS5|Nintendo|Switch|Steam Deck|LG|TCL|Hisense|Philips|Dyson|Shark|Roborock|Ecovacs|Dreame|Narwal|iRobot|Roomba|Moulinex|Ninja|Seb|AKG|Sennheiser|Marshall|Sonos|Shokz|Logitech|Razer|Kindle|LEGO|Navee|Segway";
export function modele(t) {
  const m = new RegExp(`\\b(?:${MARQUES})\\b.*`).exec(t.replace(/[«»"“”].*$/, "")); if (!m) return "";
  const L = []; for (const w of m[0].split(/\s+/)) { const c = w.replace(/[(:,;].*$/, ""), fin = c !== w; if (!c || !/^[A-Z0-9]|^(?:i[PRM]\w+|mini|max|pro|ultra)$/.test(c) || /^\d+([.,]\d+)?\s?(€|%|W|Go|To)$/i.test(c) || L.length > 5) break; L.push(c); if (fin) break; }
  return /\d/.test(L.join(" ")) && L.length > 1 ? L.join(" ") : "";
}
const PRECIS = new Set("pro plus max ultra mini fe lite air se slim edge neo classic".split(" ")), HORS = /\b(logo|wordmark|icon|screenshot|store|shop|box|packaging|event|launch|advert|vs|and|with|case|cover|series|chip|teardown|ios|receipt|ad|poster)\b| & /i;
// Une photo n'est gardée que si son titre nomme exactement ce modèle, seul.
export function bonne(nom, titre) {
  const n = norm(nom).split(" "), brut = titre.replace(/^File:|\.\w+$/g, "").replace(/_/g, " "), t = norm(brut).split(" ");
  const cles = n.length > 2 && /^(samsung|google|apple|sony|xiaomi|fujifilm)$/.test(n[0]) ? n.slice(1) : n;
  return !HORS.test(brut) && cles.every(w => t.includes(w)) && t.every(w => !PRECIS.has(w) || n.includes(w));
}
async function photo(nom) {
  const u = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", generator: "search", gsrsearch: nom + " filetype:bitmap", gsrnamespace: "6", gsrlimit: "20", prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "250" });
  const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (photos libres de produits)" }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error("HTTP " + r.status);
  const P = ((await r.json()).query?.pages || []).sort((a, b) => a.index - b.index), p = P.find(p => bonne(nom, p.title)), i = p?.imageinfo?.[0], M = i?.extmetadata || {}, sans = x => String(x || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!i?.thumburl || !/^(cc|public domain|pd)/i.test(M.LicenseShortName?.value || "")) return null;
  return { i: i.thumburl, p: i.descriptionurl, a: sans(M.Artist?.value).slice(0, 60) || "auteur non précisé", l: M.LicenseShortName.value };
}
if (process.argv[1]?.endsWith("offres.mjs")) {
  const lus = await Promise.all(FLUX.map(async ([s, u]) => { try { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (lecteur RSS)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); return [s, lire(await r.text())]; } catch (e) { console.log(s, ":", e.message); return [s, []]; } }));
  const o = range(lus), vus = {}; for (const x of o) { const n = modele(x.t); if (!n) continue; try { if (!(n in vus)) { vus[n] = null; vus[n] = await photo(n); await new Promise(z => setTimeout(z, 300)); } if (vus[n]) x.ph = vus[n]; } catch (e) { console.log("Photo", n, ":", e.message); } }
  console.log("Photos :", Object.entries(vus).map(([n, p]) => n + (p ? " → " + p.p : " : aucune")).join(" | ")); mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/offres.json", JSON.stringify({ lu: new Date().toISOString(), o })); console.log(o.length, "offres,", lus.map(([s, L]) => s + " " + o.filter(x => x.s === s).length).join(", "));
}
