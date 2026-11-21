import { cn } from '@/lib/utils'

const LEAVES = [
  { x: 40, y: 168, r: -50 },
  { x: 58, y: 150, r: 40 },
  { x: 62, y: 128, r: -55 },
  { x: 82, y: 112, r: 35 },
  { x: 86, y: 90, r: -60 },
  { x: 106, y: 76, r: 30 },
  { x: 112, y: 56, r: -65 },
  { x: 130, y: 44, r: 25 },
  { x: 140, y: 26, r: -40 },
]

export function OliveSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
    >
      <path
        d="M20 196 C 50 160, 70 130, 95 95 S 140 30, 158 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {LEAVES.map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.x}
          cy={leaf.y}
          rx="17"
          ry="5.2"
          transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
          fill="currentColor"
          fillOpacity={i % 2 === 0 ? 0.85 : 0.55}
        />
      ))}
      <circle cx="74" cy="138" r="3.4" fill="currentColor" fillOpacity="0.9" />
      <circle cx="122" cy="62" r="3" fill="currentColor" fillOpacity="0.9" />
    </svg>
  )
}

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3 text-gold', className)} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-60 md:w-20" />
      <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
      </svg>
      <span className="h-px w-12 bg-current opacity-60 md:w-20" />
    </div>
  )
}

export function Monogram({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative flex size-20 items-center justify-center rounded-full border border-gold/60 text-forest',
        className,
      )}
      aria-label="A and A monogram"
      role="img"
    >
      <span className="absolute inset-1.5 rounded-full border border-gold/30" aria-hidden="true" />
      <span className="font-script text-3xl leading-none">
        A<span className="mx-0.5 font-serif text-xl italic text-gold">&amp;</span>A
      </span>
    </div>
  )
}
