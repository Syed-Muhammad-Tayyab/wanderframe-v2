import { site } from '../data/site'

/** React 19 hoists <title>/<meta> rendered anywhere into <head>. */
export default function Seo({ title, description, image }) {
  const full = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`
  return (
    <>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={full} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
    </>
  )
}
