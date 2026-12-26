// --- Accueil personnel : météo, équipes, cinéma, titres du jour ; et une recherche dans toute l'application ---
const MAXS=8;let suivis=load("suivis",[]);suivis=(Array.isArray(suivis)?suivis:[]).filter(x=>x&&Object.hasOwn(SPORTS,x.s)&&typeof x.n==="string").slice(0,MAXS);
let acQ="",sqQ="",sqO=false,RX=[],ordA=load("accueilOrdre",[]),apres=null;if(!Array.isArray(ordA))ordA=[];
let choisitEnt=()=>{},blocInstall=()=>"";
const BLA={meteo:"Ma météo",equipes:"Mes équipes",cinema:"Mon cinéma",titres:"Les titres du jour",dates:"À retenir"};
const blocsA=()=>{const K=Object.keys(BLA),O=ordA.filter((k,i)=>K.includes(k)&&ordA.indexOf(k)===i);return[...O,...K.filter(k=>!O.includes(k))]};
const RGH={t:"Ranger mon accueil",s:"",L:blocsA,n:k=>BLA[k],p:L=>{ordA=L;save("accueilOrdre",L)},o:()=>ordA.length};
// Tous les rendez-vous et classements connus, France et Monde réunis.
const evTous=()=>{const V=[],J=auj();for(const s in LIEU)for(const a of Object.values(live[s+"-agenda"]||{}))for(const e of a.ev||[])if(!V.some(v=>double(v,e)))V.push({...e,z:e.z||s[0]});
 return[...V,...DATA.agenda.filter(e=>!couvert(e)&&!V.some(v=>double(v,e)))].filter(e=>(e.f||e.d)>=J).sort((a,b)=>a.d.localeCompare(b.d)||(a.h||"99").localeCompare(b.h||"99"))};
const clTous=k=>{const V=Object.keys(LIEU).flatMap(s=>(live[s+"-agenda"]?.[k]?.cl||[]).map(c=>({...c,z:c.z||s[0]}))),B=DATA.classements[k]||[];return[...V.filter(v=>!B.some(b=>ck(b.nom)===ck(v.nom)&&b.date>v.date)),...B.filter(b=>!V.some(v=>ck(b.nom)===ck(v.nom)&&v.date>=b.date))]};
const nomE=s=>String(s).replace(/\s*\([^)]*\)$/,"").trim(),duel=e=>{const m=/^(.+?) - (.+)$/.exec(e.nom.split(" : ").pop());return m?[nomE(m[1]),nomE(m[2])]:[]};
// Équipes, joueurs et compétitions que l'on peut suivre.
function choixS(){const M=new Map(),pose=(s,n,c,z)=>{const k=s+ck(n)+(c?"*":""),o=M.get(k);if(!n||n.length<2)return;if(!o)M.set(k,{s,n,...(c?{c:1}:{}),z});else if(!o.z.includes(z[0]))o.z+=z};
 for(const e of evTous()){for(const n of duel(e))pose(e.s,n,0,e.z);const c=compDe(e);if(c!=="Autres rendez-vous")pose(e.s,c,1,e.z)}
 for(const k in SPORTS)for(const c of clTous(k)){pose(k,c.nom,1,c.z);for(const l of c.l)pose(k,nomE(l[0]),0,c.z)}
 return[...M.values()]}
const trouve=(t,m)=>{const x=" "+nfc(t);return m.split(" ").every(w=>x.includes(" "+w)||w.length>3&&x.includes(w))},ALIAS={psg:"paris saint germain",om:"marseille",ol:"lyon",f1:"formule 1",foot:"football",kc:"karmine corp",barca:"barcelone"},motsQ=q=>{const m=nfc(q);return Object.hasOwn(ALIAS,m)?ALIAS[m]:m};
const suit=x=>suivis.some(y=>y.s===x.s&&!y.c===!x.c&&ck(y.n)===ck(x.n));
function sugS(){const m=motsQ(sqQ);if(!m)return`<p class="note">Écrivez le nom d'une équipe, d'un joueur ou d'une compétition.</p>`;const L=choixS().filter(x=>trouve(x.n+" "+SPORTS[x.s][0],m)).sort((a,b)=>nfc(b.n).startsWith(m)-nfc(a.n).startsWith(m)||a.n.localeCompare(b.n,"fr")).slice(0,12);
 return L.length?`<div class="chc">${L.map(x=>{const p=suit(x);return`<button data-sv2="${esc(x.s+"|"+(x.c||0)+"|"+x.n)}" aria-pressed="${p}" ${!p&&suivis.length>=MAXS?"disabled":""}><span><b>${esc(x.n)}</b><small>${SPORTS[x.s][0]}${x.c?", compétition":""}</small></span><i>${p?"Suivie ✓":"Suivre"}</i></button>`}).join("")}</div>`:`<p class="note">Rien trouvé à ce nom dans les classements et calendriers de l'application.</p>`}
