import { useState } from 'react'
import {
  Search, MapPin, Clock, Phone, Globe, BookOpen,
  ArrowLeft, ArrowUpRight, Utensils, Mail
} from 'lucide-react'
import restaurants from '../data/restaurants.json'
import Carrousel from '../components/Carrousel'
import './Restaurants.css'

function Restaurants({ retour, t }) {
  const [recherche, setRecherche] = useState('')
  const [cuisine, setCuisine] = useState('Toutes')
  const cuisines = ['Toutes', ...new Set(restaurants.flatMap(r => r.cuisine))]

  const restaurantsFiltres = restaurants.filter(restaurant => {
    const correspondRecherche = restaurant.nom.toLowerCase().includes(recherche.toLowerCase().trim())
    const correspondCuisine = cuisine === 'Toutes' || restaurant.cuisine.includes(cuisine)
    return correspondRecherche && correspondCuisine
  })

  function afficherHoraires(horaires) {
    if (!horaires) return t('horaires_inconnus')
    return horaires.replace('Tous les jours', t('Tous les jours'))
  }

  return (
    <main className="restaurants-page">
      <section className="restaurants-header">
        <button type="button" className="restaurants-retour" onClick={retour}>
          <ArrowLeft size={18} />{t('retour')}
        </button>
        <p className="restaurants-eyebrow">{t('menu_label')}</p>
        <h1>{t('menu_titre')} <em>{t('menu_em')}</em></h1>
        <p className="restaurants-intro">{t('menu_intro')}</p>
      </section>
      <section className="restaurants-filtres">
        <div className="restaurants-search">
          <Search size={22} strokeWidth={1.5} />
          <input type="text" placeholder={t('recherche')} aria-label={t('recherche')}
            value={recherche} onChange={e => setRecherche(e.target.value)} />
        </div>
        <div className="restaurants-cuisines">
          {cuisines.map(type => (
            <button type="button" key={type}
              className={cuisine === type ? 'cuisine-button active' : 'cuisine-button'}
              onClick={() => setCuisine(type)} aria-pressed={cuisine === type}>
              {t(type)}
            </button>
          ))}
        </div>
      </section>
      <div className="restaurants-resultats">
        <h2>{t('les_restaurants')}</h2>
        <span>{restaurantsFiltres.length} {t('etablissements')}</span>
      </div>
      <div className="restaurants-grid">
        {restaurantsFiltres.map(restaurant => (
          <article className="restaurant-card" key={restaurant.id}>
            <div className="restaurant-photo">
              {restaurant.images?.length > 0 ? (
                <Carrousel images={restaurant.images} nom={restaurant.nom} />
              ) : restaurant.image ? (
                <img src={restaurant.image} alt={restaurant.nom} loading="lazy" />
              ) : (
                <div className="restaurant-placeholder"><Utensils size={48} strokeWidth={1} /><span>{restaurant.nom}</span></div>
              )}
              {restaurant.categorie_financiere && (
                <span className="restaurant-prix">{'€'.repeat(restaurant.categorie_financiere)}</span>
              )}
            </div>
            <div className="restaurant-content">
              <h3>{restaurant.nom}</h3>
              <p className="restaurant-cuisine">{restaurant.cuisine.map(type => t(type)).join(' · ')}</p>
              <div className="restaurant-infos">
                <div className="restaurant-info"><MapPin size={18} strokeWidth={1.5} /><span>{restaurant.adresse}, {restaurant.ville}</span></div>
                <div className="restaurant-info"><Clock size={18} strokeWidth={1.5} /><span>{afficherHoraires(restaurant.horaires)}</span></div>
                {restaurant.telephone && (
                  <div className="restaurant-info"><Phone size={18} strokeWidth={1.5} /><a href={`tel:${restaurant.telephone}`}>{restaurant.telephone}</a></div>
                )}
                {restaurant.email && (
                  <div className="restaurant-info"><Mail size={18} strokeWidth={1.5} /><a href={`mailto:${restaurant.email}`}>{restaurant.email}</a></div>
                )}
              </div>
              {restaurant.menu ? (
                <a className="restaurant-menu-button" href={restaurant.menu} target="_blank" rel="noopener noreferrer">
                  <BookOpen size={19} strokeWidth={1.5} />{t('voir_menu')}<ArrowUpRight size={18} />
                </a>
              ) : (
                <button type="button" className="restaurant-menu-button indisponible" disabled>{t('menu_indisponible')}</button>
              )}
              {restaurant.site_web && (
                <a className="restaurant-website" href={restaurant.site_web} target="_blank" rel="noopener noreferrer">
                  <Globe size={16} />{t('site_officiel')}<ArrowUpRight size={15} />
                </a>
              )}
              {!restaurant.verifie_par_jina && <p className="restaurant-note">{t('note')}</p>}
            </div>
          </article>
        ))}
      </div>
      {restaurantsFiltres.length === 0 && (
        <div className="restaurants-empty">
          <Search size={40} strokeWidth={1} /><h3>{t('aucun')}</h3><p>{t('criteres')}</p>
          <button type="button" onClick={() => { setRecherche(''); setCuisine('Toutes') }}>{t('reinitialiser')}</button>
        </div>
      )}
    </main>
  )
}

export default Restaurants
