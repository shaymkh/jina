import { useState } from 'react'
import {
  ArrowLeft, ArrowUpRight, GraduationCap, School, Languages, BookOpen,
  Search, MapPin, Phone, MessageCircle, Clock, ExternalLink, ShieldCheck
} from 'lucide-react'
import categories from '../data/education-categories.json'
import etablissements from '../data/education-etablissements.json'
import textes from '../data/education-langues.json'
import './Education.css'

const icones = { GraduationCap, School, Languages, BookOpen }
const normaliser = valeur => String(valeur ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function texteEducation(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Education({ retour, langue = 'fr' }) {
  const [categorieActive, setCategorieActive] = useState(null)
  const [recherche, setRecherche] = useState('')
  const t = cle => texteEducation(langue, cle)
  const localiserTexte = valeur => typeof valeur === 'string'
    ? valeur : valeur?.[langue] ?? valeur?.fr ?? ''
  const nomCategorie = categorie => categorie[langue] ?? categorie.fr
  const selection = categories.find(c => c.id === categorieActive)
  const fiches = etablissements.filter(e => e.categorie === categorieActive)
  const resultats = fiches.filter(e => normaliser([
    e.nom, e.adresse, e.quartier, localiserTexte(e.description)
  ].join(' ')).includes(normaliser(recherche.trim())))

  function choisirCategorie(id) {
    setCategorieActive(id)
    setRecherche('')
    window.scrollTo(0, 0)
  }

  return (
    <main className="education-page">
      <section className="education-hero">
        <button type="button" className="education-retour" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <p className="education-eyebrow">JINA EDUCATION · TANGER</p>
        <h1>{t('accroche')}</h1>
        <p>{t('intro')}</p>
      </section>

      {selection ? (
        <section className="education-section" key={selection.id}>
          <button type="button" className="education-back" onClick={() => choisirCategorie(null)}>
            <ArrowLeft size={18} /> {t('retourMetiers')}
          </button>
          <div className="education-heading">
            <h2>{nomCategorie(selection)}</h2>
            <span>{fiches.length} · {t('prestataires')}</span>
          </div>
          {fiches.length > 0 && (
            <div className="education-search">
              <Search size={20} strokeWidth={1.6} />
              <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)}
                placeholder={t('recherche')} aria-label={t('recherche')} />
            </div>
          )}
          {fiches.length === 0 ? (
            <div className="education-empty">
              <GraduationCap size={34} strokeWidth={1.4} />
              <h3>{t('aucun')}</h3>
              <p>{t('bientot')}</p>
            </div>
          ) : resultats.length === 0 ? (
            <div className="education-empty">
              <p>{t('aucunResultat')}</p>
              <button type="button" className="education-back" onClick={() => setRecherche('')}>{t('effacer')}</button>
            </div>
          ) : (
            <div className="education-grid education-fiches">
              {resultats.map(e => (
                <article className="education-fiche" key={e.id}>
                  {e.image && <img className="education-photo" src={e.image} alt={e.nom} loading="lazy" />}
                  <div className="education-fiche-content">
                    <h3>{e.nom}</h3>
                    <span className="education-status">
                      {e.verifie_par_jina === true && <ShieldCheck size={16} />}
                      {t(e.verifie_par_jina === true ? 'verifie' : 'nonVerifie')}
                    </span>
                    {(e.adresse || e.quartier) && <p className="education-address"><MapPin size={17} /> {e.adresse || e.quartier}</p>}
                    {e.description && <p>{localiserTexte(e.description)}</p>}
                    {e.horaires && <p className="education-address"><Clock size={17} /> {t('horaires')} : {localiserTexte(e.horaires)}</p>}
                    {e.tarif && <strong>{t('frais')} : {localiserTexte(e.tarif)}</strong>}
                    <div className="education-actions">
                      {e.site_web && <a href={e.site_web} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('site')}</a>}
                      {e.admissions && <a href={e.admissions} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {t('admission')}</a>}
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
        <section className="education-section" key="categories">
          <div className="education-heading"><h2>{t('choisir')}</h2></div>
          <div className="education-grid">
            {categories.map(c => {
              const Icon = icones[c.icone] || GraduationCap
              return (
                <button key={c.id} type="button" className="education-activite" onClick={() => choisirCategorie(c.id)}>
                  <span className="education-icon"><Icon size={28} strokeWidth={1.5} /></span>
                  <strong>{nomCategorie(c)}</strong>
                  <p>{localiserTexte(c.description)}</p>
                  <ArrowUpRight size={19} strokeWidth={1.5} className="education-fleche" />
                </button>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
