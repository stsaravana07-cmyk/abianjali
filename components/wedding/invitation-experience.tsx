'use client'

import { useEffect, useRef, useState } from 'react'
import { OpeningScreen } from './opening-screen'
import { Editorial } from './editorial'
import { MusicControl } from './music-control'
import { useInvitationMusic } from './use-invitation-music'

const chapters = new Set(['journal', 'story', 'ceremony', 'family', 'location'])

export function InvitationExperience({ track }: { track?: string }) {
  const [chapter, setChapter] = useState('cover')
  const [leaving, setLeaving] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const music = useInvitationMusic(track)
  const [panelOpen, setPanelOpen] = useState(false)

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
    if (chapter === 'cover') { music.pause(); setPanelOpen(false) }
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ behavior: 'instant' })
  }, [chapter])

  function open() {
    if (leaving) return
    setLeaving(true)
    music.play()
    timer.current = setTimeout(() => { window.location.hash = 'journal' },
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 620)
  }

  return <>
    <audio ref={music.audio} preload="none" loop src={track} onPlaying={music.syncLocal} onPause={music.syncLocal} onError={music.useFallback}/>
    <div ref={music.host} hidden={!panelOpen || music.controls.unavailable} className="fixed bottom-24 right-5 z-40 w-72 max-w-[90vw] md:right-8"/>
    {chapter === 'cover' ? <OpeningScreen leaving={leaving} onOpen={open}/> : <><Editorial/><MusicControl {...music.controls} open={panelOpen} setOpen={setPanelOpen}/></>}
  </>
}
