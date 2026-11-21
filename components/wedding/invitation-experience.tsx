'use client'
import {useEffect,useRef,useState} from 'react'
import {OpeningScreen} from './opening-screen'
import {Editorial} from './editorial'
import {MusicControl} from './music-control'
export function InvitationExperience(){const [stage,setStage]=useState<'cover'|'turn'|'open'>('cover');const audio=useRef<HTMLAudioElement>(null);const [missing,setMissing]=useState(false)
useEffect(()=>{if(stage==='turn'){const id=setTimeout(()=>{window.scrollTo({top:0,behavior:'instant'});setStage('open')},620);return ()=>clearTimeout(id)}if(stage==='open')document.getElementById('journal')?.focus({preventScroll:true})},[stage])
function open(){setStage('turn');if(audio.current){audio.current.volume=.35;audio.current.play().catch(()=>setMissing(true))}}
return <><audio ref={audio} preload="none" loop src="/audio/wedding-music.mp3" onError={()=>setMissing(true)}/>{stage!=='open'?<OpeningScreen onOpen={open} leaving={stage==='turn'}/>:<><Editorial/><MusicControl audioRef={audio} unavailable={missing}/></>}</>}
