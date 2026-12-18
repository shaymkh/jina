import { useState, useEffect } from 'react'
import {
  Utensils, CarFront, Building2, House, Ticket, Waves, ShoppingBag,
  CalendarDays, Sparkles, ArrowUpRight, ArrowRight, MapPin, Compass,
  ShieldCheck, Wallet, ArrowLeftRight, BookOpen, Dumbbell, GraduationCap, Map as MapIcon
} from 'lucide-react'
import Sejour, { texteSejour } from './pages/Sejour'
import Restaurants from './pages/Restaurants'
import Assistance from './pages/Assistance'
import Prix from './pages/Prix'
import Immobilier from './pages/Immobilier'
import Location from './pages/Location'
import Maison from './pages/Maison'
import Change, { texteChange } from './pages/Change'
import Annuaire, { texteAnnuaire } from './pages/Annuaire'
import Sport, { texteSport } from './pages/Sport'
import Education, { texteEducation } from './pages/Education'
import Shopping, { texteShopping } from './pages/Shopping'
import Plages, { textePlages } from './pages/Plages'
import Activites, { texteActivites } from './pages/Activites'
import Evenements, { texteEvenements } from './pages/Evenements'
import ChoixLangue from './components/ChoixLangue'
import ALaUne from './components/ALaUne'
import CarteJina, { texteCarte } from './pages/CarteJina'
import './pages/CarteJina.css'
import traductions from './data/langues.json'
import traductionsAssist from './data/assist-langues.json'
import traductionsPrix from './data/prix-langues.json'
import traductionsHome from './data/home-langues.json'
import './App.css'

const categories = [
  { id: 'sejour', Icon: CalendarDays },
  { id: 'restaurants', Icon: Utensils },
  { id: 'location', Icon: CarFront },
  { id: 'immobilier', Icon: Building2 },
  { id: 'maison', Icon: House },
  { id: 'activites', Icon: Ticket },
  { id: 'plages', Icon: Waves },
  { id: 'shopping', Icon: ShoppingBag },
  { id: 'evenements', Icon: CalendarDays },
  { id: 'securite', Icon: ShieldCheck },
  { id: 'prix', Icon: Wallet },
  { id: 'change', Icon: ArrowLeftRight },
  { id: 'annuaire', Icon: BookOpen },
  { id: 'sport', Icon: Dumbbell },
  { id: 'education', Icon: GraduationCap }
]

