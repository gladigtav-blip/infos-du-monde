// Essai : ce que donnent les agendas publics ouverts, sans compte.
const jour = new Date().toISOString().slice(0, 10);
const lit = async (n, u) => { try { const r = await fetch(u, { headers: { "user-agent": "InfosDuMonde/1.0 (agenda des sorties)" }, signal: AbortSignal.timeout(30000) }); const t = await r.text(); console.log("==", n, r.status, t.length); try { return JSON.parse(t); } catch { console.log(t.slice(0, 200)); } } catch (e) { console.log("==", n, e.message); } };
const B = "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/evenements-publics-openagenda";
const m = await lit("fiche", B); console.log(JSON.stringify(m?.metas?.default, null, 0)?.slice(0, 1500)); console.log((m?.fields || []).map(f => f.name + ":" + f.type).join(" "));
for (const [n, la, lo] of [["Paris", 48.8564, 2.3525], ["Lyon", 45.7676, 4.835], ["Quimper", 47.9965, -4.1019], ["Lourdes", 43.0917, -0.0459]]) {
  const w = `lastdate_end >= date'${jour}' and firstdate_begin <= date'2027-01-26' and within_distance(location_coordinates, geom'POINT(${lo} ${la})', 12km)`;
  const j = await lit(n, B + "/records?" + new URLSearchParams({ where: w, limit: "40", order_by: "lastdate_end asc" })); console.log("total", j?.total_count, j?.message || "");
  for (const x of j?.results || []) console.log("  ", [x.title_fr, x.firstdate_begin?.slice(0, 10), x.lastdate_end?.slice(0, 10), x.location_name, x.location_city, (x.keywords_fr || []).slice?.(0, 4), x.canonicalurl].join(" | ").slice(0, 260));
}
const p = await lit("Paris", "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records?" + new URLSearchParams({ where: `date_end >= date'${jour}' and qfap_tags like "Expo"`, limit: "20", order_by: "date_end asc" })); console.log("total", p?.total_count, p?.message || "");
for (const x of p?.results || []) console.log("  ", [x.title, x.date_start?.slice(0, 10), x.date_end?.slice(0, 10), x.address_name, x.qfap_tags, x.price_type, x.url].join(" | ").slice(0, 260));
