'use client';
import {useEffect,useState} from 'react';
export function ReduceMotion(){
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('abhisource-reduce-motion')==='true')},[]);
 function toggle(){const next=!reduced;setReduced(next);localStorage.setItem('abhisource-reduce-motion',String(next));window.dispatchEvent(new Event('abhisource-motion-change'))}
 return <button aria-pressed={reduced} onClick={toggle} className="motion-switch fixed bottom-6 left-4 md:left-6 z-40" type="button">{reduced?'Motion reduced · Enable':'Reduce motion'}</button>
}
