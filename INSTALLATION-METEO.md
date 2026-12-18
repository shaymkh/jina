# JINA Trip — Prévisions réelles

À installer après jina-trip-programme-intelligent.zip, depuis le dossier du projet.
Sauvegardez src/pages/Planificateur.jsx, src/pages/Planificateur.css, src/data/sejour-planificateur.mjs et src/data/planificateur-langues.json si vous les avez modifiés.

Le mode automatique interroge Open-Meteo pour Tanger (16 jours, fuseau Africa/Casablanca). Aucun compte ni clé pour le prototype non commercial. En dehors de l'horizon ou sans connexion, le programme privilégie les activités abritées, avec indication d'absence de prévisions. Le mode manuel reste possible. Actualiser ne remplace pas un programme enregistré : utilisez le bouton d'adaptation de la journée pour cela.

Classification indicative : rafales >= 50 km/h, puis précipitations (code météo >= 51 ou probabilité >= 50 %), puis température maximale >= 32 °C. Ces seuils internes ne remplacent pas les consignes officielles. La météo concerne Tanger et non chaque plage ou site. Les maxima quotidiens ne sont pas des températures instantanées.

Documentation : https://open-meteo.com/en/docs
Conditions : https://open-meteo.com/en/terms
Pour une exploitation commerciale, prévoir une offre autorisée et, si nécessaire, un backend protégeant la clé API.

Tests locaux : parsing JSX et réponses API simulées, génération par date, prévisions absentes et erreur HTTP. Appel réseau direct non testable dans cet environnement (DNS indisponible). Vérifier sur le Mac avec Internet.
