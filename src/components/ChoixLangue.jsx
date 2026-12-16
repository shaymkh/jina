import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './ChoixLangue.css'

const langues = [
  { code: 'fr', nom: 'Français', drapeau: '/images/drapeaux/fr.svg' },
  { code: 'es', nom: 'Español', drapeau: '/images/drapeaux/es.svg' },
  { code: 'nl', nom: 'Nederlands', drapeau: '/images/drapeaux/nl.svg' },
  { code: 'de', nom: 'Deutsch', drapeau: '/images/drapeaux/de.svg' },
  { code: 'en', nom: 'English', drapeau: '/images/drapeaux/en.svg' }
]

export default function ChoixLangue({ langue, changerLangue, t }) {
  const [ouvert, setOuvert] = useState(false)
  const zone = useRef(null)
  const bouton = useRef(null)
  const active = langues.find(l => l.code === langue) || langues[0]

  useEffect(() => {
    if (!ouvert) return
    function clicExterieur(e) {
      if (!zone.current?.contains(e.target)) setOuvert(false)
    }
    function echap(e) {
      if (e.key === 'Escape') {
        setOuvert(false)
        bouton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', clicExterieur)
    document.addEventListener('keydown', echap)
    return () => {
      document.removeEventListener('pointerdown', clicExterieur)
      document.removeEventListener('keydown', echap)
    }
  }, [ouvert])

  return (
    <div className="jina-langues" ref={zone}>
      <button ref={bouton} type="button" className="jina-langue-bouton"
        onClick={() => setOuvert(!ouvert)} aria-label={t('langue')}
        aria-expanded={ouvert} aria-controls="jina-langue-liste">
        <img className="jina-drapeau" src={active.drapeau} alt="" />
        <span>{active.code.toUpperCase()}</span>
        <ChevronDown size={15} strokeWidth={1.6} />
      </button>
      {ouvert && (
        <div id="jina-langue-liste" className="jina-langue-liste" role="group" aria-label={t('langue')}>
          {langues.map(l => (
            <button type="button" key={l.code} lang={l.code}
              className={langue === l.code ? 'langue-active' : ''}
              aria-pressed={langue === l.code}
              onClick={() => {
                changerLangue(l.code)
                setOuvert(false)
                bouton.current?.focus()
              }}>
              <img className="jina-drapeau" src={l.drapeau} alt="" />
              <span>{l.nom}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
