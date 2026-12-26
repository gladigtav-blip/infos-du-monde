// --- Mode IA : programme jour par jour créé par Claude pour l'endroit choisi ---
const ENVIES=["Culture","Nature","Plage","Gastronomie","Sport et aventure","Détente","Shopping","Sorties le soir"],RYT=["Tranquille","Équilibré","Bien rempli"],BGT=["Petit budget","Budget moyen","Confort"],AVEC=["Seul","En couple","En famille","Entre amis"],MOMJ=[["m","Matin"],["a","Après-midi"],["s","Soir"]];
let ip={e:[],r:1,b:1,avec:"",web:0,voeu:"",...obj(load("ia",{}))},iaL={},iaMod="",iaOc="",iaMsg="",iaAv=null;if(!Array.isArray(ip.e))ip.e=[];
const iaLieu=()=>iaL[pays]??trips[pays]?.lieu??(villeA()?.[0]||geo().p[pays].n);
const nbJ=T=>Math.min(ecart(T.du,T.au)+1,60);
function blocIA(){const T=trips[pays],V=voy(),N=nbJ(V),P=obj(T?.p),faits=Object.keys(P).filter(i=>+i<N).length,p=geo().p[pays],dis=iaOc?"disabled":"",sg=(id,L,x)=>`<div class="sg" role="group" aria-label="${id==="r"?"Rythme":"Budget"}">${L.map((l,i)=>`<button data-ip="${id}" data-iv="${i}" aria-pressed="${i===x}">${l}</button>`).join("")}</div>`;
 const reglages=`<div class="vo co"><label>Endroit<input id="i-lieu" type="text" list="i-l" maxlength="60" value="${esc(iaLieu())}" placeholder="Ville, île ou région"><datalist id="i-l">${p.v.map(v=>`<option value="${esc(v[0])}">`).join("")}</datalist></label><label>Vous partez<select id="i-avec"><option value="">Non précisé</option>${AVEC.map(a=>`<option ${a===ip.avec?"selected":""}>${a}</option>`).join("")}</select></label></div>
<p class="q">Vos envies</p><div class="en">${ENVIES.map(e=>`<button data-env="${e}" aria-pressed="${ip.e.includes(e)}">${e}</button>`).join("")}</div>
${pli("regl","Plus de choix",`<p class="q">Rythme</p>${sg("r",RYT,ip.r)}<p class="q">Budget</p>${sg("b",BGT,ip.b)}
<label class="q" for="i-voeu">Autres souhaits</label><textarea id="i-voeu" class="ta" rows="2" maxlength="400" placeholder="Par exemple : un musée le premier jour, pas de longues marches">${esc(ip.voeu)}</textarea>
<div class="cc"><label><input type="checkbox" id="i-web" ${ip.web?"checked":""}><span>Chercher aussi sur le web les événements à vos dates (plus long)</span></label></div>`,"Rythme, budget, souhaits")}
<div class="chips"><button class="pl" data-act="ia" ${dis}>${iaOc==="tout"?"Création du programme…":faits?"Refaire tout le programme":`Créer mon programme de ${N} jour${N>1?"s":""}`}</button></div>`;
 const etat=`<p class="note" role="status">${iaOc?(iaOc==="tout"?`Claude prépare les jours ${faits&&faits<N?faits+1+" et suivants":"de votre voyage"}. Cela peut prendre une minute ou plus.`:"Claude modifie votre programme."):esc(iaMsg)||(faits?"":`Du ${dc(V.du)} au ${dl(V.au,{day:"numeric",month:"long"}).replace(/^1 /,"1er ")}. Les dates se changent en haut de la page.`)}</p>`;
 const J=T?Array.from({length:N},(_,i)=>{const d=P[i],u=x=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(x+", "+(T.lieu||"")+", "+p.n);
  return`<section class="jr2"><h3>Jour ${i+1}<small>${dl(dplus(T.du,i),{weekday:"long",day:"numeric",month:"long"}).replace(/ 1 /," 1er ")}</small></h3>${d?`<p class="ti">${esc(d.t)}</p>${MOMJ.map(([k,l])=>d[k]?`<div class="mo"><b>${l}</b><p>${esc(d[k])}</p></div>`:"").join("")}${d.l?.length?`<p class="lx">Voir sur la carte : ${d.l.map(x=>`<a href="${esc(u(x))}" target="_blank" rel="noopener noreferrer">${esc(x)}</a>`).join("")}</p>`:""}`:""}<textarea id="jo-${i}" class="ta" data-j="${i}" rows="${Math.min(6,Math.max(1,Math.ceil((T.j[i]||"").length/42)))}" placeholder="Vos notes pour ce jour" aria-label="Vos notes pour le jour ${i+1}">${esc(T.j[i]||"")}</textarea><button class="more" data-iaj="${i}" ${dis}>${iaOc==="j"+i?"En cours…":d?"Proposer autre chose pour ce jour":"Remplir ce jour avec l'IA"}</button></section>`}).join(""):"";
 const info=T?.pi?.length?`<h3>À vos dates</h3>${T.pi.map(x=>`<p class="inf">${esc(x.x)} ${lien(x.u,x.s)}</p>`).join("")}`:"";
 const mod=faits?`<form id="fm" class="md"><input id="i-mod" maxlength="300" value="${esc(iaMod)}" placeholder="Demander un changement à l'IA" aria-label="Demander un changement à l'IA"><button ${dis}>Modifier</button></form><p class="note">Par exemple : « plus de plage le jour 3 » ou « un programme pour la pluie ».</p>${iaAv?.k===pays?`<button class="more" data-act="iaav" ${dis}>Annuler le dernier changement</button>`:""}`:"";
 return`<h2>Mode IA : mon programme</h2>${faits?`<p class="note">${esc([T.lieu,...ip.e,RYT[ip.r],BGT[ip.b]].filter(Boolean).join(", "))}. Programme proposé par Claude : vérifiez les horaires, les ouvertures et les réservations.</p>${etat}${mod}<details class="rg"><summary>Changer mes envies ou refaire le programme</summary>${reglages}</details>${info}`:`<p class="note">Dites où vous allez et ce que vous aimez. Claude prépare le matin, l'après-midi et le soir de chaque jour.</p>${reglages}${etat}`}${J}`}
const majI=()=>{const e=$("ia");if(tab!=="voyage"||!pays||!e)return;const a=document.activeElement,id=e.contains(a)?a.id:"",s=id&&/^(TEXTAREA|INPUT)$/.test(a.tagName)&&a.type!=="checkbox"?a.selectionStart:null,o=e.querySelector(".rg")?.open;e.innerHTML=blocIA();if(o&&e.querySelector(".rg"))e.querySelector(".rg").open=true;const n=id&&$(id);if(n){n.focus({preventScroll:true});if(s!=null)try{n.setSelectionRange(s,s)}catch{}}};
// Garde seulement les jours demandés, avec du texte.
function litJours(r,ok){const o={},S=(x,n)=>typeof x==="string"?x.trim().slice(0,n):"";for(const x of Array.isArray(r?.jours)?r.jours:[]){const i=+x?.jour-1;if(!ok.includes(i))continue;const d={t:S(x.titre,90),m:S(x.matin,500),a:S(x.apresmidi,500),s:S(x.soir,500),l:(Array.isArray(x.lieux)?x.lieux:[]).map(y=>S(y,60)).filter(Boolean).slice(0,4)};if(d.m||d.a||d.s)o[i]=d}return o}
const consigne=(T,k)=>{const p=geo().p[k],N=nbJ(T);return`Voyage à ${T.lieu} (${p.n}), du ${dl(T.du,{dateStyle:"full"})} au ${dl(T.au,{dateStyle:"full"})}, soit ${N} jours, ${persT(T)}${ag(T).length?" ("+ag(T).map(a=>a+" an"+(a>1?"s":"")).join(", ")+")":""}${ip.avec?", "+ip.avec.toLowerCase():""}.
Envies : ${ip.e.join(", ")||"un peu de tout"}. Rythme : ${RYT[ip.r].toLowerCase()}. Budget : ${BGT[ip.b].toLowerCase()}.${ip.voeu.trim()?`
Autres souhaits : ${ip.voeu.trim()}`:""}${T.vol?.o?`
Vol retenu : arrivée le ${T.vol.o.f.replace("T"," à ").slice(0,18)}${T.vol.r?`, départ du retour le ${T.vol.r.d.replace("T"," à ").slice(0,18)}`:""}.`:""}${favs().length&&pays===k?`
Lieux que le voyageur veut voir, à placer dans le programme : ${favs().slice(0,15).join(", ")}.`:""}${T.hot?`
Hébergement retenu : ${T.hot.n}.`:""}
Règles : lieux réels et connus, regroupés par quartier pour limiter les trajets, adaptés à la saison et au jour de la semaine, sans répéter un lieu d'un jour à l'autre. Tiens compte de l'arrivée le premier jour et du retour le dernier jour. N'invente ni prix, ni horaires, ni noms de restaurants dont tu n'es pas sûr. Si l'endroit est petit, propose des excursions proches. Écris en français simple, une ou deux phrases par moment.`};
const FORMJ=`{"jours":[{"jour":1,"titre":"thème du jour en quelques mots","matin":"","apresmidi":"","soir":"","lieux":["nom exact d'un lieu à voir sur une carte"]}]`;
const notesT=(T,N)=>{const L=Object.entries(T.j).filter(([i,t])=>+i<N&&t.trim()).map(([i,t])=>`Jour ${+i+1} : ${t.slice(0,200)}`);return L.length?`
Notes du voyageur, à respecter : ${L.join(" | ")}`:""};
const resume=(P,N)=>Object.entries(P).filter(([i])=>+i<N).map(([i,d])=>`Jour ${+i+1}, ${d.t} : ${[d.m,d.a,d.s].filter(Boolean).join(" ")}`).join("\n");
async function lanceIA(q,f){if(iaOc)return;const k=pays;if(!trips[k]){creer();majR();majP();CT.maj()}const T=trips[k];T.p=obj(T.p);T.lieu=(iaLieu()||geo().p[k].n).trim().slice(0,60)||geo().p[k].n;garde();const av={k,p:JSON.parse(JSON.stringify(T.p)),pi:T.pi};iaOc=q;iaMsg="";majI();let m="";
 try{sample=sample||await claude.use("sample");if(!sample)throw{code:"none"};m=await f(T,k)||""}catch(e){m=IAERR(e)}
 iaOc="";if(JSON.stringify(av.p)!==JSON.stringify(T.p)&&Object.keys(av.p).length)iaAv=av;if(pays===k)iaMsg=m;majI();majT()}
const IAERR=e=>({none:"Le mode IA n'est pas disponible ici. Ouvrez l'application dans Claude, connecté à votre compte.",not_granted:"Vous n'avez pas autorisé Claude. Touchez à nouveau le bouton pour l'autoriser.",rate_limited:"Trop de demandes pour le moment. Réessayez plus tard."})[e?.code]||"Le programme n'a pas pu être terminé. Vous pouvez réessayer.";
async function iaTout(T,k){const N=nbJ(T),M=Math.min(N,21),base=consigne(T,k)+notesT(T,N),web=ip.web&&(await sample.limits()).webSearch;let neuf={};
 for(let a=0;a<M;a+=7){const L=Array.from({length:Math.min(7,M-a)},(_,i)=>a+i),pre=a===0&&web;
  const r=await sample.json(`Prépare un programme de voyage.
${base}${a?`
Jours déjà faits, à ne pas répéter :
${resume(neuf,N)}`:""}${pre?`
Cherche aussi sur le web les événements, fêtes, fermetures ou travaux importants à cet endroit à ces dates. Dans infos, cite au plus 5 faits confirmés par un résultat de recherche, avec son adresse. N'utilise pas de fait d'une autre année.`:""}
Écris les jours ${L[0]+1} à ${L[L.length-1]+1}. Réponds uniquement avec ce JSON : ${FORMJ}${pre?',"infos":[{"texte":"une phrase","source":"nom du site","url":"https://…"}]':""}}`,{cache:false,...(pre?{webSearch:true}:{})});
  const j=litJours(r,L);if(!Object.keys(j).length)throw{code:"vide"};if(a===0){neuf={};T.pi=pre?(Array.isArray(r.infos)?r.infos:[]).filter(x=>x&&typeof x.texte==="string"&&url(x.url)).slice(0,5).map(x=>({x:x.texte.slice(0,300),s:String(x.source||"source").slice(0,40),u:x.url})):[]}
  Object.assign(neuf,j);T.p={...neuf};if(trips[k]!==T)return"";garde();majI()}
 return N>M?`Les ${M} premiers jours sont prêts. Remplissez les suivants un par un.`:""}
const iaJour=i=>async(T,k)=>{const N=nbJ(T),d=T.p[i],r=await sample.json(`Prépare un seul jour d'un programme de voyage : le jour ${i+1}, ${dl(dplus(T.du,i),{dateStyle:"full"})}.
${consigne(T,k)}${notesT(T,N)}
Programme actuel :
${resume(T.p,N)||"vide"}
${d?`Propose autre chose que l'actuel jour ${i+1}, sans reprendre les lieux des autres jours.`:"Complète ce jour sans reprendre les lieux des autres jours."}
Réponds uniquement avec ce JSON : ${FORMJ.replace('"jour":1','"jour":'+(i+1))}}`,{cache:false}),j=litJours(r,[i]);if(!j[i])throw{code:"vide"};T.p[i]=j[i];garde();return`Jour ${i+1} mis à jour.`};
const iaChange=q=>async(T,k)=>{const N=nbJ(T),r=await sample.json(`Modifie ce programme de voyage selon la demande du voyageur.
${consigne(T,k)}${notesT(T,N)}
Programme actuel :
${resume(T.p,N)}
Demande : ${q}
Renvoie seulement les jours qui changent, complets. Réponds uniquement avec ce JSON : ${FORMJ}}`,{cache:false}),j=litJours(r,Array.from({length:N},(_,i)=>i)),L=Object.keys(j);if(!L.length)return"Aucun jour n'a été changé. Essayez de préciser votre demande.";Object.assign(T.p,j);iaMod="";garde();return L.length>1?`Jours ${L.map(i=>+i+1).join(", ")} mis à jour.`:`Jour ${+L[0]+1} mis à jour.`};
function clicIA(d){
 if(d.env){ip.e=ip.e.includes(d.env)?ip.e.filter(x=>x!==d.env):[...ip.e,d.env];save("ia",ip);majI()}
 else if(d.ip){ip[d.ip]=+d.iv;save("ia",ip);majI()}
 else if(d.iaj)lanceIA("j"+d.iaj,iaJour(+d.iaj));
 else if(d.act==="ia")lanceIA("tout",iaTout);
 else if(d.act==="iaav"){if(iaAv?.k===pays&&trips[pays]){const T=trips[pays],n={k:pays,p:T.p,pi:T.pi};T.p=iaAv.p;T.pi=iaAv.pi;iaAv=n;garde();iaMsg="Changement annulé.";majI()}}
 else return false;return true}
$("out").addEventListener("input",e=>{const t=e.target;if(tab!=="voyage")return;if(t.id==="i-lieu")iaL[pays]=t.value;else if(t.id==="i-voeu"){ip.voeu=t.value;save("ia",ip)}else if(t.id==="i-mod")iaMod=t.value});
$("out").addEventListener("change",e=>{const t=e.target;if(t.id==="i-avec")ip.avec=t.value;else if(t.id==="i-web")ip.web=t.checked?1:0;else return;save("ia",ip)});
document.addEventListener("submit",e=>{if(e.target.id!=="fm")return;e.preventDefault();const q=iaMod.trim();if(q&&trips[pays])lanceIA("mod",iaChange(q))});
