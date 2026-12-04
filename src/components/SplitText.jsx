/**
 * Splits text into masked lines (one per array item / '\n') and optionally words,
 * so GSAP can slide them up from behind the mask. Screen readers get the plain text.
 */
export default function SplitText({ text, as: Tag = 'span', className = '', by = 'line' }) {
  const lines = Array.isArray(text) ? text : String(text).split('\n')
  return (
    <Tag className={className} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span className="split-line" aria-hidden="true" key={i}>
          {by === 'word'
            ? line.split(' ').map((w, j) => (
                <span className="split-inner" key={j} style={{ marginRight: '0.22em' }}>
                  {w}
                </span>
              ))
            : <span className="split-inner">{line}</span>}
        </span>
      ))}
    </Tag>
  )
}
