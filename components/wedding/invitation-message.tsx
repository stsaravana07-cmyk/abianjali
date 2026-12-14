import { GoldDivider, OliveSprig } from './ornaments'
import { Reveal } from './reveal'

export function InvitationMessage() {
  return (
    <section id="invitation" className="paper-dark relative overflow-hidden text-ivory" aria-labelledby="invitation-title">
      <OliveSprig className="absolute -right-8 top-10 w-40 text-gold/30 md:w-56" />
      <OliveSprig className="absolute -left-8 bottom-6 w-40 rotate-180 text-gold/30 md:w-56" />

      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
        <div className="pointer-events-none absolute inset-x-6 inset-y-12 border border-gold/25 md:inset-x-10" aria-hidden="true" />

        <Reveal>
          <p className="font-sans text-xs uppercase tracking-[0.5em] text-gold">The Invitation</p>
          <h2 id="invitation-title" className="sr-only">
            Wedding invitation
          </h2>
          <p className="mx-auto mt-10 max-w-2xl font-serif text-2xl font-light italic leading-relaxed text-ivory/90 md:text-3xl">
            &ldquo;With the blessings of our family and loved ones, we joyfully invite you to the wedding ceremony of&rdquo;
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <p className="font-serif text-4xl tracking-[0.12em] md:text-6xl">ABHIRAM PRINCE</p>
          <p className="my-3 font-serif italic font-light text-5xl text-gold">&amp;</p>
          <p className="font-serif text-4xl tracking-[0.12em] md:text-6xl">ANJALI K MATHEW</p>
        </Reveal>

        <Reveal delay={0.25}>
          <GoldDivider className="mt-14" />
          <p className="mx-auto mt-10 max-w-xl font-serif text-xl italic leading-relaxed text-champagne md:text-2xl">
            &ldquo;As we begin a new chapter together in love, tradition and a lifetime of happiness.&rdquo;
          </p>
        </Reveal>

        <Reveal delay={0.35} className="mt-20 grid gap-12 md:grid-cols-2 md:gap-0">
          <div id="family" className="md:border-r md:border-gold/25 md:pr-10">
            <p className="font-sans text-[11px] uppercase tracking-[0.45em] text-gold">Son of</p>
            <p className="mt-4 font-serif text-2xl leading-snug">
              Late Prince P V
              <span className="block font-serif italic font-light text-xl text-gold">&amp;</span>
              Beena Das
            </p>
          </div>
          <div className="md:pl-10">
            <p className="font-sans text-[11px] uppercase tracking-[0.45em] text-gold">Daughter of</p>
            <p className="mt-4 font-serif text-2xl leading-snug">
              Mathai Kuriakose
              <span className="block font-serif italic font-light text-xl text-gold">&amp;</span>
              Mollamma Mathai
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
