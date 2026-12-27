// --- Carte des activités : les lieux à visiter autour de la ville choisie ---
// Un lieu : [nom, latitude, longitude, catégorie, description, code Wikidata], du plus connu au moins connu.
const LIEUX=@@LIEUX@@,avecLieux=()=>!LIEUX||Object.keys(LIEUX).length>0,CATA={mu:"Musées",mo:"Monuments",na:"Nature",lo:"Loisirs"},CAT1={mu:"Musée",mo:"Monument",na:"Nature",lo:"Loisirs"};
let acF="",acS="",acV=null,acD={},acM="liste",acT={};
let lisLieux=async k=>LIEUX?.[k]||{};
// Le même écran sert à un voyage (la ville choisie dans le pays) et aux sorties en France (la ville choisie dans l'onglet).
const villeL=()=>frO?villeF():villeA(),paysL=()=>frO?"FR":pays;
const favs=()=>{const f=frO?sortF.fav?.[villeF()?.[1]]:trips[pays]?.fav;return Array.isArray(f)?f.filter(x=>typeof x==="string"):[]},cleV=()=>{const v=villeL();return v?paysL()+v[1]:""};
const lieuxA=()=>{const L=acD[paysL()]?.[villeL()?.[1]]||[];return acF==="fav"?L.filter(x=>favs().includes(x[0])):acF?L.filter(x=>x[3]===acF):L};
// Deux vues séparées : la liste, rangée par type de lieu, et la carte, qui présente un lieu à la fois.
const distA=x=>{const v=villeL(),d=kmC([v[4],v[5]],[x[1],x[2]]);return d<.95?`${Math.max(1,Math.round(d*10))*100} m`:`${d.toFixed(1).replace(".",",")} km`};
const mapsA=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${q}, ${villeL()[0]}, ${geo().p[paysL()].n}`)}`;
function blocAct(){const v=villeL();if(!v||!avecLieux())return"";const D=acD[paysL()],h=`<h2>À visiter à ${esc(v[0])}</h2>`;
 if(!D){const k=paysL();lisLieux(k).then(d=>acD[k]=d||{},()=>acD[k]={}).then(()=>{if(paysL()===k)majAct()});return h+'<p class="note">Chargement des lieux…</p>'}
 const T=D[v[1]]||[];if(!T.length)return`${h}<p>Nous n'avons pas encore de lieux pour cette ville.</p><div class="ba"><a class="b2" href="${esc(mapsA("lieux touristiques"))}" target="_blank" rel="noopener noreferrer">Chercher sur Google Maps</a></div>`;
 return`${h}<div class="sg s2" role="group" aria-label="Affichage des lieux" ${frO?'style="display:none"':""}>${[["liste","Liste"],["carte","Carte"]].map(([k,n])=>`<button data-acm="${k}" aria-pressed="${k===acM}">${n}</button>`).join("")}</div>${acM==="carte"?vueCarte(T):vueListe(T)}<p class="note cr">Lieux et descriptions : ${lien("https://www.wikidata.org/","Wikidata")}. Vérifiez les horaires avant d'y aller.</p>`}
const actionsA=x=>{const f=favs().includes(x[0]);return`<div class="ba"><button class="${f?"":"b1"}" data-acfav="${esc(x[0])}">${f?"Retirer de mes choix":"Ajouter à mes choix"}</button>${acM==="liste"?`<button data-acvoir="${esc(x[0])}">Voir sur la carte</button>`:""}<a class="b2" href="${esc(mapsA(x[0]))}" target="_blank" rel="noopener noreferrer">Itinéraire</a></div>`},descA=x=>x[4]?`<p>${esc(x[4][0].toUpperCase()+x[4].slice(1))}.</p>`:"";
function vueListe(T){const F=T.filter(x=>favs().includes(x[0])),
 rang=x=>{const o=x[0]===acS;return`<div class="acl"><button data-acl="${esc(x[0])}" aria-expanded="${o}"><span><b>${esc(x[0])}</b><small>À ${distA(x)} du centre</small></span><i aria-hidden="true"></i></button>${o?descA(x)+actionsA(x):""}</div>`},
 grp=(k,n,L)=>{const m=acT[k]?L.length:Math.max(3,L.findIndex(x=>x[0]===acS)+1);return L.length?`<h3>${n}</h3>${L.slice(0,m).map(rang).join("")}${L.length>m?`<button class="more" data-acplus="${k}">Voir ${L.length-m>1?`les ${L.length-m} autres`:"1 autre lieu"}</button>`:""}`:""};
 return`<div class="acs">${F.length?`<h3>Mes choix</h3>${F.map(rang).join("")}${frO?"":'<div class="ba"><button data-acprog="1">Préparer mon programme avec ces lieux</button></div>'}`:""}${Object.entries(CATA).map(([k,n])=>grp(k,n,T.filter(x=>x[3]===k&&!F.includes(x)))).join("")}</div>`}
