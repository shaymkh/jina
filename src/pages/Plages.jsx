import { useState } from 'react'
import {
  ArrowLeft, ArrowUpRight, Waves, Umbrella, Sun,
  Search, MapPin, Phone, MessageCircle, Clock, ExternalLink, ShieldCheck
} from 'lucide-react'
import categories from '../data/plages-categories.json'
import etablissements from '../data/plages-etablissements.json'
import textes from '../data/plages-langues.json'
import './Plages.css'

const icones = { Waves, Umbrella, Sun }
const normaliser = valeur => String(valeur ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function textePlages(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Plages({ retour, langue = 'fr' }) {
  const [categorieActive, setCategorieActive] = useState(null)
  const [recherche, setRecherche] = useState('')
  const t = cle => textePlages(langue, cle)
  const localiserTexte = valeur => typeof valeur === 'string'
    ? valeur : valeur?.[langue] ?? valeur?.fr ?? ''
  const nomCategorie = categorie => categorie[langue] ?? categorie.fr
  const selection = categories.find(c => c.id === categorieActive)
  const fiches = etablissements.filter(e => e.categorie === categorieActive)
  const littoraux = ['atlantique', 'mediterranee']
  // Regroupement touristique : conserver le détroit dans les données géographiques.
  const groupeLittoral = valeur => valeur === 'detroit' ? 'mediterranee' : valeur
  const nomLittoral = valeur => t(littoraux.includes(groupeLittoral(valeur)) ? groupeLittoral(valeur) : 'littoralInconnu')
  const resultats = fiches.filter(e =>
    normaliser([
      e.nom, e.adresse, e.quartier, localiserTexte(e.description)
    ].join(' ')).includes(normaliser(recherche.trim()))
  )

  function choisirCategorie(id) {
    setCategorieActive(id)
    setRecherche('')
    window.scrollTo(0, 0)
  }

  return (
    <main className="plages-page">
      <section className="plages-hero">
        <button type="button" className="plages-retour" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <p className="plages-eyebrow">JINA PLAGES · TANGER</p>
        <h1>{t('accroche')}</h1>
        <p>{t('intro')}</p>
      </section>

      {selection ? (
        <section className="plages-section" key={selection.id}>
          <button type="button" className="plages-back" onClick={() => choisirCategorie(null)}>
            <ArrowLeft size={18} /> {t('retourMetiers')}
          </button>
          <div className="plages-heading">
            <h2>{nomCategorie(selection)}</h2>
            <span>{resultats.length} · {t('prestataires')}</span>
          </div>
          {fiches.length > 0 && (
            <div className="plages-search">
              <Search size={20} strokeWidth={1.6} />
              <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)}
                placeholder={t('recherche')} aria-label={t('recherche')} />
            </div>
          )}
          {fiches.length === 0 ? (
            <div className="plages-empty">
              <Waves size={34} strokeWidth={1.4} />
              <h3>{t('aucun')}</h3>
              <p>{t('bientot')}</p>
            </div>
          ) : resultats.length === 0 ? (
            <div className="plages-empty">
              <p>{t('aucunResultat')}</p>
              <button type="button" className="plages-back" onClick={() => setRecherche('')}>{t('effacer')}</button>
            </div>
          ) : (
            <div className="plages-grid plages-fiches">
              {resultats.map(e => (
                <article className="plages-fiche" key={e.id}>
                  {e.image && <img className="plages-photo" src={e.image} alt={e.nom} loading="lazy" />}
                  <div className="plages-fiche-content">
                    <h3>{e.nom}</h3>
                    <span className="plages-littoral"><Waves size={16} strokeWidth={1.6} />{nomLittoral(e.littoral)}</span>
                    <span className="plages-status">
                      {e.verifie_par_jina === true && <ShieldCheck size={16} />}
                      {t(e.verifie_par_jina === true ? 'verifie' : 'nonVerifie')}
                    </span>
                    {(e.adresse || e.quartier) && <p className="plages-address"><MapPin size={17} /> {e.adresse || e.quartier}</p>}
                    {e.description && <p>{localiserTexte(e.description)}</p>}
                    {e.horaires && <p className="plages-address"><Clock size={17} /> {t('horaires')} : {localiserTexte(e.horaires)}</p>}
                    {e.tarif && <strong>{t('frais')} : {localiserTexte(e.tarif)}</strong>}
                    {e.equipements && <p>{t('equipements')} : {localiserTexte(e.equipements)}</p>}
                    <div className="plages-actions">
                      {e.site_web && <a href={e.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('site')}</a>}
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
      ) : (
        <section className="plages-section" key="categories">
          <div className="plages-heading"><h2>{t('choisir')}</h2></div>
          <div className="plages-grid">
            {categories.map(c => {
              const Icon = icones[c.icone] || Waves
              return (
                <button key={c.id} type="button" className="plages-activite" onClick={() => choisirCategorie(c.id)}>
                  <span className="plages-icon"><Icon size={28} strokeWidth={1.5} /></span>
                  <strong>{nomCategorie(c)}</strong>
                  <p>{localiserTexte(c.description)}</p>
                  <ArrowUpRight size={19} strokeWidth={1.5} className="plages-fleche" />
                </button>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
