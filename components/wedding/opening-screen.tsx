'use client'

import Image from 'next/image'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Monogram, OliveSprig } from './ornaments'

export function OpeningScreen({ leaving, onOpen }: { leaving: boolean; onOpen: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      className={cn(
        'fixed inset-0 z-50 h-svh overflow-hidden bg-forest p-1.5 transition-all duration-[1600ms] ease-[cubic-bezier(0.65,0,0.35,1)] sm:p-2.5',
        leaving && 'pointer-events-none -translate-y-6 opacity-0 blur-sm',
      )}
    >
      <div className="paper relative flex h-full w-full flex-col justify-between overflow-hidden border border-gold/40 px-4 py-2.5 sm:px-8 sm:py-4">
        <OliveSprig className="pointer-events-none absolute -right-8 top-12 w-32 text-olive/35 sm:w-44" />
        <OliveSprig className="pointer-events-none absolute -left-8 bottom-10 w-32 rotate-180 text-olive/35 sm:w-44" />

        {/* Top editorial header */}
        <header className="relative z-10 flex items-center justify-between border-b border-gold/35 pb-2 text-forest">
          <span className="font-serif text-sm tracking-wider sm:text-base">
            A<span className="italic text-gold">&amp;</span>A
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-olive sm:text-[10px]">
            The Wedding Edition
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-olive sm:text-[10px]">
            Kerala, India MMXXVI
          </span>
        </header>

        {/* Main cover content */}
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-evenly py-2 text-center">
          {/* Matted photo with seal */}
          <div className="rise-in relative" style={{ '--delay': '0.15s' } as CSSProperties}>
            <div className="photo-shadow relative rotate-[1.2deg] bg-ivory p-2 pb-1.5 sm:p-2.5 sm:pb-2">
              <div className="relative h-[27svh] min-h-[155px] max-h-[250px] aspect-[3/3.6] overflow-hidden">
                <Image
                  src="/images/doors-embrace.jpg"
                  alt="Abhiram embracing Anjali from behind in front of weathered wooden doors, both smiling at the camera"
                  fill
                  priority
                  sizes="(min-width: 768px) 260px, 210px"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <p className="pt-1 text-center font-script text-base text-olive sm:text-lg">
                the beginning of forever
              </p>
            </div>

            <div className="absolute -bottom-2 -left-6 scale-75 sm:-left-8 sm:scale-90" aria-hidden="true">
              <Monogram className="bg-forest text-ivory shadow-md" />
            </div>
          </div>

          {/* Names, date & venue */}
          <div className="rise-in flex flex-col items-center" style={{ '--delay': '0.35s' } as CSSProperties}>
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
              <p className="font-sans text-[9px] uppercase tracking-[0.35em] text-olive sm:text-[10px]">
                Wedding Invitation
              </p>
              <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
            </div>

            <p className="mt-1.5 font-serif text-sm italic text-olive sm:text-base">Together with our families</p>

            <h1
              id="opening-title"
              className="mt-1 font-serif text-3xl font-light leading-[1.05] text-forest sm:text-4xl"
            >
              Abhiram Prince
              <span className="my-0.5 block font-serif text-xl italic text-gold sm:text-2xl">&amp;</span>
              Anjali K Mathew
            </h1>

            <div className="mt-2.5 flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.2em] text-forest sm:text-xs">
              <span>Sunday</span>
              <span className="h-3 w-px bg-gold/60" aria-hidden="true" />
              <span>27 December 2026</span>
            </div>
            <p className="mt-0.5 font-serif text-sm italic text-olive sm:text-base">Sacred Heart Church, Chalil</p>
          </div>

          {/* CTA button */}
          <button
            type="button"
            onClick={onOpen}
            className="rise-in group inline-flex items-center gap-2.5 bg-forest px-7 py-3 font-sans text-[11px] uppercase tracking-[0.25em] text-ivory transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:px-8 sm:py-3.5"
            style={{ '--delay': '0.55s' } as CSSProperties}
          >
            <span>Open Invitation</span>
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom editorial footer */}
        <footer className="relative z-10 flex items-center justify-between border-t border-gold/35 pt-2 font-sans text-[9px] uppercase tracking-[0.2em] text-olive sm:text-[10px]">
          <span>A Celebration of Love</span>
          <span>No. 01 // Cover</span>
        </footer>
      </div>
    </div>
  )
}
