const fs=require("fs");(async()=>{const B="https://datacinesindes.fr/data-fair/api/v1/datasets/programmation-cinemas",o=[];
const s=await(await fetch(B+"/schema")).json();o.push(s.map(f=>f.key+":"+f.type).join(", "));
let u=B+"/lines?size=5000",L=[],h;const t=Date.now();for(let i=0;i<15&&u;i++){const r=await fetch(u,{headers:{origin:"https://example.org"}});h=[r.status,r.headers.get("access-control-allow-origin"),r.headers.get("cache-control")];if(!r.ok){o.push(await r.text());break}const j=await r.json();if(!i)o.push("total "+j.total);L.push(...j.results);u=j.next}
o.push(h.join(" | ")+" "+(Date.now()-t)+"ms, lignes "+L.length);
o.push(JSON.stringify(L.slice(0,4),null,1));fs.writeFileSync("vues/seances.json",JSON.stringify(L));fs.unlinkSync("vues/scare.csv");fs.writeFileSync("vues/scare.txt",o.join("\n\n"))})()
