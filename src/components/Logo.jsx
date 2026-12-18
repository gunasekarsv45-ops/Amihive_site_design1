import { site } from '../data/site'

export function LogoMark({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb35c" />
          <stop offset="1" stopColor="#f36f0a" />
        </linearGradient>
      </defs>
      <polygon points="32,2 59,17.5 59,46.5 32,62 5,46.5 5,17.5" fill="url(#logo-g)" />
      <path d="M23 23 14 32l9 9M41 23l9 9-9 9M35 21l-6 22" fill="none" stroke="#1808dc" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {site.logo ? <img src={site.logo} alt={site.name} className="h-9 w-auto" /> : <LogoMark />}
      <span className="font-display text-xl font-bold tracking-tight text-ink">
        Ami<span className="text-hive-orange">Hive</span>
      </span>
    </span>
  )
}