/* Original wordmark: a square seal with two offset bars, plus the company name. */
export default function Mark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={inverse ? 'mark mark--inverse' : 'mark'}>
      <svg className="mark__seal" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
        <rect x="1" y="1" width="30" height="30" rx="3" fill="currentColor" />
        <rect x="8" y="9" width="16" height="4" fill="var(--mark-cut)" />
        <rect x="8" y="19" width="16" height="4" fill="var(--mark-cut)" />
        <rect x="8" y="9" width="4" height="10" fill="var(--mark-cut)" />
        <rect x="20" y="13" width="4" height="10" fill="var(--mark-cut)" />
      </svg>
      <span className="mark__text">
        <span className="mark__name">Storm Security</span>
        <span className="mark__sub">300 · Protective Services</span>
      </span>
    </span>
  )
}
