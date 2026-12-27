// --- Voyage : carte du monde, billets d'avion et planificateur ---
const MY=y=>-Math.log(Math.tan(Math.PI/4+y*Math.PI/360))*180/Math.PI,PY=y=>Math.atan(Math.sinh(-y*Math.PI/180))*180/Math.PI;
const DEP={PAR:["Paris",48.86,2.35],LYS:["Lyon",45.73,5.08],MRS:["Marseille",43.44,5.21],NCE:["Nice",43.66,7.22],TLS:["Toulouse",43.63,1.37],BOD:["Bordeaux",44.83,-.72],NTE:["Nantes",47.15,-1.61],LIL:["Lille",50.56,3.09],SXB:["Strasbourg",48.54,7.63],MPL:["Montpellier",43.58,3.96],BSL:["Bâle-Mulhouse",47.59,7.53],BES:["Brest",48.45,-4.42],RNS:["Rennes",48.07,-1.73],AJA:["Ajaccio",41.92,8.8],BIA:["Bastia",42.55,9.48],GVA:["Genève",46.24,6.11],BRU:["Bruxelles",50.9,4.48],LUX:["Luxembourg",49.63,6.21],RUN:["Saint-Denis (La Réunion)",-20.89,55.52],PTP:["Pointe-à-Pitre",16.27,-61.53],FDF:["Fort-de-France",14.59,-61]};
const BUD={vol:"Avion",logement:"Logement",repas:"Repas",transports:"Transports sur place",activites:"Activités",autres:"Autres"};
const PREP=["Passeport ou carte d'identité en cours de validité","Visa ou autorisation d'entrée vérifiés","Billets d'avion réservés","Logement réservé","Assurance voyage","Santé et vaccins vérifiés","Moyens de paiement et adaptateur électrique"];
const dplus=(d,n)=>{const x=new Date(+d.slice(0,4),d.slice(5,7)-1,+d.slice(8)+n);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")},ecart=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
let pays="",vfait=null,GEO=null,CT=null,trips=obj(load("voyages",{})),vmsg="",ote=null,plis={};
// Partie repliable : elle garde son état quand la page est redessinée.
const pli=(k,l,h,s="")=>`<details class="cp pli" data-o="${k}" ${plis[k]?"open":""}><summary>${l}${s?`<small>${s}</small>`:""}</summary>${h}</details>`;
document.addEventListener("toggle",e=>{const k=e.target.dataset?.o;if(k)plis[k]=e.target.open},true);
const vol={dep:"PAR",du:"",au:"",nb:1,ages:[],as:0,...obj(load("vol",{}))};if(!DEP[vol.dep])vol.dep="PAR";
function volOk(){if(!DATE.test(vol.du)||vol.du<auj()){vol.du=dplus(auj(),30);vol.au=dplus(vol.du,7)}if(!DATE.test(vol.au)||vol.au<vol.du)vol.au=dplus(vol.du,7)}
const voy=()=>trips[pays]||vol,garde=()=>{save("voyages",trips);save("vol",vol)};
function geo(){if(GEO)return GEO;const j=JSON.parse($("geo").textContent),A=j.a.split("|").map(s=>{const n=s.match(/-?\d+/g),o=[];let x=0,y=0;for(let i=0;i<n.length;i+=2){x+=+n[i];y+=+n[i+1];o.push(x/100+" "+MY(y/100).toFixed(2))}return o});
 const ring=r=>"M"+r.flatMap((a,i)=>{const p=a<0?A[~a].slice().reverse():A[a];return i?p.slice(1):p}).join("L")+"Z";
 return GEO={tx:j.tx,p:j.p,d:Object.fromEntries(Object.entries(j.g).map(([k,g])=>[k,g.map(p=>p.map(ring).join("")).join("")]))}}
const vrai=k=>!!k&&Object.hasOwn(geo().p,k)&&!geo().p[k].x;
function carteV(){
 if(CT)return CT;const G=geo(),el=$("carte"),mini=[];
 el.innerHTML=`<div id="ht"></div><div class="vm" id="vm"><svg aria-hidden="true"><g>${Object.keys(G.d).map(k=>`<path ${G.p[k].x?"":`data-k="${k}"`} d="${G.d[k]}"/>`).join("")}</g><g class="li"></g><g class="mi"></g></svg><div class="vl"></div><span class="tip" hidden></span><div class="vz"><button data-z=".55" aria-label="Agrandir la carte">+</button><button data-z="1.8" aria-label="Réduire la carte">−</button></div></div>`;
 const vm=$("vm"),svg=vm.querySelector("svg"),mi=svg.querySelector(".mi"),li=svg.querySelector(".li"),vl=vm.querySelector(".vl"),tip=vm.querySelector(".tip");
 for(const k in G.p){const p=G.p[k];if(p.x)continue;const[a,b,c,d]=p.b;if(Math.max(b-a,d-c)<1.6)mini.push([k,(a+b)/2,MY((c+d)/2)])}
 mi.innerHTML=mini.map(([k,x,y])=>`<circle data-k="${k}" cx="${x}" cy="${y}"/>`).join("");
 const C=CT={v:[-180,-120,360],W:1,H:1,raf:0,vi:[]},P=new Map();let dep=null,sens=0;
 const cadre=b=>{const y0=MY(b[3]),y1=MY(b[2]),w=Math.max((b[1]-b[0])*1.25,(y1-y0)*C.W/C.H*1.3,1.1);return[(b[0]+b[1])/2-w/2,(y0+y1)/2-w*C.H/C.W/2,w]},monde=()=>cadre([-150,150,-50,72]);
 const borne=([x,y,w])=>{w=Math.min(380,Math.max(.4,w));const h=w*C.H/C.W;return[Math.min(Math.max(x,-190),Math.max(-190,190-w)),h>230?-23-h/2:Math.min(Math.max(y,-140),90-h),w]};
 const pose=v=>{C.v=v=borne(v);const[x,y,w]=v,u=w/C.W;svg.setAttribute("viewBox",`${x} ${y} ${w} ${w*C.H/C.W}`);for(const c of mi.children)c.setAttribute("r",(c.dataset.k===pays?0:w>200?1.8:3.5)*u);
  vm.style.touchAction=pays||w>280?"pan-y":"none";etiq()};
 // Les noms des villes gardent leur taille et s'écartent les uns des autres.
 const etiq=()=>{const D=[],[x,y,w]=C.v,u=C.W/w;for(const b of vl.children)D.push([+b.dataset.x,+b.dataset.y].map((c,i)=>(c-(i?y:x))*u));const R=D.map(([a,b])=>[a-7,b-7,14,14]);R.push([C.W-60,C.H-110,60,110]);
  [...vl.children].forEach((b,i)=>{const[a,c]=D[i],s=b.lastElementChild,l=s.offsetWidth,h=s.offsetHeight;b.style.transform=`translate(${a}px,${c}px)`;
   const essais=[[10,-h/2],[-l-10,-h/2],[-l/2,10],[-l/2,-h-10],[10,6],[-l-10,6],[10,-h-6],[-l-10,-h-6],[10,24],[-l-10,24],[-l/2,34],[-l/2,-h-34]],ok=([p,q])=>{const X=a+p,Y=c+q;return X>3&&Y>3&&X+l<C.W-3&&Y+h<C.H-3&&!R.some((r,j)=>j!==i&&X<r[0]+r[2]&&r[0]<X+l&&Y<r[1]+r[3]&&r[1]<Y+h)},e=essais.find(ok);
   s.style.visibility=e?"":"hidden";const f=e||essais[0];s.style.transform=`translate(${f[0]}px,${f[1]}px)`;if(e)R.push([a+f[0],c+f[1],l,h])})};
 C.va=(v,vite)=>{cancelAnimationFrame(C.raf);v=borne(v);const o=C.v.slice(),t0=performance.now();if(vite||matchMedia("(prefers-reduced-motion:reduce)").matches)return pose(v);
  const cx=o[0]+o[2]/2,cy=o[1]+o[2]*C.H/C.W/2,dx=v[0]+v[2]/2,dy=v[1]+v[2]*C.H/C.W/2,q=Math.abs(v[2]-o[2])<1e-6?null:v[2]/o[2];
  const pas=t=>{let k=Math.min(1,(t-t0)/600);k=k<0?0:k*k*(3-2*k);const w=o[2]*Math.pow(v[2]/o[2],k),m=q?(w-o[2])/(v[2]-o[2]):k;pose([cx+(dx-cx)*m-w/2,cy+(dy-cy)*m-w*C.H/C.W/2,w]);if(k<1)C.raf=requestAnimationFrame(pas)};C.raf=requestAnimationFrame(pas)};
 C.zoom=(f,px=C.W/2,py=C.H/2)=>{const[x,y,w]=C.v,n=Math.min(380,Math.max(.4,w*f));return[x+px/C.W*(w-n),y+py/C.W*(w-n),n]};
 C.maj=vite=>{for(const p of svg.querySelectorAll("[data-k]"))p.setAttribute("class",p.dataset.k===pays?"s":trips[p.dataset.k]?"t":"");
  tip.hidden=true;vm.classList.toggle("p",!!pays);const V=pays?G.p[pays].v:[],ch=pays&&villeA()?.[1],[a,b,c,d]=pays?G.p[pays].b:[],ici=V.filter(x=>x[3]>a-3&&x[3]<b+3&&x[2]>c-3&&x[2]<d+3);
  vl.innerHTML=ici.map(x=>`<button data-vi="${x[1]}" data-x="${x[3]}" data-y="${MY(x[2])}" class="${x[1]===ch?"on":""}" aria-label="Choisir ${esc(x[0])}"><i></i><b>${esc(x[0])}</b></button>`).join("");
  li.innerHTML=pays?"":Object.entries(trips).map(([k,t])=>{const e=vrai(k)&&(G.p[k].v.find(x=>x[1]===t.ville)||G.p[k].v[0]),o=DEP[t.dep];if(!e||!o)return"";const x0=o[2],y0=MY(o[1]),x1=e[3],y1=MY(e[2]);return`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2-Math.hypot(x1-x0,y1-y0)*.22} ${x1} ${y1}"/>`}).join("");
  $("ht").innerHTML=haut();
  C.va(pays?cadre(G.p[pays].b):monde(),vite)};
 const vise=(X,Y)=>{const q=vm.getBoundingClientRect(),x=X-q.left,y=Y-q.top,u=C.W/C.v[2];let m=null,md=24;for(const[k,a,b]of mini){const d=Math.hypot((a-C.v[0])*u-x,(b-C.v[1])*u-y);if(d<md){md=d;m=k}}if(m&&md<7)return m;
  const sous=(a,b)=>document.elementsFromPoint(X+a,Y+b).find(e=>e.dataset?.k&&vm.contains(e))?.dataset.k,k=sous(0,0);if(k)return k;if(m)return m;for(const r of[7,14])for(let i=0;i<8;i++){const k=sous(Math.cos(i*.785)*r,Math.sin(i*.785)*r);if(k)return k}return""};
 vm.onpointerdown=e=>{if(e.target.closest("button"))return;cancelAnimationFrame(C.raf);P.set(e.pointerId,[e.clientX,e.clientY]);try{vm.setPointerCapture(e.pointerId)}catch{}if(P.size===1)sens=0;dep={v:C.v.slice(),p:[...P.values()].map(a=>a.slice())}};
 vm.onpointermove=e=>{if(!P.has(e.pointerId)){if(e.pointerType==="mouse"&&!e.target.closest("button")){const k=vise(e.clientX,e.clientY);tip.hidden=!k;vm.style.cursor=k?"pointer":"grab";if(k){const q=vm.getBoundingClientRect();tip.textContent=G.p[k].n;tip.style.transform=`translate(${Math.max(4,Math.min(C.W-tip.offsetWidth-4,e.clientX-q.left-tip.offsetWidth/2))}px,${Math.max(4,e.clientY-q.top-38)}px)`}}return}
  P.set(e.pointerId,[e.clientX,e.clientY]);const n=[...P.values()],o=dep.p,u=dep.v[2]/C.W,q=vm.getBoundingClientRect();
  if(n.length>1&&o.length>1){sens=1;const d0=Math.hypot(o[0][0]-o[1][0],o[0][1]-o[1][1]),d1=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]),w=Math.min(380,Math.max(.4,dep.v[2]*d0/Math.max(d1,1))),mx=(o[0][0]+o[1][0])/2-q.left,my=(o[0][1]+o[1][1])/2-q.top,nx=(n[0][0]+n[1][0])/2-q.left,ny=(n[0][1]+n[1][1])/2-q.top;pose([dep.v[0]+mx*u-nx*w/C.W,dep.v[1]+my*u-ny*w/C.W,w])}
  else{const dx=n[0][0]-o[0][0],dy=n[0][1]-o[0][1];if(Math.hypot(dx,dy)>6)sens=1;if(sens){tip.hidden=true;pose([dep.v[0]-dx*u,dep.v[1]-dy*u,dep.v[2]])}}};
 const fin=e=>{if(!P.delete(e.pointerId))return;if(!sens&&e.type==="pointerup"){const k=vise(e.clientX,e.clientY);if(k&&k!==pays)go(sc,"voyage-"+k)}dep={v:C.v.slice(),p:[...P.values()].map(a=>a.slice())}};
 vm.onpointerup=fin;vm.onpointercancel=fin;vm.onpointerleave=()=>{tip.hidden=true};
 vm.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const q=vm.getBoundingClientRect();cancelAnimationFrame(C.raf);pose(C.zoom(Math.exp(e.deltaY*.01),e.clientX-q.left,e.clientY-q.top))},{passive:false});
 C.taille=()=>{const W=vm.clientWidth,H=vm.clientHeight;if(!W||W===C.W&&H===C.H)return false;C.W=W;C.H=H;return true};
 new ResizeObserver(()=>{if(C.taille())pays?C.va(cadre(G.p[pays].b),true):pose(C.v)}).observe(vm);return C}
