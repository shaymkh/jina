# JINA Sport & bien-être

Depuis le dossier jina, sauvegarder App.jsx puis extraire le ZIP.

Les 17 activités sont dans src/data/sport-categories.json. Les fiches réelles sont à ajouter dans src/data/sport-etablissements.json (vide initialement). Ne pas écraser ce dernier fichier si vous avez déjà renseigné des établissements.

Chaque fiche pourra contenir : id (unique), activite (identifiant de sport-categories.json), nom, adresse, quartier, telephone, whatsapp, horaires, tarif, image, site_web, description, verifie_par_jina (booléen, false tant que non vérifié). Un lieu proposant plusieurs activités peut avoir plusieurs fiches avec des id distincts.

App.jsx est basé sur la dernière archive JINA Annuaire. Si des modifications locales plus récentes existent, les conserver en fusionnant les changements Sport depuis la sauvegarde. Aucun fichier de données existant n'est remplacé.
