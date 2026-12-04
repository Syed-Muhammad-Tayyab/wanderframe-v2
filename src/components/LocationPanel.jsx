import { useEffect, useState } from 'react'

/*
  Shown only when a destination has verified coordinates (see data/landscapes.js).
  Map: OpenStreetMap embed (no key). Weather: Open-Meteo forecast API (free, no key).
*/
const codes = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Freezing fog',
  51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 80: 'Rain showers', 81: 'Rain showers', 82: 'Violent rain showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail',
}

function Weather({ lat, lng }) {
  const [state, setState] = useState({ status: 'loading' })
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => setState({ status: 'ok', data: d.current }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ status: 'error' }) })
    return () => ctrl.abort()
  }, [lat, lng])

  if (state.status === 'loading') return <p className="t-sm" role="status">Loading current weather…</p>
  if (state.status === 'error') return <p className="t-sm">Current weather isn’t available right now. Check a local forecast before you set out.</p>
  const c = state.data
  return (
    <div>
      <p className="t-lg">{Math.round(c.temperature_2m)}°C</p>
      <p className="t-sm mt-2">{codes[c.weather_code] || 'Current conditions'}, wind {Math.round(c.wind_speed_10m)} km/h</p>
      <p className="t-note mt-2">Weather data by Open-Meteo.com</p>
    </div>
  )
}

export default function LocationPanel({ location }) {
  if (!location?.lat || !location?.lng) return null
  const { lat, lng, name, note } = location
  const d = 0.08
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d / 1.6}%2C${lng + d}%2C${lat + d / 1.6}&layer=mapnik&marker=${lat}%2C${lng}`
  return (
    <section className="section-tight" aria-labelledby="loc-h">
      <div className="wrap grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 id="loc-h" className="t-lg mb-6">Where it is</h2>
          <iframe title={`Map of ${name}`} src={src} className="w-full aspect-[16/10] rounded-md border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="t-sm link-line mt-3 inline-block" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=12/${lat}/${lng}`} target="_blank" rel="noreferrer">Open larger map</a>
        </div>
        <div className="grid gap-8 content-start">
          <div><p className="t-sm text-[var(--color-slate)]">Location</p><p className="t-md mt-2">{name}</p>{note && <p className="mt-3">{note}</p>}</div>
          <div><p className="t-sm text-[var(--color-slate)] mb-2">Weather now</p><Weather lat={lat} lng={lng} /></div>
        </div>
      </div>
    </section>
  )
}
