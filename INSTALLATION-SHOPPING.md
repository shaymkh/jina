# JINA Shopping

Installation depuis le dossier jina : sauvegarder src/App.jsx, puis décompresser le ZIP à la racine. App.jsx reprend la version JINA Éducation et ajoute uniquement la navigation Shopping existante. Si App.jsx a été modifié entre-temps, fusionner ces changements plutôt que le remplacer.

- shopping-categories.json : trois catégories.
- shopping-lieux.json : fiches des lieux et sources ; informations à confirmer avant publication. Le champ plan est initialement null.
- shopping-produits.json : catégories de produits en cinq langues.
- shopping-commercants.json : annuaire vide, à compléter avec les vrais stands.

## Plans de souk
Après relevé autorisé des allées et emplacements, enregistrer une image du plan dans public/images/shopping/ et renseigner le champ plan du lieu : {"image":"/images/shopping/nom-du-souk.png"}. Pour chaque commerçant, ajouter dans shopping-commercants.json un objet avec id (unique), lieu_id (identifiant du lieu), nom, stand, produits (liste d'identifiants de shopping-produits.json), description (texte ou traductions), telephone (facultatif), site_web (facultatif), x et y (positions en pourcentage de l'image, entre 0 et 100, relevées sur le plan réel). Les repères apparaissent sur le plan avec recherche, filtre, zoom et sélection de la fiche. Sans plan, une indication de préparation s'affiche. Sans coordonnées, la fiche reste visible dans la liste mais sans repère. Ne pas publier de positions approximatives comme vérifiées.

Les plans réels, photos et stands n'ont pas encore été collectés. Aucun commerçant fictif ajouté. Les lieux constituent un premier référencement, pas une liste exhaustive.
