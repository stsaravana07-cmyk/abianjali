'use client'

import { useState } from 'react'
import { ArrowLeft, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Invitation', href: '#invitation' },
  { label: 'Moments', href: '#moments' },
  { label: 'Ceremony', href: '#ceremony' },
  { label: 'Family', href: '#family' },
  { label: 'Location', href: '#location' },
]

export function MobileNav({ onBackToCover }: { onBackToCover?: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={false}
          className="fixed right-5 top-5 z-40 flex size-11 items-center justify-center rounded-full border border-gold/50 bg-ivory/90 text-forest shadow-sm backdrop-blur-sm transition-colors hover:bg-champagne"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      ) : (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-0 z-50 border-b border-gold/40 bg-ivory shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-gold/30 px-4 py-2.5 text-forest">
            <span className="font-serif text-sm tracking-wider">
              A<span className="italic text-gold">&amp;</span>A
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-olive">
              The Wedding Edition
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.15em] text-olive">
              Kerala, India MMXXVI
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-gold/20 px-4 py-2.5 text-xs text-olive">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                if (onBackToCover) onBackToCover()
                else window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-1.5 font-sans text-xs text-forest transition-colors hover:text-olive"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to cover</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-1 font-sans text-xs text-forest transition-colors hover:text-olive"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <ul className="flex flex-col gap-3.5 px-5 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-lg text-forest transition-colors hover:text-olive"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

