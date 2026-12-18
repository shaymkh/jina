import { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, CarFront, MapPin, Search, Phone, Check, ArrowUpRight, Globe, CalendarDays } from 'lucide-react'
import agences from '../data/agences-location.json'
import textes from '../data/drive-langues.json'
import './Location.css'

const retoursAccueil = {
  fr: 'Retour à l’accueil',
  en: 'Back to home',
  nl: 'Terug naar de startpagina',
  es: 'Volver al inicio',
  de: 'Zurück zur Startseite'
}

const textesDates = {
  fr: {titre: 'Vos dates de location', debut: 'Date de départ', fin: 'Date de retour', aide: 'Les dates seront ajoutées automatiquement à votre demande WhatsApp.', erreur: 'Choisissez des dates valides (retour après le départ).', note: 'Disponibilité et tarif à confirmer auprès de l’agence.', choisir: 'Choisir les dates de location'},
  en: {titre: 'Your rental dates', debut: 'Pick-up date', fin: 'Return date', aide: 'Your dates will be added to your WhatsApp enquiry automatically.', erreur: 'Choose valid dates (return after pick-up).', note: 'Availability and price must be confirmed by the agency.', choisir: 'Choose rental dates'},
  nl: {titre: 'Uw huurdata', debut: 'Ophaaldatum', fin: 'Inleverdatum', aide: 'De data worden automatisch aan uw WhatsApp-aanvraag toegevoegd.', erreur: 'Kies geldige data (inleveren na ophalen).', note: 'Beschikbaarheid en prijs worden door het verhuurbedrijf bevestigd.', choisir: 'Kies huurdata'},
  es: {titre: 'Tus fechas de alquiler', debut: 'Fecha de recogida', fin: 'Fecha de devolución', aide: 'Las fechas se añadirán automáticamente a tu consulta por WhatsApp.', erreur: 'Elige fechas válidas (devolución posterior a la recogida).', note: 'Disponibilidad y precio a confirmar con la agencia.', choisir: 'Elegir fechas de alquiler'},
  de: {titre: 'Ihre Mietdaten', debut: 'Abholdatum', fin: 'Rückgabedatum', aide: 'Die Daten werden automatisch zu Ihrer WhatsApp-Anfrage hinzugefügt.', erreur: 'Wählen Sie gültige Daten (Rückgabe nach Abholung).', note: 'Verfügbarkeit und Preis müssen von der Agentur bestätigt werden.', choisir: 'Mietdaten wählen'}
}