const km=(a,b,c,d)=>{const r=Math.PI/180,h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const eur=n=>n.toLocaleString("fr-FR",{maximumFractionDigits:0})+" €",dc=d=>dl(d,{weekday:"short",day:"numeric",month:"short"}).replace(/ 1 /," 1er "),pers=n=>n+(n>1?" voyageurs":" voyageur");
const decal=z=>{try{const n=new Date(),o=t=>{const p={};for(const x of new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(n))p[x.type]=+x.value;return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)},h=(o(z)-o("Europe/Paris"))/36e5,a=Math.abs(h),t=Math.floor(a)+" h"+(a%1?" "+String(Math.round(a%1*60)).padStart(2,"0"):"");return h?`${t} de ${h>0?"plus":"moins"} qu'à Paris en ce moment`:"même heure qu'à Paris en ce moment"}catch{return""}};
const nomV=(k,t)=>{const p=geo().p[k],x=p.v.find(x=>x[1]===t.ville);return x?`${x[0]}, ${p.n}`:p.n},dcv=(d,o)=>dl(d,{day:"numeric",month:"short",...o}).replace(/^1 /,"1er ");
const annonce=()=>ote?`<p class="ote" role="status"><span>${esc(nomV(...ote))} : voyage supprimé.</span><button data-act="remet">Annuler</button></p>`:"";
function lVoyages(){const L=Object.entries(trips).filter(([k])=>vrai(k)).sort((a,b)=>a[1].du.localeCompare(b[1].du));return(L.length?`<section class="mv"><h2>Mes voyages</h2>${L.map(([k,t])=>{const n=ecart(auj(),t.du),e=n>0?`dans ${n} jour${n>1?"s":""}`:t.au<auj()?"terminé":"en cours";return`<div><button data-pays="${k}"><b>${esc(nomV(k,t))}</b><small>${dcv(t.du)} au ${dcv(t.au,{year:"numeric"})}, ${e}</small></button><button class="sup" data-sup="${k}" aria-label="Supprimer le voyage : ${esc(nomV(k,t))}">Supprimer</button></div>`}).join("")}</section>`:"")+annonce()}
function blocBillets(){const T=voy(),p=geo().p[pays],o=DEP[T.dep],V=p.v.filter(v=>v[1]!==T.dep);
 if(V.length<2)return"";
 return pli("villes","Prix pour les autres villes",`<div class="chips"><button data-act="villes" ${cbusy?"disabled":""}>${cbusy==="tout"?"Recherche des prix…":"Comparer les prix entre les villes"}</button></div>${vmsg&&vmsg[0]==="villes"?`<p class="note" role="status">${esc(vmsg[1])}</p>`:""}<div class="bs">${V.map(v=>{const x=villePrix[cleC(v[1])];
 return`<div class="bi${villeA()?.[1]===v[1]?" on":""}" id="b-${v[1]}"><div class="bh"><p><b>${T.dep}</b>${esc(o[0])}</p><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 15.6v-1.9l-8-5V3.2a1.5 1.5 0 0 0-3 0v5.5l-8 5v1.9l8-2.5v5.4l-2 1.5v1.5l3.500-1 3.500 1V20l-2-1.500v-5.400z" transform="rotate(90 12 12)"/></svg><p><b>${v[1]}</b>${esc(v[0])}</p></div>
<p class="bd">Aller ${dc(T.du)}${T.as?"":", retour "+dc(T.au)}${co.flex?", à 3 jours près":""}<br>${persT(T)}, ${(Math.round(km(o[1],o[2],v[2],v[3])/10)*10).toLocaleString("fr-FR")} km à vol d'oiseau</p>${x?`<p class="bp">${x.p?`<b>Dès ${eur(x.p/np(T))}</b> ${T.as?"aller simple":"aller-retour"} par personne, Kiwi.com à ${x.at.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}`:"Aucun vol trouvé avec vos critères."}</p>`:""}
<div class="ba"><button class="b1" data-cp2="${v[1]}" ${cbusy?"disabled":""}>Comparer les vols</button></div></div>`}).join("")}</div>`)}
const VALISE=["Papiers et copies","Téléphone et chargeur","Médicaments et ordonnances","Trousse de toilette","Vêtements adaptés à la météo","Chaussures confortables","Lunettes de soleil et crème solaire","Écouteurs et de quoi lire"];
const liste=(T,q,pl)=>`<div class="pr">${T[q].map((x,i)=>`<label><input type="checkbox" data-q="${q}" data-l="${i}" ${x[1]?"checked":""}><span>${esc(x[0])}</span><button data-q="${q}" data-lx="${i}" aria-label="Retirer : ${esc(x[0])}">×</button></label>`).join("")}</div><form class="fl" data-q="${q}"><input id="nl-${q}" maxlength="80" placeholder="${pl}" aria-label="${pl}"><button>Ajouter</button></form>`;
function blocPlan(){const T=trips[pays],p=geo().p[pays];
 if(!T)return`<h2>Mon carnet</h2><p class="note">Enregistrez ce voyage pour noter vos réservations, votre budget et votre valise. Tout reste sur cet appareil.</p><div class="chips"><button class="pl" data-act="creer">Enregistrer ce voyage</button></div>`;
 if(!Array.isArray(T.s))T.s=VALISE.map(x=>[x,0]);
 const n=ecart(auj(),T.du),N=nbJ(T),v=villeA(),vo=T.vol,ho=T.hot,no=(k,p)=>`<textarea id="jo-${k}" class="ta" data-j="${k}" rows="2" placeholder="${p}" aria-label="${p}">${esc(T.j[k]||"")}</textarea>`,fait=q=>`${T[q].filter(x=>x[1]).length} sur ${T[q].length}`;
 return`<h2>Mon carnet</h2><p class="cpt">${n>0?`Départ dans <b>${n}</b> jour${n>1?"s":""}`:n===0?"Départ aujourd'hui":T.au>=auj()?"Voyage en cours":"Voyage terminé"}</p>
${pli("resa","Mes réservations",`<h3>Vol</h3>${vo?.o?`<div class="vc">${trajet(vo.o,"Aller")}${vo.r?trajet(vo.r,"Retour"):""}<div class="vp"><p><b>${eur(vo.p)}</b>pour ${pers(vo.nb)}, prix vu le ${dl(vo.at,{day:"numeric",month:"long"})}${vo.nb!==np(T)||vo.o.d.slice(0,10)!==T.du||(vo.r&&vo.r.d.slice(0,10)!==T.au)||(vo.v&&vo.v!==v?.[1])?"<br><small>Ce vol ne correspond pas exactement à la ville, aux dates ou au nombre de voyageurs choisis plus haut.</small>":""}</p><div class="ba"><a href="${esc(url(vo.u))}" target="_blank" rel="noopener noreferrer">Voir l'offre</a><button data-act="volx">Retirer</button></div></div></div>`:no("vol","Compagnie, numéro, horaires")}
<h3>Hôtel</h3>${ho?`<div class="vc"><p><b>${esc(ho.n)}</b></p><div class="vp"><p><b>${eur(ho.p)}</b>${esc(ho.a)}, prix vu le ${dl(ho.at,{day:"numeric",month:"long"})}${ho.du!==T.du||ho.au!==T.au?"<br><small>Ce prix a été vu pour d'autres dates.</small>":""}</p><div class="ba"><a href="${esc(url(ho.u))}" target="_blank" rel="noopener noreferrer">Voir l'offre</a><button data-act="hotx">Retirer</button></div></div></div>`:no("hot","Nom, adresse, réservation")}`)}
${SITE?pli("jours","Mon programme",Array.from({length:N},(_,i)=>`<section class="jr2"><h3>Jour ${i+1}<small>${dl(dplus(T.du,i),{weekday:"long",day:"numeric",month:"long"}).replace(/ 1 /," 1er ")}</small></h3><textarea id="jo-${i}" class="ta" data-j="${i}" rows="2" placeholder="Ce que je veux faire" aria-label="Programme du jour ${i+1}">${esc(T.j[i]||"")}</textarea></section>`).join(""),`${N} jour${N>1?"s":""}`):""}
${pli("avant","À faire avant de partir",liste(T,"l","Autre chose à prévoir"),fait("l"))}
${pli("valise","Ma valise",liste(T,"s","Ajouter à ma valise"),fait("s"))}
${pli("budget","Mon budget",`<div class="bu">${Object.entries(BUD).map(([k,l])=>`<label>${l}<span><input id="bu-${k}" data-b="${k}" type="number" inputmode="decimal" min="0" step="1" value="${+T.b[k]||""}" placeholder="0"> €</span></label>`).join("")}</div><p class="tot" id="tot">${total(T)}</p>`)}
<div class="chips"><button data-act="partage">${copie==="ok"?"Résumé copié":"Copier le résumé"}</button></div>${copie&&copie!=="ok"?`<p class="note">La copie automatique est bloquée ici. Sélectionnez ce texte :</p><textarea class="ta" id="cop" rows="8" readonly>${esc(copie)}</textarea>`:""}`}
const total=T=>{const s=Object.keys(BUD).reduce((a,k)=>a+(+T.b[k]||0),0);return s?`Total <b>${eur(s)}</b>${np(T)>1?`, soit ${eur(s/np(T))} par personne`:""}`:"Indiquez vos dépenses prévues pour tout le groupe."};
function pageVoyage(){if(!pays)return accueil();
 return`<section class="rs" id="rs">${blocR()}</section><div class="vt" id="vt" role="group" aria-label="Étapes du voyage"></div>
<section id="p-vols"><div id="cmp">${blocC()}</div><div id="bil">${blocBillets()}</div><div id="p-hot">${blocH()}</div></section><section id="p-act" hidden><div id="act">${blocAct()}</div></section><section id="p-ia" hidden><div id="ia">${blocIA()}</div><div id="p-inf">${blocInf()}</div></section><section id="p-pre" hidden><div id="pla">${blocPlan()}</div></section>`}
function drawVoyage(){volOk();$("carte").hidden=false;const C=carteV(),n=C.taille();if(vfait===pays)return;const pre=vfait===null||n;vfait=pays;rsO=false;plis={};vmsg="";cmsg=hmsg=mmsg=xmsg=imsg=tmsg=iaMsg=copie="";cv=cvN;vt=vtN||"vols";cvN=vtN="";mcp();$("out").innerHTML=pageVoyage();if(pays){majT();monteAct()}C.maj(pre&&!pays)}
const majB=()=>{const e=$("bil");if(tab==="voyage"&&pays&&e)e.innerHTML=blocBillets()},majP=()=>{const e=$("pla");if(tab==="voyage"&&pays&&e)e.innerHTML=blocPlan()};
function creer(ville){if(ote?.[0]===pays)ote=null;trips[pays]={...vol,ages:[...ag(vol)],ville:ville||villeA()?.[1]||"",b:{},l:PREP.map(x=>[x,0]),j:{},p:{}};garde()}
function ville(c){cv=c;delete iaL[pays];const T=trips[pays];if(T){T.ville=c;if(!Object.keys(obj(T.p)).length)delete T.lieu;garde()}change();majF();acS="";majAct();CT.maj()}
// Après l'ajout, la suppression ou le retour d'un voyage.
const majTout=()=>{if(pays){majR();majT();majC();majH();majI();majP()}CT.maj()};
function retire(k){if(!trips[k])return;ote=[k,trips[k]];delete trips[k];garde();majTout();document.querySelector('[data-act="remet"]')?.focus({preventScroll:true})}
function clicVoyage(d,b){
 if(clicSorties(d)||clicAct(d)||clicG(d)||clicC(d)||clicIA(d))return true;copie="";
 if(d.pays)go(sc,"voyage-"+d.pays);
 else if(d.z)CT.va(CT.zoom(+d.z));
 else if(d.vi)ville(d.vi);
 else if(d.act==="volx"){delete trips[pays].vol;garde();majT();majC();majP()}
 else if(d.lx){trips[pays][d.q].splice(+d.lx,1);garde();majP()}
 else if(d.act==="creer"){creer();majTout()}
 else if(d.sup)retire(d.sup);
 else if(d.act==="remet"){if(ote){const[k,T]=ote;ote=null;trips[k]=T;garde();majTout()}}
 else return false;return true}
