import { useState } from 'react'
import { ArrowLeft, ShieldCheck, Siren, Pill, Hospital, CarFront,
  Wrench, Landmark, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import services from '../data/assistance.json'
import './Assistance.css'

const rubriques = [
  { id: 'urgences', Icon: Siren },
  { id: 'pharmacies', Icon: Pill },
  { id: 'cliniques', Icon: Hospital },
  { id: 'depannage', Icon: CarFront },
  { id: 'garages', Icon: Wrench },
  { id: 'consulats', Icon: Landmark }
]

function Assistance({ retour, t }) {
  const [rubrique, setRubrique] = useState('urgences')
  const resultats = services.filter(s => s.categorie === rubrique)

  return (
    <main className="assist-page">
      <section className="assist-header">
        <button className="assist-retour" onClick={retour}>
          <ArrowLeft size={18} /> {t('retour')}
        </button>
        <ShieldCheck size={36} strokeWidth={1.5} />
        <p className="eyebrow">JINA ASSIST · TANGER</p>
        <h1>{t('assist_titre')}</h1>
        <p>{t('assist_intro')}</p>
      </section>
      <p className="assist-note">{t('assist_note')}</p>
      <div className="assist-rubriques">
        {rubriques.map(({ id, Icon }) => (
          <button type="button" key={id}
            className={rubrique === id ? 'assist-rubrique active' : 'assist-rubrique'}
            aria-pressed={rubrique === id} onClick={() => setRubrique(id)}>
            <Icon size={28} strokeWidth={1.5} />
            {t(id)}
          </button>
        ))}
      </div>
      <h2>{t(rubrique)}</h2>
      {rubrique === 'pharmacies' && <p className="assist-note">{t('garde_note')}</p>}
      {rubrique === 'urgences' && <p className="assist-note">{t('num_note')} <a href="https://www.gov.uk/foreign-travel-advice/morocco/getting-help" target="_blank" rel="noopener noreferrer">{t('source')}</a></p>}
      <div className="assist-grid">
        {resultats.map(s => (
          <article className="assist-card" key={s.id}>
            <h3>{s.nom_traduit ? t(s.nom) : s.nom}</h3>
            <p>{t(s.description)}</p>
            {s.adresse && <p className="assist-adresse"><MapPin size={16} /> {s.adresse}</p>}
            {s.telephone && <a className={rubrique === 'urgences' ? 'assist-call urgent' : 'assist-call'} href={`tel:${s.telephone}`}><Phone size={18} /> {t('appeler')} · {s.telephone}</a>}
            <a className="assist-link" href={s.source} target="_blank" rel="noopener noreferrer">
              {t(s.telephone ? 'source' : 'consulter')} <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </main>
  )
}
export default Assistance
