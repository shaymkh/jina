import { ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react'
import { useRef } from 'react'
import articles from '../data/a-la-une.json'
import './ALaUne.css'

const textes = {
  fr: { label: 'LE MAGAZINE JINA', titre: 'À la une à Tanger', intro: 'Nouveautés, bonnes adresses et coups de cœur de JINA.', nouveaute: 'Nouveauté', vedette: 'À découvrir', coup_de_coeur: 'Coup de cœur', lire: 'Découvrir', precedent: 'Précédent', suivant: 'Suivant' },
  en: { label: 'THE JINA MAGAZINE', titre: 'In the spotlight in Tangier', intro: 'New places, great addresses and JINA favourites.', nouveaute: 'New', vedette: 'Discover', coup_de_coeur: 'Favourite', lire: 'Discover', precedent: 'Previous', suivant: 'Next' },
  es: { label: 'LA REVISTA JINA', titre: 'Destacados de Tánger', intro: 'Novedades, buenas direcciones y favoritos de JINA.', nouveaute: 'Novedad', vedette: 'Por descubrir', coup_de_coeur: 'Favorito', lire: 'Descubrir', precedent: 'Anterior', suivant: 'Siguiente' },
  nl: { label: 'HET JINA MAGAZINE', titre: 'In de kijker in Tanger', intro: 'Nieuwigheden, leuke adresjes en JINA-favorieten.', nouveaute: 'Nieuw', vedette: 'Ontdek', coup_de_coeur: 'Favoriet', lire: 'Ontdek', precedent: 'Vorige', suivant: 'Volgende' },
  de: { label: 'DAS JINA MAGAZIN', titre: 'Im Fokus in Tanger', intro: 'Neuigkeiten, gute Adressen und JINA-Favoriten.', nouveaute: 'Neu', vedette: 'Entdecken', coup_de_coeur: 'Favorit', lire: 'Entdecken', precedent: 'Zurück', suivant: 'Weiter' }
}

const categories = ['restaurants', 'location', 'immobilier', 'maison', 'securite', 'prix', 'change', 'annuaire', 'sport']

export default function ALaUne({ langue = 'fr', ouvrirCategorie }) {
  const rail = useRef(null)
  const t = textes[langue] ?? textes.fr
  const visibles = articles.filter(article => article.actif !== false)

  function defiler(sens) {
    const element = rail.current
    if (!element) return
    const distance = (element.firstElementChild?.getBoundingClientRect().width || 300) + 18
    element.scrollBy({ left: sens * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  if (!visibles.length) return null

  return (
    <section className="jina-une" id="a-la-une" aria-labelledby="jina-une-titre">
      <div className="jina-une-heading">
        <div>
          <p className="jina-une-label">{t.label}</p>
          <h2 id="jina-une-titre">{t.titre}</h2>
          <p className="jina-une-intro">{t.intro}</p>
        </div>
        <div className="jina-une-controls">
          <button type="button" onClick={() => defiler(-1)} aria-label={t.precedent}><ArrowLeft size={20} /></button>
          <button type="button" onClick={() => defiler(1)} aria-label={t.suivant}><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="jina-une-rail" ref={rail}>
        {visibles.map(article => {
          const contenu = article.traductions?.[langue] ?? {}
          const titre = contenu.titre ?? article.titre
          const description = contenu.description ?? article.description
          const lien = typeof article.lien === 'string' && /^https?:\/\//i.test(article.lien) ? article.lien : null
          return (
            <article key={article.id} className="jina-une-card">
              <div className="jina-une-photo">
                {article.image && <img src={article.image} alt="" loading="lazy" onError={e => { e.currentTarget.hidden = true }} />}
                <span className={'jina-une-tag' + (article.type === 'nouveaute' ? ' jina-une-tag-new' : '')}>{t[article.type] ?? t.vedette}</span>
              </div>
              <div className="jina-une-content">
                <h3>{titre}</h3>
                <p>{description}</p>
                {lien ? (
                  <a className="jina-une-link" href={lien} target="_blank" rel="noopener noreferrer">{t.lire}<ArrowUpRight size={16} /></a>
                ) : categories.includes(article.categorie) ? (
                  <button type="button" className="jina-une-link" onClick={() => ouvrirCategorie(article.categorie)}>{t.lire}<ArrowUpRight size={16} /></button>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
