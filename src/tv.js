// Droits de diffusion en France : sport, expression sur « compétition + nom » (sans accents, en minuscules), chaîne, 1 si en clair.
// Une chaîne vide = non confirmée, rien n'est affiché. Sources : comparevite.com, tv-direct.fr (tennis), velo101.com (cyclisme), clubic.com (Six Nations), ozap.com (Mondial féminin), tvsports.fr (ski).
module.exports={date:'2026-12-26',src:'Comparevite',u:'https://comparevite.com/sport-tv/',r:[
['foot','finale de la ligue des champions','M6, Canal+',1],['foot','ligue des champions','Canal+'],['foot','^ligue 1','Ligue 1+'],['foot','premier league','Canal+'],['foot','coupe de france','beIN SPORTS'],
['foot','championnat d.espagne|liga','DAZN, Disney+'],['foot','championnat d.italie|serie a','DAZN'],['foot','championnat d.allemagne|bundesliga','beIN SPORTS'],['foot','ligue des nations.*france','TF1',1],['foot',"coupe d.afrique",'beIN SPORTS'],['foot','coupe du monde feminine','M6',1],
['rugby','top 14','Canal+'],['rugby','feminin',''],['rugby','six nations','France Télévisions',1],['rugby','coupe du monde','TF1',1],
['tennis','roland-garros','France Télévisions (soirées sur Prime Video)',1],['tennis','wimbledon','beIN SPORTS'],['tennis',"open d.australie|us open",'Eurosport, HBO Max'],['tennis','femmes','beIN SPORTS'],['tennis','masters 1000|indian wells|miami|rotterdam','Eurosport, HBO Max'],
['basket','all-star game du basket francais',''],['basket','betclic','DAZN'],['basket','nba','beIN SPORTS, Prime Video'],
['hand','masculin|mondial','beIN SPORTS'],
['cyclisme','tour de france|paris-nice|paris-roubaix|liege|fleche wallonne|auvergne|championnats du monde','France Télévisions',1],['cyclisme',"tour d.italie|tour d.espagne|san remo|flandres|lombardie|strade|amstel|tirreno|catalogne|pays basque",'Eurosport'],
['auto','formule 1','Canal+'],['moto','motogp','Canal+'],['auto','24 heures du mans',"L'Équipe, Eurosport",1],
['hiver','biathlon',"L'Équipe, Eurosport",1],
['hiver','championnats du monde de ski',''],['hiver','ski alpin','Eurosport, HBO Max'],
['golf','majeurs|pga tour','Canal+'],['hockey','nhl','beIN SPORTS'],['mma','ufc','RMC Sport'],['usfoot','super bowl',"L'Équipe, beIN SPORTS",1],['usfoot','play-offs|finales de conference','beIN SPORTS'],['usfoot','nfl','']
].map(x=>[x[0],x[1],x[2],x[3]||0,
['lol','lec|lfl','OTP (Twitch et YouTube)',1],['valo','emea|tournois mondiaux','VALORANT_fr (Twitch et YouTube)',1]])};
