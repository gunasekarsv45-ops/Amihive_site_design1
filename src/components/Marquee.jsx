import Icon from './Icon'

// One scrolling row of rounded "skill" chips. Pauses when you hover it.
export default function Marquee({ items, reverse = false, className = '' }) {
  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {row.map((t, i) => (
          <span key={i} className="pr-4">
            <span className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white py-2 pl-2 pr-5 text-sm font-semibold text-ink/80 shadow-[0_8px_24px_-14px_rgba(24,8,220,.35)]">
              <span className={`grid size-9 place-items-center rounded-full ${i % 2 ? 'bg-hive-orange/12 text-hive-orange' : 'bg-hive-blue/10 text-hive-blue'}`}>
                <Icon name={t.icon} className="size-[18px]" />
              </span>
              <span className="whitespace-nowrap">{t.label}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}