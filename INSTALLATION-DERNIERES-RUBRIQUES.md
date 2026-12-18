# JINA – Plages, Activités, Événements

Basé sur l’archive jina-shopping.zip. Les autres pages et leurs données ne sont pas incluses ni remplacées. App.jsx est remplacé : sauvegardez votre version actuelle. Si vous avez déjà développé une de ces pages localement, conservez vos fichiers et comparez les imports et le rendu conditionnel avant installation.

Les fiches de plages et de sites touristiques sont issues du site de l’Office national marocain du tourisme (visitmorocco.com). Les tarifs, horaires, photos, coordonnées GPS et équipements ne sont pas vérifiés et restent à renseigner. Aucun événement ni prestataire fictif.

Événements : renseigner src/data/evenements-etablissements.json avec id, nom, categorie (id dans evenements-categories.json), adresse, date_debut (AAAA-MM-JJ), date_fin facultative, source, site_web, tarif, image et verifie_par_jina. Le filtre affiche les événements dont la date de fin (ou de début) est égale ou postérieure à la date sélectionnée. L’agenda reste vide tant qu’aucune date n’est renseignée.

Pour ajouter une photo, placer le JPG dans public/images/ et renseigner le champ image avec /images/nom.jpg. Les bannières sont vertes, prêtes à recevoir une photo CSS.
