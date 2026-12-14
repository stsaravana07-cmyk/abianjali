'use client'

import { ArrowUpRight, Mail } from 'lucide-react'
import Image from 'next/image'

export function Masthead({inside=false}:{inside?:boolean}) {
  return <header className="masthead"><div className="identity"><a className="mark" href="#cover" aria-label="Wedding invitation home">A<span>&amp;</span>A</a><i aria-hidden="true"/><span className="micro">The Wedding Edition</span></div><div className="mast-right micro">Kerala, India <b aria-hidden="true">·</b> MMXXVI</div></header>
}
export function OpeningScreen({ leaving, onOpen }: { leaving:boolean; onOpen:()=>void }) {
  return <main id="cover" tabIndex={-1} className={'folio-shell '+(leaving?'turning':'')}><div className="cover-sheet"><Masthead/><section className="cover-body" aria-label="Wedding invitation cover"><div className="cover-copy"><div className="eyebrow"><span/>Wedding invitation</div><p className="prelude">Together with our families</p><h1>Abhiram Prince<span className="amp-row"><i/>&amp;<i/></span>Anjali K Mathew</h1><div className="date-line"><span>Sunday</span><i/>27 December 2026</div><p className="place">Sacred Heart Church, Chalil</p><button type="button" className="ink-button" onClick={onOpen} disabled={leaving}><Mail size={16} strokeWidth={1.3}/>Open invitation<ArrowUpRight size={15}/></button></div><div className="plate"><div className="portrait-mount"><span className="tape"/><Image src="/images/lamplight.jpg" width={1066} height={1600} priority sizes="(max-width:720px) 65vw, 360px" alt="Abhiram and Anjali exchanging a glance in a lamplit doorway"/><figcaption>the beginning of forever</figcaption><div className="seal" aria-hidden="true"><span>THE WEDDING</span><em>A<span>&amp;</span>A</em><small>27 · 12 · 26</small></div></div></div></section><footer className="folio-foot"><span className="micro">A celebration of love</span><span className="foot-rule"/><span className="micro">No. 01 <b>/</b> Cover</span></footer></div></main>
}
