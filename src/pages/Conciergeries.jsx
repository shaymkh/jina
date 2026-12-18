import { useState } from 'react'
import { ArrowUpRight, KeyRound, MapPin, Check, Phone } from 'lucide-react'
import conciergeries from '../data/conciergeries.json'
import langues from '../data/property-langues.json'

const filtres = ['tous', 'location', 'distance', 'residence', 'menage', 'maintenance']

export default function Conciergeries({ langue = 'fr' }) {
  const [filtre, setFiltre] = useState('tous')
  const t = cle => langues[langue]?.[cle] ?? langues.fr[cle] ?? cle
  const agences = conciergeries.filter(a => filtre === 'tous' || a.services.includes(filtre))
  return (
        <section className="property-list">
          <h2>{t('question')}</h2>
          <div className="property-filters">
            {filtres.map(f => <button key={f} type="button" aria-pressed={filtre === f} className={filtre === f ? 'selected' : ''} onClick={() => setFiltre(f)}>{t(f)}</button>)}
          </div>
          <p className="property-count" aria-live="polite">{agences.length} · {t('nombre')}</p>
          <div className="property-grid">
            {agences.map(a => (
              <article className="property-card" key={a.nom}>
                <div className="property-cover"><KeyRound size={26} strokeWidth={1.3}/><h3>{a.nom}</h3></div>
                <div className="property-card-body">
                  <p className="property-location"><MapPin size={16}/> {a.ville}</p>
                  <ul>{a.services.map(s => <li key={s}><Check size={16} strokeWidth={1.6}/>{t(s)}</li>)}</ul>
                  <div className="property-fee">
                    {a.commission !== null ? <><small>{t('tarif')}</small><strong>{a.commission} %</strong><small>{t(a.base)}</small></> : <strong>{t('inconnu')}</strong>}
                  </div>
                  <div className="property-actions">
                    <a href={a.site} target="_blank" rel="noopener noreferrer">{t('site')}<ArrowUpRight size={17}/></a>
                    {a.telephone && <a className="property-call" href={`tel:${a.telephone}`}><Phone size={17}/>{t('appel')}</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {agences.length === 0 && <p className="property-empty">{t('aucun')}</p>}
          <p className="property-note">{t('note')}</p>
        </section>
  )
}
