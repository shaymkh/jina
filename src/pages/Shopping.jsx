import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, ShoppingBag, ShoppingBasket, Store, Search, MapPin, ExternalLink, ShieldCheck, Map, Plus, Minus, Phone } from 'lucide-react'
import categories from '../data/shopping-categories.json'
import lieux from '../data/shopping-lieux.json'
import commercants from '../data/shopping-commercants.json'
import produits from '../data/shopping-produits.json'
import textes from '../data/shopping-langues.json'
import './Shopping.css'

const icones = { ShoppingBag, ShoppingBasket, Store }
const normaliser = valeur => String(valeur ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function texteShopping(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Shopping({ retour, langue = 'fr' }) {
  const [categorie, setCategorie] = useState(null)
  const [lieuId, setLieuId] = useState(null)
  const [recherche, setRecherche] = useState('')
  const [produit, setProduit] = useState('')
  const [stand, setStand] = useState(null)
  const [zoom, setZoom] = useState(1)
  const t = cle => texteShopping(langue, cle)
  const localiserTexte = valeur => typeof valeur === 'string' ? valeur : valeur?.[langue] ?? valeur?.fr ?? ''
  const nomProduit = id => localiserTexte(produits[id]) || id
  const cat = categories.find(c => c.id === categorie)
  const lieu = lieux.find(l => l.id === lieuId)
  const fiches = lieux.filter(l => l.categorie === categorie)
  const resultats = fiches.filter(l => normaliser([l.nom, l.adresse, ...(l.produits ?? []).map(nomProduit)].join(' ')).includes(normaliser(recherche.trim())))
  const boutiques = commercants.filter(c => c.lieu_id === lieuId)
  const types = [...new Set(boutiques.flatMap(c => c.produits ?? []))]
  const visibles = boutiques.filter(c => (!produit || c.produits?.includes(produit)) && normaliser([c.nom, c.stand, localiserTexte(c.description), ...(c.produits ?? []).map(nomProduit)].join(' ')).includes(normaliser(recherche.trim())))
  const pins = visibles.filter(c => Number.isFinite(c.x) && Number.isFinite(c.y) && c.x >= 0 && c.x <= 100 && c.y >= 0 && c.y <= 100)
  const tags = liste => <div className="shopping-tags">{(liste ?? []).map(id => <span key={id}>{nomProduit(id)}</span>)}</div>

  function choisirCategorie(id) {
    setCategorie(id); setLieuId(null); setRecherche(''); setProduit(''); setStand(null); setZoom(1)
  }
  function ouvrirLieu(id) {
    setLieuId(id); setRecherche(''); setProduit(''); setStand(null); setZoom(1)
  }
  function choisirStand(id) {
    setStand(id)
    requestAnimationFrame(() => document.getElementById('shopping-stand-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }
  const rechercheChamp = cle => <div className="shopping-search"><Search size={20} strokeWidth={1.6} /><input type="search" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t(cle)} aria-label={t(cle)} /></div>

  return (
    <main className="shopping-page">
      <section className="shopping-hero">
        <button type="button" className="shopping-retour" onClick={retour}><ArrowLeft size={18} /> {t('retour')}</button>
        <p className="shopping-eyebrow">JINA SHOPPING · TANGER</p>
        <h1>{t('accroche')}</h1><p>{t('intro')}</p>
      </section>
      {lieu ? (
        <section className="shopping-section" key={lieu.id}>
          <button type="button" className="shopping-back" onClick={() => ouvrirLieu(null)}><ArrowLeft size={18} /> {t('retourLieux')}</button>
          <div className="shopping-heading"><h2>{lieu.nom}</h2></div>
          <p className="shopping-address"><MapPin size={17} />{lieu.adresse}</p>
          {tags(lieu.produits)}
          {lieu.note && <p>{localiserTexte(lieu.note)}</p>}
          {rechercheChamp('rechercheCommercant')}
          {types.length > 0 && <select className="shopping-produit-select" aria-label={t('choisirProduit')} value={produit} onChange={e => setProduit(e.target.value)}><option value="">{t('tous')}</option>{types.map(id => <option value={id} key={id}>{nomProduit(id)}</option>)}</select>}
          <div className="shopping-plan">
            <div className="shopping-plan-toolbar"><h3>{t('plan')}</h3>{lieu.plan?.image && <div><button type="button" aria-label={t('reduire')} disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - .25))}><Minus size={18} /></button> <button type="button" aria-label={t('agrandir')} disabled={zoom >= 3} onClick={() => setZoom(z => Math.min(3, z + .25))}><Plus size={18} /></button></div>}</div>
            {lieu.plan?.image ? <div className="shopping-plan-scroll"><div className="shopping-plan-image" style={{width: `${zoom * 100}%`}}><img src={lieu.plan.image} alt={t('plan') + ' – ' + lieu.nom} />{pins.map(c => <button key={c.id} type="button" className={'shopping-pin' + (stand === c.id ? ' active' : '')} style={{left:`${c.x}%`,top:`${c.y}%`}} title={c.nom} aria-label={c.nom} onClick={() => choisirStand(c.id)}>{c.stand || <MapPin size={16} />}</button>)}</div></div> : <div className="shopping-empty"><Map size={32} strokeWidth={1.4} /><p>{t('planAttente')}</p></div>}
          </div>
          <div className="shopping-heading"><h2>{t('commercants')}</h2><span>{visibles.length}</span></div>
          {visibles.length === 0 ? <div className="shopping-empty"><p>{t(boutiques.length ? 'aucunResultat' : 'aucunCommercant')}</p></div> : <div className="shopping-grid shopping-lieux">{visibles.map(c => <article id={'shopping-stand-' + c.id} key={c.id} className={'shopping-fiche' + (stand === c.id ? ' shopping-selected' : '')}><div className="shopping-fiche-content"><h3>{c.nom}</h3>{c.stand && <p>{t('stand')} {c.stand}</p>}{tags(c.produits)}<p>{localiserTexte(c.description)}</p><div className="shopping-actions">{c.telephone && <a href={'tel:' + c.telephone}><Phone size={17} />{t('contact')}</a>}{c.site_web && <a href={c.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} />{t('site')}</a>}</div></div></article>)}</div>}
        </section>
      ) : cat ? (
        <section className="shopping-section" key={cat.id}>
          <button type="button" className="shopping-back" onClick={() => choisirCategorie(null)}><ArrowLeft size={18} /> {t('retourMetiers')}</button>
          <div className="shopping-heading"><h2>{localiserTexte(cat)}</h2><span>{resultats.length} · {t('prestataires')}</span></div>
          {rechercheChamp('recherche')}
          {resultats.length === 0 ? <div className="shopping-empty"><p>{t(fiches.length ? 'aucunResultat' : 'aucun')}</p><button className="shopping-back" type="button" onClick={() => setRecherche('')}>{t('effacer')}</button></div> : <div className="shopping-grid shopping-lieux">{resultats.map(l => <article className="shopping-fiche" key={l.id}>{l.image && <img className="shopping-photo" src={l.image} alt={l.nom} loading="lazy" />}<div className="shopping-fiche-content"><h3>{l.nom}</h3><span className="shopping-status">{l.verifie_par_jina && <ShieldCheck size={16} />}{t(l.verifie_par_jina ? 'verifie' : 'nonVerifie')}</span><p className="shopping-address"><MapPin size={17} />{l.adresse}</p>{tags(l.produits)}{l.note && <p>{localiserTexte(l.note)}</p>}<div className="shopping-actions"><a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.nom + ' ' + l.adresse + ' Maroc')} target="_blank" rel="noopener noreferrer"><MapPin size={17} />{t('localiser')}</a>{l.site_web && <a href={l.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} />{t('site')}</a>}{l.source && <a href={l.source} target="_blank" rel="noopener noreferrer">{t('source')}</a>}{categorie !== 'malls' && <button type="button" onClick={() => ouvrirLieu(l.id)}><Map size={17} />{t('explorer')}</button>}</div></div></article>)}</div>}
        </section>
      ) : (
        <section className="shopping-section" key="categories"><div className="shopping-heading"><h2>{t('choisir')}</h2></div><div className="shopping-grid shopping-lieux">{categories.map(c => {const Icon = icones[c.icone] || Store; return <button key={c.id} type="button" className="shopping-activite" onClick={() => choisirCategorie(c.id)}><span className="shopping-icon"><Icon size={28} strokeWidth={1.5} /></span><strong>{localiserTexte(c)}</strong><p>{localiserTexte(c.description)}</p><ArrowUpRight size={19} strokeWidth={1.5} className="shopping-fleche" /></button>})}</div></section>
      )}
    </main>
  )
}
