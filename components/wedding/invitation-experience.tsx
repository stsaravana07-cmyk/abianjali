'use client'

import { useEffect, useRef, useState } from 'react'
import { OpeningScreen } from './opening-screen'
import { Editorial } from './editorial'
import { MusicControl } from './music-control'

const chapters = new Set(['journal', 'story', 'ceremony', 'family', 'location'])

export function InvitationExperience() {
  const [chapter, setChapter] = useState('cover')
  const [leaving, setLeaving] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    function sync() {
      if (timer.current) clearTimeout(timer.current)
      setLeaving(false)
      const id = window.location.hash.slice(1)
      setChapter(chapters.has(id) ? id : 'cover')
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    const target = document.getElementById(chapter)
    if (chapter === 'cover') audio.current?.pause()
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ behavior: 'instant' })
  }, [chapter])

  function open() {
    if (leaving) return
    setLeaving(true)
    if (audio.current) {
      audio.current.volume = .35
      void audio.current.play().catch(() => {})
    }
    timer.current = setTimeout(() => { window.location.hash = 'journal' },
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 620)
  }

  return <><audio ref={audio} preload="none" loop src="/audio/wedding-music.mp3" onError={() => setMissing(true)}/>{chapter === 'cover' ? <OpeningScreen leaving={leaving} onOpen={open}/> : <><Editorial/><MusicControl audioRef={audio} unavailable={missing}/></>}</>
}
