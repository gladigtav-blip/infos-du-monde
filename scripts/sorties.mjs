// Expositions, fêtes et spectacles du moment autour des villes de « Sorties en France », relevés une fois par jour.
// Sources : DATAtourisme et OpenAgenda (Licence Ouverte), Que faire à Paris (Ville de Paris, ODbL). Aucun compte n'est nécessaire.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const MAX = { ex: 150, fe: 60, sp: 80 }, PAR_LIEU = { ex: 12, fe: 4, sp: 3 }, KM = 12;
export const jourParis = (d = new Date()) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
const plus = (j, n) => new Date(Date.parse(j) + n * 864e5).toISOString().slice(0, 10), ecart = (a, b) => (Date.parse(b) - Date.parse(a)) / 864e5;
const net = s => String(s ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&(#39|rsquo|apos);/g, "'").replace(/&(quot|laquo|raquo);/g, '"').replace(/\s+/g, " ").trim();
const court = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
const cle = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const mots = k => net(Array.isArray(k) ? k.join(" ") : k).replace(/[;,]/g, " ");
const HORS = /don du sang|collecte de sang|c[ée]libataires|rando-resto|speed.?dating|recrutement|job dating|portes? ouvertes?|conseil municipal|r[ée]union publique|permanence|webinaire|formation|saison 20\d\d.?\/|handball|basket|\bligue\b|championnat|r[ée]seau professionnel|^cours |^stage|conf[ée]rence|^visite|^ateliers?\b|ateliers? (en famille|cr[ée]atif|de)|vacances de|\bclub\b|caf[ée] lecture|[ée]veil|lectures? d|est ouvert|heure du conte|animations? (enfants|famille|cont[ée]e|paroles)|livrets? jeux|collections? permanentes?|(parcours|expositions?) permanente?s?|march[ée] (traditionnel|de quartier|hebdomadaire|de plein|couvert|du (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche))|^march[ée]$|^balade |\d ans\)|visites? (cont|guid|flash|en famille)|1er dimanche/i, HORSL = /ehpad|mdph|h[ôo]pital|clinique|[ée]cole (primaire|maternelle|[ée]l[ée]mentaire)|coll[èe]ge |lyc[ée]e /i;
const EXPO = /\bexpos?\b|\bexpositions?\b|r[ée]trospective|vernissage/i;
const FETE = /march[ée]s? (de no[ëe]l|nocturne|artisanal|gourmand|des cr[ée]ateurs)|\bfestival|\bfoire\b|\bsalon d|brocante|vide.?grenier|carnaval\b|f[êe]te foraine|\bf[êe]tes? d|patinoire|illuminations|parade|feux? d.artifice|village de no[ëe]l|[ée]ph[ée]m[èe]re|pop.?up store|grande roue|c[ée]l[ée]brations? du nouvel an/i;
const SPEC = /concert|spectacle|th[ée][âa]tre|op[ée]ra|ballet|danse|cirque|humour|com[ée]die|musique|one.?man|magie|stand.?up|orchestre|r[ée]cital/i;
const SALLE = /mus[ée]e|mus[ée]um|galerie|fondation|archives|centre d.art|\bfrac\b|\bcapc\b|artoth[èe]que|sucri[èe]re|centre d.interpr[ée]tation|beaux.arts/i, PHARE = /mus[ée]e|mus[ée]um|palais|fondation|bourse de commerce|pompidou|\bcapc\b|\bfrac\b|sucri[èe]re|atelier des lumi[èe]res|bassins (des|de) lumi|carri[èe]res|halle|cit[ée] d|ch[âa]teau|abbaye|grande galerie|triennale|jeu de paume/i;
// Une exposition se reconnaît à son titre, à ses mots-clés ou au début de sa présentation ; le reste doit être court pour être éphémère.
export function genre(x) {
  const t = x.t + " " + x.k, duree = ecart(x.a, x.b);
  if (HORS.test(t) || HORSL.test(x.l) || !x.t || !x.a || !x.b || x.b < x.a) return "";
  // Les grandes expositions de musée durent parfois deux ans ; une année civile entière signale plutôt un parcours permanent.
  const max = SALLE.test(x.l) && !(x.a.endsWith("-01-01") && x.b.endsWith("-12-31")) ? 1000 : 550;
  if (x.cat && (x.cat === "ex" || EXPO.test(x.t) && !SPEC.test(x.t))) return duree <= max ? "ex" : "";
  if (x.cat && (duree <= 130 || !SALLE.test(x.l))) return duree <= 130 ? x.cat : "";
  if (FETE.test(x.t) && !EXPO.test(x.t) && duree <= 130) return "fe";
  if ((EXPO.test(t) || /\bexposition\b/i.test(x.d) && duree >= 5 || (SALLE.test(x.l) || /biblioth|m[ée]diath/i.test(x.l) && /photo|collection|peint|dessin|gravure|artiste/i.test(t + x.d)) && duree >= 14 && !SPEC.test(t)) && duree <= max) return "ex";
  if (!x.bil && duree >= 14 && duree <= max && !SPEC.test(t + " " + x.l) && /photograph|peintre|peintures?\b|sculpt|dessins?\b|gravure|artoth|plasticien|œuvres/i.test(t + " " + x.d) && !/concours|appel|adh[ée]sion|r[ée]sidence/i.test(t)) return "ex";
  if (x.bil || SPEC.test(t)) return duree <= 130 ? "sp" : "";
  return "";
}
const km = (a, b, c, d) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
// Les titres des billetteries finissent souvent par le lieu et la ville, déjà affichés à part.
const titre = (t, l) => { t = net(t).replace(/\s*[-–—,]\s*(en )?tourn[ée]e$/i, ""); const m = /^(.{6,}?)\s+[-–—]\s+([^–—]+)$/.exec(t); return m && l && cle(m[2]).split(" ").filter(w => w.length > 3).some(w => cle(l).includes(w)) ? m[1] : t; };
// La même sortie figure souvent dans deux agendas : on compare les mots du titre, l'endroit et les dates.
const VIDES = new Set("exposition expo de du des la le les l d un une et a au aux en par pour sur avec dans the photo photos photographies peintures presente visite".split(" "));
const sens = t => new Set(cle(t).split(" ").filter(w => w.length > 1 && !VIDES.has(w)));
const pareil = (p, q) => { if (p.g !== q.g || p.b < q.a || q.b < p.a || km(p.la, p.lo, q.la, q.lo) > 1.5) return false; let c = 0; for (const w of p.m) if (q.m.has(w)) c++; const n = Math.min(p.m.size, q.m.size); return n ? c / n >= .75 && (n > 1 || p.m.size === q.m.size) : cle(p.t) === cle(q.t); };
export function range(E, villes, J) {
  const R = {}, bons = [];
  for (const x of E) { x.g = genre(x); if (!x.g || x.b < J || x.a > plus(J, 30)) continue; x.t = titre(x.t, x.l); x.m = sens(x.t); bons.push(x); }
  for (const [n, la, lo] of villes) {
    const L = []; for (const x of bons) { if (Math.abs(x.la - la) > .3 || Math.abs(x.lo - lo) > .45) continue; const d = km(la, lo, x.la, x.lo); if (d > 30) continue; const s0 = L.find(o => o.x.g === x.g && x.g !== "ex" && cle(o.x.t) === cle(x.t) && km(o.x.la, o.x.lo, x.la, x.lo) < 1.5); if (s0) { const [p, q] = s0.x.a <= x.a ? [s0.x, x] : [x, s0.x]; if (p.a !== q.a || p.b !== q.b) s0.x = { ...p, pl: p.b < q.a ? 1 : p.pl || q.pl, b: p.b < q.a ? p.b : p.b > q.b ? p.b : q.b, d: p.d || q.d, u: p.u || q.u }; continue; }
      const o = L.find(o => pareil(o.x, x)); if (!o) L.push({ x: { ...x }, km: d }); else { if (x.b > o.x.b) o.x.b = x.b; if (x.a < o.x.a) o.x.a = x.a; o.x.u ||= x.u; o.x.d ||= x.d; o.x.gr ||= x.gr; } }
    const S = [];
    for (const g of ["ex", "fe", "sp"]) {
      const T = L.filter(o => o.x.g === g), P = T.filter(o => o.km <= KM), M = (P.length > 5 ? P : T).map(o => ({ ...o, dans: cle(o.x.v).startsWith(cle(n)) ? 0 : 1, ph: PHARE.test(o.x.l) ? 0 : 1 }))
        // D'abord ce qui est dans la ville et déjà ouvert, les grands lieux en tête, puis ce qui se termine le plus tôt.
        .sort((p, q) => p.dans - q.dans || (g === "ex" ? (p.x.a > J) - (q.x.a > J) || p.ph - q.ph || p.x.b.localeCompare(q.x.b) : (p.x.a > J ? p.x.a : J).localeCompare(q.x.a > J ? q.x.a : J) || p.x.b.localeCompare(q.x.b)));
      const lieux = {}; let c = 0; for (const { x } of M) { const l = cle(x.l); if (c >= MAX[g] || (lieux[l] = (lieux[l] || 0) + 1) > PAR_LIEU[g]) continue; c++; S.push({ g, t: court(x.t, 110), a: x.a, b: x.b, l: court(x.l, 70), v: x.v, d: court(x.d, 200), u: x.u, p: [Math.round(x.la * 1e4) / 1e4, Math.round(x.lo * 1e4) / 1e4], ...(x.gr ? { gr: 1 } : {}), ...(x.pl ? { pl: 1 } : {}) }); }
    }
    if (S.length) R[n] = S;
  }
  return R;
}
const lit = async (u, n = 3) => { try { return await lit1(u); } catch (e) { if (n <= 1) throw e; await new Promise(z => setTimeout(z, 4000)); return lit(u, n - 1); } };
const lit1 = async u => { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (agenda des sorties)" }, signal: AbortSignal.timeout(50000) }); if (!r.ok) throw new Error("HTTP " + r.status + " " + (await r.text()).slice(0, 200)); return r.json(); };
const ville = v => net(v).toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
const J = jourParis(), lien = u => /^https:\/\/[^\s"<>]+$/.test(u || "") ? u : "";
// Un tableur de plus de 100 Mo : il est lu ligne à ligne, guillemets compris, sans jamais tout découper d'un coup.
function* lignes(t) { let i = 0, c = [], n = t.length; while (i < n) { if (t[i] === '"') { let v = ""; for (;;) { const j = t.indexOf('"', i + 1); if (j < 0) return; v += t.slice(i + 1, j); if (t[j + 1] === '"') { v += '"'; i = j + 1; } else { i = j + 1; break; } } c.push(v); } else { let j = i; while (j < n && t[j] !== "," && t[j] !== "\n") j++; c.push(t.slice(i, j)); i = j; } if (t[i] === ",") { i++; if (t[i] === "\n" || i >= n) c.push(""); else continue; } yield c; c = []; i++; } }
const casse = t => t.length > 6 && t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t;
async function datatourisme() {
  const r = await fetch("https://www.data.gouv.fr/api/1/datasets/r/2c6023f2-ffce-4c1a-9728-bdc020e463b5", { headers: { "user-agent": "InfosDuMonde/1.0 (agenda des sorties)" }, signal: AbortSignal.timeout(100000) }); if (!r.ok) throw new Error("HTTP " + r.status);
  const o = []; let n = 0, h = null; for (const c of lignes((await r.text()).replace(/\r/g, ""))) {
    if (!h) { h = Object.fromEntries(c.map((x, i) => [x.replace(/^\uFEFF/, ""), i])); continue; } n++;
    const P = (c[h.Periodes_regroupees] || "").split("|").map(p => p.split("<->")).filter(p => /^\d{4}-\d\d-\d\d$/.test(p[0]) && p[1] >= J && p[0] <= plus(J, 31)); if (!P.length) continue;
    const k = c[h.Categories_de_POI] || "", cat = /#Exhibition|ExhibitionEvent/.test(k) ? "ex" : /#(Festival|TraditionalCelebration|FairOrShow|BricABrac|Market|Carnival|Parade|GarageSale|ChristmasMarket)|schema.org\/Festival/.test(k) ? "fe" : /#(ShowEvent|Concert|TheaterEvent|DanceEvent|MusicEvent|CircusEvent|Opera|Recital)|schema.org\/(MusicEvent|TheaterEvent|DanceEvent|ComedyEvent)/.test(k) ? "sp" : "", t = casse(net(c[h.Nom_du_POI])), v = ville((c[h.Code_postal_et_commune] || "").split("#")[1]), K = (c[h.Contacts_du_POI] || "").split("|").map(x => x.split("#")), adr = net(c[h.Adresse_postale]), nom = casse(net(K.find(x => SALLE.test(x[0]) || PHARE.test(x[0]))?.[0]));
    const la = +c[h.Latitude], lo = +c[h.Longitude]; if (!t || !la || !lo) continue; if (/SportsEvent|SportsCompetition|BusinessEvent|TrainingWorkshop/.test(k) && !cat) continue;
    o.push({ t, d: net(c[h.Description]), k: "", cat, a: P.map(p => p[0]).sort()[0], b: P.map(p => p[1]).sort().at(-1), la, lo, l: nom && cle(nom) !== cle(t) ? nom : adr || v, v, u: lien(K.map(x => x[1]).find(u => /^https:/.test(u || "")) || ""), gr: /\bgratuit|entr[ée]e libre/i.test(c[h.Description] || "") });
  }
  console.log("DATAtourisme", n, "actuels", o.length); return o;
}
const CHOA = "title_fr,description_fr,keywords_fr,conditions_fr,firstdate_begin,lastdate_end,location_coordinates,location_name,location_city,canonicalurl,status,attendancemode";
const lisOA = l => l.filter(x => x.location_coordinates && x.firstdate_begin && x.lastdate_end && !/annul|report|complet|cancel/i.test(JSON.stringify(x.status) || "") && !/^\W*(online|en ligne)/i.test(JSON.stringify(x.attendancemode) || "")).map(x => ({ t: net(x.title_fr), d: net(x.description_fr), k: mots(x.keywords_fr), a: jourParis(new Date(x.firstdate_begin)), b: jourParis(new Date(x.lastdate_end)), la: x.location_coordinates.lat, lo: x.location_coordinates.lon, l: net(x.location_name), v: ville(x.location_city), u: lien(x.canonicalurl), bil: /fnac|see ?ticket|ticketmaster/i.test(x.originagenda_title || ""), gr: /gratuit|entr[ée]e libre/i.test(net(x.conditions_fr)) }));
const DATES = `lastdate_end >= date'${J}' and firstdate_begin <= date'${plus(J, 31)}' and firstdate_begin >= date'${plus(J, -900)}'`;
async function openagenda() {
  const l = await lit("https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/evenements-publics-openagenda/exports/json?" + new URLSearchParams({ select: CHOA + ",originagenda_title", where: DATES + ' and location_countrycode = "FR"' }));
  console.log("OpenAgenda", l.length); return lisOA(l);
}
// Agendas locaux ouverts, pour les villes que les agendas nationaux couvrent mal.
const odsOA = (d, i, c = CHOA) => async () => lisOA(await lit(`https://${d}/api/explore/v2.1/catalog/datasets/${i}/exports/json?` + new URLSearchParams({ select: c, where: DATES })));
// Fiches Apidae : une exposition ou une fête par fiche, avec ses périodes d'ouverture.
const apidae = l => l.flatMap(x => {
  const i = x.informationsFeteEtManifestation || {}, L = x.localisation || {}, g = L.geolocalisation?.geoJson?.coordinates, C = [i.categories, i.typesManifestation, i.themes].flat().map(c => c?.libelleFr || "").join(" ");
  const P = (x.ouverture?.periodesOuvertures || []).filter(p => p.dateDebut && p.dateFin && p.dateFin >= J && p.dateDebut <= plus(J, 31)); if (!g || !P.length) return [];
  return [{ t: net(x.nom?.libelleFr), d: net(x.presentation?.descriptifCourt?.libelleFr), k: C, cat: /exposition/i.test(C) ? "ex" : "", a: P.map(p => p.dateDebut).sort()[0], b: P.map(p => p.dateFin).sort().at(-1), la: g[1], lo: g[0], l: net(L.adresse?.nomDuLieu || L.adresse?.adresse1 || L.adresse?.commune?.nom), v: ville(L.adresse?.commune?.nom), u: lien((x.informations?.moyensCommunication || []).find(m => m.type?.id === 205)?.coordonnees?.fr), gr: !!x.descriptionTarif?.gratuit }];
});
async function nice() {
  const r = (await lit("https://opendata.nicecotedazur.org/data/api/3/action/package_show?id=fbabc5e8-834e-4b8a-a7b7-04d7a5fb9b3b")).result.resources.find(r => /json$/i.test(r.url)); if (!r) throw new Error("adresse absente");
  return apidae((await lit(r.url.replace(/^http:/, "https:"))).objetsTouristiques);
}
async function clermont() {
  const l = await lit("https://opendata.clermontmetropole.eu/api/explore/v2.1/catalog/datasets/agenda-vcf/exports/json?" + new URLSearchParams({ where: `ouverture_datefin >= date'${J}' and ouverture_datedebut <= date'${plus(J, 31)}'` }));
  return l.map(x => { const g = x.localisation_geolocalisation_geojson?.geometry?.coordinates || [], k = [x.informationsfeteetmanifestation_categories_item_libellefr, x.informationsfeteetmanifestation_typesmanifestation_item_libellefr, x.informationsfeteetmanifestation_themes_item_libellefr].map(mots).join(" "); return { t: net(x.nom), d: net(x.presentation), k, cat: /exposition/i.test(k) ? "ex" : "", a: String(x.ouverture_datedebut).slice(0, 10), b: String(x.ouverture_datefin).slice(0, 10), la: g[1], lo: g[0], l: net(x.localisation_adresse_nomdulieu || x.localisation_adresse_adresse1), v: ville(x.localisation_adresse_commune_nom), u: lien(x.informations_moyenscommunication_siteweb), gr: /gratuit|acc[èe]s libre/i.test(net(x.descriptiontarif_tarifsenclair_libellefr)) }; }).filter(x => x.la && x.lo);
}
// Nantes donne une ligne par jour : on les réunit par manifestation.
async function nantes() {
  const l = await lit("https://data.nantesmetropole.fr/api/explore/v2.1/catalog/datasets/244400404_agenda-evenements-nantes-metropole_v3/exports/json?" + new URLSearchParams({ select: "id_manif,nom,description_evt,types_libelles,themes_libelles,lieu,ville,latitude,longitude,date,gratuit,annule,lien_agenda", where: `date >= date'${J}'` })), M = new Map();
  for (const x of l) { if (!x.latitude || !x.date || /oui/i.test(x.annule || "")) continue; const d = String(x.date).slice(0, 10), k = x.id_manif + "|" + x.lieu, o = M.get(k); if (o) { if (d < o.a) o.a = d; if (d > o.b) o.b = d; } else { const g = mots(x.types_libelles) + " " + mots(x.themes_libelles); M.set(k, { t: net(x.nom), d: net(x.description_evt), k: g, cat: /exposition/i.test(g) ? "ex" : "", a: d, b: d, la: +x.latitude, lo: +x.longitude, l: net(x.lieu), v: ville(x.ville), u: lien(x.lien_agenda), gr: /oui/i.test(x.gratuit || "") }); } }
  return [...M.values()];
}
async function lyon() {
  const o = await lit("https://data.grandlyon.com/geoserver/onlylyon-tourisme-et-congres/ows?" + new URLSearchParams({ SERVICE: "WFS", VERSION: "2.0.0", request: "GetFeature", typename: "onlylyon-tourisme-et-congres:apd_apidae.apdevenement", outputFormat: "application/json", SRSNAME: "EPSG:4326" }));
  if (process.env.ESSAI) console.log("LYON", o.features.length, JSON.stringify(o.features[0]).slice(0, 5000)); return [];
}
const LOCAUX = { Nice: nice, Lyon: lyon, Nantes: nantes, Clermont: clermont, Bordeaux: odsOA("opendata.bordeaux-metropole.fr", "met_agenda", CHOA.replace("canonicalurl,", "")), "Orléans": odsOA("data.orleans-metropole.fr", "om-culture-openagenda-museesorleans") };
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
    const noms = Object.keys(LOCAUX), T = await Promise.allSettled([paris(), openagenda(), datatourisme(), ...Object.values(LOCAUX).map(f => f())]), R = T.slice(0, 3), Z = T.slice(3);
    for (const x of R) if (x.status === "rejected") console.log("Échec :", x.reason.message);
    Z.forEach((x, i) => console.log("Agenda local", noms[i], x.status === "fulfilled" ? x.value.length : "indisponible : " + x.reason.message));
    const E = T.flatMap(x => x.status === "fulfilled" ? x.value : []), bon = R.every(x => x.status === "fulfilled"), n = o?.jour === J ? (o.n || 1) + 1 : 1;
    // Si une source nationale manque, on garde la liste précédente et on réessaie au passage suivant ; pour un agenda local, trois essais par jour suffisent.
    if (E.length && (!o?.e || bon)) o = { jour: J, lu: new Date().toISOString(), complet: bon && (Z.every(x => x.status === "fulfilled") || n > 2), n, e: range(E, JSON.parse(readFileSync("src/villes-france.json", "utf8")), J) };
    for (const [n, L] of Object.entries(o?.e || {})) console.log(n, ["ex", "fe", "sp"].map(g => g + " " + L.filter(x => x.g === g).length).join(", "));
  }
  if (!o?.e) process.exit(1);
  // La page lit un petit sommaire (nombres et aperçus), puis un fichier par ville ; « tout » sert de mémoire au passage suivant.
  mkdirSync("site/data/sorties", { recursive: true }); writeFileSync("site/data/sorties/tout.json", JSON.stringify(o));
  const n = {}, ap = {}; for (const [v, L] of Object.entries(o.e)) { n[v] = {}; ap[v] = []; for (const g of ["ex", "fe", "sp"]) { const T = L.filter(x => x.g === g); n[v][g] = T.length; ap[v].push(...T.slice(0, 3).map(({ g, t, a, b, l }) => ({ g, t, a, b, l }))); } writeFileSync(`site/data/sorties/${cle(v).replace(/ /g, "-")}.json`, JSON.stringify(L)); }
  writeFileSync("site/data/sorties.json", JSON.stringify({ jour: o.jour, lu: o.lu, n, ap }));
}
