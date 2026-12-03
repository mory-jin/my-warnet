'use client';
import Script from 'next/script';
import {useEffect,useRef} from 'react';
import {INSTAGRAM_URL,INSTAGRAM_REELS} from '@/lib/site-data';
declare global {interface Window {instgrm?:{Embeds:{process:()=>void}}}}
export default function InstagramVideos(){
 const grid=useRef<HTMLDivElement>(null),frame=useRef(0);
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 function approach(event:React.PointerEvent<HTMLElement>){
  if(event.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='paused')return;
  const x=event.clientX,y=event.clientY;cancelAnimationFrame(frame.current);
  frame.current=requestAnimationFrame(()=>grid.current?.querySelectorAll<HTMLElement>('article').forEach(card=>{const r=card.getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);card.dataset.near=String(Math.hypot(dx,dy)<90);}));
 }
 function leave(){cancelAnimationFrame(frame.current);grid.current?.querySelectorAll<HTMLElement>('article').forEach(c=>{c.dataset.near='false';});}
 return <section className="container section instagram-section" id="instagram" aria-labelledby="instagram-title" onPointerMove={approach} onPointerLeave={leave}><div className="section-heading"><div><span className="eyebrow">FROM OUR COMMUNITY</span><h2 id="instagram-title">Sekilas suasana.<br/>Langsung dari Instagram.</h2></div><div><p>Video pilihan akun resmi @skymoon_net untuk Sector A dan Sector B.</p><a className="text-link instagram-profile" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Lihat pembaruan di Instagram</a></div></div><div className="instagram-grid instagram-native-grid" ref={grid}>{INSTAGRAM_REELS.map(id=><article className="instagram-card instagram-native-card" data-reveal key={id}><div className="instagram-post-frame"><blockquote className="instagram-media" data-instgrm-permalink={'https://www.instagram.com/p/'+id+'/'} data-instgrm-version="14"><a href={'https://www.instagram.com/p/'+id+'/'} target="_blank" rel="noopener noreferrer">Lihat postingan @skymoon_net di Instagram</a></blockquote></div><a className="instagram-fallback" href={'https://www.instagram.com/p/'+id+'/'} target="_blank" rel="noopener noreferrer">Buka postingan di Instagram</a></article>)}</div><Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onReady={()=>window.instgrm?.Embeds.process()}/><p className="fineprint">Postingan ditampilkan langsung melalui Instagram. Jika dibatasi atau meminta login, buka tautan Instagram pada kartu. Kunjungi akun resmi untuk unggahan paling baru.</p></section>}
