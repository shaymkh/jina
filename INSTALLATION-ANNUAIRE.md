# JINA Annuaire

Installation depuis le dossier du projet :

```bash
cd ~/Documents/jina
cp src/App.jsx src/App.jsx.backup-annuaire
unzip -o ~/Downloads/jina-annuaire-professionnels.zip
```

App.jsx reprend la dernière version de JINA Change qui a été partagée. Si vous avez modifié App.jsx depuis, comparez le fichier sauvegardé avant de conserver le nouveau. Les autres pages et leurs CSS ne sont pas remplacés.

## Ajouter les vrais professionnels

`src/data/professionnels.json` est initialement un tableau vide `[]`. Ajouter un objet par professionnel après vérification de ses coordonnées et de son accord de publication. Les champs sont :
- id : identifiant unique
- nom : nom public du professionnel
- metier : identifiant exact dans `src/data/metiers-annuaire.json`
- quartier, adresse, description, telephone, whatsapp : renseignements vérifiés (facultatifs)
- tarif : texte avec devise ou laisser vide pour « Sur devis »
- image : chemin d'une photo autorisée, facultatif
- verifie_par_jina : false tant que les vérifications ne sont pas réalisées
- latitude, longitude : coordonnées vérifiées, facultatives, réservées à la future JINA Map

Les fiches affichent les coordonnées et boutons uniquement si leurs champs sont renseignés. Les statistiques professionnelles, réservations, cartes globales et vérifications automatiques ne sont pas encore connectées. Aucune nouvelle dépendance n'est requise.
