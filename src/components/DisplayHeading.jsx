/**
 * Large uppercase serif heading. Each line is masked and slides up when the
 * heading enters the viewport (handled by the global reveal observer).
 */
export default function DisplayHeading({ lines, as: Tag = 'h2', className = '', id }) {
  return (
    <Tag className={`display ${className}`} data-split id={id} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span className="line" key={i} aria-hidden="true">
          <span style={{ '--i': i }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 26 8" fill="none" aria-hidden="true">
      <path d="M0 4h25M21.5 0.5 25 4l-3.5 3.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
