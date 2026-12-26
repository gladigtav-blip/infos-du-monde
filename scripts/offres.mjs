// Prépare site/data/offres.json : les offres repérées par des médias, lues dans leurs flux publics (titre et lien seulement).
import { writeFileSync, mkdirSync } from "node:fs";
import { lire, norm, texte } from "./actualites.mjs";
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
  return lus.flatMap(([s, L]) => L.filter(a => a.t <= now + 36e5 && now - a.t < JOURS * 864e5 && estOffre(a) && !/codes? promo les plus/i.test(a.titre)).map(a => ({ t: a.titre.replace(/^bon plan\s*:\s*/i, "").replace(/\s*[\p{Extended_Pictographic}\uFE0F]+\s*$/u, "").replace(/^./, c => c.toUpperCase()), u: a.url.replace(/#xtor.*$/, ""), s, ou: ou(a.titre, a.pr), d: new Date(a.t).toISOString(), k: theme(a.titre) })))
    .sort((a, b) => b.d.localeCompare(a.d)).filter(a => !vu.has(a.u) && vu.add(a.u)).slice(0, 80);
}
// Nom exact du produit : la marque et les mots du modèle qui la suivent, seulement si un chiffre le précise.
const MARQUES = "Samsung|Galaxy|Apple|iPhone|iPad|MacBook|AirPods|Sony|JBL|Bose|Google Pixel|Pixel|Xiaomi|Redmi|Poco|Honor|Oppo|OnePlus|Nothing Phone|Motorola|Anker|Ugreen|Fujifilm|Instax|Canon|Nikon|GoPro|DJI|Garmin|Fitbit|HP|Dell|Lenovo|Asus|Acer|MSI|Microsoft|Surface|Xbox|PlayStation|PS5|Nintendo|Switch|Steam Deck|LG|TCL|Hisense|Philips|Dyson|Shark|Roborock|Ecovacs|Dreame|Narwal|iRobot|Roomba|Moulinex|Ninja|Seb|AKG|Sennheiser|Marshall|Sonos|Shokz|Logitech|Razer|Kindle|LEGO|Navee|Segway";
export function modele(t) {
  const m = new RegExp(`\\b(?:${MARQUES})\\b.*`).exec(t.replace(/[«»"“”].*$/, "")); if (!m) return "";
  const L = []; for (const w of m[0].split(/\s+/)) { const c = w.replace(/[(:,;].*$/, ""), fin = c !== w; if (!c || !/^[A-Z0-9]|^(?:i[PRM]\w+|mini|max|pro|ultra)$/.test(c) || /^\d+([.,]\d+)?\s?(€|%|W|Go|To)$/i.test(c) || L.length > 5) break; L.push(c); if (fin) break; }
  return /\d/.test(L.join(" ")) && L.length > 1 ? L.join(" ") : "";
}
const PRECIS = new Set("pro plus max ultra mini fe lite air se slim edge neo classic".split(" ")), HORS = /\b(logo|wordmark|icon|screenshot|store|shop|box|packaging|event|launch|advert|vs|and|with|case|cover|series|chip|teardown|ios|receipt|ad|poster|buttons?|control|acting|usb|left|right|side|test|screen|compare|selfie|front|camera of)\b| & /i;
// Une photo n'est gardée que si son titre nomme exactement ce modèle, seul.
const cles = nom => { const n = norm(nom).split(" "); return n.length > 2 && /^(samsung|google|apple|sony|xiaomi|fujifilm)$/.test(n[0]) ? n.slice(1) : n; };
export function bonne(nom, titre) {
  const n = norm(nom).split(" "), brut = titre.replace(/^File:|\.\w+$/g, "").replace(/_/g, " "), t = norm(brut).split(" ");
  return !HORS.test(brut) && cles(nom).every(w => t.includes(w)) && t.every(w => !PRECIS.has(w) || n.includes(w));
}
async function photo(nom) {
  const u = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", generator: "search", gsrsearch: `intitle:"${cles(nom).join(" ")}" filetype:bitmap`, gsrnamespace: "6", gsrlimit: "50", prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "250" });
  let r; for (let k = 0; k < 3; k++) { r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (photos libres de produits)" }, signal: AbortSignal.timeout(15000) }); if (r.status !== 429) break; await new Promise(z => setTimeout(z, Math.min(+r.headers.get("retry-after") || 5, 10) * 1000)); } if (!r.ok) throw new Error("HTTP " + r.status);
  const P = ((await r.json()).query?.pages || []).sort((a, b) => a.index - b.index), B = P.filter(p => bonne(nom, p.title)), p = B.find(p => /\b(rear|back)\b/i.test(p.title) && !/camera/i.test(p.title)) || B[0], i = p?.imageinfo?.[0], M = i?.extmetadata || {}, sans = x => String(x || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!i?.thumburl || !/^(cc|public domain|pd)/i.test(M.LicenseShortName?.value || "")) return null;
  return { i: i.thumburl, p: i.descriptionurl, a: sans(M.Artist?.value).slice(0, 60) || "auteur non précisé", l: M.LicenseShortName.value };
}
// Où trouver l'offre : l'enseigne nommée dans le titre, sinon dans la présentation donnée par le flux. Rien n'est deviné.
const ENSEIGNES = "Amazon|Boulanger|Darty|Fnac|Cdiscount|Rue du Commerce|Rakuten|AliExpress|Electro Dépôt|E\\.Leclerc|Leclerc|Carrefour|Auchan|Conforama|But|LDLC|Materiel\\.net|Cybertek|TopAchat|Grosbill|Back Market|Pearl|Micromania|Decathlon|Leroy Merlin|Castorama|Ikea|Miravia|Temu|Joybuy|Bouygues Telecom|SFR|RED by SFR|Sosh|Orange|Free|La Poste Mobile|Baseus|Samsung|Dell|HP|Lenovo|Intego|NordPass|NordVPN|CyberGhost|Surfshark|Proton|Ubigi|IONOS";
export function ou(titre, presente = "") {
  const pres = t => new RegExp(`(?:\\b(?:chez|sur)(?: le site (?:de |d'|d’))?|\\bdisponible (?:chez|sur)|boutique (?:de |d'|d’)?)\\s*(${ENSEIGNES})(?![\\w-])`).exec(t)?.[1], serv = /\b(NordPass|NordVPN|CyberGhost|Surfshark|Proton|Ubigi|IONOS|RED by SFR)\b/.exec(titre)?.[1];
  return pres(titre) || serv || pres(presente) || "";
}
const presente = xml => { const M = new Map(); for (const x of xml.split(/<(?=(?:item|entry)[\s>])/).slice(1)) { const l = lire("<" + x.replace(/^</, ""))[0]; if (l) M.set(l.url, texte([...x.matchAll(/<(description|summary|content:encoded|content)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g)].map(m => m[2]).join(" ")).slice(0, 6000)); } return M; };
if (process.argv[1]?.endsWith("offres.mjs")) {
  const lus = await Promise.all(FLUX.map(async ([s, u]) => { try { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (lecteur RSS)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); const xml = await r.text(), P = presente(xml); return [s, lire(xml).map(a => ({ ...a, pr: P.get(a.url) || "" }))]; } catch (e) { console.log(s, ":", e.message); return [s, []]; } }));
  const o = range(lus); let m = {}; try { if (process.env.OFFRES) m = (await (await fetch(process.env.OFFRES, { signal: AbortSignal.timeout(15000) })).json()).m || {}; } catch (e) { console.log("Pas de version précédente :", e.message); }
  // Chaque modèle n'est cherché qu'une fois par semaine, et dix au plus par passage.
  const noms = new Map(o.map(x => [x, modele(x.t)])), utiles = new Set(noms.values()), jour = Date.now() / 864e5; m = Object.fromEntries(Object.entries(m).filter(([n, v]) => utiles.has(n) && jour - v.j < 7)); let n10 = 0;
  for (const n of utiles) if (n && !m[n] && n10++ < (+process.env.PHOTOS || 10)) try { m[n] = { j: Math.floor(jour), ph: await photo(n) }; await new Promise(z => setTimeout(z, 1500)); } catch (e) { console.log("Photo", n, ":", e.message); if (/429/.test(e.message)) break; }
  for (const x of o) { const ph = m[noms.get(x)]?.ph; if (ph) x.ph = ph; }
  console.log("Photos :", Object.entries(m).map(([n, v]) => n + (v.ph ? " → " + v.ph.p : " : aucune")).join(" | ")); console.log("Où :", o.map(x => x.ou || "?").join(", "));
  mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/offres.json", JSON.stringify({ lu: new Date().toISOString(), o, m })); console.log(o.length, "offres,", lus.map(([s, L]) => s + " " + o.filter(x => x.s === s).length).join(", "));
}
