// Prépare site/data/cine.json : films en salle et à venir (Wikipédia et Wikidata), bandes-annonces (chaînes YouTube officielles).
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { norm, texte, jourP } from "./actualites.mjs";

export const CHAINES = { "UCwXc5G-RAKu9oC2yO4cXmuw": "AlloCiné", "UC_i8X3p8oZNaik8X513Zn1Q": "FilmsActu", "UCZ0o1IeuSSceEixZbSATWtw": "Warner Bros. France", "UC2I1RkNIDzTCAWB8M7BbAQw": "Sony Pictures France", "UCgBl5P2pybImwvroU8fK2Zw": "Paramount Pictures France", "UCKnyzIyfL5Zj7cHhcC6bTyg": "Gaumont", "UCmLpWGO9eyDugKPxLSYW3kQ": "20th Century Studios FR", "UCWeGmNiIrrqcDYdLh9sjVDg": "Marvel FR", "UCGVrjz7s7ui-c4BHZ155Ylg": "Pathé", "UCV1bnw3keR-u71KOZh2ak8Q": "Ad Vitam", "UCf9ebFD0v4xJNTshVXZOycw": "Apollo Films",
  "UChbOoefuXz17nioY3sgvZxQ": "Universal Pictures France", "UCAwwZRQ3NEOMyt8sot2A9Rw": "Le Pacte", "UCCKPoUe4nvn6H-HaoY2UM0g": "STUDIOCANAL France", "UCl01THIfTUqU2lMVgNG7mBQ": "Metropolitan Films", "UCY6zLKMdauZgU8BvqQipKcg": "Wild Bunch", "UCIMVZBs4uegC9eM-CqGSlfA": "UGC Distribution", "UC2bgHTFpnjd6LHGyBtAOYWQ": "Eurozoom", "UCZ-TP7kN2zasu9f_ORRXUfw": "Bac Films", "UCT4EwnjIB8Iclg0TbsdD53w": "ARP Sélection", "UCjT5jwozFGn0UmXfR1jrpxA": "Gebeka Films", "UC7Gi9iRBplAbLvAHSBB7dQA": "Dulac Distribution", "UCXmtohIiPCcbW0OJsEYYMpg": "The Jokers", "UCLuGnNY8cOokcqJgPQPt1dA": "Condor", "UCX5R-_DaidMIv3Hmp_FY5CQ": "Origin Films" };
const AVANT = 63, APRES = 330, MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
const UA = { "user-agent": "InfosDuMonde/1.0 (page de cinéma)" };
const lit = async (u, n = 2) => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(30000) }); if (n && (r.status === 429 || r.status === 503)) { await new Promise(z => setTimeout(z, Math.min(+r.headers.get("retry-after") || 5, 20) * 1000)); return lit(u, n - 1); } if (!r.ok) throw new Error("HTTP " + r.status + " " + u.slice(0, 80)); return r; };
const wiki = async p => (await lit("https://fr.wikipedia.org/w/api.php?format=json&formatversion=2&maxlag=5&" + new URLSearchParams(p))).json();
const paquets = (L, n) => Array.from({ length: Math.ceil(L.length / n) }, (_, i) => L.slice(i * n, i * n + n));
export const plus = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);

