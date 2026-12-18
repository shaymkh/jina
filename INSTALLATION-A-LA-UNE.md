# JINA — À la une

Archive basée sur le dernier App.jsx de JINA Sport. Sauvegarder le fichier App.jsx actuel avant installation.

Modifier `src/data/a-la-une.json` pour ajouter, supprimer, désactiver ou réordonner les cartes. Les trois cartes incluses sont des exemples éditoriaux pointant vers des rubriques existantes, pas des annonces d’ouverture. Les photos sont des illustrations déjà générées pour JINA.

- `id` : identifiant unique.
- `actif` : false pour masquer.
- `type` : `nouveaute`, `vedette` ou `coup_de_coeur`.
- `titre`, `description` : textes en français.
- `image` : déposer la photo dans public/images/a-la-une et écrire `/images/a-la-une/nom.jpg`.
- `categorie` : identifiant d’une rubrique fonctionnelle (restaurants, location, immobilier, maison, securite, prix, change, annuaire, sport), ou null.
- `lien` : URL https:// facultative, prioritaire sur categorie, ou null.
- `traductions` : objet facultatif en, es, nl, de, chacun contenant titre et description. Sans traduction, le français est affiché.

Le JSON doit rester un tableau valide. La section disparaît si toutes les cartes sont désactivées. Aucun backend, compte administrateur ou abonnement requis. Aucun autre fichier de données n'est modifié.