function vueCarte(T){const n=T.filter(x=>favs().includes(x[0])).length;if(acF==="fav"&&!n||!["","fav"].includes(acF)&&!T.some(x=>x[3]===acF))acF="";const L=lieuxA();if(!L.some(x=>x[0]===acS))acS=L[0][0];
 return`<div class="sp" role="group" aria-label="Type de lieu" style="--k:#0a4bd6">${[["","Tout"],...Object.entries(CATA).filter(([k])=>T.some(x=>x[3]===k)),...(n?[["fav","Mes choix"]]:[])].map(([k,t])=>`<button data-acf="${k}" aria-pressed="${k===acF}">${t}</button>`).join("")}</div>
 <div class="am" id="am"><div id="amt"></div><div id="amp"></div><div class="vz"><button data-amz="1" aria-label="Agrandir la carte">+</button><button data-amz="-1" aria-label="Réduire la carte">−</button></div>${SITE?`<small class="amc">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a></small>`:""}</div><div id="amf" role="status">${ficheL(L)}</div>${SITE?"":'<p class="note">Les rues n\'apparaissent que sur le site en ligne. Ici, la carte situe les lieux entre eux et par rapport au centre-ville.</p>'}`}
function ficheL(L){const i=L.findIndex(x=>x[0]===acS),x=L[i];if(!x)return"";
 return`<section class="amx"><h3>${esc(x[0])}</h3><p class="note">${CAT1[x[3]]||""}, à ${distA(x)} du centre</p>${descA(x)}${actionsA(x)}</section>${L.length>1?`<div class="amn"><button data-acn="-1">‹ Précédent</button><span>${i+1} sur ${L.length}</span><button data-acn="1">Suivant ›</button></div>`:""}`}
const majAct=()=>{const e=$("act");if(tab!=="voyage"||!paysL()||!e)return;e.innerHTML=blocAct();monteAct()};
const PXA=(la,lo,z)=>{const s=256*2**z,r=Math.min(85,Math.max(-85,la))*Math.PI/180;return[(lo+180)/360*s,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*s]};
let amO=null;
function monteAct(){const m=$("am");amO?.disconnect();if(!m)return;amO=new ResizeObserver(()=>{if(m.clientWidth)poseAct()});amO.observe(m);if(m.clientWidth)poseAct();let g=null;
 m.onpointerdown=e=>{if(e.target.closest("button,a"))return;g=[e.clientX,e.clientY,acV?.x,acV?.y];try{m.setPointerCapture(e.pointerId)}catch{}};
 m.onpointermove=e=>{if(!g||!acV)return;acV.x=g[2]-(e.clientX-g[0]);acV.y=g[3]-(e.clientY-g[1]);poseAct()};
 m.onpointerup=m.onpointercancel=()=>{g=null}}
