'use client'

import { useEffect, useRef, useState } from 'react'
import { Ceremony } from './ceremony'
import { Closing } from './closing'
import { FloatingGallery } from './floating-gallery'
import { Hero } from './hero'
import { InvitationMessage } from './invitation-message'
import { MobileNav } from './mobile-nav'
import { MusicControl } from './music-control'
import { OpeningScreen } from './opening-screen'

type Stage = 'closed' | 'opening' | 'open'

export function InvitationExperience() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [stage, setStage] = useState<Stage>('closed')
  const [audioUnavailable, setAudioUnavailable] = useState(false)

  useEffect(() => {
    document.body.style.overflow = stage === 'open' ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [stage])

  const handleOpen = () => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 1
      audio.play().catch(() => setAudioUnavailable(true))
    }
    window.scrollTo({ top: 0 })
    setStage('opening')
    window.setTimeout(() => setStage('open'), 1600)
  }

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onError={() => setAudioUnavailable(true)}
      >
        <source src="/audio/invitation.mp3" type="audio/mpeg" />
        <source src="/audio/wedding-music.mp3" type="audio/mpeg" />
      </audio>

      {stage !== 'open' ? <OpeningScreen leaving={stage === 'opening'} onOpen={handleOpen} /> : null}

      {stage !== 'closed' ? (
        <>
          <MobileNav onBackToCover={() => setStage('closed')} />
          <MobileNav onBackToCover={() => setStage('closed')} />
          <main>
            <Hero />
            <InvitationMessage />
            <FloatingGallery />
            <Ceremony />
            <Closing />
          </main>
          <MusicControl audioRef={audioRef} unavailable={audioUnavailable} />
        </>
      ) : null}
    </>
  )
}
