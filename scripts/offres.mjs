// Essai, une seule lecture : quels médias publient des offres dans leur flux public, et leur robots.txt l'autorise-t-il ?
import { lire } from "./actualites.mjs";
const M = `Frandroid|https://www.frandroid.com/bons-plans/feed https://www.frandroid.com/feed
Clubic|https://www.clubic.com/feed/bons-plans.rss https://www.clubic.com/feed/news.rss
Elle|https://www.elle.fr/rss.xml https://www.elle.fr/feed
Numerama|https://www.numerama.com/bons-plans/feed/ https://www.numerama.com/feed/
01net|https://www.01net.com/bons-plans/feed/ https://www.01net.com/feed/
Les Numériques|https://www.lesnumeriques.com/bon-plan/rss.xml https://www.lesnumeriques.com/rss.xml
Phonandroid|https://www.phonandroid.com/bons-plans/feed https://www.phonandroid.com/feed
Journal du Geek|https://www.journaldugeek.com/bons-plans/feed/ https://www.journaldugeek.com/feed/
Presse-citron|https://www.presse-citron.net/bons-plans/feed/ https://www.presse-citron.net/feed/
Jeuxvideo.com|https://www.jeuxvideo.com/rss/rss-bons-plans.xml https://www.jeuxvideo.com/rss/rss.xml
Gameblog|https://www.gameblog.fr/rssmap/rss_bonsplans.xml https://www.gameblog.fr/rssmap/rss_all.xml
Marie Claire|https://www.marieclaire.fr/rss.xml https://www.marieclaire.fr/feed
Le Parisien|https://feeds.leparisien.fr/leparisien/rss/guide-d-achat https://feeds.leparisien.fr/leparisien/rss
Futura|https://www.futura-sciences.com/rss/bons-plans/actualites.xml https://www.futura-sciences.com/rss/actualites.xml`.split("\n").map(l => l.split("|"));
const UA = "InfosDuMonde/1.0 (lecteur RSS)", get = u => fetch(u, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(15000) });
// Règles du groupe « * » : la plus longue l'emporte.
function permis(txt, chemin) {
  let actif = false, suite = false; const R = [];
  for (const l of txt.split(/\r?\n/)) { const m = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(l); if (!m) continue; const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === "user-agent") { if (!suite) actif = false; if (v === "*") actif = true; suite = true; } else { suite = false; if (actif && v) R.push([k === "allow", v]); } }
  const ok = R.filter(([, p]) => new RegExp("^" + p.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\?\$$/, "$")).test(chemin)).sort((a, b) => b[1].length - a[1].length || b[0] - a[0]);
  return !ok.length || ok[0][0];
}
const OFFRE = /\d\s?(€|euros?)|-\s?\d+\s?%|\d+\s?%|promo|solde|bon plan|remise|r[ée]duction|prix (cass|en chute|mini)|moins cher/i;
const res = await Promise.all(M.map(async ([n, us]) => { const T = [];
  for (const u of us.split(" ")) { const { origin, pathname } = new URL(u);
    try { const b = await get(origin + "/robots.txt"); if (!b.ok && b.status !== 404) { T.push(`robots ${b.status}, on ne lit pas`); continue; }
      if (b.ok && !permis(await b.text(), pathname)) { T.push("interdit par robots.txt : " + pathname); continue; }
      const r = await get(u); if (!r.ok) { T.push(`${r.status} ${pathname}`); continue; }
      const L = lire(await r.text()); if (!L.length) { T.push("vide " + pathname); continue; }
      const O = L.filter(x => OFFRE.test(x.titre)); return `## ${n} : ${L.length} titres, ${O.length} offres (${pathname})\n` + O.slice(0, 10).map(x => "  - " + JSON.stringify(x).slice(0, 230)).join("\n") + (T.length ? "\n  essais : " + T.join(" ; ") : "");
    } catch (e) { T.push(e.message + " " + pathname); } }
  return `## ${n} : rien. ${T.join(" ; ")}`; }));
console.log(res.join("\n"));
