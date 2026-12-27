// Lit les flux RSS des médias et écrit site/data/infos.json (titres, liens et heures du jour, heure de Paris).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Adresse | nom du média | thème | côté : f (France), m (Monde), a (selon les lieux cités dans le titre)
// | d si le média autorise la lecture directe depuis un navigateur : le bouton Actualiser du site l'interroge au moment du clic.
export const FLUX = `
https://www.franceinfo.fr/politique.rss|franceinfo|politique|f|d
https://www.lemonde.fr/politique/rss_full.xml|Le Monde|politique|f
https://www.lefigaro.fr/rss/figaro_politique.xml|Le Figaro|politique|f
https://www.20minutes.fr/feeds/rss-politique.xml|20 Minutes|politique|f
https://www.bfmtv.com/rss/politique/|BFM|politique|f
https://www.liberation.fr/arc/outboundfeeds/rss-all/category/politique/?outputType=xml|Libération|politique|f
https://www.lexpress.fr/arc/outboundfeeds/rss/politique.xml|L'Express|politique|f
https://www.lcp.fr/rss.xml|LCP|politique|f
https://www.touteleurope.eu/feed/|Toute l'Europe|politique|f
https://www.franceinfo.fr/monde/europe.rss|franceinfo|politique|m|d
https://www.franceinfo.fr/monde/usa.rss|franceinfo|politique|m|d
https://www.lemonde.fr/europe/rss_full.xml|Le Monde|politique|m
https://www.lemonde.fr/ameriques/rss_full.xml|Le Monde|politique|m
https://www.lefigaro.fr/rss/figaro_international.xml|Le Figaro|politique|m
https://www.rfi.fr/fr/europe/rss|RFI|politique|m
https://www.courrierinternational.com/feed/rubrique/geopolitique/rss.xml|Courrier international|politique|m
https://ici.radio-canada.ca/rss/4175|Radio-Canada|politique|m|d
https://www.franceinfo.fr/france.rss|franceinfo|actualite|f|d
https://www.franceinfo.fr/titres.rss|franceinfo|actualite|a|d
https://www.franceinfo.fr/monde.rss|franceinfo|actualite|m|d
https://www.lemonde.fr/societe/rss_full.xml|Le Monde|actualite|f
https://www.lemonde.fr/international/rss_full.xml|Le Monde|actualite|m
https://www.20minutes.fr/feeds/rss-une.xml|20 Minutes|actualite|a
https://www.ouest-france.fr/rss/france|Ouest-France|actualite|f
https://www.ouest-france.fr/rss/monde|Ouest-France|actualite|m
https://www.france24.com/fr/rss|France 24|actualite|a
https://www.france24.com/fr/france/rss|France 24|actualite|f
https://www.france24.com/fr/europe/rss|France 24|actualite|m
https://www.rfi.fr/fr/rss|RFI|actualite|a
https://fr.euronews.com/rss|Euronews|actualite|a
https://www.courrierinternational.com/feed/all/rss.xml|Courrier international|actualite|m
https://www.rts.ch/info/monde/?format=rss/news|RTS|actualite|m
https://ici.radio-canada.ca/rss/96|Radio-Canada|actualite|m|d
https://fr.investing.com/rss/news_25.rss|Investing.com|bourse|a
https://fr.investing.com/rss/news.rss|Investing.com|bourse|a
https://www.franceinfo.fr/economie.rss|franceinfo|economie|a|d
https://www.lemonde.fr/economie/rss_full.xml|Le Monde|economie|a
https://www.lefigaro.fr/rss/figaro_economie.xml|Le Figaro|economie|a
https://www.bfmtv.com/rss/economie/|BFM Business|economie|a
https://www.latribune.fr/feed.xml|La Tribune|economie|a
https://www.20minutes.fr/feeds/rss-economie.xml|20 Minutes|economie|a
https://www.rfi.fr/fr/%C3%A9conomie/rss|RFI|economie|m
https://www.rts.ch/info/economie/?format=rss/news|RTS|economie|m
https://www.numerama.com/feed/|Numerama|informatique|a
https://www.01net.com/feed/|01net|informatique|a
https://www.clubic.com/feed/news.rss|Clubic|informatique|a
https://www.zdnet.fr/feeds/rss/actualites/|ZDNet|informatique|a|d
https://www.lemondeinformatique.fr/flux-rss/thematique/toutes-les-actualites/rss.xml|Le Monde informatique|informatique|a
https://www.lemonde.fr/pixels/rss_full.xml|Le Monde|informatique|a
https://www.franceinfo.fr/internet.rss|franceinfo|informatique|a|d
https://www.franceinfo.fr/sciences.rss|franceinfo|sciences|a|d
https://www.lemonde.fr/sciences/rss_full.xml|Le Monde|sciences|a
https://www.sciencesetavenir.fr/rss.xml|Sciences et Avenir|sciences|a
https://www.futura-sciences.com/rss/actualites.xml|Futura|sciences|a
https://www.futura-sciences.com/rss/espace/actualites.xml|Futura|sciences|a
https://lejournal.cnrs.fr/rss|CNRS Le journal|sciences|f|d
https://theconversation.com/fr/articles.atom|The Conversation|sciences|a
https://www.rfi.fr/fr/science/rss|RFI|sciences|m
https://www.rts.ch/info/sciences-tech/?format=rss/news|RTS|sciences|m
https://ici.radio-canada.ca/rss/4165|Radio-Canada|sciences|m|d
https://www.franceinfo.fr/sante.rss|franceinfo|sante|a|d
https://www.lemonde.fr/sante/rss_full.xml|Le Monde|sante|a
https://www.20minutes.fr/feeds/rss-sante.xml|20 Minutes|sante|a
https://www.sciencesetavenir.fr/sante/rss.xml|Sciences et Avenir|sante|a
https://www.futura-sciences.com/rss/sante/actualites.xml|Futura|sante|a
https://presse.inserm.fr/feed/|Inserm|sante|f
https://news.un.org/feed/subscribe/fr/news/topic/health/feed/rss.xml|ONU Info|sante|m
https://dwh.lequipe.fr/api/edito/rss?path=/|L'Équipe|sport|a|d
https://rmcsport.bfmtv.com/rss/fil-sport/|RMC Sport|sport|a
https://www.franceinfo.fr/sports.rss|franceinfo|sport|a|d
https://www.lemonde.fr/sport/rss_full.xml|Le Monde|sport|a
https://www.lefigaro.fr/rss/figaro_sport.xml|Le Figaro|sport|a
https://www.ouest-france.fr/rss/sport|Ouest-France|sport|a
https://www.rts.ch/sport/?format=rss/news|RTS|sport|m
https://www.team-aaa.com/rss/full.xml|Team aAa|esport|a
https://dwh.lequipe.fr/api/edito/rss?path=/Esport/|L'Équipe|esport|a|d
https://www.lemonde.fr/e-sport/rss_full.xml|Le Monde|esport|a
https://www.franceinfo.fr/sports/esport.rss|franceinfo|esport|a|d
https://www.franceinfo.fr/environnement.rss|franceinfo|climat|a|d
https://www.lemonde.fr/climat/rss_full.xml|Le Monde|climat|a
https://www.20minutes.fr/feeds/rss-planete.xml|20 Minutes|climat|a
https://vert.eco/feed|Vert|climat|a
https://news.un.org/feed/subscribe/fr/news/topic/climate-change/feed/rss.xml|ONU Info|climat|m
https://www.allocine.fr/rss/news.xml|AlloCiné|cinema|f
https://www.20minutes.fr/feeds/rss-cinema.xml|20 Minutes|cinema|f
https://www.lemonde.fr/cinema/rss_full.xml|Le Monde|cinema|f
https://www.lefigaro.fr/rss/figaro_cinema.xml|Le Figaro|cinema|f
https://www.telerama.fr/rss/cinema.xml|Télérama|cinema|f
https://www.franceinfo.fr/culture/cinema.rss|franceinfo|cinema|f|d
https://www.ecranlarge.com/feed|Écran Large|cinema|f
https://www.cineserie.com/feed/|CinéSérie|cinema|f
https://www.journaldugeek.com/category/pop-culture/cinema/feed/|Journal du Geek|cinema|f
https://www.franceinfo.fr/culture.rss|franceinfo|culture|a|d
https://www.lemonde.fr/culture/rss_full.xml|Le Monde|culture|a
https://www.telerama.fr/rss/une.xml|Télérama|culture|a
https://www.france24.com/fr/culture/rss|France 24|culture|m
https://www.rfi.fr/fr/culture/rss|RFI|culture|m
`.trim().split("\n").map(l => { const [u, s, t, z, d] = l.split("|"); return { u, s, t, z, d: d === "d" }; });

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", laquo: "«", raquo: "»", hellip: "…", ndash: "–", mdash: "—", eacute: "é", egrave: "è", agrave: "à", ccedil: "ç", ecirc: "ê", euro: "€" };
const decode = s => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(Math.min(0x10ffff, e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1))) : ENT[e] ?? m);
export const texte = s => decode(decode(String(s ?? "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")).replace(/<\/?[a-z][^>]*>/gi, "")).replace(/\s+/g, " ").trim();
const champ = (x, ...n) => { for (const k of n) { const m = x.match(new RegExp(`<${k}(?:\\s[^>]*)?>([\\s\\S]*?)</${k}>`)); if (m) return m[1]; } return ""; };
export function lire(xml) {
  return xml.split(/<(?=(?:item|entry)[\s>])/).slice(1).map(x => ({
    titre: texte(champ(x, "title")),
    url: texte(champ(x, "link")) || decode((x.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || x.match(/<link[^>]*href="([^"]+)"/) || [])[1] || ""),
    t: Date.parse(texte(champ(x, "pubDate", "published", "dc:date", "updated"))),
  })).filter(a => a.titre && /^https:\/\//.test(a.url) && a.t);
}

export const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const paris = (t, o) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", ...o }).format(t);
export const jourP = t => paris(t, { dateStyle: "short" }), heureP = t => paris(t, { timeStyle: "short" });

// Lieux reconnus dans les titres : villes françaises, puis pays, capitales et grandes villes du monde.
const FR = { "Paris": [48.86, 2.35], "Lyon": [45.76, 4.84], "Marseille": [43.3, 5.37], "Toulouse": [43.6, 1.44], "Bordeaux": [44.84, -.58], "Lille": [50.63, 3.06], "Nantes": [47.22, -1.55], "Rennes": [48.11, -1.68], "Strasbourg": [48.57, 7.75], "Montpellier": [43.61, 3.88], "Grenoble": [45.19, 5.72], "Rouen": [49.44, 1.1], "Reims": [49.26, 4.03], "Dijon": [47.32, 5.04], "Brest": [48.39, -4.49], "Le Havre": [49.49, .11], "Saint-Étienne": [45.44, 4.39], "Toulon": [43.12, 5.93], "Clermont-Ferrand": [45.78, 3.08], "Limoges": [45.83, 1.26], "Perpignan": [42.7, 2.9], "Bayonne": [43.49, -1.47], "Metz": [49.12, 6.18], "Nancy": [48.69, 6.18], "Caen": [49.18, -.37], "Amiens": [49.89, 2.3], "Orléans": [47.9, 1.9], "Le Mans": [48, .2], "Angers": [47.47, -.55], "Poitiers": [46.58, .34], "La Rochelle": [46.16, -1.15], "Ajaccio": [41.93, 8.74], "Bastia": [42.7, 9.45], "Corse": [42.15, 9.1], "Calais": [50.95, 1.86], "Lorient": [47.75, -3.37], "Troyes": [48.3, 4.07], "Auxerre": [47.8, 3.57], "Annecy": [45.9, 6.13], "Chambéry": [45.57, 5.92], "Nîmes": [43.84, 4.36], "Avignon": [43.95, 4.81], "Cannes": [43.55, 7.02], "Saint-Ouen": [48.91, 2.33], "Bretagne": [48.2, -2.9], "Normandie": [49, .2], "Alsace": [48.3, 7.4], "Savoie": [45.5, 6.5], "Hauts-de-France": [50, 2.8], "Grand Est": [48.7, 5.6], "Île-de-France": [48.7, 2.5], "Occitanie": [43.7, 2.1], "Nouvelle-Aquitaine": [45.2, .2], "Pays de la Loire": [47.5, -.8], "Auvergne": [45.7, 3.2], "Bourgogne": [47.2, 4.4], "Provence": [43.7, 5.9], "Finistère": [48.3, -4], "Morbihan": [47.8, -2.8], "Côtes-d'Armor": [48.4, -2.9], "Ille-et-Vilaine": [48.1, -1.6], "Loire-Atlantique": [47.3, -1.7], "Vendée": [46.7, -1.3], "Gironde": [44.8, -.6], "Dordogne": [45.1, .7], "Pyrénées-Atlantiques": [43.3, -.8], "Haute-Garonne": [43.4, 1.2], "Hérault": [43.6, 3.4], "Gard": [44, 4.2], "Aude": [43.1, 2.4], "Bouches-du-Rhône": [43.5, 5.1], "Alpes-Maritimes": [43.9, 7.2], "Vaucluse": [44, 5.2], "Isère": [45.3, 5.6], "Haute-Savoie": [46, 6.4], "Puy-de-Dôme": [45.8, 3.1], "Ardèche": [44.8, 4.4], "Drôme": [44.7, 5.2], "Bas-Rhin": [48.7, 7.6], "Haut-Rhin": [47.9, 7.3], "Moselle": [49, 6.6], "Meurthe-et-Moselle": [48.8, 6.2], "Vosges": [48.2, 6.4], "Doubs": [47.2, 6.4], "Seine-Saint-Denis": [48.9, 2.5], "Hauts-de-Seine": [48.8, 2.2], "Val-de-Marne": [48.8, 2.5], "Yvelines": [48.8, 1.8], "Essonne": [48.5, 2.2], "Seine-et-Marne": [48.6, 3], "Seine-Maritime": [49.6, 1], "Pas-de-Calais": [50.5, 2.3], "Dunkerque": [51.02, 2.37], "Mulhouse": [47.75, 7.34], "Besançon": [47.24, 6.02], "Pau": [43.3, -.37], "Quimper": [48, -4.1], "Saint-Malo": [48.65, -2.02] };
const ALIAS = { US: ["Etats Unis", "Trump", "Washington", "Maison Blanche", "Wall Street", "Fed", "NBA", "NFL", "Californie", "Texas", "Floride", "Los Angeles", "Chicago", "Silicon Valley", "americain", "americains", "americaine"], GB: ["Royaume Uni", "Angleterre", "britannique", "britanniques", "Premier League", "Ecosse"], RU: ["Moscou", "Poutine", "Kremlin", "russe", "russes"], UA: ["Kiev", "Zelensky", "ukrainien", "ukrainiens", "ukrainienne"], IL: ["Tel Aviv", "Netanyahou", "israelien", "israeliens", "israelienne"], PS: ["Gaza", "Hamas", "Cisjordanie", "palestinien", "palestiniens"], CN: ["Pekin", "Shanghai", "chinois", "chinoise"], IR: ["Teheran", "iranien", "iranienne"], DE: ["Berlin", "Bundesliga", "allemand", "allemande"], ES: ["Madrid", "Barcelone", "espagnol", "espagnole", "Real Madrid"], IT: ["Rome", "italien", "italienne", "Serie A"], VA: ["Vatican", "pape"], KP: ["Coree du Nord", "Pyongyang"], KR: ["Coree du Sud"], CD: ["RDC", "Kinshasa"], CF: ["Centrafrique"], AE: ["Dubai", "Abou Dhabi"], JP: ["japonais", "japonaise"], CA: ["Quebec", "Montreal", "Ottawa", "canadien"], LB: ["Hezbollah"], BE: ["belge", "belges"], CH: ["Geneve", "suisses"], SY: ["Damas", "syrien"], TR: ["turc", "turque", "Erdogan"], IN: ["indien", "indienne"], BR: ["bresilien", "bresilienne"], NL: ["neerlandais"], PL: ["polonais"], TW: ["taiwanais"] };
const MOTSFR = /\b(france|francais|francaise|francaises|macron|elysee|matignon|assemblee nationale|senat|sncf|ratp|edf|insee|hexagone|bercy|top 14|ligue 1|ligue 2|xv de france|bleus|cac 40|bourse de paris|premier ministre francais|securite sociale|livret a|smic|medef|cgt|cfdt|rassemblement national|insoumis|prefet|prefecture|gendarmes?|melenchon|bardella|le pen|carrefour|leclerc|renault|peugeot|stellantis|airbus|totalenergies|bouygues|psg|om|ol)\b/;
// Les médias n'ont pas de flux de politique étrangère : on y garde les titres qui parlent de pouvoir, de vote ou de diplomatie.
const POLM = /\b(politiques?|geopolitique|president|presidente|presidentielles?|presidence|premier ministre|premiere ministre|ministres?|ministere|gouvernements?|parlement|senat|senateurs?|congres|deputes?|chancelier|chanceliere|maison blanche|kremlin|downing street|elections?|electoral|electorale|electeurs?|legislatives|scrutin|vote|votes|referendum|candidate?s?|candidature|campagne presidentielle|opposition|coalition|democrates?|republicains?|travaillistes?|conservateurs?|extreme droite|extreme gauche|dictature|coup d etat|putsch|destitution|constitution|diplomatie|diplomatiques?|ambassade|ambassadeurs?|sommet|traite|otan|onu|union europeenne|ue|commission europeenne|bruxelles|sanctions|cessez le feu|negociations|pourparlers|accord de paix|souverainete|trump|poutine|zelensky|netanyahou|xi jinping|starmer|erdogan|von der leyen|carney)\b/;
// Figures de la politique française : un titre qui les cite reste côté France, même s'il parle d'un autre pays.
const POLF = /\b(presidentielle 2027|glucksmann|lisnard|retailleau|edouard philippe|attal|lecornu|villepin|bayrou|darmanin|wauquiez|ruffin|tondelier|faure|hollande|zemmour|marechal|ciotti|riner|quai d orsay|palais bourbon|lfi|rn)\b/;
// Clubs, joueurs et ligues qui rangent une information d'esport du côté France.
const CLUBSFR = /\b(karmine|kc|kcorp|vitality|gentle mates|solary|mandatory|ldlc|zyb|galions|joblife|lfl|zywoo|kameto|zerator|gamers assembly)\b/;
const AMBIGU = new Set(["nice", "tours", "maurice", "dominique", "man", "sal", "split", "gan", "grenade", "jersey", "tete"]);
const REGION = { Europe: "Europe", Afrique: "Afrique", Asie: "Asie", "Océanie": "Océanie", "Moyen-Orient": "Moyen-Orient" };
export function lieux(geo) {
  const L = [], ajoute = (mot, o) => { const q = norm(mot); if (q.length > 2 && !AMBIGU.has(q)) L.push([` ${q} `, o, /^\p{Lu}/u.test(mot) && q.split(" ").pop()]); };
  for (const m of ["à Nice", "de Nice", "OGC Nice"]) ajoute(m, { n: "Nice", lat: 43.7, lon: 7.27, z: "f", region: "France", p: 3 });
  for (const [n, [lat, lon]] of Object.entries(FR)) ajoute(n, { n, lat, lon, z: "f", region: "France", p: 3 });
  for (const [k, p] of Object.entries(geo.p)) {
    if (p.x || ["FR", "GP", "MQ", "GF", "RE", "YT", "PM", "BL", "MF", "NC", "PF", "WF"].includes(k)) continue;
    const r = String(p.r || ""), region = REGION[r] || (/am[ée]rique|cara[iï]bes/i.test(r) ? "Amériques" : /orient/i.test(r) ? "Moyen-Orient" : /asie/i.test(r) ? "Asie" : /oc[ée]anie/i.test(r) ? "Océanie" : /afrique/i.test(r) ? "Afrique" : /europe/i.test(r) ? "Europe" : "Monde");
    const c = p.v[0], lat = c ? c[4] ?? c[2] : (p.b[2] + p.b[3]) / 2, lon = c ? c[5] ?? c[3] : (p.b[0] + p.b[1]) / 2, pays = { n: p.n, lat, lon, z: "m", region, p: 2 };
    ajoute(p.n, pays); for (const a of ALIAS[k] || []) ajoute(a, pays); if (p.c) ajoute(p.c, { ...pays, p: 3 });
    for (const v of p.v.slice(0, 4)) if (!FR[v[0]]) ajoute(v[0], { n: v[0], lat: v[4] ?? v[2], lon: v[5] ?? v[3], z: "m", region, p: 3 });
  }
  return L;
}
// Côté France ou Monde, et point sur la carte, d'après les lieux cités.
export function situe(titre, L) {
  // Un nom de lieu doit avoir sa majuscule : « Tours » n'est pas « tours ».
  const s = ` ${norm(titre)} `, maj = new Set((titre.match(/\p{Lu}[\p{L}\p{N}]*/gu) || []).map(norm)), T = L.filter(x => s.includes(x[0]) && (!x[2] || maj.has(x[2]))).map(x => ({ ...x[1], i: s.indexOf(x[0]) })).sort((a, b) => b.p - a.p || a.i - b.i);
  const fr = MOTSFR.test(s) || T.some(x => x.z === "f"), mo = T.some(x => x.z === "m");
  return { fr, mo, F: T.find(x => x.z === "f"), M: T.find(x => x.z === "m") };
}
// Deux titres qui partagent l'essentiel de leurs mots racontent la même information.
export const mots = t => new Set(norm(t).split(" ").filter(m => m.length > 3));
export const proche = (a, b) => { let n = 0; for (const m of a) if (b.has(m)) n++; return n >= 4 && n / Math.min(a.size, b.size) > .6; };
const PUB = /\b(bon plan|bons plans|code promo|promo|soldes|horoscope|mots croises|sudoku|quiz|publi|en direct sur quelle chaine|loto|euromillions|investingpro|coin master|boutique fortnite|tours gratuits)\b/;
const MAX = 24, MINI = 8, VEILLE = 3; // Après minuit, les titres des trois jours précédents complètent un thème jusqu'à MINI.

export function range(lus, geo, now = Date.now()) {
  const J = jourP(now), L = lieux(geo), out = {}, vus = new Set();
  for (const { f, items } of lus) for (const a of items) {
    if (a.t > now + 6e5 || jourP(a.t) < jourP(now - VEILLE * 864e5) || PUB.test(norm(a.titre))) continue;
    const g = situe(a.titre, L); if (f.t === "esport" && CLUBSFR.test(norm(a.titre))) g.fr = true;
    if (f.t === "politique" && norm(a.titre).split(" ").length < 4) continue; // « Prénom Nom » seul : une vidéo sans titre
    if (f.t === "politique" && POLF.test(norm(a.titre))) { if (f.z === "m") continue; g.fr = true; }
    if (f.t === "politique" && f.z === "m" && (!POLM.test(norm(a.titre)) || g.fr && !g.mo)) continue;
    const z = f.t === "politique" && f.z === "f" && g.mo && !g.fr ? "m" : f.t === "esport" && g.fr ? "fm" : f.z === "f" ? "f" : f.z === "m" ? "m" : g.fr && !g.mo ? "f" : g.mo && !g.fr ? "m" : g.fr ? "f" : f.t === "actualite" ? "f" : "fm";
    if (f.t === "actualite" && f.z === "a" && !g.fr && !g.mo) continue;
    for (const c of z) {
      const cle = (c === "f" ? "france" : "monde") + "-" + f.t, u = a.url.replace(/[?#].*$/, ""), id = c + u; if (vus.has(id)) continue;
      const l = c === "f" ? g.F : g.M;
      (out[cle] ??= []).push({ id: cle + "-" + Math.abs([...u].reduce((h, x) => (h * 31 + x.charCodeAt(0)) | 0, 7)).toString(36), titre: a.titre.slice(0, 220), resume: "", lieu: l?.n || (c === "f" ? "France" : "Monde"), region: c === "f" ? "France" : l?.region || "Monde", lat: l?.lat ?? null, lon: l?.lon ?? null, date: jourP(a.t), heure: heureP(a.t), source: f.s, url: a.url, t: a.t });
      vus.add(id);
    }
  }
  const live = {}, at = new Date(now).toISOString();
  for (const [k, l] of Object.entries(out)) {
    l.sort((a, b) => b.t - a.t); const garde = [], par = {};
    // Au plus 6 titres par média, pour garder des sources variées.
    for (const a of l) { if (garde.length >= (a.date === J ? MAX : MINI) || (par[a.source] || 0) >= (k.endsWith("-esport") ? 18 : 6)) continue; const m = mots(a.titre); if (garde.some(b => proche(m, b.m))) continue; par[a.source] = (par[a.source] || 0) + 1; garde.push({ ...a, m }); }
    live[k] = { at, items: garde.map(({ m, t, ...a }) => a) };
  }
  return { maj: at, jour: J, live };
}

async function charge(f) {
  const r = await fetch(f.u, { headers: { "user-agent": "InfosDuMonde/1.0 (lecteur RSS)", accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*;q=0.5" }, signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const b = Buffer.from(await r.arrayBuffer()), e = (b.subarray(0, 200).toString("latin1").match(/encoding=["']([\w-]+)/i) || [])[1] || "utf-8";
  return lire(new TextDecoder(e).decode(b));
}

if (process.argv[1]?.endsWith("actualites.mjs")) {
  const geo = JSON.parse(readFileSync(new URL("../src/geo.json", import.meta.url)));
  const lus = (await Promise.all(FLUX.map(async f => { try { return { f, items: await charge(f) }; } catch (e) { console.log("Flux indisponible :", f.s, f.t, e.message); return null; } }))).filter(Boolean);
  if (lus.length < FLUX.length / 3) { console.error("Trop peu de flux ont répondu, on garde la version précédente."); process.exit(1); }
  const r = range(lus, geo);
  mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/infos.json", JSON.stringify(r));
  console.log(`${lus.length} flux lus sur ${FLUX.length}`); for (const [k, v] of Object.entries(r.live)) console.log(k, v.items.length, "|", v.items.slice(0, 3).map(x => `${x.titre.slice(0, 60)} [${x.lieu}, ${x.source}]`).join(" | "));
}
