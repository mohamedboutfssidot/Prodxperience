# ProdXperience

Prototype de live shopping en HTML, CSS et JavaScript sans framework.
Les données, les paiements et les flux vidéo sont **fictifs**. Il n'y a pas de serveur.

## Démarrer (Node.js 20 ou plus)

    npm install
    npm run dev:web       # http://localhost:8787
    npm run dev:mobile    # http://localhost:8788

## Déployer sur Cloudflare

    npx wrangler login
    npm run deploy:web       # Worker prodxperience-web
    npm run deploy:mobile    # Worker prodxperience-mobile

Avec un dépôt GitHub connecté à Cloudflare (Workers Builds), créer **deux projets**
sur le même dépôt, avec les mêmes noms que ci-dessus :

| Projet | Build command | Deploy command |
|---|---|---|
| prodxperience-web | `npm run build:web` | `npx wrangler deploy -c wrangler.web.jsonc` |
| prodxperience-mobile | `npm run build:mobile` | `npx wrangler deploy -c wrangler.mobile.jsonc` |

## Web et mobile

Le code de base est commun. Les deux versions incluent `mobile/app.css` et `mobile/app.js`,
une coque d'application pour téléphone (écran de 860 px de large au plus) :
barre du haut, 5 onglets (Home, Following, Shop, Cart, Me), live en plein écran,
balayage vertical entre les lives et chat en panneau. La version mobile est en plus installable (PWA).
Ce n'est pas une application native.

## Organisation

    src/index.html        ordre de chargement des styles et scripts
    src/styles/           CSS, numéroté : le dernier fichier l'emporte
    src/js/core/          application de base (données, pages, moteur)
    src/js/features/      fonctions ajoutées, qui complètent ou remplacent le cœur
    mobile/               manifest, service worker, icônes
    scripts/build.mjs     produit dist/web et dist/mobile

## Modifier

| Besoin | Fichier |
|---|---|
| Produits, hosts, lives de démo | `src/js/core/02-data-us.js` (et `features/02`) |
| Couleurs et thème | chercher `--ac` dans `src/styles/` |
| Lecteur live et menu Tools | `src/js/features/04-live-player.js` |
| Shop (Deals, Mazad, Drops) | `features/05-shop-pages.js`, `07-shop-navigation.js` |
| Following, Events, espace hôte | `src/js/features/06-following-and-host.js` |

Pour ajouter une fonction : créer un fichier dans `src/js/features/`, puis ajouter
sa balise `<script>` à la fin de `src/index.html`.
Les scripts sont des scripts classiques qui partagent leurs variables : **l'ordre compte**,
et deux fichiers ne doivent pas déclarer le même nom avec `const` ou `let`.

## Limites connues (à nettoyer avant de faire grossir le projet)

- Plusieurs fichiers `features/` redéfinissent des fonctions du cœur, et des styles
  récents écrasent les anciens. Il reste du code inactif (ancien dock, menu « ⋯ »).
- La prochaine étape conseillée : fusionner ces surcharges dans le cœur, puis passer
  aux modules ES.
- L'assistant produit utilise l'IA de Claude quand la page tourne dans Claude.
  Ailleurs, il donne des réponses prédéfinies.
- Aucune licence n'est incluse : en choisir une avant de publier le dépôt.
