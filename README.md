# Infos du monde

Les actualités du jour en France et dans le monde, la météo, la bourse, le sport, l’esport, le cinéma et un guide pour préparer ses voyages.

Site : https://gladigtav-blip.github.io/infos-du-monde/

## Comment ça marche

- `src/` contient la page. `node scripts/construire.mjs` l'assemble dans `site/index.html`.
- `scripts/actualites.mjs` lit les flux RSS des médias et écrit `site/data/infos.json`. La liste des flux est au début du fichier. Seuls les titres du jour et les liens sont gardés.
- `.github/workflows/site.yml` refait et met en ligne le site plusieurs fois par heure (GitHub peut espacer les passages), et à chaque changement.
- La météo vient d'Open-Meteo et les taux de change de currency-api, directement depuis le navigateur.

GitHub arrête les mises à jour automatiques d'un espace public après 60 jours sans changement. Dans l'onglet « Actions », le bouton « Enable workflow » les relance.
