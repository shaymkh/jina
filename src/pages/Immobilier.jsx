import { useState } from 'react'
import { ArrowLeft, Building2, Layers, Users } from 'lucide-react'
import Programmes from './Programmes'
import Promoteurs, { textesPromoteurs } from './Promoteurs'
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

export default function Immobilier({ retour, langue = 'fr' }) {
  const t = cle => langues[langue]?.[cle] ?? langues.fr[cle] ?? cle
  const tr = textesPromoteurs(langue)
  const [onglet, setOnglet] = useState('promoteurs')
  const [actif, setActif] = useState(null)
  const [filtre, setFiltre] = useState(null)
  const [projet, setProjet] = useState(null)
  const [version, setVersion] = useState(0)

  function choisir(nom) {
    setActif(nom)
    setOnglet('promoteurs')
    window.scrollTo(0, 0)
  }
  function voirProgrammes(nom = null, p = null) {
    setFiltre(nom)
    setProjet(p)
    setVersion(v => v + 1)
    setOnglet('programmes')
    window.scrollTo(0, 0)
  }
  return (
    <main className="property-page">
      <section className="property-hero property-hero-retour">
        <div className="property-hero-content">
          <button className="property-back property-back-home" onClick={retour} type="button">
            <ArrowLeft size={18} aria-hidden="true" /> {retoursAccueil[langue] || retoursAccueil.fr}
          </button>
          <p>JINA PROPERTY · TANGER</p><h1>{t('projet_titre')}</h1><span>{t('projet_intro')}</span>
        </div>
        <Building2 className="property-hero-icon" size={86} strokeWidth={1} aria-hidden="true"/>
      </section>
      <div className="property-tabs">
        <button type="button" className={onglet === 'promoteurs' ? 'selected' : ''} aria-pressed={onglet === 'promoteurs'} onClick={() => choisir(null)}><Users size={20}/>{tr.onglet}</button>
        <button type="button" className={onglet === 'programmes' ? 'selected' : ''} aria-pressed={onglet === 'programmes'} onClick={() => voirProgrammes()}><Layers size={20}/>{t('programmes')}</button>
      </div>
      {onglet === 'promoteurs' ? <Promoteurs langue={langue} t={t} actif={actif} choisir={choisir} voirProgrammes={voirProgrammes} ouvrirProjet={p => voirProgrammes(p.promoteur, p.id)}/> :
        <>
          {filtre && <div className="dev-filter"><button type="button" onClick={() => choisir(filtre)}><ArrowLeft size={14}/> {filtre}</button><button type="button" onClick={() => voirProgrammes()}>{tr.tous_projets}</button></div>}
          <Programmes key={version} t={t} langue={langue} promoteur={filtre} projetInitial={projet} ouvrirPromoteur={choisir}/>
        </>}
    </main>
  )
}
