import { useState } from 'react'
import {
  ArrowLeft, ArrowUpRight, Wallet, Info, CarFront, Utensils,
  KeyRound, Scissors, Droplets, Ticket, ChevronDown, CheckCircle2,
  AlertCircle, MapPin
} from 'lucide-react'
import tarifs from '../data/prix.json'
import textes from '../data/prix-langues.json'
import './Prix.css'
import './PrixRetour.css'

const icones = {
  taxi: CarFront, restaurant: Utensils, location: KeyRound,
  coiffure: Scissors, hammam: Droplets, activites: Ticket
}

const questions = {
  fr: 'Est-ce que ce prix est raisonnable ?',
  en: 'Is this a reasonable price?',
  es: '¿Es razonable este precio?',
  nl: 'Is deze prijs redelijk?',
  de: 'Ist dieser Preis angemessen?'
}

export default function Prix({ retour, langue = 'fr' }) {
  const t = cle => textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
  const categories = [...new Set(tarifs.map(p => p.categorie))]
  const [categorie, setCategorie] = useState(categories[0])
  const [id, setId] = useState(tarifs[0].id)
  const [montant, setMontant] = useState('')
  const choix = tarifs.filter(p => p.categorie === categorie)
  const prix = choix.find(p => p.id === id) || choix[0]
  const n = Number(montant)
  const valide = montant.trim() !== '' && Number.isFinite(n) && n >= 0
  const statut = !valide ? null : n > prix.max ? 'haut' : n < prix.min ? 'bas' : 'normal'
  const plafond = Math.max(prix.max * 1.6, valide ? n * 1.12 : 0, 1)
  const position = valeur => `${valeur / plafond * 100}%`
  const reference = prix.min === prix.max ? prix.min : `${prix.min} – ${prix.max}`

  function changerCategorie(c) {
    setCategorie(c)
    setId(tarifs.find(p => p.categorie === c).id)
    setMontant('')
  }

  return (
    <main className="prix-page">
      <section className="prix-header">
        <div className="prix-header-contenu">
          <button type="button" className="prix-retour" onClick={retour}>
            <ArrowLeft size={18}/>{t('retour')}
          </button>
          <p className="prix-eyebrow">JINA PRIX · TANGER</p>
          <h1>{questions[langue] || questions.fr}</h1>
          <p>{t('intro')}</p>
        </div>
        <div className="prix-header-icone" aria-hidden="true"><Wallet size={76} strokeWidth={1}/></div>
      </section>

      <section className="prix-categories" aria-label={t('categorie')}>
        {categories.map(c => {
          const Icon = icones[c] || Wallet
          return (
            <button type="button" key={c} className={`prix-categorie ${categorie === c ? 'actif' : ''}`}
              aria-pressed={categorie === c} onClick={() => changerCategorie(c)}>
              <Icon size={25} strokeWidth={1.6}/><span>{t(c)}</span>
            </button>
          )
        })}
      </section>

      <div className="prix-grille">
        <section className="prix-comparateur">
          <div className="prix-titre-etape"><span>01</span><h2>{t('prestation')}</h2></div>
          <div className="prix-select">
            <select id="prix-prestation" aria-label={t('prestation')} value={prix.id}
              onChange={e => { setId(e.target.value); setMontant('') }}>
              {choix.map(p => <option key={p.id} value={p.id}>{p.nom[langue] || p.nom.fr}</option>)}
            </select>
            <ChevronDown size={18} aria-hidden="true"/>
          </div>
          <div className="prix-titre-etape prix-etape-montant"><span>02</span><label htmlFor="prix-montant">{t('montant')}</label></div>
          <div className="prix-saisie">
            <input id="prix-montant" type="number" min="0" step="0.01" inputMode="decimal"
              value={montant} onChange={e => setMontant(e.target.value)} placeholder="0"/>
            <span>DH</span>
          </div>
          <p className="prix-unite">{t(prix.unite)}</p>
          <div className="prix-local"><MapPin size={16}/> Tanger, Maroc</div>
        </section>

        <section className="prix-resultat" aria-live="polite">
          <div className="prix-resultat-haut"><p>{t('reference')}</p><Wallet size={23} strokeWidth={1.5}/></div>
          <div className="prix-chiffre">{reference} <span>DH</span></div>
          <p className="prix-type">{t(prix.type_reference)} · {t(prix.unite)}</p>
          <div className="prix-jauge" aria-hidden="true">
            <div className="prix-zone" style={{left: position(prix.min), width: `max(4px, ${position(prix.max - prix.min)})`}}/>
            {valide && <span className={`prix-point ${statut}`} style={{left: position(n)}}/>}
          </div>
          <div className="prix-bornes" aria-hidden="true"><span>0 DH</span><span>{Math.ceil(plafond)} DH</span></div>
          {statut && <div className={`prix-statut ${statut}`}>
            {statut === 'normal' ? <CheckCircle2 size={21}/> : <AlertCircle size={21}/>}
            <strong>{t(statut)}{statut === 'haut' && prix.max > 0 ? ` (+${Math.round((n - prix.max) / prix.max * 100)} %)` : ''}</strong>
          </div>}
          <p className="prix-conseil">{t('conseil')}</p>
          <details className="prix-details">
            <summary>{t('sources')} <ChevronDown size={16}/></summary>
            <p>{t('date')} : {prix.date_consultation}</p>
            <div className="prix-sources">{prix.sources.map(s => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.nom}<ArrowUpRight size={14}/></a>)}</div>
          </details>
        </section>
      </div>
      <p className="prix-note"><Info size={18}/><span>{t('avertissement')}</span></p>
    </main>
  )
}
