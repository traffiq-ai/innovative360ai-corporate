export default function Arrow({ direction = 'up-right' }) {
  return (
    <svg className={`arrow arrow-${direction}`} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12h17M13 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  )
}
