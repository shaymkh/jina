import { useState } from 'react'
import {
  ArrowLeft, ArrowUpRight, Search, Dumbbell, Sparkles, Droplets,
  HeartPulse, Circle, CircleDot, Goal, Hand, ShieldCheck, Footprints,
  Activity, Flag, Waves, LifeBuoy, MapPin, Phone, MessageCircle, Clock, ExternalLink
} from 'lucide-react'
import activites from '../data/sport-categories.json'
import etablissements from '../data/sport-etablissements.json'
import textes from '../data/sport-langues.json'
import './Sport.css'

const icones = {
  Dumbbell, Sparkles, Droplets, HeartPulse, Circle, CircleDot, Goal,
  Hand, ShieldCheck, Footprints, Activity, Flag, Waves, LifeBuoy
}
const groupes = ['bienetre', 'raquettes', 'collectifs', 'combat', 'pleinair', 'aquatiques']
const normaliser = valeur => String(valeur ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function texteSport(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Sport({ retour, langue = 'fr' }) {
  const [groupe, setGroupe] = useState('tous')
  const [recherche, setRecherche] = useState('')
  const [activiteActive, setActiviteActive] = useState(null)
  const t = cle => texteSport(langue, cle)
  const nomActivite = activite => activite[langue] ?? activite.fr
  const filtre = normaliser(recherche.trim())
  const selection = activites.find(activite => activite.id === activiteActive)
  const resultats = activites.filter(activite =>
    (groupe === 'tous' || activite.groupe === groupe) &&
    normaliser(nomActivite(activite) + ' ' + activite.fr).includes(filtre)
  )
  const fiches = etablissements.filter(pro => pro.activite === activiteActive)

  function choisirActivite(id) {
    setActiviteActive(id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <main className="sport-page">
      <section className="sport-hero">
        <button className="sport-retour" type="button" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <p className="sport-eyebrow">JINA SPORT · TANGER</p>
        <h1>{t('accroche')}</h1>
        <p>{t('intro')}</p>
      </section>

      {selection ? (
        <section className="sport-section">
          <button type="button" className="sport-back" onClick={() => choisirActivite(null)}>
            <ArrowLeft size={18} /> {t('retourMetiers')}
          </button>
          <div className="sport-heading">
            <h2>{nomActivite(selection)}</h2>
            <span>{fiches.length} · {t('prestataires')}</span>
          </div>
          {fiches.length === 0 ? (
            <div className="sport-empty">
              <Dumbbell size={34} strokeWidth={1.4} />
              <h3>{t('aucun')}</h3>
              <p>{t('bientot')}</p>
            </div>
          ) : (
            <div className="sport-grid sport-fiches">
              {fiches.map(pro => (
                <article className="sport-fiche" key={pro.id}>
                  {pro.image && <img className="sport-photo" src={pro.image} alt={pro.nom} loading="lazy" />}
                  <div className="sport-fiche-content">
                    <h3>{pro.nom}</h3>
                    <span className="sport-status">
                      {pro.verifie_par_jina === true && <ShieldCheck size={16} />}
                      {t(pro.verifie_par_jina === true ? 'verifie' : 'nonVerifie')}
                    </span>
                    {(pro.adresse || pro.quartier) && <p className="sport-address"><MapPin size={17} /> {pro.adresse || pro.quartier}</p>}
                    {pro.description && <p>{typeof pro.description === 'string' ? pro.description : pro.description[langue] || pro.description.fr}</p>}
                    {pro.horaires && <p className="sport-address"><Clock size={17} /> {t('horaires')} : {pro.horaires}</p>}
                    <strong>{pro.tarif || t('surDevis')}</strong>
                    <div className="sport-actions">
                      {pro.site_web && <a href={pro.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('site')}</a>}
                      {pro.telephone && <a href={'tel:' + pro.telephone}><Phone size={17} /> {t('contact')}</a>}
                      {pro.whatsapp && <a href={'https://wa.me/' + pro.whatsapp.replace(/\D/g, '')} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> {t('whatsapp')}</a>}
                      {pro.adresse && <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(pro.nom + ' ' + pro.adresse + ' Tanger Maroc')} target="_blank" rel="noopener noreferrer"><MapPin size={17} /> {t('localiser')}</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="sport-section">
          <div className="sport-heading"><h2>{t('choisir')}</h2></div>
          <div className="sport-search">
            <Search size={20} strokeWidth={1.6} />
            <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t('recherche')} aria-label={t('recherche')} />
          </div>
          <div className="sport-filtres">
            {['tous', ...groupes].map(id => (
              <button type="button" key={id} className={groupe === id ? 'active' : ''} aria-pressed={groupe === id} onClick={() => setGroupe(id)}>{t(id)}</button>
            ))}
          </div>
          {groupes.map(id => {
            const liste = resultats.filter(activite => activite.groupe === id)
            if (liste.length === 0) return null
            return (
              <div className="sport-groupe" key={id}>
                <h3>{t(id)}</h3>
                <div className="sport-grid">
                  {liste.map(activite => {
                    const Icon = icones[activite.icone] || Dumbbell
                    return (
                      <button type="button" key={activite.id} className="sport-activite" onClick={() => choisirActivite(activite.id)}>
                        <span className="sport-icon"><Icon size={28} strokeWidth={1.5} /></span>
                        <strong>{nomActivite(activite)}</strong>
                        <ArrowUpRight size={19} strokeWidth={1.5} className="sport-fleche" />
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
          {resultats.length === 0 && <div className="sport-empty"><Search size={30} /><p>{t('aucunResultat')}</p><button className="sport-back" type="button" onClick={() => { setRecherche(''); setGroupe('tous') }}>{t('effacer')}</button></div>}
        </section>
      )}
    </main>
  )
}
