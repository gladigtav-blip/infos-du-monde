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
moto|2027-04-08|2027-04-11|24 Heures Motos|Le Mans||fm
auto|2027-06-09|2027-06-13|24 Heures du Mans|Le Mans||fm|1
moto|2027-09-16|2027-09-19|Bol d'Or|circuit Paul-Ricard, Var||f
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
golf|2027-04-08|2027-04-11|Tournois majeurs : Masters d'Augusta|États-Unis||m
natation|2027-06-26|2027-07-18|Championnats du monde : toutes les épreuves aquatiques|Budapest, Hongrie||fm|1
golf|2027-07-08|2027-07-11|Tournois majeurs : Evian Championship (femmes)|Évian||f
volley|2027-08-20|2027-09-05|Coupe du monde féminine|États-Unis et Canada||m|1
volley|2027-09-10|2027-09-26|Coupe du monde masculine|Pologne||fm|1
judo|2027-12-03|2027-12-05|Grand Chelem : Tokyo|Japon||m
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
# Le Repaire des motards https://www.lerepairedesmotards.com/actualites/2026/calendrier-grands-prix-motogp-2027.php
moto|2027-03-05|2027-03-07|MotoGP : Thaïlande|Buriram||fm
moto|2027-03-12|2027-03-14|MotoGP : Qatar|Losail||m
moto|2027-04-02|2027-04-04|MotoGP : Brésil|Goiânia||m
moto|2027-04-09|2027-04-11|MotoGP : Argentine|Buenos Aires||m
moto|2027-04-23|2027-04-25|MotoGP : États-Unis|Austin||m
moto|2027-05-07|2027-05-09|MotoGP : Espagne|Jerez||m
moto|2027-05-14|2027-05-16|MotoGP : France|Le Mans||fm|1
moto|2027-05-28|2027-05-30|MotoGP : Italie|Mugello||m
moto|2027-06-11|2027-06-13|MotoGP : Catalogne|Barcelone||m
moto|2027-06-25|2027-06-27|MotoGP : Pays-Bas|Assen||m
moto|2027-07-09|2027-07-11|MotoGP : Allemagne|Sachsenring||m
moto|2027-07-16|2027-07-18|MotoGP : Tchéquie|Brno||m
moto|2027-08-13|2027-08-15|MotoGP : Grande-Bretagne|Silverstone||m
moto|2027-08-27|2027-08-29|MotoGP : Autriche|Spielberg||m
moto|2027-09-10|2027-09-12|MotoGP : Saint-Marin|Misano, Italie||m
moto|2027-09-17|2027-09-19|MotoGP : Aragon|Alcañiz, Espagne||m
moto|2027-10-01|2027-10-03|MotoGP : Portugal|Portimão||m
moto|2027-10-15|2027-10-17|MotoGP : Japon|Motegi||m
moto|2027-10-22|2027-10-24|MotoGP : Malaisie|Sepang||m
moto|2027-10-29|2027-10-31|MotoGP : Indonésie|Mandalika||m
moto|2027-11-12|2027-11-14|MotoGP : Australie|Adélaïde||m
moto|2027-11-26|2027-11-28|MotoGP : Valence|Cheste, Espagne||m
# Radio Sports https://radiosports.fr/calendrier-sportif-2027-les-evenements-a-ne-pas-manquer.html
moto|2027-05-30||Motocross (MXGP) : Grand Prix de France|Saint-Jean-d'Angély||f
autres|2027-06-16|2027-06-27|Jeux européens|Istanbul, Turquie||fm|1
autres|2027-03-07|2027-03-19|Championnats du monde de para ski alpin|Tignes||f
# Topend Sports https://www.topendsports.com/events/calendar-2027.htm
hockey|2026-12-26|2027-01-05|Championnat du monde juniors|Edmonton et Red Deer, Canada||m
hockey|2026-12-31||NHL : Winter Classic|Salt Lake City, États-Unis||m
hockey|2027-05-13|2027-05-30|Championnat du monde|Allemagne||fm|1
natation|2027-07-10|2027-07-18|Championnats du monde : épreuves de natation|Budapest, Hongrie||fm|1
judo|2027-06-07|2027-06-14|Championnats du monde|Astana, Kazakhstan||fm|1
badminton|2027-03-04|2027-03-14|Circuit mondial : All England|Birmingham, Angleterre||fm
badminton|2027-04-21|2027-05-02|Sudirman Cup (équipes mixtes)|Pékin, Chine||m
badminton|2027-07-14|2027-07-25|Championnats du monde|Mississauga, Canada||fm|1
badminton|2027-12-01|2027-12-05|Circuit mondial : finales|lieu à confirmer||m
escrime|2027-07-20|2027-07-28|Championnats du monde|Tachkent, Ouzbékistan||fm|1
volley|2027-07-21|2027-07-25|Ligue des nations : phase finale femmes|lieu à confirmer||m
volley|2027-07-28|2027-08-01|Ligue des nations : phase finale hommes|lieu à confirmer||m
volley|2027-08-13|2027-08-22|Championnats du monde de beach-volley|Pays-Bas||fm
combat|2027-09-11|2027-09-19|Championnats du monde de lutte|Las Vegas, États-Unis||fm
combat|2027-11-11|2027-11-14|Championnats du monde de karaté|Milan et Bergame, Italie||fm
usfoot|2027-01-16|2027-01-19|NFL : premier tour des play-offs|États-Unis||m
usfoot|2027-01-23|2027-01-24|NFL : quarts de finale des play-offs|États-Unis||m
usfoot|2027-01-31||NFL : finales de conférence|États-Unis||m
usfoot|2027-02-15||NFL : Super Bowl, nuit du 14 au 15 février|Los Angeles, États-Unis|00:30|fm|1
usfoot|2027-01-25||Championnat universitaire : finale|Las Vegas, États-Unis||m
usfoot|2027-04-29|2027-05-01|NFL : Draft|Washington, États-Unis||m
baseball|2027-03-24|2027-03-25|MLB : début de la saison|États-Unis et Canada||m
baseball|2027-07-13||MLB : All-Star Game|Chicago, États-Unis||m
triathlon|2027-09-08|2027-09-12|Championnats du monde : finales|Hambourg, Allemagne||fm|1
triathlon|2027-10-09||Ironman : championnat du monde|Hawaï, États-Unis||m
eau|2027-04-11||Aviron : Oxford - Cambridge|Londres, Angleterre||m
eau|2027-08-23|2027-08-29|Aviron : championnats du monde|Lucerne, Suisse||fm|1
eau|2027-09-07|2027-09-12|Canoë-kayak : championnats du monde de slalom|La Seu d'Urgell, Espagne||fm
voile|2027-01-15|2027-01-23|Championnats du monde : première partie|Fortaleza, Brésil||m
voile|2027-07-10|2027-07-18|Coupe de l'America|Naples, Italie||fm|1
voile|2027-07-22|2027-08-01|Championnats du monde : deuxième partie|Gdynia, Pologne||m
voile|2027-07-24||Fastnet Race : départ|de Cowes, Angleterre, à Cherbourg||fm
voile|2027-12-26||Sydney-Hobart : départ|Sydney, Australie||m
equitation|2027-04-22|2027-04-25|Concours complet : Kentucky|Lexington, États-Unis||m
equitation|2027-05-05|2027-05-09|Concours complet : Badminton|Gloucestershire, Angleterre||m
squash|2027-03-27|2027-04-04|Championnats du monde de squash|Londres, Angleterre||fm
adresse|2026-12-11|2027-01-03|Fléchettes : championnat du monde|Londres, Angleterre||m
adresse|2027-01-10|2027-01-17|Snooker : Masters|Londres, Angleterre||m
adresse|2027-04-17|2027-05-03|Snooker : championnat du monde|Sheffield, Angleterre||m|1
adresse|2027-05-27||Fléchettes : finale de la Premier League|Londres, Angleterre||m
adresse|2027-07-17|2027-07-25|Fléchettes : World Matchplay|Blackpool, Angleterre||m
adresse|2027-09-20|2027-09-27|Tir à l'arc : championnats du monde|Medellín, Colombie||fm
cricket|2027-06-09|2027-06-13|Finale du championnat du monde de test|Londres, Angleterre||m
cricket|2027-06-18|2027-08-02|The Ashes : Angleterre - Australie|Angleterre||m
cricket|2027-10-02|2027-11-21|Coupe du monde masculine|Afrique du Sud, Zimbabwe et Namibie||m|1
golf|2027-09-17|2027-09-19|Ryder Cup|Adare Manor, Irlande||fm|1
# All Sport DB https://allsportdb.com/Competitions/Judo-Grand-Slam-356?year=2027
judo|2027-02-05|2027-02-07|Grand Chelem : Paris|Accor Arena, Paris||fm|1
judo|2027-02-19|2027-02-21|Grand Chelem : Bakou|Azerbaïdjan||m
judo|2027-03-05|2027-03-07|Grand Chelem : Tachkent|Ouzbékistan||m
judo|2027-03-26|2027-03-28|Grand Chelem : Tbilissi|Géorgie||m
judo|2027-04-30|2027-05-02|Grand Chelem : Douchanbé|Tadjikistan||m
judo|2027-06-25|2027-06-27|Grand Chelem : Oulan-Bator|Mongolie||m
judo|2027-08-27|2027-08-29|Grand Chelem : Lausanne|Suisse||m
judo|2027-10-01|2027-10-03|Grand Chelem : Budapest|Hongrie||m
# All Sport DB https://allsportdb.com/Events/2027-BWF-Badminton-World-Tour-French-Open-20457
badminton|2027-10-05|2027-10-10|Circuit mondial : Internationaux de France|région parisienne||f
# maCommune.info https://www.macommune.info/besancon-accueillera-les-championnats-de-france-elite-de-badminton-en-fevrier-2027/
badminton|2027-02-19|2027-02-21|Championnats de France élite|Besançon||f
# Fédération française de natation https://www.ffnatation.fr/actualites/actu-reseau/match-3-nations-et-giant-open-2027-les-selections-francaises
natation|2027-03-12|2027-03-14|Match des 3 Nations|Manchester, Angleterre||f
natation|2027-03-19|2027-03-21|Giant Open|Paris||f
# Flashscore https://www.flashscore.fr/actualites/la-france-accueillera-la-coupe-du-monde-de-tennis-de-table-en-2027-et-2028/4MKL0yJ7/
ping|2027-03-29|2027-04-04|Coupe du monde|Montpellier||fm|1
# Wikipédia https://en.wikipedia.org/wiki/2027_in_sports
ping|2027-05-22|2027-05-30|Championnats du monde|Kazakhstan||fm|1
badminton|2027-01-06|2027-01-10|Championnat d'Europe par équipes mixtes|Tallinn, Estonie||fm
hockey|2027-02-20||NHL : match en plein air (Stadium Series)|États-Unis||m
eau|2027-08-11|2027-08-15|Canoë-kayak : championnats du monde de vitesse|Hongrie||fm
# All Sport DB https://allsportdb.com/Events/2027-European-Artistic-Gymnastics-Championships-19558
gym|2027-04-27|2027-05-02|Championnats d'Europe de gymnastique artistique|Erevan, Arménie||fm|1
# UFCalendar https://www.ufcalendar.com/fr/blog/ufc-schedule-2027
mma|2027-01-16||UFC Dallas : Yair Rodriguez - Steve Garcia|Dallas, nuit du 16 au 17||m
mma|2027-01-23||UFC Las Vegas : Gabriel Bonfim - Sean Brady|Las Vegas, nuit du 23 au 24||m
mma|2027-01-30||UFC 336 : Joshua Van - Manel Kape|Toronto, nuit du 30 au 31||m
mma|2027-02-06||UFC Sydney : Quillan Salkilld - Benoît Saint Denis|Sydney, nuit du 6 au 7||fm|1
mma|2027-02-13||UFC Cleveland : Joe Pyfer - Bo Nickal|Cleveland, nuit du 13 au 14||m
mma|2027-02-20||UFC 337 : Sean Strickland - Nassourdine Imavov|Orlando, nuit du 20 au 21||fm|1
mma|2027-02-27||UFC Las Vegas : affiche à confirmer|Las Vegas||m
mma|2027-03-06||UFC Las Vegas : affiche à confirmer|Las Vegas||m
mma|2027-03-20||UFC Londres : affiche à confirmer|Londres||m
# BVM Sports https://bvmsports.com/2026/12/17/2027-boxing-schedule-garcia-lopez-dubois-parker-lead-year/
boxe|2027-01-30||Poids lourds (WBO) : Daniel Dubois - Joseph Parker|date provisoire||m|1
boxe|2027-02-06||Poids welters (WBC) : Ryan Garcia - Teofimo Lopez|date provisoire||m|1
boxe|2027-02-27||Super-welters : Jaron Ennis - Josh Kelly|date provisoire||m
boxe|2027-03-09||Super-coqs : Naoya Inoue - Bruce Carrington|date provisoire||m
# Today's Golfer https://www.todays-golfer.com/news-and-events/tour-news/2027-pga-tour-schedule/
golf|2027-01-21|2027-01-24|PGA Tour : The American Express|Californie, États-Unis||m
golf|2027-01-27|2027-01-30|PGA Tour : The Sentry|Torrey Pines, États-Unis||m
golf|2027-02-04|2027-02-07|PGA Tour : Pebble Beach|Californie, États-Unis||m
golf|2027-03-11|2027-03-14|PGA Tour : The Players Championship|Floride, États-Unis||m
golf|2027-05-20|2027-05-23|Tournois majeurs : Championnat de la PGA|Frisco, États-Unis||m
golf|2027-06-17|2027-06-20|Tournois majeurs : US Open|Pebble Beach, États-Unis||m
golf|2027-07-15|2027-07-18|Tournois majeurs : The Open|St Andrews, Écosse||fm|1
golf|2027-08-26|2027-08-29|PGA Tour : finale (Tour Championship)|Atlanta, États-Unis||m
# Riot Games, via Strafe https://www.strafe.com/news/read/riot-reveals-schedule-for-the-first-three-weeks-of-the-2027-lec-winter-split/
lol|2027-01-15||LEC : Team Vitality - GIANTX|Berlin|17:00|fm
lol|2027-01-15||LEC : Movistar KOI - Karmine Corp|Berlin|19:15|fm
lol|2027-01-16||LEC : Shifters - Natus Vincere|Berlin|17:00|m
lol|2027-01-16||LEC : G2 Esports - Team Heretics|Berlin|19:15|m
lol|2027-01-17||LEC : GIANTX - SK Gaming|Berlin|17:00|m
lol|2027-01-17||LEC : Karmine Corp - Fnatic|Berlin|19:15|fm
lol|2027-01-18||LEC : Team Heretics - Shifters|Berlin|17:00|m
lol|2027-01-18||LEC : Fnatic - Movistar KOI|Berlin|19:15|m
lol|2027-01-21||LEC : Shifters - SK Gaming|Berlin|17:00|m
lol|2027-01-21||LEC : Natus Vincere - GIANTX|Berlin|19:15|m
lol|2027-01-22||LEC : Team Vitality - Fnatic|Berlin|17:00|fm
lol|2027-01-22||LEC : SK Gaming - Karmine Corp|Berlin|19:15|fm
lol|2027-01-23||LEC : GIANTX - G2 Esports|Berlin|17:00|m
lol|2027-01-23||LEC : Team Heretics - Movistar KOI|Berlin|19:15|m
lol|2027-01-24||LEC : SK Gaming - Natus Vincere|Berlin|14:00|m
lol|2027-01-24||LEC : Fnatic - Shifters|Berlin|16:15|m
lol|2027-01-24||LEC : Movistar KOI - Team Vitality|Berlin|18:30|fm
lol|2027-01-25||LEC : G2 Esports - Shifters|Berlin|17:00|m
lol|2027-01-25||LEC : Karmine Corp - Team Heretics|Berlin|19:15|fm
lol|2027-01-28||LEC : Team Vitality - G2 Esports|Berlin|17:00|fm
lol|2027-01-28||LEC : Fnatic - Team Heretics|Berlin|19:15|m
lol|2027-01-29||LEC : Shifters - Team Vitality|Berlin|17:00|fm
lol|2027-01-29||LEC : GIANTX - Movistar KOI|Berlin|19:15|m
lol|2027-01-30||LEC : SK Gaming - Fnatic|Berlin|17:00|m
lol|2027-01-30||LEC : Natus Vincere - Karmine Corp|Berlin|19:15|fm
lol|2027-01-31||LEC : GIANTX - Shifters|Berlin|14:00|m
lol|2027-01-31||LEC : Movistar KOI - Natus Vincere|Berlin|16:15|m
lol|2027-01-31||LEC : G2 Esports - Fnatic|Berlin|18:30|m
lol|2027-02-01||LEC : Team Heretics - SK Gaming|Berlin|17:00|m
lol|2027-02-01||LEC : Karmine Corp - GIANTX|Berlin|19:15|fm
# U.GG https://u.gg/lol/news/lec-2027-schedule
lol|2027-02-27|2027-03-13|LEC : phase finale|Berlin||fm
lol|2027-03-14||LEC : finale du Winter Split|Berlin||fm|g
# Team aAa https://www.team-aaa.com/fr/actualite/lfl-2027-format-a-seize-equipes-open-qualifiers-des-janvier-et-barrages-a-chaque-split_137918
lol|2027-01-16|2027-01-17|LFL : premières qualifications ouvertes|France||f
lol|2027-01-23|2027-01-24|LFL : secondes qualifications ouvertes|France||f
# LoLNow https://lolnow.gg/lol-tournament-calendar/
lol|2027-01-23|2027-03-14|LCS (États-Unis) : Lock-In|États-Unis||m
lol|2027-01-23|2027-03-14|CBLOL (Brésil) : coupe|São Paulo||m
lol|2027-02-19|2027-03-14|LCP (Asie-Pacifique) : premier split|Asie-Pacifique||m
# vlr.gg https://www.vlr.gg/event/3176/vct-2027-emea-kickoff
valo|2027-01-14||VCT EMEA : Mix My Miks - Gentle Mates|Berlin||fm
valo|2027-01-14||VCT EMEA : Mandatory - Galatasaray|Berlin||fm
valo|2027-01-15||VCT EMEA : Team Heretics - Barça eSports|Berlin||m
valo|2027-01-15||VCT EMEA : Fnatic - BBL Esports|Berlin||m
valo|2027-01-16||VCT EMEA : entrée en jeu de Team Vitality|Berlin||fm
valo|2027-01-17||VCT EMEA : entrée en jeu de Karmine Corp|Berlin||fm
valo|2027-02-07||VCT EMEA : finale du Kickoff|Berlin||fm
# Strafe https://www.strafe.com/news/read/valorant-vct-2027-explained-format-schedule-open-qualifiers-prize-money-and-locations/
valo|2027-02-20|2027-03-07|Tournois mondiaux : Masters de Séoul|Séoul||fm|g
valo|2027-06-05|2027-06-20|Tournois mondiaux : Masters de Valence|Valence, Espagne||fm|g
valo|2027-09-16|2027-10-10|Tournois mondiaux : Champions, le championnat du monde|Austin, États-Unis||fm|g
# ESTNN https://estnn.com/esports-calendar-2027/
valo|2027-01-11|2027-01-31|Autres ligues VCT : Kickoff Pacifique|Bangkok||m
valo|2027-01-14|2027-01-31|Autres ligues VCT : Kickoff Chine|Hangzhou||m
valo|2027-04-29|2027-05-23|Autres ligues VCT : coupes régionales|Varsovie, Mexico, Manille et Wuhan||m
# esports.gg https://esports.gg/guides/counter-strike-2/cs2-events-schedule-2027-results/
cs|2027-01-14|2027-01-24|BLAST : Bounty Winter|Malte||m
cs|2027-01-17|2027-01-24|PGL : Bucarest|Bucarest||m
cs|2027-01-27|2027-02-07|ESL et IEM : IEM Cracovie|Cracovie||m|g
cs|2027-02-13|2027-02-21|PGL : Cluj-Napoca|Cluj-Napoca, Roumanie||m
cs|2027-03-06|2027-03-14|ESL et IEM : ESL Pro League, saison 25|Stockholm||m
cs|2027-03-20|2027-03-28|PGL : Lodz|Lodz, Pologne||m
cs|2027-03-22|2027-03-28|BLAST : Open Singapour|Singapour||m
cs|2027-04-05|2027-04-11|ESL et IEM : IEM États-Unis|États-Unis||m
cs|2027-05-03|2027-05-09|ESL et IEM : IEM Rio|Rio de Janeiro||m
cs|2027-05-31|2027-06-20|Majors : Major de Buenos Aires|Buenos Aires||fm|g
cs|2027-07-20|2027-08-01|Coupe du monde d'esport : tournoi Counter-Strike|Riyad||m
cs|2027-08-04|2027-08-15|ESL et IEM : IEM Cologne|Cologne||m|g
cs|2027-09-25|2027-10-03|ESL et IEM : ESL Pro League, saison 26|Europe||m
cs|2027-10-09|2027-10-17|PGL : Singapour|Singapour||m
cs|2027-10-10|2027-10-17|BLAST : Open Malte|Malte||m
cs|2027-11-01|2027-11-07|ESL et IEM : IEM Pékin|Pékin||m
cs|2027-11-22|2027-12-12|Majors : Major de Shanghai|Shanghai||fm|g
# CODMunity https://codmunity.gg/cdl
cod|2027-01-08||Call of Duty League : Vegas FaZe - Paris Gentle Mates|En ligne|20:00|fm
# Sortir à Paris https://www.sortiraparis.com/en/what-to-do-in-paris/gaming/articles/360300-call-of-duty-league-major-i-comes-to-the-plenitude-arena-with-paris-gentle-mates-as-champions
cod|2027-02-12|2027-02-14|Call of Duty League : Major I, à la Plenitude Arena|Nanterre||fm|g
# Esports Charts https://escharts.com/news/esports-events-watch-2027
cod|2027-04-02|2027-04-04|Call of Duty League : Major II|Birmingham||fm
cod|2027-05-20|2027-05-23|Call of Duty League : Major III|Toronto||fm
cod|2027-06-18|2027-06-20|Call of Duty League : Major IV|Anaheim, États-Unis||fm
cod|2027-07-08|2027-07-11|Call of Duty League : finales du championnat|États-Unis||fm|g
r6|2027-02-01|2027-02-14|Six Invitational, le championnat du monde|São Paulo||fm|g
apex|2027-01-28|2027-01-31|ALGS : championnat du monde|Sapporo, Japon||m|g
# GAMES.GG https://games.gg/dota-2/guides/dota-2-tournament-schedule-2027/
dota|2027-01-20|2027-01-31|DreamLeague : saison 31|En ligne||m
dota|2027-02-16|2027-02-28|BLAST Slam : dixième édition|En ligne puis Malte||m
dota|2027-03-02|2027-03-14|PGL Wallachia : saison 10|Bucarest||m
dota|2027-03-20|2027-03-28|Autres tournois : Dota PIT Masters|Chine||m
dota|2027-04-04|2027-04-11|Autres tournois : ESL One Munich|Munich||m|g
dota|2027-04-26|2027-05-09|DreamLeague : saison 32|En ligne||m
dota|2027-05-11|2027-05-23|PGL Wallachia : saison 11|Bucarest||m
dota|2027-05-25|2027-06-06|BLAST Slam : onzième édition|En ligne puis Malte||m
dota|2027-09-17|2027-09-26|BLAST Slam : douzième édition|En ligne||m
dota|2027-10-19|2027-10-31|PGL Wallachia : saison 12|Bucarest||m
# GameRiv https://gameriv.com/fortnite-2027-competitive-roadmap/
fortnite|2027-01-16|2027-01-31|Championnat Reload : premières qualifications|En ligne||fm
fortnite|2027-02-13|2027-02-28|Championnat du monde : premières qualifications|En ligne||fm
fortnite|2027-03-13|2027-03-14|Championnat Reload : tournoi en studio|||fm
fortnite|2027-04-24|2027-05-09|Championnat Reload : secondes qualifications|En ligne||fm
fortnite|2027-05-22|2027-05-23|Championnat du monde : tournoi en studio|||fm
fortnite|2027-07-17|2027-08-01|Championnat du monde : secondes qualifications|En ligne||fm
# ESTNN https://estnn.com/esports-calendar-2027/
versus|2027-01-14|2027-01-17|Tekken : finales du World Tour|Singapour||m
versus|2027-01-15|2027-01-17|EVO : Singapour|Singapour||m
versus|2027-03-10|2027-03-14|Street Fighter : Capcom Cup 13|Tokyo||m|g
mobile|2027-01-03|2027-01-23|Mobile Legends : championnat du monde M8|Istanbul||m|g
# Pro-Gamer https://pro-gamer.fr/calendrier-esport-2027-tournois-dates/
versus|2027-03-26|2027-03-28|EVO : Brésil|São Paulo||m
versus|2027-04-29|2027-05-01|EVO : Japon|Tokyo||m
versus|2027-10-22|2027-10-24|EVO : France|Paris||fm|g
# gamers-assembly.net https://www.gamers-assembly.net/
multi|2027-03-27|2027-03-29|Gamers Assembly|France||f|g
# List Magazine https://www.listmag.com/en/see-do/events-entertainment/esports-world-cup-2027-riyadh
multi|2027-07-16|2027-08-01|Coupe du monde d'esport (Esports World Cup)|Riyad||fm|g
`;
// Compétitions des événements dont le nom ne commence pas par « Compétition : ».
const REG=[['foot',/Finale de la Ligue des champions/,'Ligue des champions'],['foot',/championnat d'Espagne/,"Championnat d'Espagne"],['foot',/championnat d'Italie/,"Championnat d'Italie"],['foot',/championnat d'Allemagne/,"Championnat d'Allemagne"],['foot',/^Coupe d'Afrique|^Coupe du monde/,'Grands tournois des sélections'],
['rugby',/Finale du Top 14/,'Top 14'],['rugby',/Tournoi des Six Nations féminin/,'Six Nations féminin'],['rugby',/Coupe du monde/,'Coupe du monde'],
['tennis',/Roland-Garros|Open d'Australie|Wimbledon|US Open/,'Grand Chelem'],['tennis',/./,'Tournois ATP et WTA'],
['basket',/All-Star Game du basket français/,'Betclic Élite'],['basket',/NBA/,'NBA'],['basket',/./,'Équipes nationales'],
['hand',/Mondial|masculin/,'Championnat du monde masculin'],['hand',/féminin/,'Championnat du monde féminin'],
['cyclisme',/Tour de France|Tour d'Italie|Tour d'Espagne/,'Grands tours'],['cyclisme',/Championnats/,'Championnats du monde'],['cyclisme',/^Tour (?!des Flandres|de Lombardie)|Paris-Nice|Tirreno/,'Courses par étapes'],['cyclisme',/./,'Classiques'],
['auto',/championnat du monde\)/,'Rallye (WRC)'],['auto',/Dakar|Africa/,'Rallye-raid'],['auto',/24 Heures/,'Endurance'],['moto',/24 Heures|Bol/,'Endurance'],['mma',/UFC/,'UFC'],['golf',/Ryder/,'Ryder Cup'],['voile',/America/,"Coupe de l'America"],['badminton',/de France élite/,'En France'],['ping',/^(?!.* : )/,'Grands championnats'],['badminton',/^(?!.* : )/,'Grands championnats'],['squash',/^(?!.* : )/,'Grands championnats'],['judo',/^(?!.* : )/,'Grands championnats'],['escrime',/^(?!.* : )/,'Grands championnats'],['combat',/^(?!.* : )/,'Grands championnats'],['gym',/^(?!.* : )/,'Grands championnats'],['cricket',/^(?!.* : )/,'Grands championnats'],['boxe',/./,'Championnats du monde'],['natation',/Giant|3 Nations/,'Courses de la saison'],['hockey',/juniors/,'Championnats du monde'],['hockey',/^Championnat du monde/,'Championnats du monde'],['volley',/^Coupe du monde/,'Coupe du monde'],['volley',/beach/,'Beach-volley'],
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
