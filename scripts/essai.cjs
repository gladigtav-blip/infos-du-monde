const fs=require('fs');fs.mkdirSync('vues',{recursive:true});
const U=`https://www.franceinfo.fr/sports/esport.rss
https://www.lemonde.fr/e-sport/rss_full.xml
https://dwh.lequipe.fr/api/edito/rss?path=/Esport/
https://www.team-aaa.com/rss/full.xml
https://www.eclypsia.com/feed
https://fr.ign.com/esport.xml
https://www.geeknplay.fr/category/esport/feed/
https://www.france-esports.org/feed/
https://www.breakflip.com/feed
https://www.dexerto.fr/feed/
https://www.esportnews.fr/rss
https://www.esportnews.fr/rss.xml
https://www.esportnews.fr/feed
https://esportactu.fr/feed/
https://pro-gamer.fr/feed/
https://www.millenium.org/rss
https://dotesports.com/feed
https://esports.gg/feed/
https://esportsinsider.com/feed
https://www.sheepesports.com/feed
https://www.sheepesports.com/fr/rss.xml
https://lasource.gg/feed
https://www.vakarm.net/news.rss
https://www.vakarm.net/feed
https://www.hltv.org/rss/news`.split('\n');
(async()=>{const o=await Promise.all(U.map(async u=>{try{const r=await fetch(u,{headers:{'user-agent':'InfosDuMonde/1.0 (lecteur RSS)',accept:'application/rss+xml, application/xml, text/xml, */*;q=0.5'},signal:AbortSignal.timeout(20000)}),t=await r.text();const I=t.split(/<(?=(?:item|entry)[\s>])/).slice(1),g=(x,k)=>(x.match(new RegExp('<'+k+'[^>]*>([\\s\\S]*?)</'+k+'>'))||[])[1]||'';return[u,r.status,I.length,...I.slice(0,5).map(x=>g(x,'title').replace(/<!\[CDATA\[|\]\]>/g,'').trim().slice(0,90)+' @'+(g(x,'pubDate')||g(x,'updated')||g(x,'dc:date')))].join('\n   ')}catch(e){return u+' ERR '+e.message}}));fs.writeFileSync('vues/flux.txt',o.join('\n'))})()
