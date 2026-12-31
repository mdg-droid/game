# Gauchiste ou Droitard ?

Un jeu : une photo, un nom, de gauche ou de droite ?

- `index.html` : le jeu, en français et en anglais.
- `data/fiches.json` : fiches écrites à la main, à compléter. Format d'une fiche :
  `{"w": "Titre Wikipedia en anglais", "nom": "Nom affiché", "c": "G", "fr": ["Étiquette", "Explication"], "en": ["Label", "Explanation"]}`
- `data/base.json` : généré automatiquement, ne pas modifier.
- `scripts/maj.mjs` : interroge Wikidata et complète la base.
- `.github/workflows/quotidien.yml` : lance le script chaque nuit puis publie le site.

Réglage nécessaire une seule fois : Settings > Pages > Source > GitHub Actions.

Le camp d'une personne vient de son parti ou de son courant d'idées sur Wikidata. Textes : Wikipédia (CC BY-SA). Photos : Wikimedia Commons, auteur et licence liés sous chaque carte.
Pour retirer une personne, ajoutez son identifiant Wikidata à la liste `EXCLUS` dans `index.html`.
