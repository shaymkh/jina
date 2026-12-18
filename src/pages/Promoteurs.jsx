import { useState } from 'react'
import { Building2, Search, ArrowRight, ArrowLeft, ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'
import promoteurs from '../data/promoteurs.json'
import programmes from '../data/programmes.json'
import textes from '../data/promoteurs-langues.json'
import './Promoteurs.css'

export const textesPromoteurs = langue => textes[langue] ?? textes.fr
const normaliser = valeur => valeur.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const projetsDe = nom => programmes.filter(p => p.promoteur === nom)

function Marque({ promoteur }) {
  return promoteur.logo ? <img src={promoteur.logo} alt={promoteur.nom} /> : <span>{promoteur.sigle}</span>
}

export default function Promoteurs({ langue, t, actif, choisir, ouvrirProjet, voirProgrammes }) {
  const [recherche, setRecherche] = useState('')
  const tr = textesPromoteurs(langue)
  const resultat = promoteurs.filter(p => normaliser(p.nom).includes(normaliser(recherche.trim())))
  const promoteur = promoteurs.find(p => p.nom === actif)
  const format = new Intl.NumberFormat(langue)
  if (promoteur) {
    const projets = projetsDe(promoteur.nom)
    return <section className="dev-directory">
      <button type="button" className="property-back" onClick={() => choisir(null)}><ArrowLeft size={18}/>{tr.retour}</button>
      <div className="dev-profile">
        <div className="dev-brand"><Marque promoteur={promoteur}/></div>
        <div className="dev-identity"><p className="dev-kicker">JINA PROPERTY</p><h2>{promoteur.nom}</h2><p className="property-location"><MapPin size={16}/>{tr.ville}</p><p>{projets.length} · {tr.projets}</p></div>
        <div className="dev-contact"><h3>{tr.contact}</h3>
          {promoteur.bureau && <p><MapPin size={17}/><span>{promoteur.bureau}</span></p>}
          {promoteur.telephone && <a href={`tel:${promoteur.telephone}`}><Phone size={17}/>{promoteur.telephone}</a>}
          {promoteur.email && <a href={`mailto:${promoteur.email}`}><Mail size={17}/>{promoteur.email}</a>}
          {promoteur.site && <a href={promoteur.site} target="_blank" rel="noopener noreferrer">{tr.site}<ArrowUpRight size={16}/></a>}
          <a href={promoteur.source} target="_blank" rel="noopener noreferrer">{tr.source}<ArrowUpRight size={16}/></a>
        </div>
      </div>
      <div className="dev-section-title"><h2>{tr.projets} ({projets.length})</h2>{projets.length > 0 && <button className="pd-tool" type="button" onClick={() => voirProgrammes(promoteur.nom)}>{tr.tous_projets}<ArrowRight size={16}/></button>}</div>
      {projets.length ? <div className="dev-projects">{projets.map(p => <button key={p.id} type="button" className="dev-project" onClick={() => ouvrirProjet(p)}>
        <div className="dev-project-cover">{p.image ? <img src={p.image} alt={p.nom}/> : <Building2 size={40} strokeWidth={1}/>}</div>
        <div className="dev-project-body"><strong>{p.nom}</strong><small>{p.quartier}</small><span>{p.prix_depart == null ? t('donnee_inconnue') : `${t('prix_depart')} ${format.format(p.prix_depart)} DH`}</span><span className="dev-link">{tr.voir_projet}<ArrowRight size={16}/></span></div>
      </button>)}</div> : <p className="dev-empty">{tr.aucun}</p>}
      {promoteur.autres_projets.length > 0 && <div className="dev-other"><h3>{tr.autres}</h3><div>{promoteur.autres_projets.map(n => <span key={n}>{n}</span>)}</div><p>{tr.autres_note}</p></div>}
      <p className="property-note">{tr.note}</p>
    </section>
  }
  return <section className="dev-directory">
    <h2>{tr.titre}</h2><p className="dev-intro">{tr.intro}</p>
    <label className="dev-search"><Search size={20}/><input aria-label={tr.recherche} placeholder={tr.recherche} value={recherche} onChange={e => setRecherche(e.target.value)}/></label>
    <p className="property-count">{resultat.length} / {promoteurs.length} · {tr.onglet}</p>
    <div className="dev-grid">{resultat.map(p => <button type="button" key={p.id} className="dev-card" onClick={() => choisir(p.nom)}>
      <div className="dev-card-brand"><Marque promoteur={p}/><ArrowUpRight size={20}/></div>
      <div className="dev-card-body"><h3>{p.nom}</h3><p className="property-location"><MapPin size={15}/>{tr.ville}</p><span className="dev-count">{projetsDe(p.nom).length} · {tr.projets}</span><span className="dev-link">{tr.fiche}<ArrowRight size={17}/></span></div>
    </button>)}</div>
    {!resultat.length && <p className="property-empty">{t('aucun')}</p>}
    <p className="property-note">{tr.note}</p>
  </section>
}
