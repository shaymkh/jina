// Métadonnées de planification : seules les fiches présentes dans les JSON JINA sont utilisées.
// Zone, ambiance et accessibilité = hypothèses de classement, pas des données vérifiées.
const lieux = [
 ['activites','kasbah','culture','centre',false,false],
 ['activites','legation','culture','centre',true,true],
 ['activites','perdicaris','detente','ouest',false,false],
 ['activites','mendoubia','detente','centre',false,false],
 ['activites','cap-spartel','culture','ouest',false,false],
 ['activites','grottes-hercule','culture','ouest',false,false],
 ['plages','plage-municipale','plage','centre',false,false],
 ['plages','achakkar','plage','ouest',false,false],
 ['plages','merkala','plage','centre',false,false],
 ['plages','dalia','plage','est',false,false],
 ['shopping','tanger-city-mall','shopping','centre',true,true],
 ['shopping','socco-alto','shopping','ouest',true,true],
 ['shopping','ibn-batouta','shopping','centre',true,true],
 ['restaurants','27','gastronomie','centre',true,true],
 ['restaurants','28','gastronomie','centre',true,true],
 ['restaurants','1','gastronomie','centre',true,true],
 ['restaurants','6','gastronomie','centre',true,true],
 ['restaurants','9','gastronomie','centre',true,true],
 ['restaurants','18','gastronomie','centre',true,true],
 ['restaurants','4','gastronomie','est',true,true],
]
export function construireCatalogue(bases) {
 const catalogue = lieux.flatMap(([rubrique,id,envie,zone,abrite,calme]) => {
   const fiche = (bases[rubrique] || []).find(x => String(x.id) === id)
   return fiche?.nom ? [{...fiche, cle:rubrique+':'+id,rubrique,envie,zone,abrite,calme}] : []
 })
 // Les nouvelles fiches de sport sont prises en compte si le type est connu.
 const sports = {'spa':['detente',true], 'hammam':['detente',true], 'pilates':['sport',true], 'salle-sport':['sport',true], 'padel':['sport',false], 'tennis':['sport',false], 'boxe':['sport',true], 'foot-salle':['sport',true], 'arts-martiaux':['sport',true], 'golf':['sport',false], 'paddle':['sport',false], 'plongee':['sport',false], 'equitation':['sport',false]}
 for (const fiche of bases.sport || []) {
   const type = sports[fiche.categorie]; if (!fiche.nom || !type) continue
   catalogue.push({...fiche,cle:'sport:'+fiche.id,rubrique:'sport',envie:type[0],zone:'inconnue',abrite:type[1],calme:false})
 }
 return catalogue
}
export const durees = {demi:1,jour:1,weekend:2,semaine:7}
export function admissible(lieu,p,meteo,heure='10:00') {
 if (!lieu) return false
 if (lieu.rubrique==='restaurants') {
   const tier=Number(lieu.categorie_financiere); const max={eco:1,moyen:2,confort:4}[p.budget]||2
   if (!tier || tier>max) return false
 }
 if ((meteo==='inconnu'||meteo==='pluie'||meteo==='vent'||(meteo==='chaud'&&heure>='12:00'&&heure<'17:00'))&&!lieu.abrite) return false
 if (p.groupe==='aines'&&!lieu.calme) return false
 if (p.transport==='pied'&&lieu.zone!=='centre') return false
 return true
}
export function dateJour(debut,i) {
 const d=new Date(debut+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+i); return d.toISOString().slice(0,10)
}
export function genererJour(catalogue,p,meteo,index,precedents=[]) {
 const petits = p.groupe==='famille' && String(p.ages||'').split(/[,; ]+/).some(a=>a!=='' && Number.isFinite(Number(a)) && Number(a)>=0 && Number(a)<6)
 const rythme = p.groupe==='aines'||petits ? 'calme' : p.rythme
 const heures = p.duree==='demi' ? (rythme==='dense'?['09:30','11:00','13:00']:['10:00','12:30']) : rythme==='calme'?['10:00','13:00','17:00']:rythme==='dense'?['09:00','11:00','13:00','16:00','19:30']:['10:00','13:00','16:00','19:30']
 const repas = new Set(['12:30','13:00','19:30'])
 const utilises=new Set(); const etapes=[]; let zone=null
 const choix=(heure,repasVoulu,secours=false)=>{
   let candidats=catalogue.filter(l=>!utilises.has(l.cle)&&admissible(l,p,meteo,heure)&&(!secours||l.abrite)&&(repasVoulu?l.rubrique==='restaurants':l.rubrique!=='restaurants'))
   if (!candidats.length&&!repasVoulu) candidats=catalogue.filter(l=>!utilises.has(l.cle)&&admissible(l,p,meteo,heure)&&(!secours||l.abrite))
   const score=l=>(p.envies.includes(l.envie)?8:0)+(zone&&l.zone===zone?4:0)-(precedents.includes(l.cle)?6:0)+(p.groupe==='famille'&&['plage','detente'].includes(l.envie)?2:0)+(p.groupe==='couple'&&l.envie==='detente'?2:0)
   candidats.sort((a,b)=>score(b)-score(a)||a.cle.localeCompare(b.cle)); return candidats[0]
 }
 for (const heure of heures) {
   const l=choix(heure,repas.has(heure)); if(!l) continue
   utilises.add(l.cle); zone=l.zone; etapes.push({heure,cle:l.cle})
 }
 const secours=choix('15:00',false,true)
 return {date:dateJour(p.debut,index),meteo,etapes,secours:secours?.cle||null}
}
export function genererProgramme(catalogue,p,meteo) {
 const jours=[]; const visites=[]
 for(let i=0;i<durees[p.duree];i++) { const mode=typeof meteo==='function'?meteo(dateJour(p.debut,i)):meteo; const j=genererJour(catalogue,p,mode,i,visites); jours.push(j); visites.push(...j.etapes.map(e=>e.cle)) }
 return jours
}
