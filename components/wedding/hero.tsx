import Image from 'next/image'
import type { CSSProperties } from 'react'
import { OliveSprig } from './ornaments'

export function Hero() {
  return (
    <section id="top" className="paper relative overflow-hidden" aria-labelledby="hero-title">
      <OliveSprig className="absolute -left-10 -bottom-6 w-40 text-olive/40 md:w-64" />

      <div className="mx-auto grid min-h-svh max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-12 md:gap-6 md:px-10">
        <div className="relative z-10 md:col-span-7">
          <p className="rise-in font-sans text-xs uppercase tracking-[0.5em] text-gold" style={{ '--delay': '0.2s' } as CSSProperties}>
            Together with their families
          </p>
          <h1 id="hero-title" className="mt-6 font-serif font-light leading-[0.88] text-forest">
            <span className="rise-in block text-[15vw] md:text-[8.5rem]" style={{ '--delay': '0.35s' } as CSSProperties}>
              Abhiram
            </span>
            <span
              className="rise-in block pl-[12vw] font-sans text-xs uppercase tracking-[0.6em] text-olive md:pl-40"
              style={{ '--delay': '0.5s' } as CSSProperties}
            >
              Prince
            </span>
            <span
              className="rise-in my-2 block pl-[22vw] font-serif font-light italic text-7xl leading-none text-gold md:pl-64 md:text-8xl"
              style={{ '--delay': '0.65s' } as CSSProperties}
            >
              &amp;
            </span>
            <span className="rise-in block pl-[6vw] text-[15vw] italic md:pl-24 md:text-[8.5rem]" style={{ '--delay': '0.8s' } as CSSProperties}>
              Anjali
            </span>
            <span
              className="rise-in mt-3 block pl-[18vw] font-sans text-xs uppercase tracking-[0.6em] text-olive md:pl-64"
              style={{ '--delay': '0.95s' } as CSSProperties}
            >
              K Mathew
            </span>
          </h1>

          <div className="rise-in mt-12 flex items-center gap-6" style={{ '--delay': '1.1s' } as CSSProperties}>
            <span className="h-px w-16 bg-gold" aria-hidden="true" />
            <div>
              <p className="font-sans text-sm uppercase tracking-[0.35em] text-forest">27 December 2026</p>
              <p className="mt-1 font-serif text-2xl italic text-olive">Two Hearts, One Beautiful Journey</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
          <div className="float-soft relative ml-auto w-[82%]" style={{ '--tilt': '1.5deg' } as CSSProperties}>
            <div className="absolute -right-4 -top-4 h-full w-full border border-gold/50" aria-hidden="true" />
            <div className="photo-shadow relative aspect-[3/4.3] overflow-hidden">
              <Image
                src="/images/lamplight.jpg"
                alt="Abhiram and Anjali gazing at each other under warm lamplight in a heritage alley"
                fill
                sizes="(min-width: 768px) 34vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
          <div
            className="absolute -bottom-10 -left-2 w-[42%] bg-ivory p-2 photo-shadow float-soft md:-left-10"
            style={{ '--tilt': '-4deg', '--delay': '-3s' } as CSSProperties}
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/closeup.jpg"
                alt="Close portrait of Anjali leaning over Abhiram as he looks up at her"
                fill
                sizes="(min-width: 768px) 16vw, 36vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <p className="pt-2 text-center font-script text-lg text-olive">always</p>
          </div>
          <p className="absolute -right-2 top-1/2 hidden origin-center rotate-90 font-sans text-[10px] uppercase tracking-[0.5em] text-gold md:block">
            Chalil &middot; Kerala
          </p>
        </div>
      </div>

      <a
        href="#invitation"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-sans text-[10px] uppercase tracking-[0.4em] text-olive md:flex"
      >
        Scroll
        <span className="h-10 w-px bg-gold/70" aria-hidden="true" />
      </a>
    </section>
  )
}
