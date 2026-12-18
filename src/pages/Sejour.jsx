import { useState, useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, CalendarDays, BookOpen, Wallet, Heart, ListChecks, Users, House, MapPin, Sparkles, Plus, Trash2, Printer, CarFront, Utensils, Waves } from 'lucide-react'
import textes from '../data/sejour-langues.json'
import './Sejour.css'
import Planificateur, { textePlan } from './Planificateur'

const CLE = 'jina-sejour-v1'
const initial = { nom: '', debut: '', fin: '', voyageurs: 1, groupe: 'seul', budget: '', devise: 'EUR', logement: '', transport: '', envies: '', faits: [], depenses: [], programme: [], favoris: [] }
const preparatifs = ['billets', 'voiture', 'maison', 'activites', 'documents', 'budget']
const groupes = ['seul', 'couple', 'famille', 'amis']
const transports = ['voiture', 'avion', 'ferry', 'train', 'autre']
const onglets = [['intelligentTrip', Sparkles], ['sejour', CalendarDays], ['carnet', BookOpen], ['monBudget', Wallet], ['favoris', Heart], ['preparatifs', ListChecks], ['hebergement', House]]
const raccourcis = [['restaurants', Utensils], ['location', CarFront], ['plages', Waves], ['carte', MapPin]]
const videActivite = { date: '', heure: '', nom: '' }

