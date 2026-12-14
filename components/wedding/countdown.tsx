'use client'

import { useEffect, useState } from 'react'

const WEDDING_TIME = new Date('2026-12-27T00:00:00+05:30').getTime()

function remaining(now: number) {
  const diff = Math.max(0, WEDDING_TIME - now)
  return {
    Days: Math.floor(diff / 86_400_000),
    Hours: Math.floor((diff / 3_600_000) % 24),
    Minutes: Math.floor((diff / 60_000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const parts = now === null ? null : remaining(now)

  return (
    <div className="flex flex-col items-center">
      <p className="font-serif text-2xl italic text-olive">Counting down to forever</p>
      <dl className="mt-8 grid grid-cols-4 gap-4 md:gap-14">
        {(['Days', 'Hours', 'Minutes', 'Seconds'] as const).map((label) => (
          <div key={label} className="flex flex-col-reverse items-center">
            <dt className="mt-2 font-sans text-[10px] uppercase tracking-[0.4em] text-gold">{label}</dt>
            <dd className="font-serif text-5xl font-light tabular-nums text-forest md:text-7xl">
              {parts ? String(parts[label]).padStart(2, '0') : '--'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
