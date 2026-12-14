'use client'

import { useEffect, useState, type CSSProperties, type RefObject } from 'react'
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MusicControl({
  audioRef,
  unavailable,
}: {
  audioRef: RefObject<HTMLAudioElement | null>
  unavailable: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.35)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const sync = () => {
      setPlaying(!audio.paused)
      setMuted(audio.muted)
      setVolume(audio.volume)
    }
    sync()
    audio.addEventListener('play', sync)
    audio.addEventListener('pause', sync)
    audio.addEventListener('volumechange', sync)
    return () => {
      audio.removeEventListener('play', sync)
      audio.removeEventListener('pause', sync)
      audio.removeEventListener('volumechange', sync)
    }
  }, [audioRef])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (audio) audio.muted = !audio.muted
  }

  const changeVolume = (value: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = value
    if (value > 0 && audio.muted) audio.muted = false
  }

  const animating = playing && !muted

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 md:bottom-8 md:right-8">
      <div
        className={cn(
          'flex items-center gap-1 overflow-hidden rounded-full border border-gold/40 bg-ivory/90 shadow-lg backdrop-blur-md transition-all duration-500',
          open ? 'max-w-80 py-1.5 pl-2 pr-3 opacity-100' : 'pointer-events-none max-w-0 border-transparent p-0 opacity-0',
        )}
        aria-hidden={!open}
      >
        {unavailable ? (
          <p className="whitespace-nowrap px-2 font-sans text-[11px] tracking-wide text-olive">Music file not yet added</p>
        ) : (
          <>
            <button
              type="button"
              onClick={togglePlay}
              tabIndex={open ? 0 : -1}
              className="flex size-8 items-center justify-center rounded-full text-forest hover:bg-champagne"
              aria-label={playing ? 'Pause music' : 'Play music'}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              tabIndex={open ? 0 : -1}
              className="flex size-8 items-center justify-center rounded-full text-forest hover:bg-champagne"
              aria-label={muted ? 'Unmute music' : 'Mute music'}
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <label className="flex items-center">
              <span className="sr-only">Music volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
                tabIndex={open ? 0 : -1}
                className="h-1 w-24 cursor-pointer accent-gold"
              />
            </label>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close music controls' : 'Open music controls'}
        className="relative flex size-14 items-center justify-center rounded-full bg-forest text-ivory shadow-xl ring-1 ring-gold/50 transition-transform duration-500 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <span className="absolute inset-1 rounded-full border border-gold/40" aria-hidden="true" />
        {open ? (
          <X className="size-4" />
        ) : (
          <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            {[0, 0.25, 0.5, 0.15].map((d, i) => (
              <span
                key={i}
                className={cn('w-[2px] rounded-full bg-gold', animating ? 'eq-bar h-full' : 'h-1.5')}
                style={{ animationDelay: `${d}s` } as CSSProperties}
              />
            ))}
          </span>
        )}
      </button>
    </div>
  )
}
