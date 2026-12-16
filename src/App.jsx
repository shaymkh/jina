
import { useState, useEffect } from 'react'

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
  Compass,
  ShieldCheck,
  Wallet
} from 'lucide-react'

import Restaurants from './pages/Restaurants'
import Assistance from './pages/Assistance'
import Prix from './pages/Prix'
import ChoixLangue from './components/ChoixLangue'

import traductions from './data/langues.json'
import traductionsAssist from './data/assist-langues.json'
import traductionsPrix from './data/prix-langues.json'

import './App.css'

const categories = [
  { id: 'restaurants', Icon: Utensils },
  { id: 'location', Icon: CarFront },
  { id: 'immobilier', Icon: Building2 },
  { id: 'activites', Icon: Ticket },
  { id: 'plages', Icon: Waves },
  { id: 'shopping', Icon: ShoppingBag },
  { id: 'evenements', Icon: CalendarDays },
  { id: 'nouveautes', Icon: Sparkles },
  { id: 'securite', Icon: ShieldCheck },
  { id: 'prix', Icon: Wallet }
]

function App() {

  // Gestion des langues

  const [langue, setLangue] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('jina-langue')

      return Object.hasOwn(traductions, sauvegarde)
        ? sauvegarde
        : 'fr'

    } catch {
      return 'fr'
    }
  })

  const [categorieActive, setCategorieActive] = useState(null)
  const [question, setQuestion] = useState('')
  const [message, setMessage] = useState(false)

  // Traductions

  function t(cle) {

    if (cle === 'prix') {
      return traductionsPrix[langue]?.titre
        ?? traductionsPrix.fr?.titre
        ?? 'Les vrais prix'
    }

    if (cle === 'prix_desc') {
      return traductionsPrix[langue]?.intro
        ?? traductionsPrix.fr?.intro
        ?? 'Découvrez les prix pratiqués localement.'
    }

    return traductionsAssist[langue]?.[cle]
      ?? traductions[langue]?.[cle]
      ?? traductionsAssist.fr?.[cle]
      ?? traductions.fr?.[cle]
      ?? cle
  }

  useEffect(() => {

    document.documentElement.lang = langue

    try {
      localStorage.setItem('jina-langue', langue)
    } catch {
      /* Stockage indisponible */
    }

  }, [langue])

  // Navigation

  function ouvrirCategorie(id) {

    setCategorieActive(id)

    if (
      id === 'restaurants' ||
      id === 'securite' ||
      id === 'prix'
    ) {
      window.scrollTo(0, 0)
    }
  }

  function retourAccueil() {
    setCategorieActive(null)
    window.scrollTo(0, 0)
  }

  function allerSection(e, id) {

    e.preventDefault()
    setCategorieActive(null)

    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
      })
    })
  }

  // Assistant JINA AI

  function demanderJina(e) {

    e.preventDefault()

    if (question.trim()) {
      setMessage(true)
    }
  }

  return (

    <div className="app">

      {/* Barre de navigation */}

      <header className="navbar">

        <div className="nav-brand">

          <a
            href="#accueil"
            onClick={e => allerSection(e, 'accueil')}
          >
            <img
              src="/logo-jina.png"
              alt="JINA"
              className="logo"
            />
          </a>

        </div>

        <nav className="nav-links">

          <a
            href="#accueil"
            onClick={e => allerSection(e, 'accueil')}
          >
            {t('accueil')}
          </a>

          <a
            href="#explorer"
            onClick={e => allerSection(e, 'explorer')}
          >
            {t('explorer')}
          </a>

          <a
            href="#assistant"
            onClick={e => allerSection(e, 'assistant')}
          >
            JINA AI
          </a>

        </nav>

        <div className="nav-right">

          <div className="ville">

            <MapPin size={17} strokeWidth={1.5} />

            {t('lieu')}

          </div>

          <ChoixLangue
            langue={langue}
            changerLangue={setLangue}
            t={t}
          />

        </div>

      </header>

      {/* Navigation entre les pages */}

      {categorieActive === 'restaurants' ? (

        <Restaurants
          retour={retourAccueil}
          t={t}
        />

      ) : categorieActive === 'securite' ? (

        <Assistance
          retour={retourAccueil}
          t={t}
        />

      ) : categorieActive === 'prix' ? (

        <Prix
          retour={retourAccueil}
          langue={langue}
        />

      ) : (

        <main>

          {/* Accueil */}

          <section className="hero" id="accueil">

            <div className="hero-content">

              <p className="slogan">
                TRAVEL · EXPLORE · LIVE
              </p>

              <h1>
                {t('hero')}
                <br />
                <em>{t('autrement')}</em>
              </h1>

              <p className="hero-description">
                {t('hero_description')}
              </p>

              {/* Barre de recherche IA */}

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
                  onChange={e => setQuestion(e.target.value)}
                  placeholder={t('question')}
                  aria-label={t('question')}
                  required
                />

                <button
                  type="submit"
                  aria-label={t('envoyer')}
                >
                  <ArrowRight size={20} />
                </button>

              </form>

              <p className="ai-label">
                {t('assistant')}
              </p>

              {message && (
                <p className="ai-label">
                  {t('ia_bientot')}
                </p>
              )}

            </div>

          </section>

          {/* Categories */}

          <section className="explore" id="explorer">

            <div className="section-heading">

              <p className="eyebrow">
                {t('explore_label')}
              </p>

              <h2>{t('explore_titre')}</h2>

              <p className="subtitle">
                {t('explore_description')}
              </p>

            </div>

            <div className="categories">

              {categories.map(({ id, Icon }) => (

                <button
                  type="button"
                  key={id}
                  className={
                    categorieActive === id
                      ? 'category active'
                      : 'category'
                  }
                  onClick={() => ouvrirCategorie(id)}
                  aria-pressed={categorieActive === id}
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

                  <h3>{t(id)}</h3>

                  <p>{t(id + '_desc')}</p>

                </button>

              ))}

            </div>

            {/* Categories en developpement */}

            {categorieActive && (

              <div className="selection">

                <Compass
                  size={26}
                  strokeWidth={1.5}
                />

                <div>

                  <h3>{t(categorieActive)}</h3>

                  <p>{t('en_cours')}</p>

                </div>

                <button
                  type="button"
                  onClick={() => setCategorieActive(null)}
                >
                  {t('fermer')}
                </button>

              </div>

            )}

          </section>

          {/* Decouverte de Tanger */}

          <section className="discover">

            <p className="eyebrow">
              {t('inspiration')}
            </p>

            <h2>{t('esprit')}</h2>

            <p className="subtitle">
              {t('moments')}
            </p>

            <div className="discover-grid">

              <article className="destination cafe">

                <div>

                  <span>{t('gastronomie')}</span>

                  <h3>{t('the')}</h3>

                  <p>{t('adresses')}</p>

                </div>

              </article>

              <article
                className="destination plage"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, #000000ba, transparent 85%), url('/images/cap-spartel.jpg')"
                }}
              >

                <div>

                  <span>{t('evasion')}</span>

                  <h3>{t('ocean')}</h3>

                  <p>{t('littoral')}</p>

                </div>

              </article>

            </div>

          </section>

          {/* Presentation de JINA */}

          <section className="about">

            <Sparkles
              size={30}
              strokeWidth={1.5}
              className="ai-icon"
            />

            <p className="eyebrow">
              {t('bienvenue')}
            </p>

            <h2>{t('voyage')}</h2>

            <p>{t('about')}</p>

            <span>Feels like home.</span>

          </section>

        </main>

      )}

      {/* Pied de page */}

      <footer className="footer">

        <img
          src="/logo-jina.png"
          alt="JINA"
          className="footer-logo"
        />

        <p>Travel · Explore · Live</p>

        <small>
          © {new Date().getFullYear()} JINA — {t('droits')}
        </small>

        <details className="credits">

          <summary>{t('credits')}</summary>

          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Panorama_Medina_Tanger_Marokko.jpg">
              Tanger — Herbert wie
            </a>
          </p>

          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Café_Hafa,_Tangier.jpg">
              Café Hafa — Ideophagous
            </a>
          </p>

          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            Creative Commons BY-SA 4.0
          </a>

          <p>{t('recadrees')}</p>

        </details>

      </footer>

    </div>

  )
}

export default App
