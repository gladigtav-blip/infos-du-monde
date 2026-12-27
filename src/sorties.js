// --- Voyage, onglet « Sorties en France » : une ville, ses lieux à visiter et des idées sur place ---
// Une ville : [nom, clé dans le relevé des lieux, inutilisé, inutilisé, latitude, longitude].
const VFR=@@VFR@@.map(([n,a,o])=>[n,n,0,0,a,o]),GRV=["Paris","Lyon","Marseille","Bordeaux","Nice","Lille","Strasbourg","Toulouse"];
let frO=false,sortF=obj(load("sorties",{}));
const villeF=()=>VFR.find(v=>v[0]===sortF.v)||null;
const ongletsV=()=>[["","Monde"],["france","Sorties en France"]].map(([k,n])=>`<button data-vo="${k}" ${!!k===frO?'aria-current="true"':""}>${n}</button>`).join("");
function pageSorties(){const v=villeF();return`<h2>${v?"Votre ville":"Où êtes-vous ?"}</h2><div class="vo"><label class="lg2">Ville<select id="sf-v"><option value="">Choisir une ville</option>${VFR.map(x=>x[0]).sort((a,b)=>a.localeCompare(b,"fr")).map(n=>`<option ${n===v?.[0]?"selected":""}>${esc(n)}</option>`).join("")}</select></label></div>${v?`<div id="act">${blocAct()}</div>${blocIdees()}`:`<div class="chips">${GRV.filter(n=>VFR.some(x=>x[0]===n)).map(n=>`<button data-sfv="${esc(n)}">${esc(n)}</button>`).join("")}</div>`}`}
const blocIdees=()=>`<h2>Autres idées sur place</h2><p class="note">Ces boutons ouvrent la recherche Google Maps.</p><div class="ba">${[["Restaurants","restaurants"],["Marchés","marchés"],["Avec des enfants","activités pour enfants"],["Balades","randonnées et balades"]].map(([n,q])=>`<a class="b2" href="${esc(mapsA(q))}" target="_blank" rel="noopener noreferrer">${n}</a>`).join("")}</div>`;
function drawSorties(){$("carte").hidden=true;$("maj").textContent=villeF()?.[0]||"Des idées près de chez vous";$("msg").textContent="";if(vfait==="sorties")return;vfait="sorties";acS=acF="";acV=null;acT={};acM="liste";$("out").innerHTML=pageSorties();monteAct()}
const choixVF=n=>{if(n&&!VFR.some(v=>v[0]===n))return;sortF.v=n;save("sorties",sortF);vfait=null;drawSorties();$("sf-v").focus({preventScroll:true})};
function clicSorties(d){if(d.vo!==undefined)go(sc,d.vo?"voyage-france":"voyage");else if(d.sfv)choixVF(d.sfv);else return false;return true}
$("out").addEventListener("change",e=>{if(e.target.id==="sf-v")choixVF(e.target.value)});
