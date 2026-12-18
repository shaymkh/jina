# JINA Éducation

Depuis le dossier `~/Documents/jina` :

```bash
cp src/App.jsx src/App.jsx.backup-education
unzip -o ~/Downloads/jina-education.zip
```

Cette archive utilise App.jsx de la version Carte interactive alignée. Elle suppose les rubriques précédentes installées. Elle ne modifie aucun autre fichier existant que App.jsx. Si App.jsx a été modifié depuis, comparer avec la sauvegarde avant de remplacer.

## Ajouter un établissement

Le fichier `src/data/education-etablissements.json` est initialement vide. Ajouter des objets avec un identifiant unique, le nom et l'identifiant de la catégorie (`ecoles`, `superieur`, `langues`, `livres`). Champs facultatifs : `adresse`, `quartier`, `description` (texte ou objet par langue), `image` (chemin /images/...), `horaires`, `tarif`, `site_web`, `admissions` (URL), `telephone`, `whatsapp`, `verifie_par_jina` (booléen), `latitude`, `longitude` (pour la future carte), `source`, `date_verification`. Ne renseigner que des données confirmées. La carte JINA globale n'est pas encore implémentée.
