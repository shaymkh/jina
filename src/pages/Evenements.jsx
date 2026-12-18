import { useState, useEffect } from 'react'
import { ArrowLeft, Music, Search, MapPin, Phone, MessageCircle, Clock, ExternalLink, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import categories from '../data/evenements-categories.json'
import etablissements from '../data/evenements-etablissements.json'
import textes from '../data/evenements-langues.json'
import { jourTanger, repartirEvenements } from './agenda-dates.mjs'
import './Evenements.css'

const normaliser = valeur => String(valeur ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function texteEvenements(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Evenements({ retour, langue = 'fr' }) {
  const [categorieActive, setCategorieActive] = useState(null)
  const [recherche, setRecherche] = useState('')
  const [aujourdhui, setAujourdhui] = useState(jourTanger)
  useEffect(() => {
    const actualiser = () => setAujourdhui(jourTanger())
    const timer = setInterval(actualiser, 60000)
    window.addEventListener('focus', actualiser)
    return () => { clearInterval(timer); window.removeEventListener('focus', actualiser) }
  }, [])
  const t = cle => texteEvenements(langue, cle)
  const localiserTexte = valeur => typeof valeur === 'string' || typeof valeur === 'number'
    ? valeur : valeur?.[langue] ?? valeur?.fr ?? ''
  const nomCategorie = categorie => categorie?.[langue] ?? categorie?.fr ?? ''
  const formatDate = date => new Intl.DateTimeFormat(langue, {day:'numeric', month:'long', timeZone:'UTC'}).format(new Date(date + 'T00:00:00Z'))
  const filtres = etablissements.filter(e => (!categorieActive || e.categorie === categorieActive) && normaliser([
    e.nom, e.adresse, e.quartier, localiserTexte(e.description), nomCategorie(categories.find(c => c.id === e.categorie))
  ].join(' ')).includes(normaliser(recherche.trim())))
  const groupes = repartirEvenements(filtres, aujourdhui)
  const periodes = ['aujourdHui', 'semaine', 'mois']
  function defiler(id, direction) {
    const ligne = document.getElementById('agenda-' + id)
    if (ligne) ligne.scrollBy({left: direction * ligne.clientWidth * .85, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }
  return (
    <main className="evenements-page">
      <section className="evenements-hero">
        <button type="button" className="evenements-retour" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <p className="evenements-eyebrow">JINA EVENTS · TANGER</p>
        <h1>{t('accroche')}</h1>
        <p>{t('intro')}</p>
      </section>

      <section className="evenements-section">
        <div className="evenements-heading"><h2>{t('choisir')}</h2></div>
        <div className="evenements-search">
          <Search size={20} strokeWidth={1.6} />
          <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t('recherche')} aria-label={t('recherche')} />
        </div>
        <div className="evenements-filtres" role="group" aria-label={t('filtrer')}>
          <button type="button" className={!categorieActive ? 'active' : ''} aria-pressed={!categorieActive} onClick={() => setCategorieActive(null)}>{t('tous')}</button>
          {categories.map(c => <button type="button" key={c.id} className={categorieActive === c.id ? 'active' : ''} aria-pressed={categorieActive === c.id} onClick={() => setCategorieActive(c.id)}>{nomCategorie(c)}</button>)}
        </div>
        {periodes.map(periode => (
          <section className="evenements-periode" key={periode} aria-labelledby={'titre-' + periode}>
            <div className="evenements-heading">
              <div><h2 id={'titre-' + periode}>{t(periode)}</h2>{periode === 'aujourdHui' && <span>{formatDate(aujourdhui)}</span>}</div>
              {groupes[periode].length > 0 && <div className="evenements-navigation">
                <button type="button" aria-label={t('precedent')} onClick={() => defiler(periode, -1)}><ChevronLeft size={20}/></button>
                <button type="button" aria-label={t('suivant')} onClick={() => defiler(periode, 1)}><ChevronRight size={20}/></button>
              </div>}
            </div>
            {groupes[periode].length === 0 ? <div className="evenements-empty evenements-periode-vide"><Music size={24} strokeWidth={1.4}/><p>{t('periodeVide')}</p></div> : (
              <div className="evenements-ligne" id={'agenda-' + periode}>
                {groupes[periode].map(e => (
                <article className="evenements-fiche" key={e.id}>
                  {e.image && <img className="evenements-photo" src={e.image} alt={e.nom} loading="lazy" />}
                  <div className="evenements-fiche-content">
                    <span className="evenements-type">{nomCategorie(categories.find(c => c.id === e.categorie))}</span>
                    <h3>{e.nom}</h3>
                    {e.date_debut && <p className="evenements-address"><Clock size={17} /> {formatDate(e.date_debut)}{e.date_fin && e.date_fin !== e.date_debut ? ' – ' + formatDate(e.date_fin) : ''}</p>}
                    <span className="evenements-status">
                      {e.verifie_par_jina === true && <ShieldCheck size={16} />}
                      {t(e.verifie_par_jina === true ? 'verifie' : 'nonVerifie')}
                    </span>
                    {(e.adresse || e.quartier) && <p className="evenements-address"><MapPin size={17} /> {e.adresse || e.quartier}</p>}
                    {e.description && <p>{localiserTexte(e.description)}</p>}
                    {e.horaires && <p className="evenements-address"><Clock size={17} /> {t('horaires')} : {localiserTexte(e.horaires)}</p>}
                    {e.tarif != null && e.tarif !== '' && <strong>{t('frais')} : {localiserTexte(e.tarif)}</strong>}
                    {e.equipements && <p>{t('equipements')} : {localiserTexte(e.equipements)}</p>}
                    <div className="evenements-actions">
                      {e.site_web && <a href={e.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('site')}</a>}
                      {e.source && <a href={e.source} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('source')}</a>}
                      {e.telephone && <a href={'tel:' + e.telephone}><Phone size={17} /> {t('contact')}</a>}
                      {e.whatsapp && <a href={'https://wa.me/' + e.whatsapp.replace(/\D/g, '')} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> {t('whatsapp')}</a>}
                      {e.adresse && <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.nom + ' ' + e.adresse + ' Tanger Maroc')} target="_blank" rel="noopener noreferrer"><MapPin size={17} /> {t('localiser')}</a>}
                    </div>
                  </div>
                </article>
                ))}
              </div>
            )}
          </section>
        ))}
      </section>
    </main>
  )
}
