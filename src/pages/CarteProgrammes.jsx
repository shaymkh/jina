import { useEffect, useRef, useState } from 'react'
import { MapPin, ArrowUpRight, Map as MapIcon, Satellite, Maximize, Minimize, LocateFixed } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './CarteProgrammes.css'
import localisations from '../data/localisations-programmes.json'

const textes = {
  fr: { liste: 'Liste', carte: 'Carte', titre: 'Explorez Tanger', intro: 'Les repères correspondent aux coordonnées publiées par les promoteurs.', localises: 'projets localisés', inconnus: 'Emplacement exact à confirmer', aucun: 'Aucun projet localisé pour ces filtres.', fiche: 'Voir le projet', prix: 'À partir de', inconnu: 'Prix sur demande', source: 'Source de la localisation', erreur: 'Le fond de carte est indisponible. Les fiches restent accessibles.', signaler: 'Signaler une erreur cartographique' },
  en: { liste: 'List', carte: 'Map', titre: 'Explore Tangier', intro: 'Pins use coordinates published by developers.', localises: 'mapped projects', inconnus: 'Exact location to be confirmed', aucun: 'No mapped projects match these filters.', fiche: 'View project', prix: 'From', inconnu: 'Price on request', source: 'Location source', erreur: 'Map tiles are unavailable. Project details are still accessible.', signaler: 'Report a map issue' },
  es: { liste: 'Lista', carte: 'Mapa', titre: 'Explora Tánger', intro: 'Los marcadores usan las coordenadas publicadas por los promotores.', localises: 'proyectos localizados', inconnus: 'Ubicación exacta por confirmar', aucun: 'No hay proyectos localizados con estos filtros.', fiche: 'Ver proyecto', prix: 'Desde', inconnu: 'Precio a consultar', source: 'Fuente de ubicación', erreur: 'El mapa no está disponible. Las fichas siguen accesibles.', signaler: 'Informar de un error del mapa' },
  nl: { liste: 'Lijst', carte: 'Kaart', titre: 'Ontdek Tanger', intro: 'De markeringen gebruiken coördinaten van de projectontwikkelaars.', localises: 'projecten op de kaart', inconnus: 'Exacte locatie nog te bevestigen', aucun: 'Geen gelokaliseerde projecten voor deze filters.', fiche: 'Bekijk project', prix: 'Vanaf', inconnu: 'Prijs op aanvraag', source: 'Bron van locatie', erreur: 'De kaart is niet beschikbaar. Projectdetails blijven toegankelijk.', signaler: 'Meld een kaartprobleem' },
  de: { liste: 'Liste', carte: 'Karte', titre: 'Entdecke Tanger', intro: 'Die Markierungen verwenden die Koordinaten der Bauträger.', localises: 'Projekte auf der Karte', inconnus: 'Genauer Standort noch zu bestätigen', aucun: 'Keine kartierten Projekte für diese Filter.', fiche: 'Projekt ansehen', prix: 'Ab', inconnu: 'Preis auf Anfrage', source: 'Standortquelle', erreur: 'Die Karte ist nicht verfügbar. Projektdetails bleiben zugänglich.', signaler: 'Kartenfehler melden' }
}

export function textesCarte(langue) {
  return textes[langue] ?? textes.fr
}

const commandes = {
  fr: { satellite: 'Satellite', classique: 'Plan', plein: 'Plein écran', fermer: 'Quitter le plein écran', recentrer: 'Recentrer', cle: 'Activez le satellite avec votre clé MapTiler.', choix: 'Explorer les projets', echec: 'Satellite indisponible. Retour au plan classique.' },
  en: { satellite: 'Satellite', classique: 'Map', plein: 'Full screen', fermer: 'Exit full screen', recentrer: 'Recenter', cle: 'Enable satellite with your MapTiler key.', choix: 'Explore projects', echec: 'Satellite unavailable. Switching to street map.' },
  es: { satellite: 'Satélite', classique: 'Plano', plein: 'Pantalla completa', fermer: 'Salir de pantalla completa', recentrer: 'Centrar', cle: 'Activa el satélite con tu clave MapTiler.', choix: 'Explorar proyectos', echec: 'Satélite no disponible. Volviendo al plano.' },
  nl: { satellite: 'Satelliet', classique: 'Kaart', plein: 'Volledig scherm', fermer: 'Volledig scherm sluiten', recentrer: 'Centreren', cle: 'Activeer satelliet met je MapTiler-sleutel.', choix: 'Ontdek projecten', echec: 'Satelliet niet beschikbaar. Terug naar de kaart.' },
  de: { satellite: 'Satellit', classique: 'Karte', plein: 'Vollbild', fermer: 'Vollbild verlassen', recentrer: 'Zentrieren', cle: 'Satellitenansicht mit MapTiler-Schlüssel aktivieren.', choix: 'Projekte entdecken', echec: 'Satellit nicht verfügbar. Zurück zur Karte.' }
}
const cle = (import.meta.env.VITE_MAPTILER_KEY || '').trim()
const centre = [35.765, -5.85]
const attributionOSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
const attributionMT = '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a>'

