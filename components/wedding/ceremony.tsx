import { CalendarPlus, MapPin } from 'lucide-react'
import { Countdown } from './countdown'
import { GoldDivider } from './ornaments'
import { Reveal } from './reveal'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sacred+Heart+Church+Chalil+Cherthala+Alappuzha+688527'

const CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+of+Abhiram+%26+Anjali&dates=20261227/20261228&location=Sacred+Heart+Church%2C+Chalil%2C+Cherthala%2C+Alappuzha+688527%2C+Kerala&details=Wedding+ceremony+of+Abhiram+Prince+and+Anjali+K+Mathew'

export function Ceremony() {
  return (
    <section id="ceremony" className="relative overflow-hidden bg-champagne" aria-labelledby="ceremony-title">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-12 md:gap-8 md:px-10 md:py-36">
        <Reveal className="md:col-span-5">
          <p className="font-sans text-xs uppercase tracking-[0.5em] text-gold">Chapter III</p>
          <h2 id="ceremony-title" className="mt-4 font-serif text-5xl font-light leading-none text-forest md:text-7xl">
            The <span className="italic text-olive">ceremony</span>
          </h2>

          <div className="relative mt-14 inline-flex flex-col items-center border border-gold/60 px-10 py-8 text-forest">
            <span className="absolute inset-1.5 border border-gold/25" aria-hidden="true" />
            <p className="font-sans text-xs uppercase tracking-[0.5em] text-olive">Sunday</p>
            <p className="my-1 font-serif text-8xl font-light leading-none">27</p>
            <p className="font-sans text-xs uppercase tracking-[0.5em] text-olive">December 2026</p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <div className="paper photo-shadow relative p-8 md:p-12">
            <p className="font-sans text-[11px] uppercase tracking-[0.45em] text-gold">Holy Matrimony at</p>
            <p className="mt-4 font-serif text-4xl leading-tight text-forest md:text-5xl">Sacred Heart Church, Chalil</p>
            <address className="mt-5 font-serif text-xl not-italic leading-relaxed text-muted-foreground">
              Chalil, Cherthala,
              <br />
              Alappuzha 688527, Kerala.
            </address>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest px-6 py-3 font-sans text-[11px] uppercase tracking-[0.3em] text-ivory transition-colors hover:bg-olive"
              >
                <MapPin className="size-4" aria-hidden="true" />
                View on map
              </a>
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-forest px-6 py-3 font-sans text-[11px] uppercase tracking-[0.3em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                <CalendarPlus className="size-4" aria-hidden="true" />
                Save the date
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-12">
          <GoldDivider className="mb-12" />
          <Countdown />
        </Reveal>
      </div>
    </section>
  )
}
