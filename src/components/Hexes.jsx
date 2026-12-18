const spots = [
  { l: '5%', t: '20%', s: 64, d: 0, c: 'text-hive-orange/40' },
  { l: '86%', t: '10%', s: 96, d: 1.2, c: 'text-hive-blue/25' },
  { l: '92%', t: '64%', s: 52, d: 2, c: 'text-hive-orange/40' },
  { l: '2%', t: '72%', s: 84, d: 0.6, c: 'text-hive-blue/20' },
  { l: '50%', t: '90%', s: 44, d: 1.8, c: 'text-hive-orange/35' },
]

// drifting outline hexagons, the "hive" motif in the background
export default function Hexes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {spots.map((p, i) => (
        <svg key={i} viewBox="0 0 100 100" className={`absolute animate-float ${p.c}`} style={{ left: p.l, top: p.t, width: p.s, height: p.s, animationDelay: `${p.d}s` }}>
          <polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ))}
    </div>
  )
}