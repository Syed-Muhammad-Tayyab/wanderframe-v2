/** Viewfinder corner marks — the Wanderframe motif. Wrap any media with it. */
export default function Frame({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`frame ${className}`} {...rest}>
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />
      {children}
    </Tag>
  )
}