function App() {
  const [langue, setLangue] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('jina-langue')
      return Object.hasOwn(traductions, sauvegarde) ? sauvegarde : 'fr'
    } catch { return 'fr' }
  })
  const [categorieActive, setCategorieActive] = useState(null)
  const [question, setQuestion] = useState('')
  const [message, setMessage] = useState(false)

  function t(cle) {
    if (cle === 'sejour') return texteSejour(langue, 'titre')
    if (cle === 'sejour_desc') return texteSejour(langue, 'intro')
    if (cle === 'evenements') return texteEvenements(langue, 'titre')
    if (cle === 'evenements_desc') return texteEvenements(langue, 'intro')
    if (cle === 'activites') return texteActivites(langue, 'titre')
    if (cle === 'activites_desc') return texteActivites(langue, 'intro')
    if (cle === 'plages') return textePlages(langue, 'titre')
    if (cle === 'plages_desc') return textePlages(langue, 'intro')
    if (cle === 'shopping') return texteShopping(langue, 'titre')
    if (cle === 'shopping_desc') return texteShopping(langue, 'intro')
    if (cle === 'education') return texteEducation(langue, 'titre')
    if (cle === 'education_desc') return texteEducation(langue, 'intro')
    if (cle === 'sport') return texteSport(langue, 'titre')
    if (cle === 'sport_desc') return texteSport(langue, 'intro')
    if (cle === 'annuaire') return texteAnnuaire(langue, 'titre')
    if (cle === 'annuaire_desc') return texteAnnuaire(langue, 'intro')
    if (cle === 'change') {
      return texteChange(langue, 'titre')
    }
    if (cle === 'change_desc') {
      return texteChange(langue, 'intro')
    }
    if (cle === 'maison') {
      return traductionsHome[langue]?.tab ?? traductionsHome.fr.tab
    }
    if (cle === 'maison_desc') {
      return traductionsHome[langue]?.intro ?? traductionsHome.fr.intro
    }
    if (cle === 'prix') {
      return traductionsPrix[langue]?.titre ?? traductionsPrix.fr?.titre ?? 'Les vrais prix'
    }
    if (cle === 'prix_desc') {
      return traductionsPrix[langue]?.intro ?? traductionsPrix.fr?.intro ?? 'Découvrez les prix pratiqués localement.'
    }
    return traductionsAssist[langue]?.[cle]
      ?? traductions[langue]?.[cle]
      ?? traductionsAssist.fr?.[cle]
      ?? traductions.fr?.[cle]
      ?? cle
  }

  useEffect(() => {
    document.documentElement.lang = langue
    try { localStorage.setItem('jina-langue', langue) } catch { /* Stockage indisponible */ }
  }, [langue])

  function ouvrirCategorie(id) {
    setCategorieActive(id)
    if (['sejour', 'restaurants', 'securite', 'prix', 'immobilier', 'location', 'maison', 'change', 'annuaire', 'sport', 'carte', 'education', 'shopping', 'plages', 'activites', 'evenements'].includes(id)) {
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
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  function demanderJina(e) {
    e.preventDefault()
    if (question.trim()) setMessage(true)
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="nav-brand">
          <a href="#accueil" onClick={e => allerSection(e, 'accueil')}>
            <img src="/images/logo-jina.png" alt="JINA" />
          </a>
        </div>
        <nav className="nav-links">
          <a href="#accueil" onClick={e => allerSection(e, 'accueil')}>{t('accueil')}</a>
          <a href="#explorer" onClick={e => allerSection(e, 'explorer')}>{t('explorer')}</a>
          <a href="#carte" className="jina-map-nav" aria-current={categorieActive === 'carte' ? 'page' : undefined}
            onClick={e => { e.preventDefault(); ouvrirCategorie('carte') }}>
            {texteCarte(langue, 'nav')}
          </a>
          <a href="#assistant" onClick={e => allerSection(e, 'assistant')}>JINA AI</a>
        </nav>
        <div className="nav-right">
          <a href="#carte" className="jina-map-mobile" aria-label={texteCarte(langue, 'nav')}
            title={texteCarte(langue, 'nav')} aria-current={categorieActive === 'carte' ? 'page' : undefined}
            onClick={e => { e.preventDefault(); ouvrirCategorie('carte') }}>
            <MapIcon size={21} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <div className="ville"><MapPin size={17} strokeWidth={1.5} />{t('lieu')}</div>
          <ChoixLangue langue={langue} changerLangue={setLangue} t={t} />
        </div>
      </header>

      {categorieActive === 'sejour' ? (
        <Sejour retour={retourAccueil} langue={langue} ouvrirCategorie={ouvrirCategorie} />
      ) : categorieActive === 'restaurants' ? (
        <Restaurants retour={retourAccueil} t={t} />
      ) : categorieActive === 'securite' ? (
        <Assistance retour={retourAccueil} t={t} />
      ) : categorieActive === 'prix' ? (
        <Prix retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'immobilier' ? (
        <Immobilier retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'location' ? (
        <Location retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'maison' ? (
        <Maison retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'change' ? (
        <Change retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'annuaire' ? (
        <Annuaire retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'sport' ? (
        <Sport retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'shopping' ? (
        <Shopping retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'education' ? (
        <Education retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'plages' ? (
        <Plages retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'activites' ? (
        <Activites retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'evenements' ? (
        <Evenements retour={retourAccueil} langue={langue} />
      ) : categorieActive === 'carte' ? (
        <CarteJina retour={retourAccueil} langue={langue} />
      ) : (
        <main>
          <section className="hero" id="accueil">
            <div className="hero-content">
              <p className="slogan">TRAVEL · EXPLORE · LIVE</p>
              <h1>{t('hero')}<br /><em>{t('autrement')}</em></h1>
              <p className="hero-description">{t('hero_description')}</p>
              <form className="search" id="assistant" onSubmit={demanderJina}>
                <Sparkles size={24} strokeWidth={1.6} className="ai-icon" />
                <input type="text" value={question} onChange={e => setQuestion(e.target.value)}
                  placeholder={t('question')} aria-label={t('question')} required />
                <button type="submit" aria-label={t('envoyer')}><ArrowRight size={20} /></button>
              </form>
              <p className="ai-label">{t('assistant')}</p>
              {message && <p className="ai-label">{t('ia_bientot')}</p>}
            </div>
          </section>
          <section className="explore" id="explorer">
            <div className="section-heading">
              <p className="eyebrow">{t('explore_label')}</p>
              <h2>{t('explore_titre')}</h2>
              <p className="subtitle">{t('explore_description')}</p>
            </div>
            <div className="categories">
              {categories.map(({ id, Icon }) => (
                <button type="button" key={id}
                  className={categorieActive === id ? 'category active' : 'category'}
                  onClick={() => ouvrirCategorie(id)} aria-pressed={categorieActive === id}>
                  <div className="category-icon"><Icon size={26} strokeWidth={1.5} /></div>
                  <ArrowUpRight className="arrow category-arrow" size={19} strokeWidth={1.5} />
                  <h3>{t(id)}</h3><p>{t(id + '_desc')}</p>
                </button>
              ))}
            </div>
            {categorieActive && (
              <div className="selection">
                <Compass size={26} strokeWidth={1.5} />
                <div><h3>{t(categorieActive)}</h3><p>{t('en_cours')}</p></div>
                <button type="button" onClick={() => setCategorieActive(null)}>{t('fermer')}</button>
              </div>
            )}
          </section>
          <ALaUne langue={langue} ouvrirCategorie={ouvrirCategorie} />
          <section className="about">
            <Sparkles size={30} strokeWidth={1.5} className="ai-icon" />
            <p className="eyebrow">{t('bienvenue')}</p>
            <h2>{t('voyage')}</h2><p>{t('about')}</p><span>Feels like home.</span>
          </section>
        </main>
      )}
      <footer className="footer">
        <img src="/images/logo-jina.png" alt="JINA" className="footer-logo" />
        <p>Travel · Explore · Live</p>
        <small>© {new Date().getFullYear()} JINA — {t('droits')}</small>
        <details className="credits">
          <summary>{t('credits')}</summary>
          <p><a href="https://commons.wikimedia.org/wiki/File:Panorama_Medina_Tanger_Marokko.jpg">Tanger — Herbert wie</a></p>
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">Creative Commons BY-SA 4.0</a>
          <p>{t('recadrees')}</p>
        </details>
      </footer>
    </div>
  )
}

export default App
