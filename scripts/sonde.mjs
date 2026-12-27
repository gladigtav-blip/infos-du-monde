import{lire,range}from"./actualites.mjs";import{readFileSync}from"node:fs";
const C=`https://www.franceinfo.fr/politique.rss|franceinfo|politique|f|d
https://www.lemonde.fr/politique/rss_full.xml|Le Monde|politique|f
https://www.lefigaro.fr/rss/figaro_politique.xml|Le Figaro|politique|f
https://www.20minutes.fr/feeds/rss-politique.xml|20 Minutes|politique|f
https://www.bfmtv.com/rss/politique/|BFM|politique|f
https://www.ouest-france.fr/rss/politique|Ouest-France|politique|f
https://www.lcp.fr/rss.xml|LCP|politique|f
https://www.publicsenat.fr/feed|Public Sénat|politique|f
https://www.publicsenat.fr/rss.xml|Public Sénat|politique|f
https://www.liberation.fr/arc/outboundfeeds/rss-all/category/politique/?outputType=xml|Libération|politique|f
https://www.lexpress.fr/arc/outboundfeeds/rss/politique.xml|L'Express|politique|f
https://www.lepoint.fr/politique/rss.xml|Le Point|politique|f
https://www.toutel europe.eu/feed/|x|politique|m
https://www.touteleurope.eu/feed/|Toute l'Europe|politique|m
https://www.vie-publique.fr/rss.xml|Vie publique|politique|f
https://www.franceinfo.fr/monde/europe.rss|franceinfo|politique|m|d
https://www.franceinfo.fr/monde/usa.rss|franceinfo|politique|m|d
https://www.franceinfo.fr/elections.rss|franceinfo|politique|f|d
https://www.lemonde.fr/europe/rss_full.xml|Le Monde|politique|m
https://www.lemonde.fr/ameriques/rss_full.xml|Le Monde|politique|m
https://www.courrierinternational.com/feed/rubrique/geopolitique/rss.xml|Courrier international|politique|m
https://www.courrierinternational.com/feed/category/6260/rss.xml|Courrier international|politique|m
https://fr.euronews.com/rss?level=vertical&name=my-europe|Euronews|politique|m
https://fr.euronews.com/rss?format=mrss&level=theme&name=news|Euronews|politique|m
https://news.un.org/feed/subscribe/fr/news/topic/peace-and-security/feed/rss.xml|ONU Info|politique|m
https://ici.radio-canada.ca/rss/4175|Radio-Canada|politique|m|d
https://www.rts.ch/info/suisse/?format=rss/news|RTS|politique|m
https://www.rfi.fr/fr/france/rss|RFI|politique|f
https://www.rfi.fr/fr/europe/rss|RFI|politique|m
https://www.france24.com/fr/am%C3%A9riques/rss|France 24|politique|m
https://theconversation.com/fr/politique/articles.atom|The Conversation|politique|a
https://theconversation.com/fr/international/articles.atom|The Conversation|politique|m
https://www.lefigaro.fr/rss/figaro_international.xml|Le Figaro|politique|m`.split("\n").map(l=>{const[u,s,t,z,d]=l.split("|");return{u,s,t,z,d:d==="d"}});
const J=Date.now();const H={"user-agent":"InfosDuMonde/1.0 (lecteur RSS)",origin:"https://example.org"};
const R=await Promise.all(C.map(async f=>{try{const r=await fetch(f.u,{headers:H,signal:AbortSignal.timeout(15000)});if(!r.ok)return[f,"HTTP "+r.status];const b=Buffer.from(await r.arrayBuffer()),e=(b.subarray(0,200).toString("latin1").match(/encoding=["']([\w-]+)/i)||[])[1]||"utf-8";const L=lire(new TextDecoder(e).decode(b));return[f,"cors "+r.headers.get("access-control-allow-origin"),L]}catch(e){return[f,e.message]}}));
for(const[f,m,L]of R)console.log("S",f.u,m,L?L.length+" / 3j "+L.filter(a=>J-a.t<3*864e5).length+" | "+L.slice(0,5).map(a=>a.titre.slice(0,75)).join(" ~ "):"");
