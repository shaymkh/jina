import { ArrowLeft, Map as MapIcon } from 'lucide-react'

const textes = {
  fr: { nav: 'Carte interactive', retour: 'Retour à l’accueil', titre: 'Explorez Tanger sur la carte.', intro: 'Restaurants, immobilier, plages, locations et services : retrouvez bientôt les adresses JINA au même endroit.', attente: 'La carte interactive arrive bientôt.', detail: 'Cette page accueillera la future carte JINA Map.' },
  en: { nav: 'Interactive map', retour: 'Back to home', titre: 'Explore Tangier on the map.', intro: 'Restaurants, property, beaches, rentals and services: find JINA places in one spot soon.', attente: 'The interactive map is coming soon.', detail: 'This page will host the future JINA Map.' },
  es: { nav: 'Mapa interactivo', retour: 'Volver al inicio', titre: 'Explora Tánger en el mapa.', intro: 'Restaurantes, inmuebles, playas, alquileres y servicios: pronto encontrarás los lugares JINA en un solo sitio.', attente: 'El mapa interactivo llegará pronto.', detail: 'Esta página albergará el futuro mapa JINA.' },
  nl: { nav: 'Interactieve kaart', retour: 'Terug naar home', titre: 'Ontdek Tanger op de kaart.', intro: 'Restaurants, vastgoed, stranden, verhuur en diensten: vind binnenkort alle JINA-locaties op één plek.', attente: 'De interactieve kaart komt binnenkort.', detail: 'Op deze pagina komt de toekomstige JINA-kaart.' },
  de: { nav: 'Interaktive Karte', retour: 'Zur Startseite', titre: 'Entdecken Sie Tanger auf der Karte.', intro: 'Restaurants, Immobilien, Strände, Mietwagen und Dienstleistungen: bald finden Sie alle JINA-Orte an einem Ort.', attente: 'Die interaktive Karte kommt bald.', detail: 'Hier entsteht die zukünftige JINA-Karte.' }
}

export function texteCarte(langue, cle) {
  return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
}

export default function CarteJina({ retour, langue }) {
  const t = cle => texteCarte(langue, cle)
  return (
    <main className="jina-map-page" id="carte">
      <section className="jina-map-hero">
        <button type="button" className="jina-map-back" onClick={retour}>
          <ArrowLeft size={18} aria-hidden="true" />{t('retour')}
        </button>
        <p className="jina-map-eyebrow">JINA MAP · TANGER</p>
        <h1>{t('titre')}</h1>
        <p>{t('intro')}</p>
      </section>
      <section className="jina-map-placeholder">
        <MapIcon size={44} strokeWidth={1.3} aria-hidden="true" />
        <h2>{t('attente')}</h2>
        <p>{t('detail')}</p>
      </section>
    </main>
  )
}
