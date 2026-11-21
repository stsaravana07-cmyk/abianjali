import { Monogram, OliveSprig } from './ornaments'
import { Reveal } from './reveal'

export function Closing() {
  return (
    <section className="paper-dark relative overflow-hidden text-ivory" aria-labelledby="closing-title">
      <OliveSprig className="absolute left-1/2 top-8 w-24 -translate-x-1/2 rotate-[-30deg] text-gold/40" />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center md:py-40">
        <Reveal>
          <h2 id="closing-title" className="font-serif text-4xl font-light italic leading-snug md:text-6xl">
            &ldquo;Your presence will make our day more special.&rdquo;
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-14 flex flex-col items-center">
          <p className="font-sans text-xs uppercase tracking-[0.5em] text-gold">With love</p>
          <p className="mt-4 font-script text-5xl text-champagne md:text-6xl">
            Abhiram <span className="font-serif text-4xl italic text-gold md:text-5xl">&amp;</span> Anjali
          </p>
          <Monogram className="mt-12 text-ivory" />
          <p className="mt-10 font-sans text-[11px] uppercase tracking-[0.4em] text-ivory/60">
            27 &middot; 12 &middot; 2026 &mdash; Chalil, Cherthala
          </p>
        </Reveal>
      </div>
    </section>
  )
}
