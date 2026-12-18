import { useState, useEffect } from 'react'
import { House, CalendarDays, MapPin, Pencil, ShieldCheck, Wrench, PaintRoller, Sofa, KeyRound, Receipt, FolderOpen, ArrowUpRight, Copy, Trash2, Check } from 'lucide-react'
import langues from '../data/home-langues.json'
import './Home.css'

const groupes = [
  { id: 'prepare', Icon: CalendarDays },
  { id: 'inspect', Icon: ShieldCheck },
  { id: 'repair', Icon: Wrench },
  { id: 'renovate', Icon: PaintRoller },
  { id: 'furnish', Icon: Sofa },
  { id: 'rent', Icon: KeyRound },
  { id: 'bills', Icon: Receipt },
  { id: 'documents', Icon: FolderOpen }
]
const vide = { nom: '', quartier: '', type: 'apartment', arrivee: '' }

function lire(cle, defaut) {
  try { return JSON.parse(localStorage.getItem(cle)) ?? defaut }
  catch { return defaut }
}
function sauvegarder(cle, valeur) {
  try { localStorage.setItem(cle, JSON.stringify(valeur)) }
  catch { /* Stockage local indisponible */ }
}
function aujourdHui() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function Home({ langue = 'fr', voirConciergeries }) {
  const t = langues[langue] ?? langues.fr
  const [logement, setLogement] = useState(() => ({ ...vide, ...lire('jina-home-logement', vide) }))
  const [formulaire, setFormulaire] = useState(logement)
  const [modifier, setModifier] = useState(!logement.nom)
  const [groupe, setGroupe] = useState(0)
  const [choix, setChoix] = useState([])
  const [date, setDate] = useState(logement.arrivee >= aujourdHui() ? logement.arrivee : '')
  const [notes, setNotes] = useState('')
  const [demandes, setDemandes] = useState(() => {
    const data = lire('jina-home-demandes', [])
    return Array.isArray(data) ? data : []
  })
  const [active, setActive] = useState(null)
  const [message, setMessage] = useState('')
  const [copie, setCopie] = useState('')

  useEffect(() => sauvegarder('jina-home-logement', logement), [logement])
  useEffect(() => sauvegarder('jina-home-demandes', demandes), [demandes])

  function enregistrer(e) {
    e.preventDefault()
    if (!formulaire.nom.trim()) return
    const nouveau = { ...formulaire, nom: formulaire.nom.trim(), quartier: formulaire.quartier.trim() }
    setLogement(nouveau)
    setModifier(false)
    if (!date) setDate(nouveau.arrivee)
    setMessage('')
  }
  function effacerLogement() {
    setLogement(vide)
    setFormulaire(vide)
    setModifier(true)
    setDate('')
    setChoix([])
    setNotes('')
    setActive(null)
    setMessage('')
  }
  function basculer(id) {
    setChoix(ancien => ancien.includes(id) ? ancien.filter(x => x !== id) : [...ancien, id])
    setMessage('')
  }
  function creerDemande(e) {
    e.preventDefault()
    if (!logement.nom || !choix.length) { setMessage('missing'); return }
    if (date && date < aujourdHui()) { setMessage('dateerror'); return }
    const demande = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      cree: new Date().toISOString(),
      logement: { nom: logement.nom, quartier: logement.quartier, type: logement.type },
      choix: [...choix], date, notes: notes.trim()
    }
    setDemandes(ancien => [demande, ...ancien])
    setActive(demande)
    setMessage('')
    setCopie('')
  }
  function texteDemande(d) {
    const services = d.choix.map(id => {
      const [i, j] = id.split('-').map(Number)
      return t.servicesList[i]?.[j] ?? ''
    }).filter(Boolean)
    return [t.requesttitle, '', `${t.home} : ${d.logement.nom} (${t[d.logement.type] ?? d.logement.type})`, `${t.area} : ${d.logement.quartier || '—'}, Tanger`, `${t.date} : ${d.date || '—'}`, '', `${t.choose} :`, ...services.map(s => `• ${s}`), ...(d.notes ? ['', `${t.notes} : ${d.notes}`] : [])].join('\n')
  }
  async function copier() {
    try { await navigator.clipboard.writeText(texteDemande(active)); setCopie('copied') }
    catch { setCopie('copyfail') }
  }
  function supprimer(id) {
    setDemandes(ancien => ancien.filter(d => d.id !== id))
    if (active?.id === id) { setActive(null); setCopie('') }
  }

  return (
    <section className="jh-page">
      <section className="jh-home">
        <div className="jh-home-icon"><House size={36} strokeWidth={1.4}/></div>
        <div className="jh-home-main">
          <p className="jh-label">JINA HOME</p>
          <h2>{logement.nom || t.home}</h2>
          {!modifier && <div className="jh-facts">
            <span><MapPin size={16}/> {logement.quartier ? `${logement.quartier}, ` : ''}Tanger</span>
            <span>{t[logement.type]}</span>
            {logement.arrivee && <span><CalendarDays size={16}/> {t.arrival} : {logement.arrivee}</span>}
          </div>}
        </div>
        {!modifier && <button className="jh-outline" onClick={() => { setFormulaire(logement); setModifier(true) }} type="button"><Pencil size={16}/>{t.edit}</button>}
        {modifier && <form className="jh-profile-form" onSubmit={enregistrer}>
          <label>{t.name}<input required maxLength={70} value={formulaire.nom} onChange={e => setFormulaire({ ...formulaire, nom: e.target.value })}/></label>
          <label>{t.area} ({t.optional})<input maxLength={70} value={formulaire.quartier} onChange={e => setFormulaire({ ...formulaire, quartier: e.target.value })}/></label>
          <label>{t.type}<select value={formulaire.type} onChange={e => setFormulaire({ ...formulaire, type: e.target.value })}>{['apartment', 'villa', 'house'].map(k => <option key={k} value={k}>{t[k]}</option>)}</select></label>
          <label>{t.arrival} ({t.optional})<input type="date" min={aujourdHui()} value={formulaire.arrivee} onChange={e => setFormulaire({ ...formulaire, arrivee: e.target.value })}/></label>
          <div className="jh-buttons"><button type="submit" className="jh-primary"><Check size={17}/>{t.save}</button>{logement.nom && <button type="button" className="jh-outline" onClick={() => setModifier(false)}>{t.cancel}</button>}</div>
        </form>}
        <p className="jh-muted jh-privacy">{t.local}</p>
        {logement.nom && <button className="jh-text" type="button" onClick={effacerLogement}><Trash2 size={14}/>{t.clear}</button>}
      </section>
      <header className="jh-heading"><h2>{t.services}</h2><p>{t.serviceintro}</p></header>
      <div className="jh-grid">
        {groupes.map(({ id, Icon }, i) => <button key={id} type="button" className={`jh-service ${groupe === i ? 'selected' : ''}`} aria-pressed={groupe === i} onClick={() => setGroupe(i)}><span className="jh-icon"><Icon size={25} strokeWidth={1.5}/></span><strong>{t[id]}</strong><ArrowUpRight size={17} className="jh-arrow"/></button>)}
      </div>
      <div className="jh-layout">
        <form className="jh-panel" onSubmit={creerDemande}>
          <p className="jh-label">{t[groupes[groupe].id]}</p>
          <h3>{t.choose}</h3>
          <div className="jh-checks">{t.servicesList[groupe].map((s, j) => <label key={`${groupe}-${j}`}><input type="checkbox" checked={choix.includes(`${groupe}-${j}`)} onChange={() => basculer(`${groupe}-${j}`)}/><span>{s}</span></label>)}</div>
          <p className="jh-muted">{choix.length} · {t.selected}</p>
          <label>{t.date} ({t.optional})<input type="date" min={aujourdHui()} value={date} onChange={e => setDate(e.target.value)}/></label>
          <label>{t.notes}<textarea rows={3} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)}/></label>
          <button type="submit" className="jh-primary">{t.create}<ArrowUpRight size={18}/></button>
          {message && <p role="alert" className="jh-error">{t[message]}</p>}
        </form>
        <section className="jh-panel jh-summary">
          <h3>{t.request}</h3>
          {active ? <><p className="jh-muted">{t.draft}</p><textarea className="jh-preview" readOnly value={texteDemande(active)} rows={13}/><button type="button" className="jh-primary" onClick={copier}><Copy size={17}/>{t.copy}</button>{copie && <p role="status" className="jh-muted">{t[copie]}</p>}</> : <p className="jh-muted">{t.serviceintro}</p>}
          <p className="jh-muted">{t.notice}</p>
          <div className="jh-partner"><strong>{t.partners}</strong><button type="button" className="jh-outline" onClick={voirConciergeries}>{t.partnerbutton}<ArrowUpRight size={17}/></button></div>
        </section>
      </div>
      <section className="jh-panel jh-history">
        <h3>{t.history}</h3>
        {!demandes.length && <p className="jh-muted">{t.empty}</p>}
        {demandes.map(d => <div className="jh-history-row" key={d.id}><button className="jh-history-open" type="button" onClick={() => { setActive(d); setCopie('') }}><strong>{d.logement.nom}</strong><span>{new Date(d.cree).toLocaleDateString(langue)} · {d.choix.length} {t.selected} · {t.draft}</span></button><button type="button" className="jh-text" onClick={() => supprimer(d.id)}><Trash2 size={16}/>{t.delete}</button></div>)}
      </section>
    </section>
  )
}
