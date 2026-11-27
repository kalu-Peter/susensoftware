export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="11" fill="#18181b" />
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#lg)" />
        <circle cx="15" cy="20" r="6" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M21 20h11M28 20v5M32 20v3" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="31" cy="9" r="3" fill="#84cc16" />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="40" y2="40">
            <stop offset="0" stopColor="#84cc16" stopOpacity=".55" />
            <stop offset="1" stopColor="#18181b" stopOpacity=".2" />
          </linearGradient>
        </defs>
      </svg>
      <span className="logo__text">
        susen<b>software</b>
      </span>
    </span>
  )
}
