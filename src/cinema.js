// --- Cinéma : films en salle et à venir, bandes-annonces, actualité ---
let cine=@@CINE@@,rubC="salle",cinP={},cinK="",cinE="";
const nfc=s=>norm(s).replace(/[^a-z0-9]+/g," ").trim(),jPlus=n=>{const d=new Date(auj()+"T12:00:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const ytI=(id,g)=>`https://i.ytimg.com/vi/${id}/${g?"hq":"mq"}default.jpg`,ytL=id=>"https://www.youtube.com/watch?v="+id,nb=n=>n.toLocaleString("fr-FR"),duree=m=>Math.floor(m/60)+"\u00a0h"+(m%60?"\u00a0"+String(m%60).padStart(2,"0"):"");
const CLAP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10l-.6-3.4 17.3-3 .6 3.3L3 10M8 5.700l2.600 3M13.500 4.700l2.600 3"/></svg>',JOUE='<i class="jo2" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i>';
// Les images viennent de YouTube : la version ouverte dans Claude ne peut pas les charger.
const vign=(id,g)=>`<span class="vg2">${CLAP}${id&&SITE?`<img src="${ytI(id,g)}" alt="" loading="lazy">`:""}${id?JOUE:""}</span>`;
const cartF=(f,date)=>`<button data-film="${cine.films.indexOf(f)}">${vign(f.b?.id)}<b>${esc(f.t)}</b><small>${[date?esc(date):"",f.g?esc(f.g.split(",")[0]):"",f.m?duree(f.m):""].filter(Boolean).join(" · ")||(f.b?"Bande-annonce":"")}</small></button>`;
const mur=(k,L,n,c)=>`<div class="fi" data-mur="${k}">${L.slice(0,cinP[k]?L.length:n).map(c).join("")}</div>${L.length>n&&!cinP[k]?`<button class="more" data-cinp="${k}">Voir les ${L.length-n} autres</button>`:""}`;
const entrees=f=>{const n=nfc(f.t);return cine.box?.l.find(x=>nfc(x.t)===n)?.n||0};
const mercredi=d=>{const s=dl(d,{weekday:"long",day:"numeric",month:"long"}).replace(/ 1 /," 1er ");return s[0].toUpperCase()+s.slice(1)};
// Une seule bande-annonce par film dans la liste, la version française d'abord.
function bandes(){const M=new Map();for(const v of cine.ba){const k=nfc(v.n);if(!k)continue;const o=M.get(k);if(!o)M.set(k,{...v,j0:v.j});else if(o.l==="VOST"&&v.l!=="VOST"&&!/teaser/i.test(v.v))M.set(k,{...v,j0:o.j0})}return[...M.values()]}
const versions=n=>{const k=nfc(n),L=[],vu=new Set();for(const v of cine.ba)if(nfc(v.n)===k){const l=(/teaser/i.test(v.v)?"Teaser":"Bande-annonce")+(v.l?" "+v.l:"");if(!vu.has(l)){vu.add(l);L.push({...v,nom:l})}}return L.sort((a,b)=>(a.l==="VOST")-(b.l==="VOST")||/^T/.test(a.nom)-/^T/.test(b.nom)).slice(0,4)};
function pageCinema(S){
 const J=auj(),ong=`<nav class="vt bf" aria-label="Rubriques du cinéma">${[["salle","En salle"],["venir","À venir"],["ba","Bandes-annonces"],["actu","Actualité"]].map(([k,n])=>`<button data-cv="${k}"${rubC===k&&!q?' aria-current="true"':""}>${n}</button>`).join("")}</nav>`;
 const infos=(t,L)=>`<h2>${t}</h2>${L.length?`<div class="list">${L.map(art).join("")}</div>`:`<p class="note">Aucune information du jour trouvée pour l'instant. Touchez Actualiser pour chercher.</p>`}`;
 if(rubC==="actu"&&!q)return ong+infos("L'actualité du cinéma",S);
 if(!cine)return ong+`<div class="empty"><h2>${cinE?"Films indisponibles":"Chargement des films"}</h2><p>${cinE||"Les films vont s'afficher ici."}</p></div>`;
 const F=cine.films,sort=(a,b)=>!!b.b-!!a.b||b.d.localeCompare(a.d);
 const credit=`<p class="note cr">Films relevés le ${when(cine.lu)}${SITE?"":`. Le site public est tenu à jour chaque jour : ${lien("https://gladigtav-blip.github.io/infos-du-monde/#cinema","ouvrir la page Cinéma")}`}. Dates, fiches, résumés et entrées : ${lien("https://fr.wikipedia.org/","Wikipédia")} (CC BY-SA 4.0) et Wikidata. Bandes-annonces : chaînes YouTube des distributeurs, d'AlloCiné et de FilmsActu.</p>`;
 if(q){const m=nfc(q),L=F.filter(f=>nfc([f.t,f.r,f.a,f.g,...(f.p||[])].join(" ")).includes(m)).sort(sort),T=new Set(F.map(f=>nfc(f.t))),B=bandes().filter(v=>nfc(v.v).includes(m)&&!T.has(nfc(v.n)));
  return ong+(L.length?`<h2>Films</h2>${mur("q",L,24,f=>cartF(f,f.d.length>4?day(f.d):f.d))}`:"")+(B.length?`<h2>Autres bandes-annonces</h2>${mur("qb",B,12,cartB)}`:"")+(S.length?infos("Actualité",S):"")+(L.length+B.length+S.length?"":`<div class="empty"><h2>Aucun résultat</h2><p>Essayez le titre d'un film, un acteur ou un réalisateur.</p></div>`)}
 if(rubC==="ba"){const B=bandes();return ong+`<h2>Les dernières bandes-annonces</h2>${mur("ba",B,24,cartB)}`+credit}
 if(rubC==="venir"){const V=F.filter(f=>f.d.length>4&&f.d>J),G={};for(const f of V){const k=f.d<=jPlus(35)?f.d:f.d.slice(0,7);(G[k]??=[]).push(f)}
  const X=F.filter(f=>f.d.length===4&&f.d>=J.slice(0,4));if(X.length)G["9"+X[0].d]=X;
  return ong+(Object.keys(G).sort().map(k=>{const L=G[k],mois=k.length===7,an=k.length===5;L.sort((a,b)=>mois?a.d.localeCompare(b.d):sort(a,b));const t=an?`Annoncés pour ${k.slice(1)}`:mois?(m=>m[0].toUpperCase()+m.slice(1))(dl(k+"-01",{month:"long",year:"numeric"})):mercredi(k);
   return`<h2>${t}</h2>${an?'<p class="note">La date de sortie en France n\'est pas encore connue.</p>':""}${mur("v"+k,L,mois||an?12:8,f=>cartF(f,mois?"Le "+dl(f.d,{day:"numeric",month:"long"}).replace(/^1 /,"1er "):""))}`}).join("")||`<div class="empty"><h2>Aucune sortie connue</h2></div>`)+credit}
 const E=F.filter(f=>f.d.length>4&&f.d<=J),N=E.filter(f=>f.d>jPlus(-7)).sort(sort),n1=cine.box?.sem&&nfc(cine.box.sem.t),R=E.filter(f=>f.d<=jPlus(-7)).sort((a,b)=>(nfc(b.t)===n1)-(nfc(a.t)===n1)||entrees(b)-entrees(a)||sort(a,b)),b=cine.box;
 return ong+(N.length?`<h2>Sortis cette semaine</h2>${mur("n",N,8,f=>cartF(f))}`:"")+(R.length?`<h2>Toujours à l'affiche</h2><p class="note">Films sortis depuis moins de deux mois, les plus vus d'abord. Certains ne passent peut-être plus près de chez vous.</p>${mur("r",R,12,f=>cartF(f))}`:"")+`<div class="ba"><a class="b2" href="https://www.allocine.fr/salle/" target="_blank" rel="noopener noreferrer">Trouver un cinéma et ses séances</a></div>`
  +(b?.l.length?`<details class="cp" data-cp="cinbox" ${ouv.cinbox?"open":""}><summary>Les plus grands succès de ${b.an}<small>Nombre d'entrées en France${b.au?", au "+dl(b.au,{day:"numeric",month:"long"}).replace(/^1 /,"1er "):""}</small></summary><ol class="bx">${b.l.slice(0,10).map(x=>{const i=F.findIndex(f=>nfc(f.t)===nfc(x.t));return`<li>${i<0?`<b>${esc(x.t)}</b>`:`<button data-film="${i}">${esc(x.t)}</button>`}<span>${nb(x.n)}</span></li>`}).join("")}</ol></details>`:"")+credit}
const cartB=v=>`<button data-ban="${v.id}">${vign(v.id)}<b>${esc(titreB(v.n))}</b><small>${[v.l,day(v.j0||v.j)].filter(Boolean).join(" · ")}</small></button>`;
const titreB=n=>{const k=nfc(n),f=cine.films.find(f=>nfc(f.t)===k);return f?f.t:n===n.toUpperCase()?n[0]+n.slice(1).toLowerCase():n};
// Fiche d'un film. La vidéo n'est chargée que si la personne la lance.
let fdO=null;
function fiche(f,id){const L=versions(f.t),b=L.find(v=>v.id===id)||(f.b&&(L.find(v=>v.id===f.b.id)||f.b))||L[0],J=auj(),d=f.d||"",en=d.length>4&&d<=J,x=d?entrees(f):0,li=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;fdO=f;
 $("fdc").innerHTML=(b?`<div class="lec" id="lec">${SITE&&b.e!==0?`<button data-lec="${b.id}" aria-label="Lire la bande-annonce">${vign(b.id,1)}</button>`:`<a href="${ytL(b.id)}" target="_blank" rel="noopener noreferrer" aria-label="Voir la bande-annonce sur YouTube">${vign(b.id,1)}</a>`}</div>`:"")
 +`<div class="fdt">${L.length>1?`<div class="chips ib">${L.map(v=>`<button data-ver="${v.id}" aria-pressed="${v.id===b.id}">${v.nom}</button>`).join("")}</div>`:""}<h2 id="fdh">${esc(f.t)}</h2>${d?`<p class="fdd">${d.length===4?"Annoncé pour "+d:en?"En salle depuis le "+day(d):"Sortie le "+day(d)}</p>`:""}
 <p class="fdg">${[f.g&&esc(f.g),f.m&&duree(f.m),f.p?.length&&esc(f.p.join(", "))].filter(Boolean).join(" · ")}</p>${f.r?`<p><span>De</span> ${esc(f.r)}</p>`:""}${f.a?`<p><span>Avec</span> ${esc(f.a)}</p>`:""}${x?`<p><span>Entrées en France</span> ${nb(x)}</p>`:""}${f.s?`<h3>L'histoire</h3><p>${esc(f.s)}</p>`:""}
 <div class="ba">${en&&f.al?li(`https://www.allocine.fr/seance/film-${f.al}/`,"Voir les séances"):""}${b?li(ytL(b.id),"Ouvrir sur YouTube"):li("https://www.youtube.com/results?search_query="+encodeURIComponent(f.t+" bande annonce"),"Chercher la bande-annonce")}${f.al?li(`https://www.allocine.fr/film/fichefilm_gen_cfilm=${f.al}.html`,"Avis sur AlloCiné"):""}${f.w?li("https://fr.wikipedia.org/wiki/"+encodeURIComponent(f.w.replace(/ /g,"_")),"Wikipédia"):""}</div>${b?`<p class="note">Bande-annonce : ${esc(b.c)}, sur YouTube.${b.e===0?" Cette vidéo ne peut être lue que là-bas.":""}</p>`:""}</div>`;
 if(!$("fd").open)$("fd").showModal();$("fd").scrollTop=0}
const fermeF=()=>{$("fdc").innerHTML="";fdO=null};
$("fd").addEventListener("close",fermeF);addEventListener("hashchange",()=>$("fd").open&&$("fd").close());
$("fd").addEventListener("click",e=>{if(e.target===$("fd")||e.target.closest("#fdx"))return $("fd").close();const b=e.target.closest("button");if(!b)return;if(b.dataset.ver)return fiche(fdO,b.dataset.ver);
 if(b.dataset.lec)$("lec").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.lec}?autoplay=1&playsinline=1&rel=0&hl=fr" title="Bande-annonce" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`});
// Une image absente laisse voir le dessin placé dessous.
document.addEventListener("error",e=>{if(e.target.matches?.(".vg2 img"))e.target.remove()},true);
function clicCine(d){if(d.film!==undefined){const f=cine.films[+d.film];if(f)fiche(f)}
 else if(d.ban){const v=cine.ba.find(x=>x.id===d.ban),f=cine.films.find(f=>nfc(f.t)===nfc(v.n));fiche(f||{t:titreB(v.n),b:v},v.id)}
 else if(d.cinp){const g=()=>document.querySelector(`[data-mur="${d.cinp}"]`),n=g().children.length;cinP[d.cinp]=1;draw();g()?.children[n]?.focus({preventScroll:true})}
 else if(d.cv){rubC=d.cv;if(q){q="";$("q").value=""}draw();const n=document.querySelector(".bf");if(n&&n.getBoundingClientRect().top<60)scrollBy(0,n.getBoundingClientRect().top-54);document.querySelector(`[data-cv="${rubC}"]`)?.focus({preventScroll:true})}
 else return false;return true}
