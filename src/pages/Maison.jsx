import { useState } from 'react'
import { ArrowLeft, House, KeyRound } from 'lucide-react'
import Home from './Home'
import Conciergeries from './Conciergeries'
import textesHome from '../data/home-langues.json'
import langues from '../data/property-langues.json'
import './Immobilier.css'
import './RetourAccueil.css'

const retoursAccueil = {
  fr: 'Retour à l’accueil',
  en: 'Back to home',
  nl: 'Terug naar de startpagina',
  es: 'Volver al inicio',
  de: 'Zurück zur Startseite'
}

export default function Maison({ retour, langue = 'fr' }) {
  const [onglet, setOnglet] = useState('home')
  const home = textesHome[langue] ?? textesHome.fr
  const t = cle => langues[langue]?.[cle] ?? langues.fr[cle] ?? cle
  return (
    <main className="property-page">
      <section className="property-hero property-hero-retour">
        <div className="property-hero-content">
          <button className="property-back property-back-home" onClick={retour} type="button">
            <ArrowLeft size={18} aria-hidden="true" /> {retoursAccueil[langue] || retoursAccueil.fr}
          </button>
          <p>JINA HOME · TANGER</p>
          <h1>{onglet === 'home' ? home.title : t('titre')}</h1>
          <span>{onglet === 'home' ? home.intro : t('intro')}</span>
        </div>
        {onglet === 'home' ? <House className="property-hero-icon" size={86} strokeWidth={1} aria-hidden="true" /> : <KeyRound className="property-hero-icon" size={86} strokeWidth={1} aria-hidden="true" />}
      </section>
      <div className="property-tabs" aria-label="JINA Home">
        <button type="button" className={onglet === 'home' ? 'selected' : ''} aria-pressed={onglet === 'home'} onClick={() => setOnglet('home')}>
          <House size={21} strokeWidth={1.5} />{home.tab}
        </button>
        <button type="button" className={onglet === 'conciergeries' ? 'selected' : ''} aria-pressed={onglet === 'conciergeries'} onClick={() => setOnglet('conciergeries')}>
          <KeyRound size={21} strokeWidth={1.5} />{t('conciergeries')}
        </button>
      </div>
      {onglet === 'home' ? (
        <Home langue={langue} voirConciergeries={() => { setOnglet('conciergeries'); window.scrollTo(0, 0) }} />
      ) : <Conciergeries langue={langue} />}
    </main>
  )
}
