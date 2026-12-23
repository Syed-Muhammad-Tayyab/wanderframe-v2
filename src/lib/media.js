import data from '../data/media.json'

// Files in public/ need the site's base path ('/' normally, '/wanderframe-v2/' on GitHub Pages).
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')

const media = Object.fromEntries(Object.entries(data).map(([slug, m]) => [slug, { ...m, base: asset(m.base) }]))

export const getMedia = (slug) => {
  const m = media[slug]
  if (!m) throw new Error(`Unknown media slug: ${slug}`)
  return m
}

export const srcSet = (m, ext) => m.widths.map((w) => `${m.base}-${w}.${ext} ${w}w`).join(', ')

/** Closest generated width to the requested one (for WebGL textures, og images...) */
export const srcAt = (slug, width = 960, ext = 'webp') => {
  const m = getMedia(slug)
  const w = m.widths.reduce((a, b) => (Math.abs(b - width) < Math.abs(a - width) ? b : a))
  return `${m.base}-${w}.${ext}`
}

export const allMedia = media

export const video = {
  'beach-dusk': {
    alt: 'Two deck chairs on an empty beach as waves roll in under a cloudy golden sunset',
    poster: asset('/media/video/beach-dusk-poster.webp'),
    sources: [
      { src: asset('/media/video/beach-dusk-720.webm'), type: 'video/webm' },
      { src: asset('/media/video/beach-dusk-720.mp4'), type: 'video/mp4', media: '(max-width: 900px)' },
      { src: asset('/media/video/beach-dusk-1080.mp4'), type: 'video/mp4' },
    ],
  },
}
