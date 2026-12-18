import { useState } from 'react'
import Icon from './Icon'
import { images } from '../data/site'

// Real photos (set in src/data/site.js). Shows a shimmer while loading and a
// clean branded placeholder if a picture cannot be loaded, so nothing looks broken.

const kindIcon = {
  dash: 'chart', chat: 'chat', mobile: 'mobile', store: 'cart', brand: 'palette', web: 'code', layout: 'layout',
  market: 'megaphone', shield: 'shield', seo: 'search', cpu: 'cpu', team: 'users', code: 'code', server: 'database',
}

function Fallback({ icon }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-hive-blue/15 via-white to-hive-orange/25">
      <div className="grid-bg absolute inset-0" />
      <span className="relative grid size-16 place-items-center rounded-2xl bg-white text-hive-blue shadow-lg ring-1 ring-ink/5">
        <Icon name={icon} className="size-8" />
      </span>
    </div>
  )
}

export function Media({ item, kind, icon, alt, priority = false, className = '' }) {
  const key = kind || item?.art
  const src = item?.image || images[key] || ''
  const [state, setState] = useState(src ? 'loading' : 'error')
  const name = icon || item?.icon || kindIcon[key] || 'layout'

  return (
    <div className={`relative h-full w-full overflow-hidden bg-mist-2 ${className}`}>
      {state === 'loading' && <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-mist-2 via-white to-mist-2 bg-[length:200%_100%]" />}
      {state === 'error' && <Fallback icon={name} />}
      {src && state !== 'error' && (
        <img
          ref={(el) => {
            if (el && el.complete && el.naturalWidth) setState('ok')
          }}
          src={src}
          alt={alt ?? item?.title ?? ''}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}

export default function Art({ kind = 'dash', priority = false, className = '' }) {
  return <Media kind={kind} priority={priority} className={className} />
}