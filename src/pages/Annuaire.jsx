import { useState } from 'react'
import {
  ArrowLeft, ArrowUpRight, Search, BookOpen, Droplet, Sparkles,
  CookingPot, Leaf, Waves, Wind, Zap, ShieldCheck, CarFront,
  Wrench, Settings, Droplets, Brush, Hand, MapPin, Phone, MessageCircle,
  Baby, Bug, Building2, Cake, Calculator, Camera, Circle, Dumbbell, FileText, Flame, Grid2X2, Hammer, HeartHandshake, House, KeyRound, Languages, Music, PaintRoller, PawPrint, Ruler, Scissors, Smartphone, Smile, Square, Star, Stethoscope, Sun, Truck, Utensils, Wifi
} from 'lucide-react'
import metiers from '../data/metiers-annuaire.json'
import professionnels from '../data/professionnels.json'
import textes from '../data/annuaire-langues.json'
import './Annuaire.css'

const icones = {
  Baby, BookOpen, Brush, Bug, Building2, Cake, Calculator,
  Camera, CarFront, Circle, CookingPot, Droplet, Droplets, Dumbbell,
  FileText, Flame, Grid2X2, Hammer, Hand, HeartHandshake, House,
  KeyRound, Languages, Leaf, MapPin, Music, PaintRoller, PawPrint,
  Ruler, Scissors, Settings, ShieldCheck, Smartphone, Smile, Sparkles,
  Square, Star, Stethoscope, Sun, Truck, Utensils, Waves,
  Wifi, Wind, Wrench, Zap
}
const groupes = ['maison', 'construction', 'auto', 'mariage', 'beaute', 'famille', 'services']
const normaliser = valeur => String(valeur ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function texteAnnuaire(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function Annuaire({ retour, langue = 'fr' }) {
  const [groupe, setGroupe] = useState('tous')
  const [recherche, setRecherche] = useState('')
  const [metierActif, setMetierActif] = useState(null)
  const t = cle => texteAnnuaire(langue, cle)
  const nomMetier = metier => metier[langue] ?? metier.fr
  const filtre = normaliser(recherche.trim())
  const selection = metiers.find(metier => metier.id === metierActif)
  const resultats = metiers.filter(metier =>
    (groupe === 'tous' || metier.groupe === groupe) &&
    normaliser(nomMetier(metier) + ' ' + metier.fr + ' ' + (metier.aliases || []).join(' ')).includes(filtre)
  )
  const fiches = professionnels.filter(pro => pro.metier === metierActif)

  function choisirMetier(id) {
    setMetierActif(id)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <main className="annuaire-page">
      <section className="annuaire-hero">
        <button className="annuaire-retour" type="button" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <p className="annuaire-eyebrow">JINA ANNUAIRE · TANGER</p>
        <h1>{t('accroche')}</h1>
        <p>{t('intro')}</p>
      </section>

      {selection ? (
        <section className="annuaire-section">
          <button type="button" className="annuaire-back" onClick={() => choisirMetier(null)}>
            <ArrowLeft size={18} /> {t('retourMetiers')}
          </button>
          <div className="annuaire-heading">
            <h2>{nomMetier(selection)}</h2>
            <span>{fiches.length} · {t('prestataires')}</span>
          </div>
          {fiches.length === 0 ? (
            <div className="annuaire-empty">
              <BookOpen size={34} strokeWidth={1.4} />
              <h3>{t('aucun')}</h3>
              <p>{t('bientot')}</p>
            </div>
          ) : (
            <div className="annuaire-grid annuaire-fiches">
              {fiches.map(pro => (
                <article className="annuaire-fiche" key={pro.id}>
                  {pro.image && <img className="annuaire-photo" src={pro.image} alt={pro.nom} loading="lazy" />}
                  <div className="annuaire-fiche-content">
                    <h3>{pro.nom}</h3>
                    <span className="annuaire-status">
                      {pro.verifie_par_jina === true && <ShieldCheck size={16} />}
                      {t(pro.verifie_par_jina === true ? 'verifie' : 'nonVerifie')}
                    </span>
                    {(pro.adresse || pro.quartier) && <p className="annuaire-address"><MapPin size={17} /> {pro.adresse || pro.quartier}</p>}
                    {pro.description && <p>{typeof pro.description === 'string' ? pro.description : pro.description[langue] || pro.description.fr}</p>}
                    <strong>{pro.tarif || t('surDevis')}</strong>
                    <div className="annuaire-actions">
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
        <section className="annuaire-section">
          <div className="annuaire-heading"><h2>{t('choisir')}</h2></div>
          <div className="annuaire-search">
            <Search size={20} strokeWidth={1.6} />
            <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t('recherche')} aria-label={t('recherche')} />
          </div>
          <div className="annuaire-filtres">
            {['tous', ...groupes].map(id => (
              <button type="button" key={id} className={groupe === id ? 'active' : ''} aria-pressed={groupe === id} onClick={() => setGroupe(id)}>{t(id)}</button>
            ))}
          </div>
          {groupes.map(id => {
            const liste = resultats.filter(metier => metier.groupe === id)
            if (liste.length === 0) return null
            return (
              <div className="annuaire-groupe" key={id}>
                <h3>{t(id)}</h3>
                <div className="annuaire-grid">
                  {liste.map(metier => {
                    const Icon = icones[metier.icone] || BookOpen
                    return (
                      <button type="button" key={metier.id} className="annuaire-metier" onClick={() => choisirMetier(metier.id)}>
                        <span className="annuaire-icon"><Icon size={28} strokeWidth={1.5} /></span>
                        <strong>
                          {metier.prioritaire && <Star size={15} strokeWidth={1.6} fill="#c8b08a" color="#8a622f" style={{ verticalAlign: 'middle', marginRight: 7 }} aria-label={t('prioritaire')} />}
                          {nomMetier(metier)}
                        </strong>
                        <ArrowUpRight size={19} strokeWidth={1.5} className="annuaire-fleche" />
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
          {resultats.length === 0 && <div className="annuaire-empty"><Search size={30} /><p>{t('aucun')}</p><button className="annuaire-back" type="button" onClick={() => { setRecherche(''); setGroupe('tous') }}>{t('effacer')}</button></div>}
        </section>
      )}
    </main>
  )
}
