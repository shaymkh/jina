# JINA — Feels like home.

**Travel · Explore · Live**

JINA est un projet de plateforme TravelTech qui facilite la découverte du Maroc et la vie quotidienne pendant un séjour. Développée initialement pour Tanger, elle s'adresse notamment aux Marocains résidant à l'étranger (MRE), aux touristes et aux habitants.

L'objectif est de centraliser des informations locales utiles, de faciliter l'accès aux services et de permettre aux voyageurs de prendre des décisions mieux informées.

## Fonctionnalités

### Disponibles dans le prototype

| Module | Description |
| --- | --- |
| JINA Menu | Annuaire de restaurants, photographies, menus, coordonnées et filtres par type de cuisine. |
| JINA Assist | Accès aux numéros d'urgence et aux ressources concernant les pharmacies de garde, les cliniques, les garages, le dépannage automobile et les consulats. |
| JINA Prix | Comparaison d'un prix proposé avec des tarifs de référence locaux : taxis, restauration, location automobile, coiffure, hammams et activités. |
| Interface multilingue | Français, anglais, néerlandais, espagnol et allemand, avec mémorisation de la langue choisie. |

### Fonctionnalités prévues

- **JINA Drive** : découverte des agences de location automobile et mise en relation avec les professionnels locaux.
- **JINA Property** : découverte des programmes immobiliers et des promoteurs.
- **JINA Explore** : activités, plages, shopping, événements et nouveautés locales.
- **JINA AI** : assistant de voyage intelligent, alimenté par des informations locales.
- Géolocalisation, favoris et itinéraires personnalisés.
- Développement d'un réseau de partenaires et extension progressive à d'autres villes.

## Vision du projet

Au-delà d'un guide touristique classique, JINA souhaite accompagner les utilisateurs avant et pendant leur séjour, grâce à une base de données locale, des informations multilingues et des services pratiques.

Le projet privilégie d'abord la qualité et la fiabilité des informations à Tanger, avant une éventuelle expansion géographique.

## Technologies utilisées

- React et JavaScript (JSX)
- Vite
- CSS
- Lucide React pour les icônes
- JSON pour les données locales et les traductions
- localStorage pour la préférence linguistique
- Git et GitHub pour le suivi des versions

## Installation et lancement

### Prérequis

- Node.js (version compatible avec le Vite utilisé dans le projet)
- npm
- Git

```bash
git clone https://github.com/shaymkh/jina.git
cd jina
npm install
npm run dev
```

Ouvrir ensuite l'adresse indiquée dans le terminal, généralement `http://localhost:5173`.

Si le dépôt est privé, un accès GitHub autorisé est nécessaire pour le cloner.

Pour générer une version de production :

```bash
npm run build
```

## Organisation du projet

Principaux fichiers et dossiers du prototype :

```text
jina/
├── public/
│   ├── images/
│   ├── menus/
│   └── logo-jina.png
├── src/
│   ├── components/
│   │   ├── ChoixLangue.jsx
│   │   └── Carrousel.jsx
│   ├── data/
│   │   ├── restaurants.json
│   │   ├── langues.json
│   │   ├── assistance.json
│   │   ├── assist-langues.json
│   │   ├── prix.json
│   │   └── prix-langues.json
│   ├── pages/
│   │   ├── Restaurants.jsx
│   │   ├── Restaurants.css
│   │   ├── Assistance.jsx
│   │   ├── Assistance.css
│   │   ├── Prix.jsx
│   │   └── Prix.css
│   ├── App.jsx
│   └── App.css
├── package.json
└── README.md
```

## Identité visuelle

| Couleur | Code |
| --- | --- |
| Vert forêt | `#0F3B2E` |
| Terracotta | `#D86A4A` |
| Crème | `#F5E9DD` |
| Sable | `#C8B08A` |

L'identité de JINA associe une interface moderne et épurée à une inspiration marocaine, autour du slogan *Feels like home.*

## État du projet et fiabilité des données

JINA est actuellement en phase de prototypage. Les données sont principalement stockées dans des fichiers JSON. L'assistant IA n'est pas encore connecté à un modèle d'intelligence artificielle et certaines catégories restent à développer.

Les prix présentés sont des repères indicatifs ou des tarifs publiés par des sources identifiées, et non des moyennes exhaustives du marché. Les menus, horaires, coordonnées et permanences des pharmacies peuvent évoluer. Les informations sensibles, notamment les contacts d'urgence, doivent être vérifiées régulièrement auprès des organismes compétents. JINA ne remplace pas les services de secours.

Les photographies, menus et autres contenus de tiers restent soumis aux droits de leurs auteurs et aux licences applicables. Leur utilisation doit être vérifiée avant publication commerciale.

## Autrice

**Shayma** — Développement et conception de JINA.

[GitHub](https://github.com/shaymkh)

---

**JINA — Feels like home.**