export function texteSejour(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

function charger() {
  try {
    const data = JSON.parse(localStorage.getItem(CLE) || 'null')
    if (!data || typeof data !== 'object') return { ...initial }
    const resultat = { ...initial, ...data }
    for (const cle of ['faits', 'depenses', 'programme', 'favoris']) {
      if (!Array.isArray(resultat[cle])) resultat[cle] = []
    }
    return resultat
  } catch { return { ...initial } }
}

export function nombreNuits(debut, fin) {
  if (!debut || !fin) return null
  const n = (Date.parse(fin) - Date.parse(debut)) / 86400000
  return Number.isInteger(n) && n >= 0 ? n : null
}

export default function Sejour({ retour, langue = 'fr', ouvrirCategorie }) {
  const [sejour, setSejour] = useState(charger)
  const [onglet, setOnglet] = useState('intelligentTrip')
  const [activite, setActivite] = useState(videActivite)
  const [depense, setDepense] = useState({ nom: '', montant: '' })
  const [favori, setFavori] = useState('')
  const [stockageOK, setStockageOK] = useState(true)
  const t = cle => cle === 'intelligentTrip' ? textePlan(langue, 'titre') : texteSejour(langue, cle)
  const locale = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', nl: 'nl-NL', de: 'de-DE' }[langue] || 'fr-FR'
  const nuits = nombreNuits(sejour.debut, sejour.fin)
  const datesInvalides = !!(sejour.debut && sejour.fin && nuits === null)
  const total = sejour.depenses.reduce((s, d) => s + (Number(d.montant) || 0), 0)
  const budget = Math.max(0, Number(sejour.budget) || 0)
  const progression = preparatifs.filter(p => sejour.faits.includes(p)).length
  const monnaie = valeur => new Intl.NumberFormat(locale, { style: 'currency', currency: sejour.devise === 'MAD' ? 'MAD' : 'EUR' }).format(valeur)
  const date = valeur => valeur ? new Date(valeur + 'T12:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  const programme = [...sejour.programme].sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure))
  const jours = [...new Set(programme.map(a => a.date))]

  useEffect(() => {
    try { localStorage.setItem(CLE, JSON.stringify(sejour)); setStockageOK(true) }
    catch { setStockageOK(false) }
  }, [sejour])

  function modifier(cle, valeur) { setSejour(s => ({ ...s, [cle]: valeur })) }
  function naviguer(id) { setOnglet(id); requestAnimationFrame(() => document.getElementById('sejour-contenu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })) }
  function cocher(cle) { setSejour(s => ({ ...s, faits: s.faits.includes(cle) ? s.faits.filter(x => x !== cle) : [...s.faits, cle] })) }
  function ajouter(cle, valeur) { setSejour(s => ({ ...s, [cle]: [...s[cle], { ...valeur, id: crypto.randomUUID?.() || String(Date.now()) }] })) }
  function supprimer(cle, id) { setSejour(s => ({ ...s, [cle]: s[cle].filter(x => x.id !== id) })) }
  function ajouterActivite(e) {
    e.preventDefault()
    if (!activite.nom.trim() || !activite.date || !activite.heure || datesInvalides) return
    if ((sejour.debut && activite.date < sejour.debut) || (sejour.fin && activite.date > sejour.fin)) return
    ajouter('programme', { ...activite, nom: activite.nom.trim() }); setActivite(videActivite)
  }
  function ajouterDepense(e) {
    e.preventDefault()
    const montant = Number(depense.montant)
    if (!depense.nom.trim() || !Number.isFinite(montant) || montant <= 0) return
    ajouter('depenses', { nom: depense.nom.trim(), montant }); setDepense({ nom: '', montant: '' })
  }
  function ajouterFavori(e) { e.preventDefault(); if (!favori.trim()) return; ajouter('favoris', { nom: favori.trim() }); setFavori('') }

  return (
    <main className="sejour-page">
      <section className="sejour-hero">
        <button type="button" className="sejour-retour" onClick={retour}><ArrowLeft size={18} /> {t('retour')}</button>
        <p className="sejour-eyebrow">JINA TRIP · TANGER</p>
        <h1>{t('accroche')}</h1><p>{t('intro')}</p>
      </section>
      {onglet !== 'intelligentTrip' && <section className="sejour-overview">
        <div><p className="sejour-eyebrow">{t('prochain')}</p><h2>{sejour.nom.trim() || t('titre')}</h2><p>{sejour.debut && sejour.fin && !datesInvalides ? `${date(sejour.debut)} – ${date(sejour.fin)} · ${nuits} ${t('nuits')}` : t('datesACompleter')}</p><p><Users size={16} /> {sejour.voyageurs} · {t(sejour.groupe)}</p></div>
        <div className="sejour-stats">
          <div><span>{t('budgetPrevu')}</span><strong>{monnaie(budget)}</strong></div>
          <div><span>{t('favoris')}</span><strong>{sejour.favoris.length}</strong></div>
          <div><span>{t('activites')}</span><strong>{sejour.programme.length}</strong></div>
        </div>
      </section>}
      <p className="sejour-save">{t(stockageOK ? 'local' : 'erreurStockage')}</p>
      <nav className="sejour-tabs" aria-label={t('titre')}>
        {onglets.map(([id, Icon]) => <button key={id} type="button" className={onglet === id ? 'active' : ''} aria-pressed={onglet === id} onClick={() => naviguer(id)}><Icon size={20} strokeWidth={1.6} />{t(id)}</button>)}
      </nav>
      <section className="sejour-panel" id="sejour-contenu">
        <h2>{t(onglet)}</h2>
        {onglet === 'intelligentTrip' && <Planificateur langue={langue} ouvrirCategorie={ouvrirCategorie} />}
        {onglet === 'sejour' && <>
          <div className="sejour-fields">
            <label>{t('nom')}<input value={sejour.nom} onChange={e => modifier('nom', e.target.value)} placeholder={t('exempleNom')} /></label>
            <label>{t('voyageurs')}<input type="number" min="1" max="100" value={sejour.voyageurs} onChange={e => modifier('voyageurs', Math.max(1, Math.min(100, Number(e.target.value) || 1)))} /></label>
            <label>{t('debut')}<input type="date" value={sejour.debut} onChange={e => modifier('debut', e.target.value)} /></label>
            <label>{t('fin')}<input type="date" min={sejour.debut || undefined} value={sejour.fin} onChange={e => modifier('fin', e.target.value)} /></label>
            <label>{t('avec')}<select value={sejour.groupe} onChange={e => modifier('groupe', e.target.value)}>{groupes.map(g => <option key={g} value={g}>{t(g)}</option>)}</select></label>
            <label>{t('transport')}<select value={sejour.transport} onChange={e => modifier('transport', e.target.value)}><option value="">{t('choisir')}</option>{transports.map(g => <option key={g} value={g}>{t('transport_' + g)}</option>)}</select></label>
            <label className="sejour-wide">{t('envies')}<textarea rows="3" value={sejour.envies} onChange={e => modifier('envies', e.target.value)} placeholder={t('exempleEnvies')} /></label>
          </div>
          {datesInvalides && <p role="alert" className="sejour-error">{t('datesErreur')}</p>}
          <button type="button" className="sejour-action" style={{marginTop: 18}} onClick={()=>naviguer('intelligentTrip')}><Sparkles size={20}/>{t('intelligentTrip')}</button>
        </>}
        {onglet === 'preparatifs' && <>
          <div className="sejour-progress" role="progressbar" aria-label={t('preparatifs')} aria-valuenow={progression} aria-valuemax={preparatifs.length} aria-valuemin={0}><span style={{ width: `${progression / preparatifs.length * 100}%` }} /></div>
          <p>{progression}/{preparatifs.length} {t('termines')}</p>
          <div className="sejour-list">{preparatifs.map(p => <label key={p} className="sejour-check"><input type="checkbox" checked={sejour.faits.includes(p)} onChange={() => cocher(p)} /><span>{t('prep_' + p)}</span></label>)}</div>
        </>}
        {onglet === 'monBudget' && <>
          <div className="sejour-fields"><label>{t('budgetPrevu')}<input type="number" min="0" step="0.01" value={sejour.budget} onChange={e => modifier('budget', e.target.value)} /></label><label>{t('devise')}<select value={sejour.devise} disabled={sejour.depenses.length > 0} onChange={e => modifier('devise', e.target.value)}><option>EUR</option><option>MAD</option></select></label></div>
          <p className="sejour-save">{t('deviseNote')}</p>
          <div className="sejour-stats sejour-budget-stats"><div><span>{t('budgetPrevu')}</span><strong>{monnaie(budget)}</strong></div><div><span>{t('depense')}</span><strong>{monnaie(total)}</strong></div><div><span>{t('restant')}</span><strong className={budget < total ? 'sejour-error' : ''}>{monnaie(budget - total)}</strong></div></div>
          <form className="sejour-add" onSubmit={ajouterDepense}><label>{t('libelle')}<input required value={depense.nom} onChange={e => setDepense(d => ({ ...d, nom: e.target.value }))} /></label><label>{t('montant')}<input required type="number" min="0.01" step="0.01" value={depense.montant} onChange={e => setDepense(d => ({ ...d, montant: e.target.value }))} /></label><button className="sejour-action" type="submit"><Plus size={18} />{t('ajouter')}</button></form>
          <div className="sejour-list">{sejour.depenses.map(d => <div className="sejour-item" key={d.id}><span>{d.nom}</span><strong>{monnaie(d.montant)}</strong><button className="sejour-delete" type="button" aria-label={t('supprimer') + ' ' + d.nom} onClick={() => supprimer('depenses', d.id)}><Trash2 size={18} /></button></div>)}</div>
        </>}
        {onglet === 'carnet' && <>
          <p>{t('carnetNote')}</p>
          <form className="sejour-add" onSubmit={ajouterActivite}><label>{t('jour')}<input required type="date" min={sejour.debut || undefined} max={sejour.fin || undefined} value={activite.date} onChange={e => setActivite(a => ({ ...a, date: e.target.value }))} /></label><label>{t('heure')}<input required type="time" value={activite.heure} onChange={e => setActivite(a => ({ ...a, heure: e.target.value }))} /></label><label>{t('activite')}<input required value={activite.nom} onChange={e => setActivite(a => ({ ...a, nom: e.target.value }))} /></label><button className="sejour-action" type="submit" disabled={datesInvalides}><Plus size={18} />{t('ajouter')}</button></form>
          {datesInvalides && <p role="alert" className="sejour-error">{t('datesErreur')}</p>}
          {!programme.length && <p className="sejour-empty">{t('carnetVide')}</p>}
          {jours.map(j => <div className="sejour-day" key={j}><h3>{date(j)}</h3>{programme.filter(a => a.date === j).map(a => <div className="sejour-item" key={a.id}><strong>{a.heure}</strong><span>{a.nom}</span><button className="sejour-delete" type="button" aria-label={t('supprimer') + ' ' + a.nom} onClick={() => supprimer('programme', a.id)}><Trash2 size={18} /></button></div>)}</div>)}
          <button type="button" className="sejour-action sejour-print" disabled={!programme.length} onClick={() => window.print()}><Printer size={18} />{t('imprimer')}</button>
          <p className="sejour-save sejour-print">{t('imprimerNote')}</p>
        </>}
        {onglet === 'favoris' && <>
          <p>{t('favorisNote')}</p><form className="sejour-add" onSubmit={ajouterFavori}><label>{t('adresse')}<input required value={favori} onChange={e => setFavori(e.target.value)} /></label><button type="submit" className="sejour-action"><Plus size={18} />{t('ajouter')}</button></form>
          <div className="sejour-list">{sejour.favoris.map(f => <div className="sejour-item" key={f.id}><Heart size={17} /><span>{f.nom}</span><button className="sejour-delete" type="button" aria-label={t('supprimer') + ' ' + f.nom} onClick={() => supprimer('favoris', f.id)}><Trash2 size={18} /></button></div>)}</div>
        </>}
        {onglet === 'hebergement' && <><label className="sejour-logement">{t('logement')}<textarea rows="4" value={sejour.logement} onChange={e => modifier('logement', e.target.value)} placeholder={t('logementExemple')} /></label><p>{t('logementNote')}</p><div className="sejour-links"><a href="https://www.airbnb.com/" target="_blank" rel="noopener noreferrer">Airbnb <ArrowUpRight size={16} /></a><a href="https://www.booking.com/" target="_blank" rel="noopener noreferrer">Booking.com <ArrowUpRight size={16} /></a></div></>}
      </section>
      <section className="sejour-shortcuts"><h2>{t('explorer')}</h2><div>{raccourcis.map(([id, Icon]) => <button key={id} type="button" onClick={() => ouvrirCategorie(id)}><Icon size={22} strokeWidth={1.6} /><span>{t(id)}</span><ArrowUpRight size={16} /></button>)}</div></section>
    </main>
  )
}
