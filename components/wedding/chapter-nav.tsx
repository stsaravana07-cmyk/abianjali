'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Menu, X } from 'lucide-react'

export function ChapterNav() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])
  return <nav className="contents chapter-nav" aria-label="Invitation chapters" onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <a href="#cover"><ArrowLeft size={15}/> Back to cover</a>
    <button ref={toggle} type="button" aria-controls="chapter-links" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={16}/> : <Menu size={16}/>} {open ? 'Close' : 'Chapters'}</button>
    <div id="chapter-links" data-open={open} onClick={() => setOpen(false)}>
      <a href="#journal">Invitation</a><a href="#story">Our story</a><a href="#ceremony">Ceremony</a><a href="#family">Family</a><a href="#location">Location</a>
    </div>
  </nav>
}
