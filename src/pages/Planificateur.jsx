import { useState, useEffect } from 'react'
import { Sparkles, ArrowLeft, ArrowRight, CloudRain, Sun, Wind, CalendarDays, MapPin, Phone, ArrowUp, ArrowDown, Trash2, Printer, Share2, Download } from 'lucide-react'
import restaurants from '../data/restaurants.json'
import plages from '../data/plages-etablissements.json'
import activites from '../data/activites-etablissements.json'
import shopping from '../data/shopping-lieux.json'
import sport from '../data/sport-etablissements.json'
import { construireCatalogue, genererProgramme, genererJour, admissible } from '../data/sejour-planificateur.mjs'
import { chargerMeteo } from '../data/meteo-tanger.mjs'
import textes from '../data/planificateur-langues.json'
import './Planificateur.css'
const catalogue = construireCatalogue({restaurants,plages,activites,shopping,sport})
const trouver = cle => catalogue.find(l=>l.cle===cle)
const CLE = 'jina-planificateur-v1'
export function textePlan(langue,cle) { return textes[langue]?.[cle] ?? textes.fr[cle] ?? cle }
function aujourdHui() { const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); const p=Object.fromEntries(parts.map(x=>[x.type,x.value])); return `${p.year}-${p.month}-${p.day}` }
const initial = () => ({groupe:'seul',ages:'',duree:'jour',debut:aujourdHui(),rythme:'equilibre',budget:'moyen',envies:['culture','gastronomie'],transport:'taxi'})
function charger() { try { const s=JSON.parse(localStorage.getItem(CLE)||'null'); return {p:{...initial(),...s?.p},meteo:s?.meteo||'soleil',jours:Array.isArray(s?.jours)?s.jours:[]} } catch {return {p:initial(),meteo:'soleil',jours:[]}} }
const questions = [['groupe',['seul','couple','famille','amis','aines']],['duree',['demi','jour','weekend','semaine']],['rythme',['calme','equilibre','dense']],['budget',['eco','moyen','confort']],['envies',['plage','culture','sport','detente','shopping','gastronomie','fetes']]]
const meteos = [['soleil',Sun],['pluie',CloudRain],['chaud',Sun],['vent',Wind]]
export default function Planificateur({langue='fr',ouvrirCategorie}) {
 const [s,setS]=useState(charger)
 const [etape,setEtape]=useState(0)
 const [jour,setJour]=useState(0)
 const [edition,setEdition]=useState(()=>!s.jours.length)
 const [erreur,setErreur]=useState(false)
 const [autoMeteo,setAutoMeteo]=useState(true)
 const [previsions,setPrevisions]=useState({})
 const [etatMeteo,setEtatMeteo]=useState('chargement')
 const [actualisation,setActualisation]=useState(0)
 useEffect(()=>{
   const controller=new AbortController(); let actif=true
   setEtatMeteo('chargement'); setPrevisions({})
   const timeout=setTimeout(()=>controller.abort(),10000)
   chargerMeteo(controller.signal).then(data=>{if(actif){setPrevisions(data);setEtatMeteo('ok')}}).catch(()=>{if(actif)setEtatMeteo('erreur')}).finally(()=>clearTimeout(timeout))
   return ()=>{actif=false;clearTimeout(timeout);controller.abort()}
 },[actualisation])
 const t=cle=>textePlan(langue,cle)
 const p=s.p; const j=s.jours[jour]; const q=questions[etape]
 useEffect(()=>{try{localStorage.setItem(CLE,JSON.stringify(s));setErreur(false)}catch{setErreur(true)}},[s])
 function modifier(cle,valeur) {setS(old=>({...old,p:{...old.p,[cle]:valeur}}))}
 function choisir(valeur) {if(q[0]==='envies') modifier('envies',p.envies.includes(valeur)?p.envies.filter(x=>x!==valeur):[...p.envies,valeur]);else modifier(q[0],valeur)}
 function lancer() {if(!/^\d{4}-\d{2}-\d{2}$/.test(p.debut)||!Number.isFinite(Date.parse(p.debut)))return;setS(old=>({...old,jours:genererProgramme(catalogue,old.p,autoMeteo ? date=>previsions[date]?.mode||'inconnu' : old.meteo)}));setJour(0);setEdition(false)}
 function refaire(meteo) {setS(old=>({...old,jours:old.jours.map((d,i)=>i===jour?genererJour(catalogue,old.p,meteo,i,old.jours.filter((_,k)=>k!==i).flatMap(d=>d.etapes.map(e=>e.cle))):d)}))}
 function majEtapes(fn) {setS(old=>({...old,jours:old.jours.map((d,i)=>{if(i!==jour)return d;const etapes=fn(d.etapes);return {...d,etapes,secours:etapes.some(e=>e.cle===d.secours)?null:d.secours}})}))}
 function deplacer(i,sens) {majEtapes(etapes=>{const n=i+sens;if(n<0||n>=etapes.length)return etapes;const a=[...etapes];if(!admissible(trouver(a[n].cle),p,j.meteo,a[i].heure)||!admissible(trouver(a[i].cle),p,j.meteo,a[n].heure))return a;[a[i],a[n]]=[{...a[n],heure:a[i].heure},{...a[i],heure:a[n].heure}];return a})}
 function remplacer(i,cle) {if(!cle)return;majEtapes(a=>a.map((e,k)=>i===k?{...e,cle}:e))}
 const locale={fr:'fr-FR',en:'en-GB',es:'es-ES',nl:'nl-NL',de:'de-DE'}[langue]||'fr-FR'
 function blocMeteo(date,appliquer=false) {
   const v=previsions[date]
   const Icon=v?.mode==='pluie'?CloudRain:v?.mode==='vent'?Wind:Sun
   return <div className="plan-meteo-live">
     <div className="plan-meteo-title"><span>{t('meteoReelle')} · Tanger</span><button type="button" className="plan-secondary" disabled={etatMeteo==='chargement'} onClick={()=>setActualisation(i=>i+1)}>{t('actualiserMeteo')}</button></div>
     <p className="plan-note">{format(date)}</p>
     {etatMeteo==='chargement'?<p role="status">{t('meteoChargement')}</p>:v?<><div className="plan-meteo-info"><Icon size={34} strokeWidth={1.5}/><strong>{Math.round(v.max)}° / {Math.round(v.min)}°</strong><span>{t(v.mode)}</span></div><div className="plan-meteo-mesures"><span>{t('risquePluie')} : {v.pluie}%</span><span>{t('rafales')} : {Math.round(v.rafales)} km/h</span></div>{appliquer&&<button type="button" className="sejour-action" onClick={()=>refaire(v.mode)}>{t('adapterMeteo')}</button>}</>:<p role="status">{t(etatMeteo==='erreur'?'meteoErreur':'meteoHorizon')}</p>}
     <p className="plan-note">{t('meteoPrudence')} · <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></p>
   </div>
 }
 const format=d=>!d?'':new Date(d+'T12:00:00').toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long'})
 const texte=()=>[t('titre'),...s.jours.flatMap(d=>['',format(d.date)+' · '+t(d.meteo),...d.etapes.flatMap(e=>{const l=trouver(e.cle);return l?[`${e.heure} — ${l.nom} (${t('confirmer')})`]:[]}),`${t('planB')}: ${trouver(d.secours)?.nom||t('aucun')}`]),'',t('note')].join('\n')
 function telecharger(){const url=URL.createObjectURL(new Blob([texte()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='JINA-programme.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function liens(l) {if(!l)return null;return <div className="plan-liens">{l.telephone&&<a href={'tel:'+l.telephone}><Phone size={15}/>{t('contact')}</a>}{typeof l.site_web==='string'&&/^https?:\/\//.test(l.site_web)&&<a href={l.site_web} target="_blank" rel="noreferrer">{t('site')}</a>}<button type="button" onClick={()=>ouvrirCategorie?.(l.rubrique)}>{t('rubrique')} <ArrowRight size={14}/></button>{l.adresse&&<a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(l.nom+' '+l.adresse+' Maroc')} target="_blank" rel="noreferrer"><MapPin size={15}/>{t('localiser')}</a>}</div>}
 return <div className="planificateur">
 {edition?<div className="plan-question">
 <div className="plan-top"><span>{t('question')} {etape+1} / 5</span><span>{Math.round((etape+1)/5*100)} %</span></div><div className="plan-progress"><span style={{width:`${(etape+1)*20}%`}}/></div>
 <h3>{t('q_'+q[0])}</h3><div className="plan-options">{q[1].map(v=><button type="button" key={v} aria-pressed={q[0]==='envies'?p.envies.includes(v):p[q[0]]===v} onClick={()=>choisir(v)}>{t(v)}</button>)}</div>
 {etape===0&&p.groupe==='famille'&&<label>{t('ages')}<input value={p.ages} onChange={e=>modifier('ages',e.target.value)} placeholder="3, 8, 12"/></label>}
 {etape===1&&<label>{t('debut')}<input type="date" value={p.debut} onChange={e=>modifier('debut',e.target.value)}/></label>}
 {etape===4&&<><label>{t('transport')}<select value={p.transport} onChange={e=>modifier('transport',e.target.value)}>{['voiture','chauffeur','taxi','pied'].map(v=><option key={v} value={v}>{t(v)}</option>)}</select></label>{blocMeteo(p.debut)}<div className="plan-weather"><button type="button" aria-pressed={autoMeteo} onClick={()=>setAutoMeteo(true)}><Sparkles size={18}/>{t('modeAuto')}</button></div><p className="plan-label">{t('meteo')}</p><div className="plan-weather">{meteos.map(([m,Icon])=><button key={m} type="button" aria-pressed={!autoMeteo&&s.meteo===m} onClick={()=>{setAutoMeteo(false);setS(old=>({...old,meteo:m}))}}><Icon size={20}/>{t(m)}</button>)}</div><p className="plan-note">{t(autoMeteo?'autoNote':'meteoNote')}</p></>}
 <div className="plan-nav"><button type="button" className="plan-secondary" disabled={etape===0} onClick={()=>setEtape(i=>i-1)}><ArrowLeft size={17}/>{t('retour')}</button>{etape<4?<button className="sejour-action" type="button" disabled={etape===1&&!p.debut} onClick={()=>setEtape(i=>i+1)}>{t('continuer')}<ArrowRight size={17}/></button>:<button className="sejour-action" type="button" disabled={!p.envies.length||(autoMeteo&&etatMeteo==='chargement')} onClick={lancer}><Sparkles size={18}/>{t('generer')}</button>}</div>{s.jours.length>0&&<button type="button" className="plan-secondary" onClick={()=>setEdition(false)}>{t('voirProgramme')}</button>}
 </div>:<>
 <div className="plan-result-head"><div><p className="plan-kicker">JINA TRIP · {t('programme')}</p><h3>{t('titre')}</h3><p>{t(p.groupe)} · {t(p.duree)} · {t(p.rythme)} · {t(p.budget)}</p></div><button type="button" className="plan-secondary" onClick={()=>{setEtape(0);setEdition(true)}}>{t('modifier')}</button></div>
 <div className="plan-days">{s.jours.map((d,i)=><button type="button" key={d.date} aria-pressed={jour===i} onClick={()=>setJour(i)}>{t('jourLabel')} {i+1}</button>)}</div>
 {j&&<><div className="plan-dayhead"><h3>{format(j.date)}</h3>{blocMeteo(j.date,true)}<p className="plan-note">{t('programmeMeteo')} : {t(j.meteo)}</p><div className="plan-weather">{meteos.map(([m,Icon])=><button type="button" key={m} aria-pressed={j.meteo===m} onClick={()=>refaire(m)}><Icon size={18}/>{t(m)}</button>)}</div><button className="plan-secondary" type="button" onClick={()=>refaire('pluie')}><CloudRain size={18}/>{t('ilPleut')}</button><p className="plan-note">{t('recalcul')}</p></div>
 <div className="plan-timeline">{j.etapes.map((e,i)=>{const l=trouver(e.cle);if(!l)return null;const alternatives=catalogue.filter(x=>x.cle!==e.cle&&!j.etapes.some(z=>z.cle===x.cle)&&admissible(x,p,j.meteo,e.heure));return <article className="plan-stop" key={e.heure}><time>{e.heure}</time><div className="plan-stop-content">{l.image&&<img src={l.image} alt="" loading="lazy"/>}<div><small>{t(l.envie)}</small><h4>{l.nom}</h4>{l.adresse&&<p>{l.adresse}</p>}<p className="plan-note">{t('confirmer')}</p>{liens(l)}</div><div className="plan-edit"><button type="button" aria-label={t('monter')} disabled={i===0||!admissible(trouver(j.etapes[i-1]?.cle)||l,p,j.meteo,e.heure)||!admissible(l,p,j.meteo,j.etapes[i-1]?.heure)} onClick={()=>deplacer(i,-1)}><ArrowUp size={17}/></button><button type="button" aria-label={t('descendre')} disabled={i===j.etapes.length-1||!admissible(trouver(j.etapes[i+1]?.cle)||l,p,j.meteo,e.heure)||!admissible(l,p,j.meteo,j.etapes[i+1]?.heure)} onClick={()=>deplacer(i,1)}><ArrowDown size={17}/></button><button type="button" aria-label={t('supprimer')} onClick={()=>majEtapes(a=>a.filter((_,k)=>k!==i))}><Trash2 size={17}/></button><select aria-label={t('remplacer')} value="" onChange={ev=>remplacer(i,ev.target.value)}><option value="">{t('remplacer')}</option>{alternatives.map(a=><option key={a.cle} value={a.cle}>{a.nom}</option>)}</select></div></div></article>})}</div>
 {!j.etapes.length&&<p>{t('aucun')}</p>}
 <div className="plan-b"><CloudRain size={23}/><div><strong>{t('planB')}</strong><p>{trouver(j.secours)?.nom||t('aucun')}</p>{liens(trouver(j.secours))}</div></div>
 <p className="plan-note">{t('note')}</p><p className="plan-note">{t('budgetNote')}</p>{p.groupe==='famille'&&<p className="plan-note">{t('enfantsNote')}</p>}{p.groupe==='aines'&&<p className="plan-note">{t('ainesNote')}</p>}
 {['voiture','chauffeur'].includes(p.transport)&&<div className="plan-liens"><button type="button" onClick={()=>ouvrirCategorie?.(p.transport==='voiture'?'location':'annuaire')}>{t(p.transport==='voiture'?'locationLien':'chauffeurLien')} <ArrowRight size={14}/></button></div>}
 </>}
 <div className="plan-share"><a className="sejour-action" href={'https://wa.me/?text='+encodeURIComponent(texte())} target="_blank" rel="noreferrer"><Share2 size={18}/>{t('partager')}</a><button type="button" className="plan-secondary" onClick={()=>window.print()}><Printer size={18}/>PDF</button><button type="button" className="plan-secondary" onClick={telecharger}><Download size={18}/>{t('horsConnexion')}</button></div>
 <div className="plan-print-all">{s.jours.map(d=><section key={d.date}><h3>{format(d.date)} · {t(d.meteo)}</h3>{d.etapes.map(e=><p key={e.heure}>{e.heure} — {trouver(e.cle)?.nom} · {t('confirmer')}</p>)}<p>{t('planB')}: {trouver(d.secours)?.nom||t('aucun')}</p></section>)}<p>{t('note')}</p></div>
 </>}
 <p className="plan-note">{t(erreur?'stockageErreur':'stockage')}</p>
 </div>
}
