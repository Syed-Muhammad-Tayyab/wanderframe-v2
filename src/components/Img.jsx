import { forwardRef, useEffect, useRef, useState } from 'react'
import { getMedia, srcSet } from '../lib/media'

/**
 * Responsive <picture> with AVIF + WebP sources, a blurred placeholder and
 * dominant-colour background so layout never jumps.
 */
const Img = forwardRef(function Img(
  { slug, sizes = '100vw', className = '', imgClassName = '', style, imgStyle, priority = false, alt, credit = false, ...rest },
  ref,
) {
  const m = getMedia(slug)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)
  const fallbackW = m.widths[Math.min(2, m.widths.length - 1)]

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) setLoaded(true)
  }, [slug])

  return (
    <picture
      ref={ref}
      className={`img ${className}`}
      style={{ backgroundColor: m.color, backgroundImage: loaded ? undefined : `url(${m.lqip})`, ...style }}
      {...rest}
    >
      <source type="image/avif" srcSet={srcSet(m, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(m, 'webp')} sizes={sizes} />
      <img
        ref={imgRef}
        src={`${m.base}-${fallbackW}.webp`}
        alt={alt ?? m.alt}
        width={m.width}
        height={m.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable="false"
        onLoad={() => setLoaded(true)}
        className={`${loaded ? 'is-loaded' : ''} ${imgClassName}`}
        style={imgStyle}
      />
      {credit && <span className="img-credit">Photo: {m.credit}</span>}
    </picture>
  )
})

export default Img
