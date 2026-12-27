import { readFileSync, writeFileSync } from "node:fs";
const g=async(u,t=25000)=>{try{const r=await fetch(u,{headers:{"user-agent":"InfosDuMonde/1.0"},signal:AbortSignal.timeout(t)});return[r.status,await r.text()]}catch(e){return[0,e.message]}};
const J=new Date().toISOString().slice(0,10);const P=[];
for(const[d,i]of[["opendata.bordeaux-metropole.fr","met_agenda"],["data.nantesmetropole.fr","244400404_agenda-evenements-nantes-metropole_v3"],["opendata.clermontmetropole.eu","agenda-vcf"],["data.orleans-metropole.fr","om-culture-openagenda-museesorleans"]])P.push(g(`https://${d}/api/explore/v2.1/catalog/datasets/${i}/records?limit=2`).then(([c,t])=>console.log("RE",d,c,t.slice(0,3500))));
for(const u of["https://data.grandlyon.com/geoserver/ogc/features/v1/collections?f=json","https://opendata.nicecotedazur.org/data/api/3/action/package_search?q=agenda&rows=20","https://opendata.nicecotedazur.org/data/api/3/action/package_search?q=evenements&rows=20","https://data.strasbourg.eu/api/explore/v2.1/catalog/datasets?limit=30&where=search(%22evenement%22)","https://data.metropolegrenoble.fr/ckan/api/3/action/package_search?q=agenda&rows=20"])P.push(g(u).then(([c,t])=>{let l;try{const o=JSON.parse(t);l=(o.collections||o.result?.results||o.results).map(x=>[x.id||x.dataset_id||x.name,x.title||x.metas?.default?.title].join(" ")).filter(x=>!/collections/.test(u)||/agenda|event|even|sitra|apidae|touris|manif/i.test(x)).join(" ; ").slice(0,2500)}catch{l=t.slice(0,200)}console.log("CA",u.slice(0,70),c,l)}));
await Promise.all(P);
writeFileSync("scripts/s2.mjs",readFileSync("scripts/sorties.mjs","utf8").replace(/if \(process\.argv\[1\][\s\S]*$/,"export {openagenda,datatourisme};"));
const m=await import("./s2.mjs");
const R=(await Promise.allSettled([m.openagenda(),m.datatourisme()])).map((r,i)=>(r.status==="fulfilled"?r.value:(console.log("SO ERR",r.reason.message),[])).map(x=>({...x,src:"OD"[i]}))).flat();
const V={Lyon:[45.76,4.84],Nice:[43.7,7.27],Grenoble:[45.19,5.72],Amiens:[49.89,2.3],Strasbourg:[48.58,7.75],Annecy:[45.9,6.13]};
for(const n in V){const L=R.filter(x=>Math.abs(x.la-V[n][0])<.12&&Math.abs(x.lo-V[n][1])<.16&&x.b>=J);const c={};for(const x of L){const k=x.src+(m.genre(x)||"-");c[k]=(c[k]||0)+1}console.log("SO",n,JSON.stringify(c));
 for(const x of L.filter(x=>!m.genre(x)&&(Date.parse(x.b)-Date.parse(x.a))/864e5>13).slice(0,22))console.log("SO  ",x.src,x.a,x.b,"|",x.t.slice(0,70),"|",x.l.slice(0,40),"|",(x.k||"").slice(0,40))}
process.exit(0);
