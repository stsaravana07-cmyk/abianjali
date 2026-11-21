'use client'

import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { GoldDivider, Monogram, OliveSprig } from './ornaments'

export function OpeningScreen({ leaving, onOpen }: { leaving: boolean; onOpen: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      className={cn(
        'paper fixed inset-0 z-50 overflow-y-auto transition-all duration-[1600ms] ease-[cubic-bezier(0.65,0,0.35,1)]',
        leaving && 'pointer-events-none -translate-y-6 opacity-0 blur-sm',
      )}
    >
      <OliveSprig className="absolute -left-6 top-6 w-36 -scale-x-100 rotate-[200deg] text-olive/50 md:w-52" />
      <OliveSprig className="absolute -right-4 bottom-4 w-36 text-olive/50 md:w-52" />

      <div className="relative mx-auto flex min-h-full max-w-6xl flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:gap-16 md:py-16">
        <div className="rise-in relative w-[72vw] max-w-sm md:w-[38%]" style={{ '--delay': '0.2s' } as CSSProperties}>
          <div className="absolute -inset-3 rounded-t-full border border-gold/50 md:-inset-4" aria-hidden="true" />
          <div className="photo-shadow relative aspect-[3/4.2] overflow-hidden rounded-t-full">
            <Image
              src="/images/doors-embrace.jpg"
              alt="Abhiram embracing Anjali from behind in front of weathered wooden doors, both smiling at the camera"
              fill
              priority
              sizes="(min-width: 768px) 380px, 72vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
          <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ivory px-4 font-sans text-[10px] uppercase tracking-[0.4em] text-olive">
            Vol. I &middot; Forever
          </p>
        </div>

        <div className="flex max-w-md flex-col items-center text-center md:items-start md:text-left">
          <div className="rise-in" style={{ '--delay': '0.5s' } as CSSProperties}>
            <Monogram />
          </div>
          <p
            className="rise-in mt-8 font-sans text-xs uppercase tracking-[0.5em] text-gold"
            style={{ '--delay': '0.7s' } as CSSProperties}
          >
            Wedding Invitation
          </p>
          <h1
            id="opening-title"
            className="rise-in mt-5 font-serif text-5xl font-light leading-[0.95] text-forest md:text-7xl"
            style={{ '--delay': '0.9s' } as CSSProperties}
          >
            Abhiram
            <span className="my-1 block font-serif italic font-light text-4xl text-gold md:text-5xl">&amp;</span>
            Anjali
          </h1>
          <div className="rise-in mt-7 w-full" style={{ '--delay': '1.1s' } as CSSProperties}>
            <GoldDivider className="md:justify-start" />
            <p className="mt-5 font-serif text-xl italic text-olive">Sunday, 27 December 2026</p>
          </div>
          <button
            type="button"
            onClick={onOpen}
            className="rise-in group relative mt-10 overflow-hidden border border-forest px-10 py-4 font-sans text-xs uppercase tracking-[0.4em] text-forest transition-colors duration-700 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            style={{ '--delay': '1.4s' } as CSSProperties}
          >
            <span
              className="absolute inset-0 -translate-y-full bg-forest transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-y-0"
              aria-hidden="true"
            />
            <span className="relative">Open Invitation</span>
          </button>
          <p
            className="rise-in mt-4 font-sans text-[11px] tracking-wider text-muted-foreground"
            style={{ '--delay': '1.6s' } as CSSProperties}
          >
            Best experienced with sound on
          </p>
        </div>
      </div>
    </div>
  )
}
