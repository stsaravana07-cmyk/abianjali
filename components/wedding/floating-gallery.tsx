import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { OliveSprig } from './ornaments'
import { Reveal } from './reveal'

function FloatingPhoto({
  src,
  alt,
  aspect,
  tilt = 0,
  delay = 0,
  matted = false,
  caption,
  sizes,
  position,
  className,
}: {
  src: string
  alt: string
  aspect: string
  tilt?: number
  delay?: number
  matted?: boolean
  caption?: string
  sizes: string
  position?: string
  className?: string
}) {
  return (
    <Reveal delay={delay * 0.2} className={className}>
      <figure
        className={cn('float-soft photo-shadow group', matted && 'bg-ivory p-2.5 pb-3 md:p-3')}
        style={{ '--tilt': `${tilt}deg`, '--delay': `${-delay * 2}s` } as CSSProperties}
      >
        <div className={cn('relative overflow-hidden', aspect)}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className={cn(
              'object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-[1.04]',
              position,
            )}
          />
        </div>
        {caption ? (
          <figcaption className="pt-2 text-center font-script text-xl text-olive">{caption}</figcaption>
        ) : null}
      </figure>
    </Reveal>
  )
}

export function FloatingGallery() {
  return (
    <section id="moments" className="paper relative overflow-hidden" aria-labelledby="moments-title">
      <div className="mx-auto max-w-7xl px-6 pb-32 pt-28 md:px-10 md:pt-36">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.5em] text-gold">Chapter II</p>
            <h2 id="moments-title" className="mt-4 font-serif text-5xl font-light leading-none text-forest md:text-8xl">
              Our <span className="italic text-olive">moments</span>
            </h2>
          </div>
          <p className="max-w-xs font-serif text-lg italic leading-relaxed text-muted-foreground">
            Stolen glances, quiet laughter and old walls that will always remember us.
          </p>
        </Reveal>

        {/* Spread one: tall portrait overlapped by a wide landscape */}
        <div className="relative mt-20 grid grid-cols-12 md:mt-28">
          <FloatingPhoto
            src="/images/wall-holding-hands.jpg"
            alt="Abhiram and Anjali holding hands against a weathered plaster wall, smiling at each other"
            aspect="aspect-[3/4.4]"
            tilt={-1.5}
            sizes="(min-width: 768px) 40vw, 75vw"
            className="col-span-9 md:col-span-5 md:col-start-1"
          />
          <div className="relative col-span-12 -mt-24 md:col-span-6 md:col-start-6 md:mt-40">
            <FloatingPhoto
              src="/images/stairs-landscape.jpg"
              alt="Abhiram and Anjali sharing a laugh on a stone staircase beside a brass handrail"
              aspect="aspect-[3/2]"
              tilt={1.2}
              delay={1}
              matted
              sizes="(min-width: 768px) 50vw, 90vw"
              className="relative z-10 ml-auto w-[92%] md:-ml-24 md:w-[115%]"
            />
            <Reveal delay={0.3} className="mt-14 md:mt-16 md:pl-10">
              <blockquote className="max-w-md border-l border-gold pl-6">
                <p className="font-serif text-3xl font-light italic leading-snug text-forest md:text-4xl">
                  &ldquo;In all the world, there is no heart for me like yours.&rdquo;
                </p>
                <footer className="mt-4 font-sans text-[11px] uppercase tracking-[0.4em] text-gold">Maya Angelou</footer>
              </blockquote>
            </Reveal>
          </div>
          <OliveSprig className="absolute -top-14 right-0 w-28 text-olive/40 md:w-40" />
        </div>

        {/* Spread two: sky silhouette with a walking portrait drifting across it */}
        <div className="relative mt-28 grid grid-cols-12 md:mt-40">
          <div className="col-span-12 flex flex-col justify-center md:col-span-4 md:col-start-1 md:row-start-1">
            <Reveal>
              <p className="font-script text-6xl leading-none text-gold md:text-7xl">forever</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.5em] text-olive">begins here</p>
            </Reveal>
          </div>
          <FloatingPhoto
            src="/images/sky-terrace.jpg"
            alt="Abhiram tenderly touching Anjali's hair on a terrace beneath a pale sky filled with birds"
            aspect="aspect-[3/4.5]"
            tilt={2}
            delay={0.5}
            sizes="(min-width: 768px) 32vw, 64vw"
            className="relative z-10 col-span-8 col-start-5 mt-10 md:col-span-4 md:col-start-5 md:row-start-1 md:mt-0"
          />
          <FloatingPhoto
            src="/images/alley-walk.jpg"
            alt="Anjali and Abhiram walking hand in hand through a sunlit heritage lane"
            aspect="aspect-[3/4.5]"
            tilt={-2.5}
            delay={1.5}
            matted
            caption="hand in hand"
            sizes="(min-width: 768px) 26vw, 56vw"
            className="relative z-20 col-span-7 col-start-1 -mt-40 md:col-span-3 md:col-start-9 md:row-start-1 md:mt-48 md:-ml-16"
          />
        </div>
      </div>
    </section>
  )
}
