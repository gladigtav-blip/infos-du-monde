// --- Favoris : articles, films et sorties gardés sur l'appareil et retrouvés sur l'accueil ---
const MAXF=100,FAVK={art:"Articles",film:"Films",so:"Sorties"};
let favoris=load("favoris",[]),FVR={},favT={};favoris=(Array.isArray(favoris)?favoris:[]).filter(x=>x&&Object.hasOwn(FAVK,x.k)&&typeof x.id==="string"&&typeof x.t==="string").slice(0,MAXF);
const ETO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.600 5.300 5.800.85-4.200 4.100 1 5.800L12 16.900l-5.200 2.750 1-5.800-4.200-4.100 5.800-.85z"/></svg>';
// Chaque bouton garde de quoi réafficher l'élément même quand il aura quitté la page d'origine.
const btnF=o=>{FVR[o.id]=o;const f=favoris.some(x=>x.id===o.id);return`<button class="fvb" data-fav="${esc(o.id)}" aria-pressed="${f}">${ETO}<span>${f?"Gardé":"Garder"}</span></button>`};
const favArt=x=>btnF({k:"art",id:"a:"+x.url,t:String(x.titre).slice(0,220),s:x.source,u:x.url,d:x.date});
const favFilm=f=>btnF({k:"film",id:"f:"+nfc(f.t)+"|"+(f.d||"").slice(0,4),t:f.t,d:f.d||""});
const favSor=x=>{const v=villeF()?.[0]||"";return btnF({k:"so",id:"s:"+v+"|"+x.t+"|"+x.l,t:x.t,s:x.l,v,g:x.g,u:x.u||"",a:x.a,b:x.b,...(x.pl?{pl:1}:{})})};
function clicFav(id){const f=favoris.some(x=>x.id===id),o=FVR[id];if(f)favoris=favoris.filter(x=>x.id!==id);else if(o)favoris=[{...o,q:auj()},...favoris].slice(0,MAXF);else return;save("favoris",favoris);
 for(const b of document.querySelectorAll(".fvb"))if(b.dataset.fav===id){b.setAttribute("aria-pressed",!f);b.querySelector("span").textContent=f?"Garder":"Gardé"}}
const sousF=x=>x.k==="art"?`${esc(x.s||"")}${DATE.test(x.d)?", "+day(x.d):""}`:x.k==="film"?(x.d.length>4?(x.d<=auj()?"Sorti le ":"Sortie le ")+day(x.d):esc(x.d)):`${esc(x.v)}${x.s?", "+esc(x.s):""}. ${x.b<auj()?"Terminé":esc(quandS(x))}`;
function ouvreF(x){if(x.k==="film"){const f=cine?.films.find(f=>nfc(f.t)===nfc(x.t));if(f)return fiche(f);return go(sc,"cinema")}
 if(!VFR.some(v=>v[0]===x.v))return go(sc,"voyage-france");sortF.v=x.v;save("sorties",sortF);vfait=null;
 apres=()=>{const vise=n=>{if(tab!=="voyage"||villeF()?.[0]!==x.v)return;const y=agL(x.v).find(y=>y.t===x.t&&y.g===x.g);if(!y)return n>0?setTimeout(()=>vise(n-1),400):undefined;sfO="now";agK=x.g;agQ=agM="";agO=y.t+y.a;agP=Math.max(6,agL(x.v).filter(z=>z.g===x.g).indexOf(y)+1);majN();document.querySelector(`#agl [data-ago="${CSS.escape(agO)}"]`)?.scrollIntoView({block:"center"})};setTimeout(()=>vise(12),80)};go(sc,"voyage-france")}
const blocFav=()=>{if(!favoris.length)return'<p class="note">Touchez « Garder » sous un article, un film ou une sortie : il s\'affichera ici.</p>';
 return Object.keys(FAVK).map(k=>{const L=favoris.filter(x=>x.k===k);if(k==="so")L.sort((a,b)=>(a.b<auj())-(b.b<auj()));if(!L.length)return"";const n=favT[k]?L.length:4;
  return`<h3>${FAVK[k]}</h3>${L.slice(0,n).map(x=>{const t=`<b>${esc(x.t)}</b><small>${sousF(x)}</small>`;return`<div class="fvl">${k==="art"&&url(x.u)?`<a class="li2" href="${esc(url(x.u))}" target="_blank" rel="noopener noreferrer">${t}</a>`:`<button class="li2" data-favo="${esc(x.id)}">${t}</button>`}<button class="sup" data-favx="${esc(x.id)}" aria-label="Retirer ${esc(x.t)} de mes favoris">Retirer</button></div>`}).join("")}${L.length>n?`<button class="more" data-favt="${k}">Voir les ${L.length-n} autres</button>`:""}`}).join("")};
function clicFavA(d){if(d.favo){const x=favoris.find(x=>x.id===d.favo);if(x)ouvreF(x)}else if(d.favx){favoris=favoris.filter(x=>x.id!==d.favx);save("favoris",favoris);majA();document.querySelector('[data-bla="favoris"] button,[data-bla="favoris"] a')?.focus({preventScroll:true})}else if(d.favt){favT[d.favt]=true;majA()}else return false;return true}