// Un match du jour commencé depuis plus de deux heures et demie laisse la place au suivant.
const joue=e=>e.h&&e.d===auj()&&(!e.f||e.f===e.d)&&Date.now()-new Date(e.d+"T"+e.h)>9e6;
const quand=e=>{const n=ecJ(auj(),e.d),j=n<0?"En ce moment":n===0?"Aujourd'hui":n===1?"Demain":jx1(e.d).replace(/^./,x=>x.toUpperCase());return j+(e.h&&n>=0?" à "+e.h.replace(":"," h "):"")};
function carteS(x,E){const k=ck(x.n),ev=E.find(e=>e.s===x.s&&!joue(e)&&(x.c?ck(compDe(e))===k:duel(e).some(n=>ck(n)===k))),C=clTous(x.s);let r="";
 for(const c of C){if(x.c){if(ck(c.nom)===k&&c.l[0]&&!r)r=`${c.fini?"Vainqueur":"En tête"} : ${esc(nomE(c.l[0][0]))}, au ${dl(c.date,{day:"numeric",month:"long"})}`}else{const i=c.l.findIndex(l=>ck(nomE(l[0]))===k);if(i>=0&&!r)r=`${i+1}${i?"e":"er"} : ${esc(c.nom)}${c.titre?", "+esc(c.titre):""}, au ${dl(c.date,{day:"numeric",month:"long"})}`}}
 return`<div class="sq"><button data-vs2="${esc(x.s+"|"+(x.c||0)+"|"+x.n)}"><b>${esc(x.n)}</b><small>${SPORTS[x.s][0]}${r?". "+r:""}</small>${ev?`<span><strong>${quand(ev)}</strong> ${esc(ev.nom)}</span>${tvHtml(ev)}`:`<span>Pas de rendez-vous connu pour l'instant.</span>`}</button>${sqO?`<button class="sup" data-sv2="${esc(x.s+"|"+(x.c||0)+"|"+x.n)}" aria-label="Ne plus suivre ${esc(x.n)}">Retirer</button>`:""}</div>`}
const BA={
 meteo(){const N=Object.keys(VILLE).sort((a,b)=>a.localeCompare(b,"fr")),v=VILLE[vsem]?vsem:"Paris",c=meteo()?.cartes.find(x=>x[0]===v)?.[1],W=semaine()?.villes.find(x=>x[0]===v)?.[1]||[],a=W.find(x=>x[0]===auj()),w=W.find(x=>x[0]===jPlus(1)),mo=moment0();
  return`<select class="vs" id="acv" aria-label="Ma ville">${N.map(n=>`<option ${n===v?"selected":""}>${n}</option>`).join("")}</select>${c?`<div class="m3">${MOM.map((m,i)=>`<div class="${i===mo?"ici":""}"><small>${m}</small>${c[i]?`<span title="${CIEL[c[i][1]][0]}">${ico(c[i][1],i===2)}</span><b>${c[i][0]}°</b><small>${CIEL[c[i][1]][0]}</small>`:"<b>–</b>"}</div>`).join("")}</div>`:a?`<p class="aj">${ico(a[3])}<span><b>${a[1]} à ${a[2]}°</b> ${CIEL[a[3]][0]} aujourd'hui</span></p>`:`<p class="note">${busy?"Les prévisions arrivent.":"Pas encore de prévisions du jour pour cette ville."}</p>`}${w?`<p class="dm">Demain : ${CIEL[w[3]][0].toLowerCase()}, de ${w[1]} à ${w[2]} °C.</p>`:""}<button class="more" data-ac="france-meteo">Voir les 7 prochains jours</button>`},
 equipes(){const E=suivis.length?evTous():[];return(suivis.length?`<div class="sqs">${suivis.map(x=>carteS(x,E)).join("")}</div>`:`<p class="note">Suivez vos équipes, vos joueurs et vos compétitions : leur prochain rendez-vous et leur classement s'affichent ici.</p>`)
  +`<div class="chips"><button data-sqo="1" aria-expanded="${sqO}">${sqO?"Terminé":suivis.length?"Modifier mes équipes":"Choisir mes équipes"}</button></div>${sqO?`<input class="vs" id="sqq" type="search" value="${esc(sqQ)}" placeholder="Marseille, Top 14, Vitality…" aria-label="Équipe, joueur ou compétition"${suivis.length>=MAXS?` disabled`:""}>${suivis.length>=MAXS?`<p class="note">Vous suivez ${MAXS} équipes, c'est le maximum.</p>`:`<div id="sql">${sugS()}</div>`}`:""}`},
 cinema(){const J=auj(),n=new Date().toTimeString().slice(0,5),C=SITE?mesC.map(c=>{const F=(horC[c.id]?.f||[]).map(f=>[f.t,(f.j[J]||[]).map(s=>s[0]).filter(h=>h>=n).sort()[0]]).filter(x=>x[1]).sort((a,b)=>a[1].localeCompare(b[1]));return`<button class="li2" data-ac="seances"><b>${esc(c.n)}</b><small>${F.length?`Prochaine séance à ${F[0][1].replace(":"," h ")} : ${esc(F[0][0])}${F.length>1?`, et ${F.length-1} autre${F.length>2?"s":""} film${F.length>2?"s":""} aujourd'hui`:""}`:horC[c.id]?"Plus de séance aujourd'hui":"Chargement des séances"}</small></button>`}).join(""):"";
  const F=(cine?.films||[]).filter(f=>f.d.length>4&&f.d<=J&&f.d>jPlus(-7)).sort((a,b)=>!!b.b-!!a.b||b.d.localeCompare(a.d)).slice(0,4);
  return C+(F.length?`<h3>Sortis cette semaine</h3><div class="pf">${F.map(f=>`<button data-ficheA="${cine.films.indexOf(f)}">${vign(f.b?.id)}<span><b>${esc(f.t)}</b><small>${[f.g&&esc(f.g.split(",")[0]),f.m&&duree(f.m)].filter(Boolean).join(" · ")}</small></span></button>`).join("")}</div>`:"")+`<button class="more" data-ac="${SITE&&!mesC.length?"seances":"cinema"}">${SITE&&!mesC.length?"Choisir mes cinémas":"Voir tous les films"}</button>`},
 titres(){const vu=new Set(),L=s=>all(s).flatMap(t=>get(t,s).items.map(x=>({...x,t}))).sort((a,b)=>String(b.heure||"").localeCompare(String(a.heure||""))).filter(x=>!vu.has(x.url)&&vu.add(x.url)),un=l=>{const T=new Set(),A=l.filter(x=>!T.has(x.t)&&T.add(x.t));return[...A,...l.filter(x=>!A.includes(x))].slice(0,3)};
  const B=Object.keys(LIEU).map(s=>[s,un(L(s))]);if(!B.some(b=>b[1].length))return`<p class="note">${busy?"Les titres du jour arrivent.":"Aucun titre du jour pour l'instant. Touchez Actualiser."}</p>`;
  return B.filter(b=>b[1].length).map(([s,l])=>`<h3>${LIEU[s]}</h3>${l.map(ligneI).join("")}<button class="more" data-ac="${s}">Tout voir : ${LIEU[s]}</button>`).join("")},
 dates(){const J=auj(),S=SOL[zoneS][1].find(([,a,b])=>(b||a)>=J),V=Object.entries(trips).filter(([k,t])=>t.au>=J).sort((a,b)=>a[1].du.localeCompare(b[1].du)).filter(([k])=>vrai(k))[0],L=(a,t,s)=>`<button class="li2" data-ac="${a}"><b>${t}</b><small>${s}</small></button>`,dans=d=>{const n=ecJ(J,d);return n>1?`dans ${n} jours`:n===1?"demain":"en ce moment"};
  return(V?L("voyage-"+V[0],`Voyage : ${esc(geo().p[V[0]].n)} ${dans(V[1].du)}`,"Départ le "+jx1(V[1].du)):"")+(S?L("plans",`${S[0]} ${dans(S[1])}`,S[1]>J?"À partir du "+jx1(S[1]):S[2]?"Jusqu'au "+jx1(S[2]):""):"")||`<p class="note">Rien à venir.</p>`}};
const ligneI=x=>{const u=url(x.url),t=`<b>${esc(x.titre)}</b><small>${[esc(name(x.t)),esc(x.source),/^\d\d:\d\d$/.test(x.heure||"")?x.heure.replace(":"," h "):""].filter(Boolean).join(" · ")}</small>`;return u?`<a class="li2" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`:`<div class="li2">${t}</div>`};
// --- Recherche dans toute l'application ---
const versSport=(k,z,comp)=>{const s=z.includes(sc[0])?sc:z.includes("f")?"france":"monde";apres=()=>{ssp=k;sv="sp";if(comp){ouv[sc+k+ck(comp)]=true;setTimeout(()=>document.querySelector(`[data-cp="${CSS.escape(sc+k+ck(comp))}"]`)?.scrollIntoView({block:"start"}),60)}};go(s,jeu(k)?"esport":"sport")};
const ouSuivi=x=>{const e=evTous().find(e=>e.s===x.s&&(x.c?ck(compDe(e))===ck(x.n):duel(e).some(n=>ck(n)===ck(x.n)))),c=clTous(x.s).find(c=>x.c?ck(c.nom)===ck(x.n):c.l.some(l=>ck(nomE(l[0]))===ck(x.n)));versSport(x.s,(c||e)?.z||"fm",x.c?x.n:c?.nom||(e&&compDe(e)))};
function chercheA(){const m=motsQ(acQ),G=[],tri=(L,t)=>L.sort((a,b)=>nfc(t(b)).startsWith(m)-nfc(t(a)).startsWith(m)),add=(t,L,n=5)=>L.length&&G.push([t,L.slice(0,n)]);RX=[];lisOffres();
 if(m.length<2)return`<p class="note">Écrivez au moins deux lettres.</p>`;
 const R=[...["sport","esport","cinema"].map(t=>[NOM[t],()=>go(sc,t)]),["Voyage",()=>go(sc,"voyage")],["Bons plans et soldes",()=>go(sc,"plans")],["Séances de cinéma",()=>{apres=()=>{rubC="seances"};go(sc,"cinema")}],...all("france").filter(t=>!aPart(t)).map(t=>[name(t),()=>go(t==="meteo"?"france":sc,t)])];
 add("Rubriques",R.filter(x=>trouve(x[0],m)).map(([n,f])=>({n,f})));
 const spo=Object.keys(SPORTS).filter(k=>trouve(SPORTS[k][0],m)).map(k=>({n:SPORTS[k][0],d:jeu(k)?"Esport":"Sport",f:()=>versSport(k,"fm")}));
 add("Sports, équipes et joueurs",[...spo,...tri(choixS().filter(x=>trouve(x.n,m)),x=>x.n).map(x=>({n:x.n,d:SPORTS[x.s][0]+(x.c?", compétition":""),f:()=>ouSuivi(x)}))],7);
 add("Matchs et compétitions à venir",evTous().filter(e=>!joue(e)&&trouve(e.nom+" "+e.lieu,m)).map(e=>({n:e.nom,d:quand(e)+", "+SPORTS[e.s][0],f:()=>versSport(e.s,e.z,compDe(e))})),4);
 if(cine)add("Films",tri(cine.films.filter(f=>trouve([f.t,f.r,f.a].join(" "),m)),f=>f.t).map(f=>({n:f.t,d:f.d.length>4?(f.d<=auj()?"Sorti le ":"Sortie le ")+day(f.d):f.d,f:()=>fiche(f)})));
 const P=[];for(const k in geo().p){const p=geo().p[k];if(!vrai(k))continue;if(trouve(p.n,m))P.push({n:p.n,d:"Pays",f:()=>go(sc,"voyage-"+k)});for(const v of p.v)if(trouve(v[0],m))P.push({n:v[0],d:p.n,f:()=>{cvN=v[1];go(sc,"voyage-"+k)}})}
 add("Voyage",tri(P,x=>x.n));
 add("Météo",Object.keys(VILLE).filter(v=>trouve(v,m)).map(v=>({n:"Météo à "+v,d:"Aujourd'hui et 7 prochains jours",f:()=>{vsem=v;save("ville",v);go("france","meteo")}})),2);
 add("Bourse",[...Object.entries(SECT).flatMap(([s,e])=>Object.keys(e).filter(n=>trouve(n,m)).map(n=>({n,d:s,f:()=>{apres=()=>{bf="ent";choisitEnt(n)};go("france","bourse")}}))),...Object.keys(LIEU).flatMap(z=>Object.values(ETF[z]).flat().filter(e=>trouve(e[0]+" "+e[1].split(":")[1]+" etf",m)).map(e=>({n:e[0],d:"ETF, "+LIEU[z],f:()=>{apres=()=>{etfC[z]=e[1];if(z==="france")bf="etf";else bm="etf"};go(z,"bourse")}})))],4);
 add("Offres du moment",offL().filter(x=>trouve(x.t,m)).map(x=>({n:x.t,d:x.s+", "+ilya(x.d),u:x.u})),4);
 add("Bons plans",Object.entries(BP).filter(([k,b])=>trouve([b[0],b[2],...b[1].map(x=>x[0])].join(" "),m)).map(([k,b])=>({n:b[0],d:b[1].map(x=>x[0]).slice(0,3).join(", "),f:()=>{plO[k]=true;apres=()=>setTimeout(()=>document.querySelector(`[data-pl="${k}"]`)?.scrollIntoView({block:"center"}),60);go(sc,"plans")}})),3);
 const vu=new Set(),I=Object.keys(LIEU).flatMap(s=>all(s).flatMap(t=>get(t,s).items.map(x=>({...x,t})))).filter(x=>trouve([x.titre,x.resume,x.lieu].join(" "),m)&&!vu.has(x.url)&&vu.add(x.url));
 const debut=g=>g[1].some(x=>nfc(x.n).startsWith(m));G.sort((a,b)=>debut(b)-debut(a));
 return(G.map(([t,L])=>`<h3>${t}</h3>${L.map(x=>x.u?`<a class="li2" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></a>`:`<button class="li2" data-rx="${RX.push(x.f)-1}"><b>${esc(x.n)}</b>${x.d?`<small>${esc(x.d)}</small>`:""}</button>`).join("")}`).join("")+(I.length?`<h3>Informations du jour</h3>${I.slice(0,6).map(ligneI).join("")}`:""))||`<p>Aucun résultat pour « ${esc(acQ)} ».</p><p class="note">Essayez une équipe, un film, un pays, une entreprise ou un magasin.</p>`}
const corpsA=()=>acQ?chercheA():blocsA().map(k=>`<section data-bla="${k}"><h2>${BLA[k]}</h2>${BA[k]()}</section>`).join("")+blocInstall()+`<div class="chips"><button data-rga="1">Ranger mon accueil</button></div><p class="note">Vos choix restent sur cet appareil.</p>`;
const pageAccueil=()=>`<input class="acq" id="acq" type="search" enterkeyhint="search" value="${esc(acQ)}" placeholder="Film, équipe, pays, magasin…" aria-label="Rechercher dans toute l'application"><div id="acc" class="${acQ?"":"acg"}">${corpsA()}</div>`;
const majA=()=>{if(tab==="accueil"&&$("acc")){$("acc").className=acQ?"":"acg";$("acc").innerHTML=corpsA()}};
$("out").addEventListener("input",e=>{if(e.target.id==="acq"){acQ=e.target.value.trim();majA()}else if(e.target.id==="sqq"){sqQ=e.target.value;$("sql").innerHTML=sugS()}});
$("out").addEventListener("change",e=>{if(e.target.id==="acv"){vsem=e.target.value;save("ville",vsem);majA();$("acv")?.focus({preventScroll:true})}});
function clicAccueil(d){
 if(d.rx)RX[+d.rx]?.();
 else if(d.ac){if(d.ac==="seances"){apres=()=>{rubC="seances"};go(sc,"cinema")}else if(/^(cinema|plans|voyage)/.test(d.ac))go(sc,d.ac);else{const[s,t]=d.ac.split("-");go(s,t||"tout")}}
 else if(d.fichea)fiche(cine.films[+d.fichea]);
 else if(d.rga)ouvreR(RGH);
 else if(d.sqo){sqO=!sqO;sqQ="";majA();$(sqO?"sqq":"acc")?.focus?.({preventScroll:true})}
 else if(d.vs2){const[s,c,...n]=d.vs2.split("|");ouSuivi({s,c:+c,n:n.join("|")})}
 else if(d.sv2){const[s,c,...r]=d.sv2.split("|"),x={s,n:r.join("|"),...(+c?{c:1}:{})};suivis=suit(x)?suivis.filter(y=>!(y.s===s&&!y.c===!x.c&&ck(y.n)===ck(x.n))):suivis.length<MAXS?[...suivis,x]:suivis;save("suivis",suivis);majA();$("sqq")?.focus({preventScroll:true})}
 else return false;return true}