export default function CarteProgrammes({ projets, langue, ouvrirDetail }) {
  const conteneur = useRef(null)
  const carte = useRef(null)
  const marqueurs = useRef(null)
  const indexMarqueurs = useRef(new Map())
  const [fond, setFond] = useState(cle ? 'satellite' : 'plan')
  const [erreur, setErreur] = useState(false)
  const [echecSatellite, setEchecSatellite] = useState(false)
  const [plein, setPlein] = useState(false)
  const [actif, setActif] = useState(null)
  const texte = textesCarte(langue)
  const ui = commandes[langue] ?? commandes.fr
  const localises = projets.filter(p => localisations[p.id])
  const format = new Intl.NumberFormat(langue)
  const prix = p => p.prix_depart == null ? texte.inconnu : `${format.format(p.prix_depart)} DH`

  function recentrer() {
    const map = carte.current
    if (!map) return
    const positions = localises.map(p => [localisations[p.id].latitude, localisations[p.id].longitude])
    if (positions.length) map.fitBounds(positions, { padding: [55, 55], maxZoom: 15 })
    else map.setView(centre, 12)
  }

  useEffect(() => {
    const map = L.map(conteneur.current, { scrollWheelZoom: false, zoomControl: false, maxZoom: 19 }).setView(centre, 12)
    carte.current = map
    L.control.zoom({ position: 'topright' }).addTo(map)
    L.control.scale({ imperial: false, position: 'bottomright' }).addTo(map)
    marqueurs.current = L.layerGroup().addTo(map)
    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }))
    observer.observe(conteneur.current)
    return () => {
      observer.disconnect()
      map.remove()
      carte.current = null
      marqueurs.current = null
      indexMarqueurs.current.clear()
    }
  }, [])

  // Les marqueurs restent en place lors du changement de fond.
  useEffect(() => {
    const map = carte.current
    if (!map) return
    let annule = false
    let couche = null
    const controller = new AbortController()
    setErreur(false)

    function afficher(url, options) {
      if (annule) return
      couche = L.tileLayer(url, options)
      couche.on('tileerror', () => {
        if (annule) return
        if (fond === 'satellite') {
          setEchecSatellite(true)
          setFond('plan')
        } else setErreur(true)
      })
      couche.addTo(map)
    }

    if (fond === 'satellite' && cle) {
      // TileJSON fournit l'URL, les crédits et les limites du jeu d'images.
      fetch(`https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${encodeURIComponent(cle)}`, { signal: controller.signal })
        .then(r => { if (!r.ok) throw new Error('MapTiler'); return r.json() })
        .then(meta => {
          if (annule) return
          if (!Array.isArray(meta.tiles) || !meta.tiles[0]) throw new Error('TileJSON')
          const url = meta.tiles[0]
          // Les tuiles 512px couvrent une tuile XYZ entière ; les afficher à 256px préserve les coordonnées.
          afficher(url, {
            tileSize: 256, maxZoom: 19, maxNativeZoom: Math.min(19, meta.maxzoom ?? 19),
            minNativeZoom: meta.minzoom ?? 0, tms: meta.scheme === 'tms',
            attribution: meta.attribution || attributionMT,
            detectRetina: false
          })
        })
        .catch(() => {
          if (!annule) { setEchecSatellite(true); setFond('plan') }
        })
    } else {
      afficher('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: attributionOSM })
    }
    return () => {
      annule = true
      controller.abort()
      if (couche) { couche.off(); couche.remove() }
    }
  }, [fond])

  useEffect(() => {
    const map = carte.current
    const groupe = marqueurs.current
    if (!map || !groupe) return
    groupe.clearLayers()
    indexMarqueurs.current.clear()
    setActif(null)
    for (const p of localises) {
      const loc = localisations[p.id]
      const montant = prix(p)
      const etiquette = document.createElement('span')
      etiquette.textContent = montant
      const icone = L.divIcon({ className: 'jina-map-pin', html: etiquette, iconSize: [138, 36], iconAnchor: [69, 42], popupAnchor: [0, -42] })
      const marker = L.marker([loc.latitude, loc.longitude], { icon: icone, title: p.nom, alt: p.nom }).addTo(groupe)
      const popup = document.createElement('div')
      popup.className = 'jina-map-popup'
      const promoteur = document.createElement('small')
      promoteur.textContent = p.promoteur || ''
      const nom = document.createElement('strong')
      nom.textContent = p.nom
      const quartier = document.createElement('p')
      quartier.textContent = p.quartier
      const montantEl = document.createElement('b')
      montantEl.textContent = p.prix_depart == null ? montant : `${texte.prix} ${montant}`
      const bouton = document.createElement('button')
      bouton.type = 'button'
      bouton.textContent = texte.fiche + ' →'
      bouton.addEventListener('click', () => ouvrirDetail(p))
      popup.append(promoteur, nom, quartier, montantEl, bouton)
      marker.bindPopup(popup, { maxWidth: 260, minWidth: 175 })
      marker.on('popupopen', () => setActif(p.id))
      marker.on('popupclose', () => setActif(id => id === p.id ? null : id))
      indexMarqueurs.current.set(p.id, marker)
    }
    recentrer()
  }, [projets, langue, ouvrirDetail])

  useEffect(() => {
    if (!plein) return
    const precedent = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const echap = e => { if (e.key === 'Escape') setPlein(false) }
    window.addEventListener('keydown', echap)
    return () => { document.body.style.overflow = precedent; window.removeEventListener('keydown', echap) }
  }, [plein])

  function choisir(p) {
    const marker = indexMarqueurs.current.get(p.id)
    if (!marker || !carte.current) return
    carte.current.setView(marker.getLatLng(), 16, { animate: true })
    marker.openPopup()
  }

  return (
    <section className="jina-map-section">
      <div className="jina-map-heading">
        <div><h3>{texte.titre}</h3><p className="jina-map-note">{texte.intro}</p></div>
        <span className="jina-map-count">{localises.length} / {projets.length} · {texte.localises}</span>
      </div>
      <div className={`jina-map-layout${plein ? ' jina-map-full' : ''}`}>
        <div className="jina-map-main">
          <div className="jina-map-toolbar">
            <div className="jina-map-modes" role="group" aria-label={texte.carte}>
              <button type="button" disabled={!cle} aria-pressed={fond === 'satellite'} onClick={() => { setEchecSatellite(false); setFond('satellite') }}><Satellite size={18}/>{ui.satellite}</button>
              <button type="button" aria-pressed={fond === 'plan'} onClick={() => { setEchecSatellite(false); setFond('plan') }}><MapIcon size={18}/>{ui.classique}</button>
            </div>
            <div className="jina-map-tools">
              <button type="button" onClick={recentrer} aria-label={ui.recentrer} title={ui.recentrer}><LocateFixed size={20}/></button>
              <button type="button" onClick={() => setPlein(!plein)} aria-label={plein ? ui.fermer : ui.plein} title={plein ? ui.fermer : ui.plein}>{plein ? <Minimize size={20}/> : <Maximize size={20}/>}</button>
            </div>
          </div>
          <div className="jina-map-frame">
            <div className="jina-map-canvas" ref={conteneur} role="region" aria-label={texte.carte}/>
            {fond === 'satellite' && <a className="jina-map-provider" href="https://www.maptiler.com/" target="_blank" rel="noopener noreferrer"><img src="https://api.maptiler.com/resources/logo.svg" alt="MapTiler"/></a>}
          </div>
          {!cle && <p className="jina-map-note" role="status">{ui.cle}</p>}
          {echecSatellite && <p className="jina-map-note" role="status">{ui.echec}</p>}
          {erreur && <p className="jina-map-note" role="status">{texte.erreur}</p>}
          {!localises.length && <p className="jina-map-note">{texte.aucun}</p>}
        </div>
        <aside className="jina-map-list" aria-label={ui.choix}>
          <h4>{ui.choix}</h4>
          {localises.map(p => (
            <article key={p.id} className={`jina-map-card${actif === p.id ? ' is-active' : ''}`}>
              <button type="button" className="jina-map-select" onClick={() => choisir(p)}>
                {p.image ? <img src={p.image} alt="" loading="lazy"/> : <span className="jina-map-thumbnail"><MapPin size={23}/></span>}
                <span><small>{p.promoteur}</small><strong>{p.nom}</strong><small>{p.quartier}</small></span>
                <LocateFixed size={17}/>
              </button>
              <strong className="jina-map-price">{prix(p)}</strong>
              <button type="button" className="jina-map-open" onClick={() => ouvrirDetail(p)}>{texte.fiche}<ArrowUpRight size={16}/></button>
            </article>
          ))}
        </aside>
      </div>
    </section>
  )
}