// « 31 mars 2027 », « 1er|avril|2027 »… vers 2027-03-31.
export function date(s, an) {
  const m = norm(String(s).replace(/\|/g, " ")).match(/\b(\d{1,2})(?: ?er)? ([a-z]+)(?: (\d{4}))?/), k = m ? MOIS.indexOf(m[2]) : -1, y = m?.[3] || an;
  return k < 0 || !y || +m[1] > 31 ? "" : `${y}-${String(k + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}
// Texte lisible à partir du code d'une page de Wikipédia.
export function clair(s) {
  s = String(s ?? "").replace(/<!--[\s\S]*?-->/g, "").replace(/<ref[^>]*\/>/g, "").replace(/<ref[\s\S]*?<\/ref>/g, "").replace(/<br\s*\/?>/gi, ", ");
  s = s.replace(/\{\{(?:lang|langue)\|[\w-]+\|(?:texte=)?([^{}|]*)[^{}]*\}\}/gi, "$1").replace(/\{\{(?:citation|guil|incise|nobr|nombre|unité|date-?\+?|1er|n°)\|([^{}|]*)(?:\|([^{}|]*))?[^{}]*\}\}/gi, "$1 $2").replace(/\{\{1er\}\}/g, "1er").replace(/\{\{(\w{1,3})e\}\}/g, "$1e").replace(/\{\{(s2?-?|-s-?)\|([IVX]+)[^{}]*\}\}/gi, (_, k, n) => n + "e" + (/^s-?$/i.test(k) ? " siècle" : ""));
  for (let i = 0; i < 4; i++) s = s.replace(/\{\{[^{}]*\}\}/g, "");
  s = s.replace(/\[\[(?:Fichier|File|Image):[^\]]*\]\]/gi, "").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/\[https?:\S+ ?([^\]]*)\]/g, "$1");
  return texte(s.replace(/'{2,}/g, "")).replace(/\s+([,.)])/g, "$1").replace(/(?:, )+/g, ", ").replace(/^[,\s*]+|[,\s*]+$/g, "");
}
const PAYSC = { USA: "États-Unis", FRA: "France", GBR: "Royaume-Uni", BEL: "Belgique", DEU: "Allemagne", ITA: "Italie", ESP: "Espagne", CAN: "Canada", JPN: "Japon", CHE: "Suisse", RDC: "RD Congo" };
const paysD = s => [...new Set([...s.matchAll(/\{\{drapeau\|([^}|]+)/gi)].map(m => PAYSC[m[1].trim()] || m[1].trim()))];
const lienW = s => { const m = s.match(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/); return m ? [m[1].trim(), (m[2] || m[1]).trim()] : null; };

// Tableaux « Principales sorties en France » de la page « 2026 au cinéma ».
export function sorties(w, an) {
  const out = [], a = w.search(/==\s*Principales sorties/); if (a < 0) return out; let d = "";
  for (const l of w.slice(a).split("\n")) {
    if (/^==[^=]/.test(l) && !/Principales sorties/.test(l)) break;
    if (!/^\|(?![-}])/.test(l)) continue;
    const c = l.slice(1).split("||").map(x => x.trim()), t0 = c.findIndex(x => /''/.test(x)); if (t0 < 0 || c.length < t0 + 3) continue;
    for (const x of c.slice(0, t0)) d = date(clair(x.replace(/^[^|[{]*\|(?!\|)/, "")), an) || d;
    const L = lienW(c[t0]), titre = clair(c[t0]).replace(/\s*†$/, ""); if (!titre || !d) continue;
    out.push({ t: titre, d, w: L ? L[0] : "", p: paysD(c[t0 + 1]), r: clair(c[t0 + 2]).replace(/, et /g, " et "), a: clair(c[t0 + 3] || "") });
  }
  return out;
}
const champ = (w, k) => { const m = w.match(new RegExp(`\\n\\s*\\|\\s*(?:${k})\\s*=((?:(?!\\n\\s*\\|\\s*[\\wéèàûô' -]+\\s*=|\\n\\}\\})[\\s\\S])*)`, "i")); return m ? m[1].trim() : ""; };
const liste = (s, n) => clair(s.replace(/\n\s*\*?/g, "<br>")).split(/\s*,\s*/).filter(Boolean).slice(0, n).join(", ");
export function fiche(w) {
  const f = {}, g = liste(champ(w, "genre"), 3), du = champ(w, "durée|duree");
  if (g && g.length < 70) f.g = g[0].toUpperCase() + g.slice(1).toLowerCase();
  const m = du.match(/dur[ée]e\|(\d+)\|(\d+)/i) || du.match(/(\d+)\s*h\s*(\d*)/), n = m ? +m[1] * 60 + +(m[2] || 0) : +(clair(du).match(/(\d{2,3})\s*min/) || du.match(/\b(\d{2,3})\b/) || [])[1]; if (n > 39 && n < 400) f.m = n;
  f.r = liste(champ(w, "réalisation|réalisateur|realisateur"), 3); f.a = liste(champ(w, "acteur|acteurs"), 3); f.p = liste(champ(w, "pays"), 4).split(", ").filter(x => x && x.length < 25).map(x => PAYSC[x] || x);
  const s = w.match(/\n==\s*(?:Synopsis|Résumé|Résumé et accroche|Synopsis et détails|Intrigue|Argument)[^=\n]*==\s*\n([\s\S]*?)(?=\n==[^=]|$)/i);
  if (s) { const T = clair(s[1].replace(/(^|\n)===[^\n]*/g, "\n").replace(/\n[*:]+ */g, " ").split(/\n\s*\n/).map(x => x.trim()).find(x => clair(x).length > 60) || ""); let c = ""; for (const p of T.match(/[^.!?…]+(?:[.!?…]+["» ]*|$)/g) || []) { if (c && (c + p).length > 330) break; c += p; } if (c.length > 40) f.s = c.length > 480 ? c.slice(0, 470).replace(/\s+\S*$/, "") + "…" : c.trim(); }
  for (const l of w.split("\n")) { const x = /^\s*[*:|]/.test(l) && l.match(/(?:\bFrance\b|FRA-d)[^\n]{0,60}?(?:\{\{date[^|}]*\|([^}]*)\}\}|(\d{1,2}(?:er)? \[?\[?[a-zéû]+\]?\]? \[?\[?20\d\d))/i); if (x && !/festival|mostra|berlinale|avant-première|\bVOD\b|netflix|prime video/i.test(l)) { const d = date((x[1] || x[2]).replace(/[[\]]/g, "")); if (d) { f.d = d; break; } } }
  return f;
}
const ENTREES = s => +(s.match(/formatnum:\s*(\d+)/) || [])[1] || 0;
export function boxoffice(w) {
  const a = w.search(/==\s*Films sortis/), T = w.slice(a).split(/\n==[^=]/).slice(0, 2).join("\n"), out = [];
  for (const l of T.split(/\n\|-/)) { const t = l.match(/(?<!')''(?!')(\[\[[\s\S]*?\]\]|[^'\n]+)''(?!')/), n = ENTREES(l); if (t && n) out.push({ t: clair(t[1]), n, salle: /FFD700|gold/i.test(l) ? 1 : 0 }); }
  const S = w.slice(w.search(/==\s*Box-office par semaine/)); let sem = null, t = ""; if (S.length < w.length) for (const l of S.split(/\n\|-/)) { const d = l.match(/\{\{date\|([^}]*)\}\}/), x = l.match(/(?<!')''(?!')(\[\[[\s\S]*?\]\]|[^'\n]+)''(?!')/), n = ENTREES(l); if (x) t = clair(x[1]); if (d && n) sem = { d: date(d[1]), t, n }; }
  return { au: date((w.match(/arrêté au\s*\{\{date\|([^}]*)\}\}/i) || [])[1] || ""), l: out.sort((x, y) => y.n - x.n).slice(0, 20), sem };
}

// --- Bandes-annonces ---
const BA = /bande[\s-]*annonce|trailer|teaser/i, NON = /toutes les bandes|making|r[ée]action|jeu[\s-]vid[ée]o|gameplay|saison \d|s[ée]rie\b|netflix|prime video|disney\+|\bVOD\b|parodie|spot|#short|suisse|official trailer/i;
export function flux(x, ch) {
  return x.split("<entry>").slice(1).map(e => ({ id: (e.match(/<yt:videoId>([\w-]{11})</) || [])[1], v: texte((e.match(/<title>([\s\S]*?)<\/title>/) || [])[1]), j: (e.match(/<published>([\d-]{10})/) || [])[1], c: ch })).filter(v => v.id && v.j && BA.test(v.v) && !NON.test(v.v));
}
export const nomBA = v => v.replace(/^([^a-zà-ÿ]{4,}) de [A-ZÀ-Ü][a-zà-ÿ].*$/, "$1").split(/\s*[|⎮[(]|\sI\s+(?=bande|teaser)|\s[-–]\s*(?=(?:nouvelle |derni[èe]re |ultime |premi[èe]re )?(?:bande|trailer|teaser|official|officiel))|\s*(?:nouvelle |derni[èe]re |ultime |premi[èe]re )?(?:bande[\s-]*annonce|teaser|trailer)/i)[0].replace(/[\s:–-]+$/, "").trim();
const VERS = v => /VOST|\bVO\b/i.test(v) ? "VOST" : /\bVF\b/i.test(v) ? "VF" : "";
export function trouve(titre, BAS, d) {
  const n = norm(titre), L = BAS.filter(v => {
    const c = norm(nomBA(v.v)); if (!c || v.j > plus(d, 40) || v.j < plus(d, -720)) return false;
    const s = (a, b) => a.startsWith(b + " ") && b.split(" ").length > 1 && !/^(\d|ii|iii|iv)/.test(a.slice(b.length + 1)); return c === n || c === n.replace(/ le film$/, "") || s(c, n) || s(n, c);
  });
  return L.sort((a, b) => (VERS(b.v) !== "VOST") - (VERS(a.v) !== "VOST") || /teaser/i.test(a.v) - /teaser/i.test(b.v) || b.j.localeCompare(a.j))[0];
}

const nu = t => t.replace(/ \((?:film|téléfilm)[^)]*\)$/, "");
const crie = t => (t.match(/\p{Lu}/gu) || []).length > 2 * (t.match(/\p{Ll}/gu) || []).length, phrase = t => crie(t) ? t[0] + t.slice(1).toLowerCase() : t;

async function films(J, avant, noms) {
  const an = +J.slice(0, 4), ans = [...new Set([+plus(J, -AVANT).slice(0, 4), an, an + 1])], de = plus(J, -AVANT), a = plus(J, APRES), M = new Map(), cle = f => f.w || f.t;
  for (const y of ans) try { const w = (await wiki({ action: "parse", prop: "wikitext", redirects: 1, page: y + " au cinéma" })).parse?.wikitext; for (const f of sorties(w || "", y)) if (f.d >= de && f.d <= a) M.set(cle(f), f); } catch (e) { console.log("Page", y, e.message); }
  if (M.size < 15) throw new Error("Trop peu de films lus : " + M.size);
  // Films annoncés : la page de l'année suivante est souvent vide, on part de la catégorie.
  const cat = new Set(); for (const y of [an, an + 1]) { let suite = {}; for (let i = 0; i < 4 && suite; i++) { const r = await wiki({ action: "query", list: "categorymembers", cmnamespace: 0, cmlimit: 500, cmtitle: "Catégorie:Film dont la sortie est prévue en " + y, ...suite }); for (const x of r.query?.categorymembers || []) cat.add(x.title); suite = r.continue; } }
  const connus = new Set([...[...M.values()].map(f => norm(f.t)), ...[...cat].map(t => norm(nu(t)))]), essais = noms.filter(t => !connus.has(norm(t))).slice(0, 60).flatMap(t => [phrase(t), `${phrase(t)} (film, ${an + 1})`]);
  const pages = [...new Set([...[...M.values()].map(f => f.w).filter(Boolean), ...cat, ...essais])].slice(0, 1000), T = new Map(), vers = new Map();
  for (const l of paquets(pages, 40)) { const r = await wiki({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", redirects: 1, titles: l.join("|") }); for (const x of [...(r.query?.normalized || []), ...(r.query?.redirects || [])]) vers.set(x.from, x.to); for (const p of r.query?.pages || []) if (p.revisions) T.set(p.title, p.revisions[0].slots.main.content); }
  const reel = t => { for (let i = 0; i < 3 && vers.has(t); i++) t = vers.get(t); return t; };
  for (const t of cat) { if (M.has(t)) continue; const w = T.get(reel(t)), f = w && fiche(w); if (f?.d >= J && f.d <= a && !/Infobox (?:Série|Saison)/i.test(w)) M.set(t, { t: nu(t), w: t, r: f.r, a: f.a, p: f.p, d: f.d }); }
  const F = [...M.values()], ids = new Map();
  for (const l of paquets(F.map(f => f.w && reel(f.w)).filter(t => T.has(t)), 45)) try { const r = await (await lit("https://www.wikidata.org/w/api.php?" + new URLSearchParams({ action: "wbgetentities", format: "json", sites: "frwiki", props: "claims|sitelinks", sitefilter: "frwiki", titles: l.join("|") }))).json(); for (const e of Object.values(r.entities || {})) { const v = p => e.claims?.[p]?.[0]?.mainsnak?.datavalue?.value; if (e.sitelinks?.frwiki) ids.set(e.sitelinks.frwiki.title, { al: v("P1265"), yt: v("P1651") }); } } catch (e) { console.log("Wikidata", e.message); }
  for (const f of F) { const t = f.w && reel(f.w), w = T.get(t); if (w) { const x = fiche(w); f.g = x.g; f.m = x.m; f.s = x.s; f.a ||= x.a; f.r ||= x.r; if (!f.p?.length) f.p = x.p; f.w = t; } else f.w = ""; const i = ids.get(t); if (/^\d+$/.test(i?.al)) f.al = i.al; if (/^[\w-]{11}$/.test(i?.yt)) f.yt = i.yt; }
  // Fiches des films connus par leur bande-annonce, mais sans date de sortie en France sur Wikipédia.
  const vues = new Set(noms.map(norm)), pagesF = {}; for (const [t, w] of T) { const k = norm(nu(t)); if (vues.has(k) && !F.some(f => f.w === t) && /Infobox Cinéma/i.test(w) && new RegExp(`\\b(?:${an}|${an + 1})\\b`).test(w.slice(0, 5000))) { const { d, ...x } = fiche(w); pagesF[k] = { ...x, t: nu(t), w: t }; } }
  let box = avant?.box || null; for (const y of [an, an - 1]) try { const w = (await wiki({ action: "parse", prop: "wikitext", redirects: 1, page: "Box-office France " + y })).parse?.wikitext, b = w && boxoffice(w); if (b?.l.length > 4) { box = { an: y, ...b }; break; } } catch (e) { console.log("Box-office", y, e.message); }
  return { films: F.sort((x, y) => x.d.localeCompare(y.d) || x.t.localeCompare(y.t, "fr")), box, pages: pagesF };
}

export async function cinema(avant, graine = []) {
  const J = jourP(Date.now()), at = new Date().toISOString(); let base = avant;
  const V = new Map([...graine, ...(avant?.ba || [])].map(v => [v.id, v]));
  await Promise.all(Object.entries(CHAINES).flatMap(([id, n]) => ["playlist_id=UULF" + id.slice(2), "channel_id=" + id].map(async q => { try { for (const v of flux(await (await lit("https://www.youtube.com/feeds/videos.xml?" + q)).text(), n)) V.set(v.id, v); } catch (e) { console.log("YouTube", n, e.message); } })));
  const ba = [...V.values()].filter(v => v.j > plus(J, -720)).sort((a, b) => b.j.localeCompare(a.j)).slice(0, 900);
  // Les films changent peu : ils sont relus toutes les cinq heures, les bandes-annonces à chaque passage.
  if (!avant?.films?.length || Date.now() - Date.parse(avant.lu) > 5 * 36e5) try { base = { ...await films(J, avant, [...new Set(ba.filter(v => v.j > plus(J, -240)).map(v => nomBA(v.v)))].filter(t => t && t.length < 70)), lu: at }; } catch (e) { console.log("Films :", e.message); if (!avant?.films?.length) throw e; }
  const L = base.films.filter(f => !f.n).map(({ b, ...f }) => { const v = trouve(f.t, ba, f.d); return v ? { ...f, b: { id: v.id, v: VERS(v.v), c: v.c } } : f.yt ? { ...f, b: { id: f.yt, v: "", c: "" } } : f; });
  // Une bande-annonce peut annoncer un film absent de Wikipédia, avec sa date ou son année dans le titre.
  const vus = new Set(L.map(f => norm(f.t))), N = new Map(), propre = new Map(ba.map(v => nomBA(v.v)).filter(t => t && !crie(t)).map(t => [norm(t), t]));
  for (const v of ba) {
    const t = nomBA(v.v), x = v.v.match(/au cin[ée]ma (?:le )?(\d{1,2}(?:er)? [a-zéû]+)( \d{4})?|le (\d{1,2}(?:er)? [a-zéû]+)( \d{4})? au cin[ée]ma/i), y = v.v.match(/\((20\d\d)\)/)?.[1];
    if (!t || t.length > 70 || vus.has(norm(t)) || L.some(f => f.b?.id === v.id)) continue;
    let d = ""; if (x) { const j = x[1] || x[3], a = +(x[2] || x[4] || 0); d = a ? date(j, a) : [0, 1].map(i => date(j, +v.j.slice(0, 4) + i)).find(z => z && z >= v.j && new Date(z).getUTCDay() === 3) || ""; }
    if (!d && y && y > J.slice(0, 4) && v.j > plus(J, -200)) d = y;
    if (!d || d.length > 4 && (d < plus(J, -AVANT) || d > plus(J, APRES))) continue;
    const k = norm(t); if ((N.get(k)?.d.length || 0) < d.length) N.set(k, { n: 1, t: propre.get(k) || phrase(t), d, w: "", p: [], r: "", a: "", ...base.pages?.[k] });
  }
  for (const f of N.values()) if (!L.some(x => f.w && x.w === f.w || norm(x.t) === norm(f.t))) { const v = trouve(f.t, ba, f.d.length > 4 ? f.d : plus(J, 300)); if (v) L.push({ ...f, b: { id: v.id, v: VERS(v.v), c: v.c } }); }
  // Certaines vidéos ne peuvent être lues que sur YouTube (e: 0), d'autres ont disparu ou ne sont pas des bandes-annonces.
  const etat = new Map([...V.values(), ...(avant?.films || []).map(f => f.b).filter(Boolean)].filter(v => v.e != null).map(v => [v.id, v])), voir = [...new Set([...L.map(f => f.b?.id), ...ba.slice(0, 80).map(v => v.id)])].filter(i => i && !etat.has(i)).slice(0, 150), mortes = new Set();
  for (const l of paquets(voir, 15)) await Promise.all(l.map(async id => { try { const r = await fetch("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + id, { headers: UA, signal: AbortSignal.timeout(15000) }), o = r.ok ? await r.json() : {}; if (r.ok || r.status === 401 || r.status === 403) etat.set(id, { e: r.ok ? 1 : 0, v: o.title, c: o.author_name }); else if (r.status === 404 || r.status === 400) mortes.add(id); } catch {} }));
  for (const f of L) if (f.b) { const x = etat.get(f.b.id); if (x?.w && !f.b.c) { f.b = x; continue; } if (mortes.has(f.b.id) || !f.b.c && !BA.test(x?.v || "")) { delete f.b; continue; } if (!f.b.c) f.b = { id: f.b.id, v: /VOST/i.test(x.v) ? "VOST" : /\bVF\b|bande[\s-]*annonce/i.test(x.v) ? "VF" : f.p?.includes("France") ? "" : "VO", c: x.c || "YouTube", w: 1 }; if (x) f.b.e = x.e; }
  for (const v of ba) if (etat.has(v.id)) v.e = etat.get(v.id).e;
  return { maj: at, lu: base.lu, films: L.sort((x, y) => (x.d + "-99").localeCompare(y.d + "-99")), box: base.box, pages: base.pages, ba: ba.filter(v => !mortes.has(v.id)).map(v => ({ ...v, n: nomBA(v.v), l: VERS(v.v) })) };
}

if (process.argv[1]?.endsWith("cinema.mjs")) {
  let avant = null, graine = []; try { if (process.env.CINE) avant = await (await lit(process.env.CINE)).json(); } catch (e) { console.log("Pas de version précédente :", e.message); }
  try { graine = JSON.parse(readFileSync(new URL("../src/bandes.json", import.meta.url))); } catch {}
  let r = avant; try { r = await cinema(avant, graine); } catch (e) { console.log("Cinéma non actualisé :", e.message); }
  if (r) { mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/cine.json", JSON.stringify(r)); console.log(r.films.length, "films,", r.films.filter(f => f.b).length, "avec bande-annonce,", r.films.filter(f => f.s).length, "avec résumé,", r.ba.length, "bandes-annonces"); }
}
