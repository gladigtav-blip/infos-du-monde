const fs=require("fs"),{execSync}=require("child_process"),out=[];
(async()=>{fs.mkdirSync("vues",{recursive:true});
for(const u of["https://www.allocine.fr/seance/film-1000004528/","https://www.allocine.fr/film/fichefilm_gen_cfilm=1000004528.html","https://www.allocine.fr/salle/","https://www.allocine.fr/film/aucinema/","https://i.ytimg.com/vi/OrLFoU8AHHM/mqdefault.jpg"])try{const r=await fetch(u,{headers:{"user-agent":"Mozilla/5.0 (X11; Linux x86_64) Chrome/130"}}),t=await r.text();out.push(r.status+" "+r.url+" "+(t.match(/<title>([^<]*)/)||[])[1])}catch(e){out.push(u+e.message)}
for(let i=0;i<2;i++){try{const t=Date.now();out.push(execSync("node scripts/cinema.mjs 2>&1",{timeout:200000,env:{...process.env}}).toString()+(Date.now()-t)+" ms")}catch(e){out.push(e.message+(e.stdout||""))}break}
fs.copyFileSync("site/data/cine.json","vues/cine.json");fs.copyFileSync("site/data/infos.json","vues/infos.json");
const L=JSON.parse(fs.readFileSync("site/data/cine.json")).films.filter(f=>f.b);let ko=[];for(let i=0;i<L.length;i+=10)await Promise.all(L.slice(i,i+10).map(async f=>{const r=await fetch("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v="+f.b.id),j=r.ok&&await r.json();if(!r.ok||!f.b.c)ko.push(f.t+" "+r.status+" "+(j.title||"")+" / "+(j.author_name||""))}));out.push(...ko);
fs.writeFileSync("vues/cine.txt",out.join("\n"))})();
