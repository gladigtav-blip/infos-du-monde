const fs=require("fs");(async()=>{const r=await fetch("https://www.data.gouv.fr/api/1/datasets/r/9b092594-a8a4-4a8d-a1e0-b950e4328a9d"),b=Buffer.from(await r.arrayBuffer());fs.writeFileSync("vues/scare.csv",b);
const o=[r.status+" "+r.url+" "+r.headers.get("content-type")+" "+r.headers.get("last-modified")];
for(const u of["https://www.pathe.fr/robots.txt","https://www.ugc.fr/robots.txt","https://www.cgrcinemas.fr/robots.txt","https://www.data.gouv.fr/api/1/datasets/programmation-des-cinemas-independants/"])try{const x=await fetch(u);o.push(u+" "+x.status+"\n"+(await x.text()).slice(0,1500))}catch(e){o.push(u+e.message)}
fs.writeFileSync("vues/scare.txt",o.join("\n\n"))})()