$("out").addEventListener("input",e=>{const t=e.target,T=trips[pays];if(tab!=="voyage"||!T)return;if(t.dataset.b){T.b[t.dataset.b]=Math.max(0,+t.value||0);$("tot").innerHTML=total(T);garde()}else if(t.dataset.j){T.j[t.dataset.j]=t.value.slice(0,1000);garde()}});
$("out").addEventListener("change",e=>{const t=e.target,T=voy();if(tab!=="voyage"||frO)return;
 if(t.id==="lp"&&t.value)return go(sc,"voyage-"+t.value);
 if(t.dataset.l){T[t.dataset.q][+t.dataset.l][1]=t.checked?1:0;return garde()}
 if(!/^v-/.test(t.id))return;const k=t.id.slice(2);if(k==="ville")return ville(t.value);if(k==="nb")T.nb=+t.value;else if(k==="enf")T.ages=Array.from({length:+t.value},(_,i)=>ag(T)[i]??8);else if(/^age/.test(k)){T.ages=[...ag(T)];T.ages[+k.slice(3)]=+t.value}else if(k==="dep")T.dep=t.value;
 else{if(!DATE.test(t.value)||t.value<auj()||t.value>dplus(auj(),700))return;const n=Math.max(1,ecart(T.du,T.au));T[k]=t.value;if(T.au<T.du){if(k==="du")T.au=dplus(T.du,n);else{T.au=T.du}$("v-au").value=T.au}$("v-au").min=T.du}
 for(const x of["dep","du","au","nb"])vol[x]=T[x];vol.ages=[...ag(T)];garde();change()});
document.addEventListener("submit",e=>{e.preventDefault();const q=e.target.dataset?.q,v=q&&$("nl-"+q)?.value.trim();if(v&&trips[pays]){trips[pays][q].push([v.slice(0,80),0]);garde();majP();$("nl-"+q)?.focus()}});
