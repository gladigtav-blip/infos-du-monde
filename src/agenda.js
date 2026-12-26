// Compétitions à venir. Une ligne : sport|début|fin|nom|lieu|heure de Paris|côtés (f France, m Monde)|grand rendez-vous. Les lignes « # » donnent la source des suivantes.
const T=`
# ligue1.com https://ligue1.com/fr/articles/l1_article_5979-programmation-tv-de-la-j13-a-la-j18
foot|2027-01-02||Ligue 1 : Brest - Marseille|Brest|17:00|f
foot|2027-01-02||Ligue 1 : Monaco - Nice|Monaco|21:00|f
foot|2027-01-02||Ligue 1 : Troyes - Rennes|Troyes|21:00|f
foot|2027-01-02||Ligue 1 : Toulouse - Angers|Toulouse|21:00|f
foot|2027-01-02||Ligue 1 : Lorient - Auxerre|Lorient|21:00|f
foot|2027-01-02||Ligue 1 : Paris FC - Le Havre|Paris|21:00|f
foot|2027-01-03||Ligue 1 : Le Mans - Lyon|Le Mans|15:00|f
foot|2027-01-03||Ligue 1 : Lille - Strasbourg|Lille|17:15|f
foot|2027-01-03||Ligue 1 : Lens - Paris Saint-Germain|Lens|20:45|f
foot|2027-01-15||Ligue 1 : Marseille - Lille|Marseille|20:45|f
foot|2027-01-16||Ligue 1 : Angers - Paris Saint-Germain|Angers|17:15|f
foot|2027-01-17||Ligue 1 : Monaco - Brest|Monaco|17:15|f
foot|2027-01-17||Ligue 1 : Lyon - Lorient|Lyon|20:45|f
foot|2027-01-23||Ligue 1 : Paris Saint-Germain - Auxerre|Paris|20:45|f
foot|2027-01-24||Ligue 1 : Lorient - Marseille|Lorient|17:15|f
foot|2027-01-30||Ligue 1 : Monaco - Paris Saint-Germain|Monaco|17:15|f
foot|2027-01-31||Ligue 1 : Lyon - Lille|Lyon|20:45|f
# psg.fr https://www.psg.fr/content/us-concarneau-paris-saint-germain-le-0901-a-21h-coupe-de-france-20262027/
foot|2027-01-09||Coupe de France, 16e de finale : Concarneau - Paris Saint-Germain||21:00|f
# uefa.com https://fr.uefa.com/uefachampionsleague/news/02a8-217680c70b8d-878c5efa7b92-1000--ligue-des-champions-2026-27-calendrier-et-resultats-de-la/
foot|2027-01-19||Ligue des champions : Lille - Slovan Bratislava|Lille|21:00|fm
foot|2027-01-20||Ligue des champions : Côme - Paris Saint-Germain|Italie|21:00|fm
foot|2027-01-20||Ligue des champions : Lens - Manchester City|Lens|21:00|fm
foot|2027-01-27||Ligue des champions : Paris Saint-Germain - Galatasaray|Paris|21:00|fm
foot|2027-01-27||Ligue des champions : Rome - Lille|Rome|21:00|fm
foot|2027-01-27||Ligue des champions : Liverpool - Lens|Liverpool|21:00|fm
# Sport Flash https://www.sport-flash.com/sports/football/uk/calendar/2026-12-27/premier-league-2026-2027
foot|2026-12-27||Premier League : Coventry - Chelsea|Angleterre|15:00|m
foot|2026-12-27||Premier League : Manchester United - Nottingham Forest|Manchester|17:30|m
foot|2026-12-27||Premier League : Crystal Palace - Arsenal|Londres|20:00|m
foot|2026-12-29||Premier League : Hull - Leeds|Angleterre||m
foot|2027-01-02||Reprise du championnat d'Espagne|Espagne||m
foot|2027-01-02||Reprise du championnat d'Italie|Italie||m
foot|2027-01-08||Reprise du championnat d'Allemagne|Allemagne||m
# Radio Sports https://radiosports.fr/calendrier-sportif-2027.html
foot|2027-03-25||Ligue des nations : Espagne - France|Valence, Espagne||fm|1
foot|2027-03-28||Ligue des nations : France - Espagne|Saint-Denis||fm|1
foot|2027-06-05||Finale de la Ligue des champions|Madrid||fm|1
foot|2027-06-19|2027-07-17|Coupe d'Afrique des nations|Kenya, Tanzanie et Ouganda||m|1
foot|2027-06-24|2027-07-25|Coupe du monde féminine|Brésil||fm|1
auto|2027-01-09|2027-01-23|Rallye Dakar|Portugal et Maroc||fm|1
auto|2027-01-24|2027-02-06|Africa Eco Race|de Tanger au Lac Rose||m
auto|2027-04-08|2027-04-11|24 Heures Motos|Le Mans||fm
auto|2027-06-09|2027-06-13|24 Heures du Mans|Le Mans||fm|1
auto|2027-09-16|2027-09-19|Bol d'Or|circuit Paul-Ricard, Var||f
rugby|2027-04-10|2027-05-15|Tournoi des Six Nations féminin|Europe||fm
rugby|2027-10-01|2027-11-13|Coupe du monde de rugby|Australie||fm|1
cyclisme|2027-07-30|2027-08-07|Tour de France Femmes|France||fm|1
cyclisme|2027-08-24|2027-09-05|Championnats du monde de cyclisme|Haute-Savoie||fm|1
basket|2027-08-27|2027-09-12|Coupe du monde masculine|Doha, Qatar||m|1
athle|2027-09-10|2027-09-19|Championnats du monde d'athlétisme|Pékin, Chine||fm|1
# All Rugby https://www.allrugby.com/news/top-14-2027-j13-programmation-3924.html
rugby|2026-12-27||Top 14 : Pau - Clermont|Pau|14:00|f||Canal+
rugby|2026-12-27||Top 14 : Castres - Bordeaux|Castres|16:00|f||Canal+ Live 3
rugby|2026-12-27||Top 14 : Montpellier - Bayonne|Montpellier|16:00|f||Canal+ Live 5
rugby|2026-12-27||Top 14 : Perpignan - Lyon|Perpignan|16:00|f||Canal+ Sport
rugby|2026-12-27||Top 14 : Vannes - La Rochelle|Vannes|16:00|f||Canal+ Live 4
rugby|2026-12-27||Top 14 : Racing 92 - Stade français|Région parisienne|18:05|f||Canal+ Sport
rugby|2026-12-27||Top 14 : Toulouse - Toulon|Toulouse|21:05|f||Canal+
rugby|2027-01-02|2027-01-03|Top 14 : 14e journée|France||f
# Radio Sports https://radiosports.fr/top-14-2026-2027.html
rugby|2027-06-26||Finale du Top 14|Stade de France||f|1
# Radio Sports https://radiosports.fr/six-nations-2027-calendrier-resultats-classement.html
rugby|2027-02-05||Six Nations : Irlande - Angleterre|Dublin||m|1
rugby|2027-02-06||Six Nations : Écosse - Italie|Édimbourg||m
rugby|2027-02-06||Six Nations : France - Pays de Galles|Stade de France|17:40|fm|1
rugby|2027-02-13||Six Nations : Italie - Irlande|Rome||m
rugby|2027-02-13||Six Nations : Écosse - Pays de Galles|Édimbourg||m
rugby|2027-02-14||Six Nations : Angleterre - France|Londres|16:10|fm
rugby|2027-02-20||Six Nations : Pays de Galles - Irlande|Cardiff||m
rugby|2027-02-20||Six Nations : Angleterre - Italie|Londres||m
rugby|2027-02-21||Six Nations : France - Écosse|Stade de France|16:10|fm
rugby|2027-03-05||Six Nations : Écosse - Irlande|Édimbourg||m
rugby|2027-03-06||Six Nations : Italie - France|Rome|15:10|fm
rugby|2027-03-06||Six Nations : Pays de Galles - Angleterre|Cardiff||m
rugby|2027-03-13||Six Nations : Italie - Pays de Galles|Rome||m
rugby|2027-03-13||Six Nations : Angleterre - Écosse|Londres||m
rugby|2027-03-13||Six Nations : Irlande - France|Dublin|21:10|fm
# Tennis Majors https://www.tennismajors.com/atp/atp-and-wta-2027-calendars-all-the-tournaments-and-dates-of-the-season-868131.html
tennis|2027-01-03||Début du tournoi de Brisbane (femmes)|Australie||m
tennis|2027-01-11||Début du tournoi d'Adélaïde (femmes)|Australie||m
tennis|2027-02-01||Début de l'Open Occitanie (hommes)|Montpellier||f
tennis|2027-02-08||Début du tournoi de Rotterdam (hommes)|Pays-Bas||m
tennis|2027-04-04||Début du Masters 1000 de Monte-Carlo (hommes)|Monaco||fm
tennis|2027-04-12||Début de l'Open de Rouen (femmes)|Rouen||f
tennis|2027-05-16||Début du tournoi de Strasbourg (femmes)|Strasbourg||f
tennis|2027-05-23|2027-06-06|Roland-Garros|Paris||fm|1
tennis|2027-10-18||Début de l'Open Auvergne-Rhône-Alpes (hommes)|Lyon||f
tennis|2027-11-01||Début du Masters 1000 de Paris (hommes)|Région parisienne||fm
# Wikipédia https://en.wikipedia.org/wiki/2027_in_sports
tennis|2027-01-01|2027-01-10|United Cup||​|m
tennis|2027-01-17|2027-01-31|Open d'Australie|Melbourne||fm|1
tennis|2027-03-03|2027-03-14|Tournoi d'Indian Wells|États-Unis||m
tennis|2027-03-17|2027-03-28|Open de Miami|États-Unis||m
tennis|2027-06-28|2027-07-11|Wimbledon|Londres||m|1
tennis|2027-08-30|2027-09-12|US Open|New York||m|1
hand|2027-11-30|2027-12-19|Championnat du monde féminin|Hongrie||fm|1
basket|2027-02-21||NBA All-Star Game|Phoenix, États-Unis||m|1
basket|2027-06-16|2027-06-27|EuroBasket féminin|Belgique, Finlande, Suède et Lituanie||fm|1
athle|2027-03-04|2027-03-07|Championnats d'Europe en salle|Valence, Espagne||fm|1
athle|2027-04-19||Marathon de Boston|États-Unis||m
athle|2027-04-25||Marathon de Londres|Londres||m
athle|2027-09-26||Marathon de Berlin|Berlin||m
athle|2027-11-07||Marathon de New York|New York||m
hiver|2027-02-24|2027-03-03|Championnats du monde de ski nordique|Suède||fm|1
autres|2027-04-08|2027-04-11|Golf : Masters d'Augusta|États-Unis||m
autres|2027-06-26|2027-07-18|Championnats du monde de natation|Budapest, Hongrie||fm|1
autres|2027-07-08|2027-07-11|Golf : Evian Championship|Évian||f
autres|2027-08-20|2027-09-05|Volley : Coupe du monde féminine|États-Unis et Canada||m|1
autres|2027-09-10|2027-09-26|Volley : Coupe du monde masculine|Pologne||fm|1
autres|2027-12-03|2027-12-05|Judo : Grand Chelem de Tokyo|Japon||m
auto|2027-03-12|2027-03-14|Formule 1 : Bahreïn|Sakhir||fm|1
auto|2027-03-19|2027-03-21|Formule 1 : Arabie saoudite|Djeddah||m
auto|2027-04-02|2027-04-04|Formule 1 : Australie|Melbourne||m
auto|2027-04-09|2027-04-11|Formule 1 : Japon|Suzuka||m
auto|2027-04-16|2027-04-18|Formule 1 : Chine|Shanghai||m
auto|2027-04-30|2027-05-02|Formule 1 : Miami|États-Unis||m
auto|2027-05-21|2027-05-23|Formule 1 : Canada|Montréal||m
auto|2027-06-04|2027-06-06|Formule 1 : Monaco|Monaco||fm|1
auto|2027-06-18|2027-06-20|Formule 1 : Portugal|Portugal||m
auto|2027-07-02|2027-07-04|Formule 1 : Grande-Bretagne|Silverstone||m
auto|2027-07-09|2027-07-11|Formule 1 : Autriche|Spielberg||m
auto|2027-07-23|2027-07-25|Formule 1 : Belgique|Belgique||m
auto|2027-07-30|2027-08-01|Formule 1 : Hongrie|Hongrie||m
auto|2027-09-03|2027-09-05|Formule 1 : Italie|Monza||m
auto|2027-09-10|2027-09-12|Formule 1 : Espagne|Espagne||m
auto|2027-09-24|2027-09-26|Formule 1 : Azerbaïdjan|Azerbaïdjan||m
auto|2027-10-01|2027-10-03|Formule 1 : Turquie|Turquie||m
auto|2027-10-08|2027-10-10|Formule 1 : Singapour|Singapour||m
auto|2027-10-22|2027-10-24|Formule 1 : États-Unis|Austin||m
auto|2027-10-29|2027-10-31|Formule 1 : Mexique|Mexico||m
auto|2027-11-05|2027-11-07|Formule 1 : Brésil|São Paulo||m
auto|2027-11-18|2027-11-21|Formule 1 : Las Vegas|États-Unis||m
auto|2027-12-03|2027-12-05|Formule 1 : Qatar|Lusail||m
auto|2027-12-10|2027-12-12|Formule 1 : Abou Dhabi|Yas Marina||m|1
# Radio Sports https://radiosports.fr/wrc-2027-calendrier-rallyes.html
auto|2027-01-21|2027-01-24|Rallye Monte-Carlo (championnat du monde)|Monaco et Alpes françaises||fm
auto|2027-02-18|2027-02-21|Rallye de Suède (championnat du monde)|Suède||m
auto|2027-03-18|2027-03-21|Safari Rally (championnat du monde)|Kenya||m
# Sortir à Paris https://www.sortiraparis.com/en/what-to-do-in-paris/sport-wellness/articles/127263-2027-all-star-game-basketball-and-contests-at-paris-bercy
basket|2027-01-02||All-Star Game du basket français|Accor Arena, Paris||f|1
# Domestique Cycling https://www.domestiquecycling.com/en/2027-uci-worldtour-calendar/
cyclisme|2027-01-19|2027-01-24|Tour Down Under|Australie||m
cyclisme|2027-01-31||Cadel Evans Great Ocean Road Race|Australie||m
cyclisme|2027-02-15|2027-02-21|Tour des Émirats arabes unis|Émirats arabes unis||m
cyclisme|2027-02-27||Circuit Het Nieuwsblad|Belgique||m
cyclisme|2027-03-06||Strade Bianche|Italie||m
cyclisme|2027-03-07|2027-03-14|Paris-Nice|France||fm|1
cyclisme|2027-03-08|2027-03-14|Tirreno-Adriatico|Italie||m
cyclisme|2027-03-20||Milan-San Remo|Italie||m
cyclisme|2027-03-22|2027-03-28|Tour de Catalogne|Espagne||m
cyclisme|2027-04-04||Tour des Flandres|Belgique||m|1
cyclisme|2027-04-05|2027-04-10|Tour du Pays basque|Espagne||m
cyclisme|2027-04-11||Paris-Roubaix|France||fm|1
cyclisme|2027-04-18||Amstel Gold Race|Pays-Bas||m
cyclisme|2027-04-21||Flèche wallonne|Belgique||m
cyclisme|2027-04-25||Liège-Bastogne-Liège|Belgique||m
cyclisme|2027-05-08|2027-05-30|Tour d'Italie|Italie||m|1
cyclisme|2027-06-06|2027-06-13|Tour Auvergne-Rhône-Alpes|France||fm
cyclisme|2027-06-16|2027-06-20|Tour de Suisse|Suisse||m
cyclisme|2027-07-02|2027-07-25|Tour de France|d'Édimbourg à Paris||fm|1
cyclisme|2027-08-22||Bretagne Classic|Bretagne||f
cyclisme|2027-09-04|2027-09-26|Tour d'Espagne|Espagne||m|1
cyclisme|2027-10-09||Tour de Lombardie|Italie||m
# I Love Ski https://www.iloveski.org/fr/2026/10/07/coupe-monde-ski-alpin-2026-27-calendrier/
hiver|2026-12-28|2026-12-29|Ski alpin : descente et super-G hommes|Bormio, Italie||fm
hiver|2026-12-28|2026-12-29|Ski alpin : géant et slalom femmes|Gosau, Autriche||fm
hiver|2027-01-02|2027-01-03|Ski alpin : géant et slalom hommes|Kranjska Gora, Slovénie||fm
hiver|2027-01-04|2027-01-05|Ski alpin : géant et slalom femmes|Flachau, Autriche||fm
hiver|2027-01-09|2027-01-10|Ski alpin : hommes|Adelboden, Suisse||fm
hiver|2027-01-09|2027-01-10|Ski alpin : descente et super-G femmes|Val di Fassa, Italie||fm
hiver|2027-01-15|2027-01-17|Ski alpin : super-G, descente et slalom hommes|Wengen, Suisse||fm
hiver|2027-01-15|2027-01-17|Ski alpin : descentes et super-G femmes|Cortina d'Ampezzo, Italie||fm
hiver|2027-01-22|2027-01-24|Ski alpin : hommes|Kitzbühel, Autriche||fm
hiver|2027-01-26|2027-01-27|Ski alpin : géant et slalom hommes|Schladming, Autriche||fm
hiver|2027-01-30||Ski alpin : slalom hommes|Chamonix||fm
hiver|2027-02-01|2027-02-14|Championnats du monde de ski alpin|Crans-Montana, Suisse||fm|1
hiver|2027-03-20|2027-03-25|Ski alpin : finales de la Coupe du monde|Sun Valley, États-Unis||m
# Wikipédia https://en.wikipedia.org/wiki/2026%E2%80%9327_Biathlon_World_Cup
hiver|2027-01-02|2027-01-03|Biathlon : Coupe du monde|Pokljuka, Slovénie||fm
hiver|2027-01-06|2027-01-10|Biathlon : Coupe du monde|Ruhpolding, Allemagne||fm
hiver|2027-01-14|2027-01-17|Biathlon : Coupe du monde|Antholz-Anterselva, Italie||fm
hiver|2027-01-21|2027-01-24|Biathlon : Coupe du monde|Nové Město, République tchèque||fm
hiver|2027-02-10|2027-02-21|Championnats du monde de biathlon|Otepää, Estonie||fm|1
# Stadion Actu https://stadion-actu.fr/le-calendrier-et-le-programme-des-meetings-et-des-championnats-dathletisme-en-salle-2027/
athle|2027-01-22||Meeting en salle de Nantes|Nantes||f
athle|2027-01-29||Meeting en salle de Miramas|Miramas||f
athle|2027-02-06||Meeting en salle de Lyon|Lyon||f
athle|2027-02-10||Meeting en salle de Liévin|Liévin||fm
athle|2027-02-14||Meeting de Paris en salle|Accor Arena, Paris||f
athle|2027-02-20|2027-02-21|Championnats de France en salle|Liévin||f|1
athle|2027-02-26||Meeting en salle de Metz|Metz||f
athle|2027-02-27|2027-02-28|Championnats de France de cross|Sarrebourg||f
# Verbalt https://verbalt.fr/actus/mondial-handball-masculin-2027-france-calendrier-horaires-tv
hand|2027-01-13|2027-01-31|Championnat du monde masculin|Allemagne||fm|1
hand|2027-01-14||Mondial : France - Koweït|Stuttgart, Allemagne|20:30|fm
hand|2027-01-16||Mondial : France - Brésil|Stuttgart, Allemagne|18:00|fm
hand|2027-01-18||Mondial : France - Argentine|Stuttgart, Allemagne|20:30|fm
hand|2027-01-31||Mondial : finale|Cologne, Allemagne||m
`;
// Compétitions des événements dont le nom ne commence pas par « Compétition : ».
const REG=[['foot',/Finale de la Ligue des champions/,'Ligue des champions'],['foot',/championnat d'Espagne/,"Championnat d'Espagne"],['foot',/championnat d'Italie/,"Championnat d'Italie"],['foot',/championnat d'Allemagne/,"Championnat d'Allemagne"],['foot',/^Coupe d'Afrique|^Coupe du monde/,'Grands tournois des sélections'],
['rugby',/Finale du Top 14/,'Top 14'],['rugby',/Tournoi des Six Nations féminin/,'Six Nations féminin'],['rugby',/Coupe du monde/,'Coupe du monde'],
['tennis',/Roland-Garros|Open d'Australie|Wimbledon|US Open/,'Grand Chelem'],['tennis',/./,'Tournois ATP et WTA'],
['basket',/All-Star Game du basket français/,'Betclic Élite'],['basket',/NBA/,'NBA'],['basket',/./,'Équipes nationales'],
['hand',/Mondial|masculin/,'Championnat du monde masculin'],['hand',/féminin/,'Championnat du monde féminin'],
['cyclisme',/Tour de France|Tour d'Italie|Tour d'Espagne/,'Grands tours'],['cyclisme',/Championnats/,'Championnats du monde'],['cyclisme',/^Tour (?!des Flandres|de Lombardie)|Paris-Nice|Tirreno/,'Courses par étapes'],['cyclisme',/./,'Classiques'],
['auto',/championnat du monde\)/,'Rallye (WRC)'],['auto',/Dakar|Africa/,'Rallye-raid'],['auto',/24 Heures|Bol/,'Endurance'],
['hiver',/ski alpin/,'Ski alpin'],['hiver',/biathlon/,'Biathlon'],['hiver',/nordique/,'Ski nordique'],
['athle',/Marathon/,'Marathons'],['athle',/salle/,'Saison en salle'],['athle',/./,'Grands championnats']];
let src='',u='';const ev=[];
for(const l of T.replace(/\u200b/g,'').trim().split('\n')){
 if(l[0]==='#'){const p=l.slice(2).split(' ');u=p.pop();src=p.join(' ');continue}
 const[s,d,f,nom,lieu,h,z,g,tv]=l.split('|');
 if(!/^(fm|f|m)$/.test(z)||isNaN(Date.parse(d))||f&&!(f>d)||h&&!/^\d\d:\d\d$/.test(h))throw Error(l);
 const c=(REG.find(r=>r[0]===s&&r[1].test(nom))||[])[2]||'';
 ev.push({s,d,f,nom,lieu,h,z,src,u,...(c?{c}:{}),...(g?{g:1}:{}),...(tv?{tv}:{})})}
module.exports=ev;
