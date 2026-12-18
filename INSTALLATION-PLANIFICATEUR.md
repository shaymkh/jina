# JINA Trip — Ma journée à Tanger

Depuis le dossier jina, sauvegarder src/pages/Sejour.jsx puis extraire le ZIP.
La page Mon séjour au Maroc ouvre le générateur en premier. Les autres onglets existants restent disponibles.
Les cinq JSON d'établissements (restaurants, plages, activités, shopping, sport) sont lus directement depuis src/data ; ils ne sont pas remplacés.

Cette V1 est un algorithme local de règles et de scores, sans API IA ni météo. Elle sélectionne 20 lieux des archives si leurs identifiants existent dans les données locales. Les fiches de sport compatibles pourront être ajoutées à ce catalogue. Les tarifs complets, disponibilités, accessibilité et temps de trajet ne sont pas confirmés ; les horaires sont indicatifs. Le plan B est une adresse abritée distincte si disponible. Les changements de météo reconstruisent uniquement la journée sélectionnée. L'export texte et le PDF imprimé permettent la lecture hors connexion ; le site entier n'est pas encore une PWA.

La sauvegarde du générateur est locale et séparée des données du tableau de bord précédent. Les fiches professionnelles et les réservations ne sont pas encore synchronisées.
