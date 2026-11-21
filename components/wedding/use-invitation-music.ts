'use client'

import { useEffect, useRef, useState } from 'react'

interface Player {
  playVideo(): void
  pauseVideo(): void
  mute(): void
  unMute(): void
  setVolume(value: number): void
  destroy(): void
}
type API = { Player: new (node: HTMLElement, options: Record<string, unknown>) => Player }
type YouTubeWindow = Window & { YT?: API; onYouTubeIframeAPIReady?: () => void }
let loading: Promise<API> | undefined
function youtube() {
  const w = window as YouTubeWindow
  if (w.YT?.Player) return Promise.resolve(w.YT)
  return loading ??= new Promise<API>((resolve, reject) => {
    const script = document.createElement('script')
    const fail = () => { clearTimeout(timeout); script.remove(); loading = undefined; reject(new Error('Player unavailable')) }
    const timeout = window.setTimeout(fail, 15000)
    w.onYouTubeIframeAPIReady = () => { clearTimeout(timeout); if (w.YT?.Player) resolve(w.YT); else fail() }
    script.onerror = fail
    script.src = 'https://www.youtube.com/iframe_api'
    document.head.append(script)
  })
}

export function useInvitationMusic(track?: string) {
  const audio = useRef<HTMLAudioElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const player = useRef<Player | null>(null)
  const settings = useRef({ muted: false, volume: 1, wanted: false, started: false, fallback: false, ready: false })
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(settings.current.volume)
  const [fallback, setFallback] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const s = settings.current

  function useFallback() {
    if (!s.started || s.fallback) return
    s.fallback = true
    audio.current?.pause()
    setPlaying(false)
    setFallback(true)
  }
  function play() {
    s.started = s.wanted = true
    if (s.fallback) { if (s.ready) player.current?.playVideo(); return }
    if (!track || !audio.current) { useFallback(); return }
    audio.current.volume = s.volume
    audio.current.muted = s.muted
    void audio.current.play().catch(error => {
      if (error.name === 'NotAllowedError') { s.wanted = false; setPlaying(false) }
      else if (error.name !== 'AbortError') useFallback()
    })
  }
  function pause() {
    s.wanted = false
    audio.current?.pause()
    if (s.ready) player.current?.pauseVideo()
    setPlaying(false)
  }
  useEffect(() => {
    if (!fallback) return
    let disposed = false
    const state = settings.current
    const fail = () => { if (!disposed) { state.ready = state.wanted = false; player.current?.destroy(); player.current = null; setPlaying(false); setUnavailable(true) } }
    const timeout = window.setTimeout(fail, 20000)
    void youtube().then(api => {
      if (disposed || !host.current) return
      const node = document.createElement('div')
      host.current.replaceChildren(node)
      player.current = new api.Player(node, {
        videoId: '0_OvwPWMWYU', width: '100%', height: '200',
        playerVars: { playsinline: 1, controls: 0, origin: location.origin, loop: 1, playlist: '0_OvwPWMWYU' },
        events: {
          onReady: ({ target }: { target: Player }) => {
            clearTimeout(timeout)
            if (disposed) return
            state.ready = true
            target.setVolume(state.volume * 100)
            if (state.muted) target.mute()
            if (state.wanted) target.playVideo()
          },
          onStateChange: ({ data }: { data: number }) => {
            if (disposed) return
            if (data === 1 && !state.wanted) player.current?.pauseVideo()
            setPlaying(data === 1 && state.wanted)
          },
          onAutoplayBlocked: () => { state.wanted = false; setPlaying(false) },
          onError: fail,
        },
      })
    }).catch(fail)
    return () => { disposed = true; clearTimeout(timeout); state.ready = false; player.current?.destroy(); player.current = null }
  }, [fallback])

  function toggleMute() {
    s.muted = !s.muted
    if (audio.current) audio.current.muted = s.muted
    if (s.ready) { if (s.muted) player.current?.mute(); else player.current?.unMute() }
    setMuted(s.muted)
  }
  function changeVolume(value: number) {
    s.volume = value
    if (audio.current) audio.current.volume = value
    if (s.ready) player.current?.setVolume(value * 100)
    if (value > 0 && s.muted) toggleMute()
    setVolume(value)
  }
  return { audio, host, play, pause, useFallback, syncLocal: () => { if (!s.fallback) setPlaying(!audio.current?.paused) }, controls: { playing, muted, volume, unavailable, togglePlay: () => playing ? pause() : play(), toggleMute, changeVolume } }
}
