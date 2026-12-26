// Prépare site/data/sports.json : calendriers et classements tenus à jour par des services ouverts.
// Football : football-data.org (clé FOOT_CLE). Esport : PandaScore (clé ESPORT_CLE). Formule 1 : Jolpica, sans clé.
// Les clés sont des secrets du dépôt : elles ne sont jamais écrites dans le site.
import { writeFileSync, mkdirSync } from "node:fs";
const pause = ms => new Promise(r => setTimeout(r, ms)), lit = async (u, headers = {}) => { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (calendriers sportifs)", ...headers }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status + " " + new URL(u).pathname); return r.json(); };
const paris = (t, o) => new Date(t).toLocaleString("sv-SE", { timeZone: "Europe/Paris", ...o }), jour = t => paris(t, { dateStyle: "short" }), heure = t => paris(t, { timeStyle: "short" });
const ck = n => String(n).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

// --- Football ---
const COUPES = { FL1: ["Ligue 1", "f"], CL: ["Ligue des champions", "fm"], PL: ["Premier League", "m"], PD: ["Liga", "m"], SA: ["Serie A", "m"], BL1: ["Bundesliga", "m"] };
const NOMS = { PSG: "Paris Saint-Germain", "Olympique Lyon": "Lyon", "Stade Rennais": "Rennes", "RC Lens": "Lens", "AS Monaco": "Monaco", "Man United": "Manchester United", "Man City": "Manchester City", Nottingham: "Nottingham Forest", Barça: "Barcelone", Atleti: "Atlético Madrid", Roma: "Rome", Napoli: "Naples", Sevilla: "Séville", "Brighton Hove": "Brighton", "Leeds United": "Leeds" };
const nomF = t => NOMS[t?.shortName] || t?.shortName || t?.name || "", TOUR = { LAST_16: "8e de finale", QUARTER_FINALS: "quart de finale", SEMI_FINALS: "demi-finale", FINAL: "finale", PLAYOFFS: "barrage" };
export function football(code, cl, ma, clubsF, now) {
  const [nom, z] = COUPES[code], src = "Football-Data.org", u = "https://www.football-data.org/", T = (cl?.standings || []).find(s => s.type === "TOTAL")?.table || [];
  const dif = n => (n > 0 ? "+" : "") + n;
  return {
    cl: T.length && T.some(l => l.playedGames) ? [{ nom, z, date: jour(now), etat: cl.season?.currentMatchday && code !== "CL" ? `journée ${cl.season.currentMatchday}` : "", col: ["Pts", "J", "Diff"], src, u, l: T.map(l => [nomF(l.team), l.points, l.playedGames, dif(l.goalDifference)]) }] : [],
    ev: (ma?.matches || []).filter(m => /^(SCHEDULED|TIMED|IN_PLAY|PAUSED)$/.test(m.status) && m.homeTeam?.name && m.awayTeam?.name).map(m => { const a = nomF(m.homeTeam), b = nomF(m.awayTeam), fr = code === "FL1" || clubsF.has(m.homeTeam.id) || clubsF.has(m.awayTeam.id); return { s: "foot", d: jour(m.utcDate), f: "", c: nom, nom: `${nom}${TOUR[m.stage] ? ", " + TOUR[m.stage] : ""} : ${a} - ${b}`, lieu: "", h: m.status === "SCHEDULED" ? "" : heure(m.utcDate), z: z === "fm" ? (fr ? "fm" : "m") : z, src, u }; }),
  };
}
async function lisFoot(cle, now) {
  const H = { "x-auth-token": cle }, B = "https://api.football-data.org/v4/competitions/", o = { fait: jour(now), ev: [], cl: [], couv: [] }, du = jour(now), au = jour(now + 35 * 864e5); let clubsF = new Set();
  for (const c of Object.keys(COUPES)) { // Dix demandes par minute au plus.
    try { const cl = await lit(B + c + "/standings", H); await pause(6500); const ma = await lit(`${B}${c}/matches?dateFrom=${du}&dateTo=${au}`, H); await pause(6500);
      if (c === "FL1") clubsF = new Set((cl.standings?.[0]?.table || []).map(l => l.team.id));
      const r = football(c, cl, ma, clubsF, now); o.cl.push(...r.cl); o.ev.push(...r.ev); if (r.ev.length) o.couv.push(ck(COUPES[c][0]));
    } catch (e) { console.log("Football", c, ":", e.message); await pause(6500); } }
  return o.ev.length || o.cl.length ? { foot: o } : {};
}

// --- Esport ---
const JEUX = { lol: "lol", valorant: "valo", csgo: "cs", rl: "rl", codmw: "cod", r6siege: "r6", dota2: "dota" }, FRE = /vitality|karmine|gentle mates|solary|gameward|\bbds\b|joblife|mandatory/i;
export function esport(k, L) {
  const src = "PandaScore", u = "https://www.pandascore.co/";
  return (L || []).filter(m => m.begin_at && /^[sa]$/.test(m.tournament?.tier || "") && m.opponents?.length === 2 && m.league?.name).map(m => { const [a, b] = m.opponents.map(o => o.opponent.name); return { s: k, d: jour(m.begin_at), f: "", c: m.league.name, nom: `${m.league.name} : ${a} - ${b}`, lieu: "", h: heure(m.begin_at), z: FRE.test(a + " " + b) || /LFL|France/.test(m.league.name) ? "fm" : "m", src, u }; });
}
export const poules = (k, t, L, now) => { const l = (Array.isArray(L) ? L : []).filter(x => x.team?.name && x.rank).sort((a, b) => a.rank - b.rank).map(x => [x.team.name, x.wins ?? null, x.losses ?? null]); return l.length > 2 && l.some(x => x[1] || x[2]) ? [{ nom: t.league.name, titre: t.name === "Regular Season" ? "Saison régulière" : t.name, z: "fm", date: jour(now), col: ["V", "D"], src: "PandaScore", u: "https://www.pandascore.co/", l }] : []; };
async function lisEsport(cle, now) {
  const H = { authorization: "Bearer " + cle }, B = "https://api.pandascore.co/", r = {};
  for (const [j, k] of Object.entries(JEUX)) try { const ev = esport(k, await lit(`${B}${j}/matches/upcoming?sort=begin_at&page[size]=100`, H)).slice(0, 60), cl = [];
    try { for (const t of (await lit(`${B}${j}/tournaments/running?page[size]=50`, H)).filter(t => /^[sa]$/.test(t.tier || "") && t.has_bracket === false).slice(0, 3)) cl.push(...poules(k, t, await lit(`${B}tournaments/${t.id}/standings`, H), now)); } catch (e) { console.log("Classements", j, ":", e.message); }
    if (ev.length || cl.length) r[k] = { fait: jour(now), ev, cl, couv: [...new Set(ev.map(e => ck(e.c)))] };
  } catch (e) { console.log("Esport", j, ":", e.message); }
  return r;
}

// --- Formule 1 ---
export function f1(p, e, now) {
  const src = "Jolpica F1", u = "https://github.com/jolpica/jolpica-f1", S = x => x?.MRData?.StandingsTable, base = (t, L) => ({ nom: "Formule 1", titre: t, z: "fm", date: jour(now), col: ["Pts"], src, u, l: L }), a = S(p)?.StandingsLists?.[0], b = S(e)?.StandingsLists?.[0];
  return [...(a?.DriverStandings?.length ? [base("Pilotes " + a.season, a.DriverStandings.map(x => [`${x.Driver.givenName} ${x.Driver.familyName} (${x.Constructors.at(-1)?.name || ""})`, +x.points]))] : []), ...(b?.ConstructorStandings?.length ? [base("Écuries " + b.season, b.ConstructorStandings.map(x => [x.Constructor.name, +x.points]))] : [])];
}
async function lisF1(now) { const B = "https://api.jolpi.ca/ergast/f1/current/", cl = f1(await lit(B + "driverstandings.json"), await lit(B + "constructorstandings.json"), now); return cl.length ? { auto: { fait: jour(now), ev: [], cl, couv: [] } } : {}; }

if (process.argv[1]?.endsWith("sports.mjs")) {
  const E = process.env, now = Date.now(); let r = { s: {}, lu: {} };
  try { if (E.SPORTS) { const x = await fetch(E.SPORTS, { signal: AbortSignal.timeout(20000) }); if (x.ok) r = { s: {}, lu: {}, ...await x.json() }; } } catch (e) { console.log("Pas de version précédente :", e.message); }
  // Chaque service est relu au plus toutes les trois heures ; en cas de panne, la version précédente est gardée.
  for (const [n, ok, f] of [["foot", E.FOOT_CLE, () => lisFoot(E.FOOT_CLE, now)], ["esport", E.ESPORT_CLE, () => lisEsport(E.ESPORT_CLE, now)], ["f1", 1, () => lisF1(now)]]) {
    if (!ok) { console.log(n, ": pas de clé"); continue; } if (now - Date.parse(r.lu[n] || 0) < 3 * 36e5) continue;
    try { const s = await f(); if (Object.keys(s).length) { Object.assign(r.s, s); r.lu[n] = new Date(now).toISOString(); } } catch (e) { console.log(n, ":", e.message); } }
  mkdirSync("site/data", { recursive: true }); writeFileSync("site/data/sports.json", JSON.stringify(r)); for (const k in r.s) console.log(k, r.s[k].ev.length, "rendez-vous,", r.s[k].cl.length, "classements");
}
