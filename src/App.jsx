
import { useState } from 'react'

import {
  Utensils,
  CarFront,
  Building2,
  Ticket,
  Waves,
  ShoppingBag,
  CalendarDays,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Compass
} from 'lucide-react'

import './App.css'

const categories = [
  {
    nom: 'Restaurants',
    description: 'Menus, prix et bonnes adresses',
    Icon: Utensils
  },
  {
    nom: 'Location auto',
    description: 'Découvrez les agences de location',
    Icon: CarFront
  },
  {
    nom: 'Immobilier',
    description: 'Les nouveaux projets immobiliers',
    Icon: Building2
  },
  {
    nom: 'Activités',
    description: 'Vivez de nouvelles expériences',
    Icon: Ticket
  },
  {
    nom: 'Plages',
    description: 'Évadez-vous au bord de la mer',
    Icon: Waves
  },
  {
    nom: 'Shopping',
    description: 'Découvrez les boutiques locales',
    Icon: ShoppingBag
  },
  {
    nom: 'Événements',
    description: 'Ne manquez aucun événement',
    Icon: CalendarDays
  },
  {
    nom: 'Nouveautés',
    description: 'Quoi de neuf dans votre ville ?',
    Icon: Sparkles
  }
]

function App() {

  const [categorieActive, setCategorieActive] = useState(null)
  const [question, setQuestion] = useState('')
  const [message, setMessage] = useState('')

  function demanderJina(e) {
    e.preventDefault()

    if (question.trim()) {
      setMessage(
        "L'assistant JINA AI sera bientôt disponible."
      )
    }
  }

  return (

    <div className="app">

      {/* Navigation */}

      <header className="navbar">

        <a href="#accueil">
          <img
            src="/logo-jina.png"
            alt="JINA"
            className="logo"
          />
        </a>

        <nav className="nav-links">
          <a href="#accueil">Accueil</a>
          <a href="#explorer">Explorer</a>
          <a href="#assistant">JINA AI</a>
        </nav>

        <div className="ville">
          <MapPin size={17} strokeWidth={1.5} />
          Tanger, Maroc
        </div>

      </header>

      <main>

        {/* Section principale */}

        <section className="hero" id="accueil">

          <div className="hero-content">

            <p className="slogan">
              TRAVEL · EXPLORE · LIVE
            </p>

            <h1>
              Redécouvrez Tanger,
              <br />
              <em>autrement.</em>
            </h1>

            <p className="hero-description">
              Vos vacances, vos envies, votre pays.
              Découvrez une nouvelle façon de voyager
              avec JINA.
            </p>

            {/* Assistant IA */}

            <form
              className="search"
              id="assistant"
              onSubmit={demanderJina}
            >

              <Sparkles
                size={24}
                strokeWidth={1.6}
                className="ai-icon"
              />

              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Que souhaitez-vous découvrir ?"
                aria-label="Votre question à JINA"
                required
              />

              <button type="submit" aria-label="Envoyer">
                <ArrowRight size={20} />
              </button>

            </form>

            <p className="ai-label">
              Votre futur assistant de voyage intelligent
            </p>

            {message && (
              <p className="ai-label">{message}</p>
            )}

          </div>

        </section>

        {/* Catégories */}

        <section className="explore" id="explorer">

          <div className="section-heading">

            <p className="eyebrow">
              EXPLOREZ VOTRE VILLE
            </p>

            <h2>Selon vos envies.</h2>

            <p className="subtitle">
              Tout ce dont vous avez besoin,
              au même endroit.
            </p>

          </div>

          <div className="categories">

            {categories.map(({ nom, description, Icon }) => (

              <button
                type="button"
                className={
                  categorieActive === nom
                    ? 'category active'
                    : 'category'
                }
                key={nom}
                onClick={() => setCategorieActive(nom)}
                aria-pressed={categorieActive === nom}
              >

                <div className="category-icon">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                  />
                </div>

                <ArrowUpRight
                  className="arrow category-arrow"
                  size={19}
                  strokeWidth={1.5}
                />

                <h3>{nom}</h3>

                <p>{description}</p>

              </button>

            ))}

          </div>

          {categorieActive && (

            <div className="selection">

              <Compass size={26} strokeWidth={1.5} />

              <div>

                <h3>
                  {categorieActive} à Tanger
                </h3>

                <p>
                  Cette rubrique est actuellement
                  en cours de développement.
                </p>

              </div>

              <button
                type="button"
                onClick={() => setCategorieActive(null)}
              >
                Fermer
              </button>

            </div>

          )}

        </section>

        {/* Découverte de Tanger */}

        <section className="discover">

          <p className="eyebrow">
            LAISSEZ-VOUS INSPIRER
          </p>

          <h2>L'esprit de Tanger.</h2>

          <p className="subtitle">
            Des moments à vivre et à redécouvrir.
          </p>

          <div className="discover-grid">

            <article className="destination cafe">

              <div>

                <span>GASTRONOMIE</span>

                <h3>Un thé face à la mer.</h3>

                <p>
                  Retrouvez les bonnes adresses.
                </p>

              </div>

            </article>

            <article className="destination plage">

              <div>

                <span>ÉVASION</span>

                <h3>Au rythme de l'océan.</h3>

                <p>
                  Découvrez le littoral de Tanger.
                </p>

              </div>

            </article>

          </div>

        </section>

        {/* Présentation de JINA */}

        <section className="about">

          <Sparkles
            size={30}
            strokeWidth={1.5}
            className="ai-icon"
          />

          <p className="eyebrow">
            BIENVENUE CHEZ VOUS
          </p>

          <h2>Bien plus qu'un voyage.</h2>

          <p>
            JINA vous rapproche du Maroc.
            Découvrez les meilleures adresses,
            préparez votre séjour et retrouvez
            tout ce qui vous fait sentir chez vous.
          </p>

          <span>Feels like home.</span>

        </section>

      </main>

      {/* Pied de page */}

      <footer className="footer">

        <img
          src="/logo-jina.png"
          alt="JINA"
          className="footer-logo"
        />

        <p>Travel · Explore · Live</p>

        <small>
          © {new Date().getFullYear()} JINA
          — Tous droits réservés.
        </small>

        <details className="credits">

          <summary>
            Crédits photographiques
          </summary>

          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Panorama_Medina_Tanger_Marokko.jpg">
              Photographie de Tanger — Herbert wie
            </a>
          </p>

          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Café_Hafa,_Tangier.jpg">
              Café Hafa — Ideophagous
            </a>
          </p>

          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Achakar_Sunset.jpg">
              Achakkar — Simohnt
            </a>
          </p>

          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            Licence Creative Commons BY-SA 4.0
          </a>

          <p>
            Photographies recadrées à l'affichage.
          </p>

        </details>

      </footer>

    </div>

  )
}

export default App
