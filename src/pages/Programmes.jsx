import { useState, useEffect } from 'react'
import { Building2, House, MapPin, Search, ArrowUpRight, Phone, CalendarDays, Ruler, Heart, ArrowLeft, Scale, ArrowRight, Map as MapIcon, List } from 'lucide-react'
import programmes from '../data/programmes.json'
import CarteProgrammes, { textesCarte } from './CarteProgrammes'
import { textesPromoteurs } from './Promoteurs'

const quartiers = [...new Set(programmes.map(p => p.quartier))].sort()

export default function Programmes({ t, langue, promoteur = null, projetInitial = null, ouvrirPromoteur }) {
  const [recherche, setRecherche] = useState('')
  const [quartier, setQuartier] = useState('tous')
  const [type, setType] = useState('tous')
  const [budget, setBudget] = useState('')
  const [detail, setDetail] = useState(() => programmes.find(p => p.id === projetInitial) ?? null)
  const [favoris, setFavoris] = useState(() => {
    try {
      const valeur = JSON.parse(localStorage.getItem('jina-property-favoris') || '[]')
      return Array.isArray(valeur) ? valeur.filter(id => programmes.some(p => p.id === id)) : []
    } catch { return [] }
  })
  const [voirFavoris, setVoirFavoris] = useState(false)
  const [comparaison, setComparaison] = useState([])
  const [tri, setTri] = useState('defaut')
  const [vue, setVue] = useState('liste')
  const carteTexte = textesCarte(langue)
  useEffect(() => {
    try { localStorage.setItem('jina-property-favoris', JSON.stringify(favoris)) } catch { /* stockage indisponible */ }
  }, [favoris])
  function basculerFavori(id) {
    setFavoris(anciens => anciens.includes(id) ? anciens.filter(x => x !== id) : [...anciens, id])
  }
  function basculerComparaison(id) {
    setComparaison(anciens => anciens.includes(id) ? anciens.filter(x => x !== id) : anciens.length < 3 ? [...anciens, id] : anciens)
  }
  function ouvrirDetail(p) {
    setDetail(p)
    window.scrollTo(0, 0)
  }
  const format = new Intl.NumberFormat(langue)
  const normaliser = valeur => valeur.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const resultats = programmes.filter(p => {
    const texte = normaliser(`${p.nom} ${p.promoteur} ${p.quartier}`)
    return (!promoteur || p.promoteur === promoteur) && texte.includes(normaliser(recherche.trim())) &&
      (quartier === 'tous' || p.quartier === quartier) &&
      (type === 'tous' || p.type === type) &&
      (!budget || (p.prix_depart !== null && p.prix_depart <= Number(budget))) &&
      (!voirFavoris || favoris.includes(p.id))
  })
  if (tri === 'prix_croissant') resultats.sort((a,b) => (a.prix_depart ?? Infinity) - (b.prix_depart ?? Infinity))
  if (tri === 'nom') resultats.sort((a,b) => a.nom.localeCompare(b.nom, langue))
  const selection = comparaison.map(id => programmes.find(p => p.id === id)).filter(Boolean)
  const prix = p => p.prix_depart == null ? t('donnee_inconnue') : `${format.format(p.prix_depart)} DH`
  const surface = p => p.surface_min == null ? t('donnee_inconnue') : p.surface_max == null || p.surface_min === p.surface_max ? `${p.surface_min} m²` : `${p.surface_min}–${p.surface_max} m²`
  function dateLivraison(p) {
    if (!p.livraison) return t('donnee_inconnue')
    if (p.livraison.length === 4) return p.livraison
    return new Intl.DateTimeFormat(langue, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(p.livraison + '-01T00:00:00Z'))
  }
  if (detail) {
    const p = detail
    return (
      <section className="property-list property-detail">
        <button type="button" className="property-back" onClick={() => { setDetail(null); window.scrollTo(0, 0) }}><ArrowLeft size={18}/>{t('retour_programmes')}</button>
        <div className="pd-layout">
          <div className="pd-main">
            <div className="programme-cover pd-cover">
              {p.image ? <img src={p.image} alt={p.nom}/> : <div className="programme-art"><Building2 size={92} strokeWidth={0.8}/><span>{t('photo_indisponible')}</span></div>}
              <span className="programme-type">{t(p.type)}</span>
              <button type="button" className="pd-heart" aria-label={`${t(favoris.includes(p.id) ? 'retirer_favori' : 'ajouter_favori')} ${p.nom}`} aria-pressed={favoris.includes(p.id)} onClick={() => basculerFavori(p.id)}><Heart size={21} fill={favoris.includes(p.id) ? 'currentColor' : 'none'}/></button>
            </div>
            <div className="pd-body">
              {ouvrirPromoteur ? <button type="button" className="dev-promoteur-link" title={textesPromoteurs(langue).promoteur} onClick={() => ouvrirPromoteur(p.promoteur)}>{p.promoteur}<ArrowUpRight size={12}/></button> : <p className="programme-promoteur">{p.promoteur}</p>}
              <h2>{p.nom}</h2>
              <p className="property-location"><MapPin size={16}/>{p.quartier}</p>
              <div className="pd-facts">
                <div><small>{t('surface')}</small><strong>{surface(p)}</strong></div>
                <div><small>{t('livraison')}</small><strong>{dateLivraison(p)}</strong></div>
                <div><small>{t('type_bien')}</small><strong>{t(p.type)}</strong></div>
                <div><small>{t('statut_label')}</small><strong>{t(p.statut || 'statut_inconnu')}</strong></div>
              </div>
              <h3>{t('avant_achat')}</h3>
              <ul className="pd-checks">{['check_foncier','check_autorisations','check_contrat','check_prix'].map(c => <li key={c}>{t(c)}</li>)}</ul>
              <p className="property-note">{t('projet_note')}</p>
            </div>
          </div>
          <aside className="pd-contact">
            <small>{t('prix_depart')}</small><h2>{prix(p)}</h2>
            <p>{t('bureau')}</p><strong>{p.promoteur}</strong><p>{p.bureau}</p>
            <div className="property-actions"><a href={p.site} target="_blank" rel="noopener noreferrer">{t('fiche')} <ArrowUpRight size={16}/></a></div>
            <div className="property-actions">{p.telephone && <a className="property-call" href={`tel:${p.telephone}`}><Phone size={16}/>{p.telephone}</a>}</div>
            <a className="pd-map" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.bureau)}`} target="_blank" rel="noopener noreferrer">{t('itineraire')} <ArrowUpRight size={14}/></a>
            <button type="button" className="pd-tool" aria-pressed={favoris.includes(p.id)} onClick={() => basculerFavori(p.id)}><Heart size={18} fill={favoris.includes(p.id) ? 'currentColor' : 'none'}/>{t(favoris.includes(p.id) ? 'retirer_favori' : 'ajouter_favori')}</button>
            <p className="programme-source">{t('source_date')} {new Intl.DateTimeFormat(langue,{timeZone:'UTC'}).format(new Date(p.date_consultation+'T00:00:00Z'))}</p>
          </aside>
        </div>
      </section>
    )
  }
  return (
    <section className="property-list">
      <h2>{t('programmes')}</h2>
      <div className="jina-view-switch">
        <button type="button" aria-pressed={vue === 'liste'} onClick={() => setVue('liste')}><List size={18}/>{carteTexte.liste}</button>
        <button type="button" aria-pressed={vue === 'carte'} onClick={() => setVue('carte')}><MapIcon size={18}/>{carteTexte.carte}</button>
      </div>
      <div className="programme-search">
        <label className="programme-search-field"><span>{t('recherche')}</span><div><Search size={20} strokeWidth={1.5}/><input value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t('recherche')} /></div></label>
        <label><span>{t('quartier')}</span><select value={quartier} onChange={e => setQuartier(e.target.value)}><option value="tous">{t('tous')}</option>{quartiers.map(q => <option key={q}>{q}</option>)}</select></label>
        <label><span>{t('type_bien')}</span><select value={type} onChange={e => setType(e.target.value)}><option value="tous">{t('tous')}</option><option value="appartement">{t('appartement')}</option><option value="villa">{t('villa')}</option></select></label>
        <label><span>{t('budget')}</span><select value={budget} onChange={e => setBudget(e.target.value)}><option value="">{t('sans_budget')}</option>{[1000000,1500000,2000000,3000000,5000000].map(b => <option key={b} value={b}>{format.format(b)} DH</option>)}</select></label>
      </div>
      <div className="pd-toolbar">
        <button type="button" className="pd-tool" aria-pressed={voirFavoris} onClick={() => setVoirFavoris(!voirFavoris)}><Heart size={17} fill={voirFavoris?'currentColor':'none'}/>{t('favoris')} ({favoris.length})</button>
        <label>{t('tri')} <select value={tri} onChange={e => setTri(e.target.value)}><option value="defaut">{t('tous')}</option><option value="prix_croissant">{t('prix_croissant')}</option><option value="nom">A–Z</option></select></label>
      </div>
      {selection.length > 0 && <div className="pd-compare">
        <div className="pd-toolbar"><h3><Scale size={19}/> {t('comparateur')} ({selection.length}/3)</h3><button type="button" className="pd-tool" onClick={() => setComparaison([])}>{t('effacer')}</button></div>
        <p>{t('comparaison_note')}</p>
        <div className="pd-table"><table><thead><tr><th>{t('type_bien')}</th>{selection.map(p => <th key={p.id}>{p.nom}<br/><button type="button" onClick={() => basculerComparaison(p.id)}>{t('retirer')}</button></th>)}</tr></thead><tbody>
          {[[t('prix_depart'),prix],[t('quartier'),p=>p.quartier],[t('type_bien'),p=>t(p.type)],[t('surface'),surface],[t('livraison'),dateLivraison],[t('promoteur_label'),p=>p.promoteur]].map(([label, valeur]) => <tr key={label}><th>{label}</th>{selection.map(p => <td key={p.id}>{valeur(p)}</td>)}</tr>)}
        </tbody></table></div>
      </div>}
      <p className="property-count" aria-live="polite">{resultats.length} / {programmes.length} · {t('projet_nombre')}</p>
      {vue === 'carte' ? (
        <CarteProgrammes projets={resultats} langue={langue} ouvrirDetail={ouvrirDetail} />
      ) : (
      <div className="property-grid">
        {resultats.map(p => (
          <article className="property-card programme-card" key={p.id}>
            <div className="programme-cover">
              {p.image ? <img src={p.image} alt={p.nom} loading="lazy"/> : <div className="programme-art" aria-hidden="true">{p.type === 'villa' ? <House size={76} strokeWidth={0.85}/> : <Building2 size={76} strokeWidth={0.85}/>}</div>}
              <span className="programme-type">{t(p.type)}</span>
              <button type="button" className="pd-heart" aria-label={`${t(favoris.includes(p.id) ? 'retirer_favori' : 'ajouter_favori')} ${p.nom}`} aria-pressed={favoris.includes(p.id)} onClick={() => basculerFavori(p.id)}><Heart size={21} fill={favoris.includes(p.id) ? 'currentColor' : 'none'}/></button>
            </div>
            <div className="property-card-body">
              {ouvrirPromoteur ? <button type="button" className="dev-promoteur-link" title={textesPromoteurs(langue).promoteur} onClick={() => ouvrirPromoteur(p.promoteur)}>{p.promoteur}<ArrowUpRight size={12}/></button> : <p className="programme-promoteur">{p.promoteur}</p>}
              <h3>{p.nom}</h3>
              <p className="property-location"><MapPin size={16}/> {p.quartier}</p>
              <div className="programme-price"><small>{t('prix_depart')}</small><strong>{p.prix_depart === null ? t('donnee_inconnue') : `${format.format(p.prix_depart)} DH`}</strong></div>
              <div className="programme-facts">
                <div><Ruler size={18}/><span><small>{t('surface')}</small>{surface(p)}</span></div>
                <div><CalendarDays size={18}/><span><small>{t('livraison')}</small>{dateLivraison(p)}</span></div>
              </div>
              <p className="programme-status">{t(p.statut || 'statut_inconnu')}</p>
              <details className="programme-office"><summary>{t('bureau')}</summary><p>{p.bureau}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.bureau)}`} target="_blank" rel="noopener noreferrer">{t('itineraire')} <ArrowUpRight size={14}/></a></details>
              <div className="property-actions"><button className="pd-open" type="button" onClick={() => ouvrirDetail(p)}>{t('voir_projet')} <ArrowRight size={16}/></button></div>
              <button type="button" className="pd-tool pd-compare-button" aria-pressed={comparaison.includes(p.id)} disabled={comparaison.length >= 3 && !comparaison.includes(p.id)} onClick={() => basculerComparaison(p.id)}><Scale size={17}/>{t(comparaison.includes(p.id) ? 'retirer' : 'comparer')}</button>
              <p className="programme-source">{t('source_date')} {new Intl.DateTimeFormat(langue, {timeZone:'UTC'}).format(new Date(p.date_consultation + 'T00:00:00Z'))}</p>
            </div>
          </article>
        ))}
      </div>
      )}
      {resultats.length === 0 && <p className="property-empty">{t('aucun')}</p>}
      <p className="property-note">{t('projet_note')}</p>
    </section>
  )
}
