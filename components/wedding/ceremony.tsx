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
          <h2 id="ceremony-title" className="font-serif text-5xl font-light leading-none text-forest md:text-7xl">
            The <span className="italic text-olive">ceremony</span>
          </h2>

          <div className="mt-12 flex items-center gap-5 text-forest sm:gap-8">
            <div className="flex flex-col items-center">
              <p className="font-sans text-[10px] uppercase tracking-[0.35em] text-olive sm:text-xs sm:tracking-[0.45em]">
                Sunday
              </p>
              <p className="my-1 font-serif text-7xl font-light leading-none sm:text-8xl">27</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-olive sm:text-xs sm:tracking-[0.45em]">
                December 2026
              </p>
            </div>

            <span
              className="h-24 w-px shrink-0 bg-gradient-to-b from-transparent via-gold/70 to-transparent sm:h-28"
              aria-hidden="true"
            />

            <div className="flex flex-col items-start">
              <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-gold">Ceremony</p>
              <p className="mt-2 flex items-baseline gap-2 whitespace-nowrap">
                <span className="font-serif text-5xl font-light leading-none tracking-tight text-forest sm:text-6xl">
                  11:30
                </span>
                <span className="font-serif text-xl italic uppercase text-olive sm:text-2xl">AM</span>
              </p>
              <span className="mt-3 h-px w-10 bg-gold/60" aria-hidden="true" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <div id="location" className="paper photo-shadow relative p-8 md:p-12">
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
