import { landscapes } from '../data/landscapes'
import { experiences } from '../data/experiences'
import { guide } from '../data/guide'

const index = [
  ...landscapes.map((l) => ({
    type: 'Destination', title: l.title, to: `/destinations/${l.slug}`, image: l.hero,
    text: [l.tagline, l.overview.join(' '), l.activities.join(' '), l.seasons.join(' '), l.highlights.map((h) => h.title + ' ' + h.text).join(' ')].join(' '),
  })),
  ...experiences.map((e) => ({
    type: 'Experience', title: e.title, to: `/experiences#${e.slug}`, image: e.image,
    text: [e.text, e.ideas.join(' ')].join(' '),
  })),
  ...guide.map((g) => ({
    type: 'Travel guide', title: g.title, to: `/guide#${g.id}`, image: g.image,
    text: [g.intro, ...(g.items || []).map((i) => i.title + ' ' + i.text), ...(g.seasonal || []).map((s) => s.season + ' ' + s.text)].join(' '),
  })),
]

export function search(query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return index
    .map((item) => {
      const title = item.title.toLowerCase()
      const body = item.text.toLowerCase()
      let score = 0
      for (const t of terms) {
        if (title.includes(t)) score += 5
        else if (body.includes(t)) score += 1
        else return null
      }
      return { ...item, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
}

export const suggestions = ['lake', 'autumn', 'wildlife', 'sunrise', 'safety', 'family']
