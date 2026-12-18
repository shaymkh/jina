// Open-Meteo : prototype non commercial. Ne pas mettre de clé payante dans le navigateur.
export const URL_METEO = 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
 latitude:'35.76', longitude:'-5.80', timezone:'Africa/Casablanca', forecast_days:'16',
 daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_gusts_10m_max',
 temperature_unit:'celsius',wind_speed_unit:'kmh'
}).toString()
export function classerMeteo({code,max,pluie,rafales}) {
 // Seuils prudents du planificateur, pas des alertes météo officielles.
 if (![code,max,pluie,rafales].every(Number.isFinite)) return 'inconnu'
 if (rafales >= 50) return 'vent'
 if (code >= 51 || pluie >= 50) return 'pluie'
 if (max >= 32) return 'chaud'
 return 'soleil'
}
export function lirePrevisions(data) {
 const d=data?.daily
 if (!Array.isArray(d?.time) || !d.time.length) throw new Error('Prévisions absentes')
 const dates={}
 d.time.forEach((date,i)=>{
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return
  const v={code:d.weather_code?.[i],max:d.temperature_2m_max?.[i],min:d.temperature_2m_min?.[i],pluie:d.precipitation_probability_max?.[i],rafales:d.wind_gusts_10m_max?.[i]}
  const mode=classerMeteo(v)
  if(mode!=='inconnu' && Number.isFinite(v.min)) dates[date]={...v,mode}
 })
 if (!Object.keys(dates).length) throw new Error('Prévisions incomplètes')
 return dates
}
export async function chargerMeteo(signal,fetcher=fetch) {
 const r=await fetcher(URL_METEO,{signal})
 if(!r.ok) throw new Error('HTTP '+r.status)
 return lirePrevisions(await r.json())
}
