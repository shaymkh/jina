// Dates civiles de Tanger, indépendantes du fuseau horaire du voyageur.
const iso = d => d.toISOString().slice(0, 10)
const utc = jour => new Date(jour + 'T00:00:00Z')
export function jourTanger(instant = new Date()) {
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(instant)
  const part = type => parts.find(p => p.type === type).value
  return `${part('year')}-${part('month')}-${part('day')}`
}
function valide(jour) {
  return typeof jour === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(jour) && Number.isFinite(utc(jour).getTime()) && iso(utc(jour)) === jour
}
export function repartirEvenements(evenements, aujourdhui) {
  const finSemaine = utc(aujourdhui)
  finSemaine.setUTCDate(finSemaine.getUTCDate() + (7 - finSemaine.getUTCDay()) % 7)
  const finMois = utc(aujourdhui)
  finMois.setUTCMonth(finMois.getUTCMonth() + 1, 0)
  const groupes = { aujourdHui: [], semaine: [], mois: [] }
  const liste = evenements.filter(e => valide(e.date_debut) && valide(e.date_fin || e.date_debut) && (e.date_fin || e.date_debut) >= e.date_debut)
    .sort((a,b) => a.date_debut.localeCompare(b.date_debut) || String(a.horaires || '').localeCompare(String(b.horaires || '')))
  for (const e of liste) {
    if ((e.date_fin || e.date_debut) < aujourdhui) continue
    if (e.date_debut <= aujourdhui) groupes.aujourdHui.push(e)
    else if (e.date_debut <= iso(finSemaine)) groupes.semaine.push(e)
    else if (e.date_debut <= iso(finMois)) groupes.mois.push(e)
  }
  return groupes
}