function dateLocale(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function lendemain(date) {
  const d = new Date(`${date}T12:00:00`)
  d.setDate(d.getDate() + 1)
  return dateLocale(d)
}

function dateFr(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'})
}

function normaliser(texte) {
  return String(texte ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M12 2a9.5 9.5 0 0 0-8.3 14.1L2 22l6-1.6A9.5 9.5 0 1 0 12 2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
      <path d="M8 6.7c-.8.1-1.3.8-1.3 1.7 0 3.6 4.2 7.7 7.8 7.8.9 0 1.8-.6 2-1.4l.2-1.1-3-1.4-1.1 1.1c-1.5-.7-2.7-1.9-3.4-3.4l1-1.1L9 6.7Z" fill="currentColor"/>
    </svg>
  )
}

function lienWhatsapp(agence, voiture, debut, fin) {
  const numero = (agence.whatsapp || '').replace(/[^0-9]/g, '')
  if (agence.demo || !/^[1-9][0-9]{7,14}$/.test(numero)) return null
  let message = 'Bonjour, j’ai découvert votre agence via JINA.'
  if (voiture) {
    const modele = [voiture.nom, textes.fr[voiture.couleur], voiture.boite !== 'inconnue' ? textes.fr[voiture.boite] : null].filter(Boolean).join(' ')
    message += ` Je suis intéressé(e) par le modèle ${modele}${voiture.numero ? ` (véhicule ${voiture.numero})` : ''}.`
    if (debut && fin) message += `\nDates de location : du ${dateFr(debut)} au ${dateFr(fin)}.`
    message += '\n\nPourriez-vous me confirmer la disponibilité et le tarif total pour cette période ? Merci.'
  } else {
    if (debut && fin) {
      message += `\nDates de location : du ${dateFr(debut)} au ${dateFr(fin)}.\nPourriez-vous me renseigner sur les véhicules disponibles et le tarif total pour cette période ? Merci.`
    } else {
      message += ' Pourriez-vous me renseigner sur vos véhicules de location ? Merci.'
    }
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`
}

function Photo({ src, alt, taille = 42 }) {
  const [erreur, setErreur] = useState(false)
  return src && !erreur ? <img src={src} alt={alt} loading="lazy" onError={() => setErreur(true)} /> : <CarFront size={taille} strokeWidth={1.4} aria-hidden="true" />
}

export default function Location({ retour, langue = 'fr' }) {
  const t = cle => textes[langue]?.[cle] ?? textes.fr[cle] ?? cle
  const [agenceId, setAgenceId] = useState(null)
  const [recherche, setRecherche] = useState('')
  const [boite, setBoite] = useState('tous')
  const [debut, setDebut] = useState('')
  const [fin, setFin] = useState('')
  const [erreurDates, setErreurDates] = useState(false)
  const debutRef = useRef(null)
  const finRef = useRef(null)
  const d = textesDates[langue] || textesDates.fr
  const aujourdhui = dateLocale()
  const datesValides = Boolean(debut && fin && debut >= aujourdhui && fin > debut)

  function changerDebut(valeur) {
    setDebut(valeur)
    if (fin && (!valeur || fin <= valeur)) setFin('')
    setErreurDates(false)
  }

  function demanderDates() {
    setErreurDates(true)
    const champ = !debut || debut < aujourdhui ? debutRef.current : finRef.current
    champ?.focus()
    champ?.scrollIntoView({block: 'center'})
  }
  const agence = agences.find(a => a.id === agenceId)
  const visibles = agences.filter(a => normaliser([a.nom, a.adresse, ...(a.vehicules || []).map(v => [v.nom, t(v.boite), v.couleur ? t(v.couleur) : ''].join(' '))].join(' ')).includes(normaliser(recherche)))
  const voitures = (agence?.vehicules || []).filter(v => boite === 'tous' || v.boite === boite)
  const contact = agence ? lienWhatsapp(agence, null, datesValides ? debut : null, datesValides ? fin : null) : null

  function ouvrirAgence(id) {
    setAgenceId(id)
    setBoite('tous')
    setErreurDates(false)
    window.scrollTo(0, 0)
  }

  function afficherPrix(v) {
    const prix = v.prix_jour
    return prix !== null && prix !== undefined && prix !== '' && Number.isFinite(Number(prix)) && Number(prix) > 0
      ? `${Number(prix).toLocaleString(langue)} ${v.devise || 'DH'} / ${t('jour')}` : t('surdevis')
  }

  return (
    <main className="drive-page">
      {agence && <button className="drive-back" type="button" onClick={() => ouvrirAgence(null)}>
        <ArrowLeft size={18}/>{t('retourAgences')}
      </button>}
      {!agence ? <>
        <header className="drive-heading drive-hero">
          <div className="drive-hero-content">
            <button className="drive-back drive-back-home" type="button" onClick={retour}>
              <ArrowLeft size={18} aria-hidden="true"/>{retoursAccueil[langue] || retoursAccueil.fr}
            </button>
            <p>JINA DRIVE · TANGER</p>
            <h1>{t('titre')}</h1>
            <span>{t('intro')}</span>
          </div>
          <CarFront className="drive-hero-icon" size={80} strokeWidth={1.4} aria-hidden="true" />
        </header>
        <h2 className="drive-directory-title">{t('annuaire')}</h2>
        <label className="drive-query">
          <Search size={20} aria-hidden="true"/>
          <input type="search" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder={t('rechercheAgence')} aria-label={t('rechercheAgence')}/>
        </label>
        <div className="drive-count">{visibles.length} / {agences.length} · {t('nombreAgences')}</div>
        <section className="drive-agencies" aria-label={t('annuaire')}>
          {visibles.map(a => <article className="drive-agency-card" key={a.id}>
            <button type="button" className={`drive-cover ${a.couverture ? 'has-cover' : ''}`} onClick={() => ouvrirAgence(a.id)} aria-label={`${t('voirAgence')} — ${a.nom}`} style={a.couverture ? {backgroundImage:`linear-gradient(#0002,#0005),url('${a.couverture}')`} : undefined}>
              <span className="drive-logo"><Photo src={a.logo} alt={a.nom}/></span>
              <span className="drive-cover-arrow"><ArrowUpRight size={20}/></span>
            </button>
            <div className="drive-agency-body">
              {a.accord === true && !a.demo && <span className="drive-partner"><Check size={14}/>{t('partenaire')}</span>}
              <h2>{a.nom}</h2>
              {a.adresse && <p className="drive-address"><MapPin size={16}/>{a.adresse}</p>}
              <p className="drive-fleet-count"><CarFront size={17}/>{(a.vehicules || []).length} {t('resultats')}</p>
              <button type="button" className="drive-primary" onClick={() => ouvrirAgence(a.id)}>{t('voirAgence')}<ArrowRight size={18}/></button>
            </div>
          </article>)}
        </section>
        {!visibles.length && <p className="drive-empty">{t('aucuneAgence')}</p>}
      </> : <>
        <header className="drive-profile">
          <div className="drive-profile-main">
            <span className="drive-logo"><Photo key={agence.id} src={agence.logo} alt={agence.nom}/></span>
            <div>
              <p className="drive-kicker">JINA DRIVE · TANGER</p>
              <h1>{agence.nom}</h1>
              {agence.accord === true && !agence.demo && <span className="drive-partner"><Check size={14}/>{t('partenaire')}</span>}
            </div>
          </div>
          {agence.adresse && <p className="drive-address"><MapPin size={17}/>{agence.adresse}</p>}
          {agence.telephone && <a className="drive-phone" href={`tel:${agence.telephone.replace(/[^+0-9]/g,'')}`}><Phone size={17}/>{agence.telephone}</a>}
          <div className="drive-profile-links">
            {agence.adresse && <a className="drive-secondary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(agence.nom+' '+agence.adresse)}`} target="_blank" rel="noopener noreferrer"><MapPin size={17}/>{t('itineraire')}</a>}
            {agence.site_web && <a className="drive-secondary" href={agence.site_web} target="_blank" rel="noopener noreferrer"><Globe size={17}/>{t('site')}</a>}
            {contact && <a className="drive-secondary" href={contact} target="_blank" rel="noopener noreferrer"><WhatsappIcon/>WhatsApp</a>}
          </div>
        </header>
        <section className="drive-dates" aria-labelledby="drive-dates-title">
          <div className="drive-dates-heading">
            <CalendarDays size={23} strokeWidth={1.7} aria-hidden="true"/>
            <h2 id="drive-dates-title">{d.titre}</h2>
          </div>
          <div className="drive-dates-fields">
            <label>
              <span>{d.debut}</span>
              <input ref={debutRef} type="date" min={aujourdhui} value={debut}
                onChange={e => changerDebut(e.target.value)} aria-invalid={erreurDates && (!debut || debut < aujourdhui)} aria-describedby="drive-dates-aide"/>
            </label>
            <label>
              <span>{d.fin}</span>
              <input ref={finRef} type="date" min={lendemain(debut && debut >= aujourdhui ? debut : aujourdhui)} value={fin}
                onChange={e => { setFin(e.target.value); setErreurDates(false) }} aria-invalid={erreurDates && (!fin || fin <= debut)} aria-describedby="drive-dates-aide"/>
            </label>
          </div>
          <p id="drive-dates-aide">{d.aide} {d.note}</p>
          {erreurDates && !datesValides && <p className="drive-dates-error" role="alert">{d.erreur}</p>}
        </section>
        <div className="drive-section-title"><h2>{t('catalogue')}</h2><span>{voitures.length} {t('resultats')}</span></div>
        <div className="drive-pills" aria-label={t('transmission')}>
          {['tous','automatique','manuelle','inconnue'].map(b => <button key={b} type="button" aria-pressed={boite === b} onClick={() => setBoite(b)} className={boite === b ? 'active' : ''}>{t(b)}</button>)}
        </div>
        <section className="drive-cars" aria-label={t('catalogue')}>
          {voitures.map(v => {
            const lien = lienWhatsapp(agence, v, datesValides ? debut : null, datesValides ? fin : null)
            const nom = [v.nom, v.couleur ? t(v.couleur) : '', v.numero ? `${t('vehicule')} ${v.numero}` : ''].filter(Boolean).join(' · ')
            return <article className="drive-car-card" key={v.id}>
              <div className="drive-car-photo"><Photo src={v.image} alt={nom} taille={46}/></div>
              <div className="drive-car-info">
                <h3>{v.nom}</h3>
                <p>{[v.couleur ? t(v.couleur) : '', v.numero ? `${t('vehicule')} ${v.numero}` : '', t(v.boite)].filter(Boolean).join(' · ')}</p>
                <strong>{afficherPrix(v)}</strong>
                {(v.caution || v.assurance || v.kilometrage || v.conditions) && <details className="drive-terms"><summary>{t('conditions')}</summary>{['caution','assurance','kilometrage','conditions'].filter(k => v[k]).map(k => <p key={k}>{t(k)} : {v[k]}</p>)}</details>}
              </div>
              {lien ? (datesValides ? <a className="drive-whatsapp" href={lien} target="_blank" rel="noopener noreferrer" title={`${t('contactVoiture')} : ${nom}`} aria-label={`${t('contactVoiture')} : ${nom}`}><WhatsappIcon/></a> : <button type="button" className="drive-whatsapp drive-whatsapp-dates" onClick={demanderDates} title={d.choisir} aria-label={`${d.choisir} — ${nom}`}><WhatsappIcon/></button>) : <span className="drive-no-contact">{t('contactAbsent')}</span>}
            </article>
          })}
        </section>
        {!voitures.length && <p className="drive-empty">{t('aucun')}</p>}
        <p className="drive-note">{t('note')}</p>
      </>}
    </main>
  )
}
