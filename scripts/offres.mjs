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
if (process.argv[1]?.endsWith("offres.mjs")) {
  const lus = await Promise.all(FLUX.map(async ([s, u]) => { try { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (lecteur RSS)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); return [s, lire(await r.text())]; } catch (e) { console.log(s, ":", e.message); return [s, []]; } }));
  const o = range(lus); mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/offres.json", JSON.stringify({ lu: new Date().toISOString(), o })); console.log(o.length, "offres,", lus.map(([s, L]) => s + " " + o.filter(x => x.s === s).length).join(", "));
}