// La carte s'ouvre sur les lieux les plus proches du centre ; elle garde sa position quand on touche un lieu.
function cadreAct(L,W,H){const v=villeL(),P=L.map(x=>[x,kmC([v[4],v[5]],[x[1],x[2]])]).sort((a,b)=>a[1]-b[1]).slice(0,Math.max(3,Math.ceil(L.length*.85))).map(x=>x[0]);let z=16;for(;z>9;z--){const Q=P.map(x=>PXA(x[1],x[2],z)),X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]);if(Math.max(...X)-Math.min(...X)<W-70&&Math.max(...Y)-Math.min(...Y)<H-70)break}const Q=P.map(x=>PXA(x[1],x[2],z)),m=i=>(Math.min(...Q.map(q=>q[i]))+Math.max(...Q.map(q=>q[i])))/2;acV={k:cleV()+acF,z,x:m(0),y:m(1)}}
const court=n=>n.length>24?n.slice(0,23).trim()+"…":n;
function poseAct(){const m=$("am"),L=lieuxA();if(!m||!L.length)return;const W=m.clientWidth,H=m.clientHeight;if(acV?.k!==cleV()+acF)cadreAct(L,W,H);const{z,x,y}=acV,ox=x-W/2,oy=y-H/2;
 if(SITE){const T=$("amt"),n=2**z,vus=new Set();for(let i=Math.floor(ox/256);i<=(ox+W)/256;i++)for(let j=Math.floor(oy/256);j<=(oy+H)/256;j++){if(j<0||j>=n)continue;const k=z+"/"+(i%n+n)%n+"/"+j,id=k+":"+i;vus.add(id);let t=T.querySelector(`[data-t="${id}"]`);if(!t){t=new Image(256,256);t.dataset.t=id;t.alt="";t.draggable=false;t.referrerPolicy="strict-origin-when-cross-origin";t.src=`https://tile.openstreetmap.org/${k}.png`;T.append(t)}t.style.transform=`translate(${i*256-ox}px,${j*256-oy}px)`}for(const t of[...T.children])if(!vus.has(t.dataset.t))t.remove()}
 else{const v=villeL(),[a,b]=PXA(v[4],v[5],z);$("amt").innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true"><circle cx="${a-ox}" cy="${b-oy}" r="34"/><text x="${a-ox}" y="${b-oy+4}">Centre</text></svg>`}
 // Le lieu choisi garde toujours son nom ; les autres l'affichent quand il y a la place, sinon un simple point.
 const pris=[],P=L.map(l=>{const[a,b]=PXA(l[1],l[2],z);return{l,X:a-ox,Y:b-oy,on:l[0]===acS}}).filter(p=>p.X>-10&&p.Y>-10&&p.X<W+10&&p.Y<H+10);
 for(const p of[...P].sort((a,b)=>b.on-a.on)){const w=court(p.l[0]).length*7.6+34,R=[[p.X-10,p.X+w],[p.X-w,p.X+10]].map(([a,b],i)=>({a,b,h:p.Y-17,c:p.Y+17,g:i}));p.r=R.find(r=>r.a>2&&r.b<W-2&&r.h>2&&r.c<H-2&&!(r.b>W-62&&r.c>H-118)&&!pris.some(q=>r.a<q.b&&r.b>q.a&&r.h<q.c&&r.c>q.h))||(p.on?R[p.X>W/2?1:0]:null);pris.push(p.r||{a:p.X-9,b:p.X+9,h:p.Y-9,c:p.Y+9})}
 $("amp").innerHTML=P.map(({l,X,Y,on,r})=>`<button data-acl="${esc(l[0])}" class="${r?r.g?"nm g":"nm":""}${on?" on":""}" aria-label="${esc(l[0])}" aria-pressed="${on}" style="left:${X}px;top:${Y}px"><i></i>${r?`<span>${esc(court(l[0]))}</span>`:""}</button>`).join("")}
const choixA=n=>{acS=n;const x=lieuxA().find(x=>x[0]===n),m=$("am");if(x&&acV&&m){const[a,b]=PXA(x[1],x[2],acV.z);if(Math.abs(a-acV.x)>m.clientWidth/2-40||Math.abs(b-acV.y)>m.clientHeight/2-40){acV.x=a;acV.y=b}}poseAct();$("amf").innerHTML=ficheL(lieuxA())};
function clicAct(d){const foc=q=>$("act").querySelector(q)?.focus({preventScroll:true}),e=v=>CSS.escape(v);
 if(d.acf!==undefined){acF=d.acf;acS="";const s=document.querySelector("#act .sp")?.scrollLeft||0;majAct();const n=document.querySelector("#act .sp");if(n)n.scrollLeft=s;foc(`[data-acf="${d.acf}"]`)}
 else if(d.acm){acM=d.acm;acF="";acS="";acV=null;majAct();foc(`[data-acm="${d.acm}"]`)}
 else if(d.acvoir&&frO)surPlan("vi",d.acvoir);
 else if(d.acvoir){acM="carte";acF="";acV=null;acS=d.acvoir;majAct();choixA(acS);foc('[data-acm="carte"]');const y=$("act").getBoundingClientRect().top;if(y<100)scrollBy(0,y-120)}
 else if(d.acplus){acT[d.acplus]=1;majAct()}
 else if(d.acprog)vaT("ia");
 else if(d.acn){const L=lieuxA(),i=L.findIndex(x=>x[0]===acS);choixA(L[(i+ +d.acn+L.length)%L.length][0]);foc(`[data-acn="${d.acn}"]`)}
 else if(d.amz){if(!acV)return true;const z=Math.min(17,Math.max(8,acV.z+ +d.amz)),k=2**(z-acV.z),x=lieuxA().find(x=>x[0]===acS),c=x&&+d.amz>0?PXA(x[1],x[2],z):[acV.x*k,acV.y*k];acV={...acV,z,x:c[0],y:c[1]};poseAct()}
 else if(d.acl){if(acM==="carte")choixA(d.acl);else{acS=acS===d.acl?"":d.acl;majAct()}foc(`[data-acl="${e(d.acl)}"]`)}
 else if(d.acfav){const n=d.acfav,f=favs().includes(n)?favs().filter(x=>x!==n):[...favs(),n].slice(0,40);if(frO){(sortF.fav??={})[villeF()[1]]=f;save("sorties",sortF)}else{if(!trips[pays]){creer();majTout()}trips[pays].fav=f;garde();majT()}const c=acV,vu=$("act").querySelector(`[data-acfav="${e(n)}"]`)?.getBoundingClientRect().top;acS=n;majAct();if(acM==="carte"&&c){acV=c;poseAct()}const b=$("act").querySelector(`[data-acfav="${e(n)}"]`);if(b&&vu!==undefined)scrollBy(0,b.getBoundingClientRect().top-vu);b?.focus({preventScroll:true})}
 else return false;return true}
