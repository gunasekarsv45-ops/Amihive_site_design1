// Duotone icon set: a soft tinted shape behind a clean line.
const icons = {
  cpu: {
    tone: <rect x="6" y="6" width="12" height="12" rx="2.5" />,
    line: <><rect x="6" y="6" width="12" height="12" rx="2.5" /><path d="M10 10h4v4h-4zM9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" /></>,
  },
  cart: {
    tone: <path d="M6 7h15l-1.8 8a2 2 0 0 1-2 1.6H9.6a2 2 0 0 1-2-1.6Z" />,
    line: <><path d="M2.5 3.5h2.7l.7 3.5 1.7 8.3a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20.8 7H5.9" /><circle cx="10" cy="20.5" r="1.2" /><circle cx="17" cy="20.5" r="1.2" /></>,
  },
  code: {
    tone: <rect x="2.5" y="4.5" width="19" height="15" rx="3" />,
    line: <><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m9.5 9.5-3 2.5 3 2.5M14.5 9.5l3 2.5-3 2.5" /></>,
  },
  palette: {
    tone: <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4-4-8-9-8Z" />,
    line: <><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4-4-8-9-8Z" /><circle cx="7.5" cy="11" r=".9" /><circle cx="10" cy="7.2" r=".9" /><circle cx="14.5" cy="7.2" r=".9" /></>,
  },
  layout: {
    tone: <rect x="3" y="4" width="18" height="16" rx="3" />,
    line: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9.5h18M9.5 9.5V20" /></>,
  },
  trend: {
    tone: <path d="M3 20v-3.5l6-6 4 4 8-7.5V20Z" />,
    line: <path d="m3 16.5 6-6 4 4 7-7M15 7.5h5v5" />,
  },
  megaphone: {
    tone: <path d="M3.5 10v4a1 1 0 0 0 1 1H8l8.5 4.5v-15L8 9H4.5a1 1 0 0 0-1 1Z" />,
    line: <><path d="M3.5 10v4a1 1 0 0 0 1 1H8l8.5 4.5v-15L8 9H4.5a1 1 0 0 0-1 1Z" /><path d="m8 15 1.3 4.5h2.4L10.6 16M19.5 9.5a4 4 0 0 1 0 5" /></>,
  },
  shield: {
    tone: <path d="M12 21.5s8-3.7 8-10v-6l-8-3-8 3v6c0 6.3 8 10 8 10Z" />,
    line: <><path d="M12 21.5s8-3.7 8-10v-6l-8-3-8 3v6c0 6.3 8 10 8 10Z" /><path d="m8.8 11.8 2.2 2.2 4.2-4.4" /></>,
  },
  lock: {
    tone: <rect x="4.5" y="10.5" width="15" height="10.5" rx="3" />,
    line: <><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" /><path d="M8 10.5v-3a4 4 0 0 1 8 0v3M12 15v2.5" /></>,
  },
  search: {
    tone: <circle cx="11" cy="11" r="7" />,
    line: <><circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.5-4.5" /></>,
  },
  users: {
    tone: <circle cx="9" cy="8" r="3.8" />,
    line: <><circle cx="9" cy="8" r="3.8" /><path d="M2.5 20.5v-1A5.5 5.5 0 0 1 8 14h2a5.5 5.5 0 0 1 5.5 5.5v1M16 4.4a3.8 3.8 0 0 1 0 7.2M18.5 14.3a5.5 5.5 0 0 1 3 4.9v1.3" /></>,
  },
  bolt: {
    tone: <path d="M13 2.5 4.5 13.5H11L10 21.5l9-11.5h-6.5Z" />,
    line: <path d="M13 2.5 4.5 13.5H11L10 21.5l9-11.5h-6.5Z" />,
  },
  clock: {
    tone: <circle cx="12" cy="12" r="9.5" />,
    line: <><circle cx="12" cy="12" r="9.5" /><path d="M12 6.5V12l3.5 2" /></>,
  },
  mail: {
    tone: <rect x="2.5" y="5" width="19" height="14" rx="3" />,
    line: <><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="m3.5 7.5 8.5 6 8.5-6" /></>,
  },
  phone: {
    tone: <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
    line: <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
  },
  pin: {
    tone: <path d="M12 21.5s7.5-5.6 7.5-11.5a7.5 7.5 0 1 0-15 0c0 5.9 7.5 11.5 7.5 11.5Z" />,
    line: <><path d="M12 21.5s7.5-5.6 7.5-11.5a7.5 7.5 0 1 0-15 0c0 5.9 7.5 11.5 7.5 11.5Z" /><circle cx="12" cy="10" r="2.6" /></>,
  },
  chat: {
    tone: <path d="m3 20.5 1.4-4.3A8.6 8.6 0 1 1 8 19.1Z" />,
    line: <><path d="m3 20.5 1.4-4.3A8.6 8.6 0 1 1 8 19.1Z" /><path d="M8.5 10h7M8.5 13.5h4" /></>,
  },
  spark: {
    tone: <path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9Z" />,
    line: <><path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9Z" /><path d="m19 16 .7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7Z" /></>,
  },
  cloud: {
    tone: <path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.6a4.5 4.5 0 0 1-.5 8.9Z" />,
    line: <path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.6a4.5 4.5 0 0 1-.5 8.9Z" />,
  },
  database: {
    tone: <path d="M4 5.5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z" />,
    line: <><path d="M4 5.5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  },
  mobile: {
    tone: <rect x="6.5" y="2.5" width="11" height="19" rx="3" />,
    line: <><rect x="6.5" y="2.5" width="11" height="19" rx="3" /><path d="M10.5 18.5h3" /></>,
  },
  chart: {
    tone: <><rect x="4" y="12" width="3.5" height="8" rx="1" /><rect x="10.25" y="4" width="3.5" height="16" rx="1" /><rect x="16.5" y="9" width="3.5" height="11" rx="1" /></>,
    line: <><rect x="4" y="12" width="3.5" height="8" rx="1" /><rect x="10.25" y="4" width="3.5" height="16" rx="1" /><rect x="16.5" y="9" width="3.5" height="11" rx="1" /></>,
  },
  globe: {
    tone: <circle cx="12" cy="12" r="9.5" />,
    line: <><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.8 3 4.2 6.2 4.2 9.5S14.8 18.5 12 21.5C9.2 18.5 7.8 15.3 7.8 12S9.2 5.5 12 2.5Z" /></>,
  },
  arrow: { line: <path d="M5 12h14M13 6l6 6-6 6" /> },
  arrowup: { line: <path d="M12 19V5M6 11l6-6 6 6" /> },
  upright: { line: <path d="M7 17 17 7M8 7h9v9" /> },
  plus: { line: <path d="M12 5v14M5 12h14" /> },
  check: { line: <path d="m5 12 5 5L20 7" /> },
  menu: { line: <path d="M4 7h16M4 12h16M4 17h16" /> },
  close: { line: <path d="M6 6l12 12M18 6 6 18" /> },
  send: { line: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></> },
}

export default function Icon({ name, className = 'size-5' }) {
  const i = icons[name] || icons.layout
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {i.tone && <g fill="currentColor" fillOpacity=".16" stroke="none">{i.tone}</g>}
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{i.line}</g>
    </svg>
  )
}

// Blue-to-orange gradient tile that holds an icon (turns orange on hover of a .group parent)
export function IconTile({ name, className = 'size-12', iconClass = 'size-6' }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl bg-linear-to-br from-hive-blue/10 to-hive-orange/15 text-hive-blue ring-1 ring-hive-blue/10 transition-colors duration-300 group-hover:from-hive-orange group-hover:to-hive-amber group-hover:text-white group-hover:ring-transparent ${className}`}>
      <Icon name={name} className={iconClass} />
    </span>
  )
}