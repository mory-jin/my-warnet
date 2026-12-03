'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTheme} from 'next-themes';
import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {Menu, X, Moon, Sun, Gamepad2} from 'lucide-react';
import {BOOKING_URL, SOCIALS} from '@/lib/site-data';
const links = [{href:'/',label:'Beranda'}, {href:'/#features',label:'Fasilitas'}, {href:'/pricing',label:'Harga'}, {href:'/location',label:'Lokasi'}, {href:'/#instagram',label:'Instagram'}];
const subscribeToHydration=()=>()=>{};
export function SiteHeader() {
 const pathname=usePathname(), {resolvedTheme,setTheme}=useTheme();
 const mounted=useSyncExternalStore(subscribeToHydration,()=>true,()=>false);
 const [open,setOpen]=useState(false);
 const menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);menuButton.current?.focus();}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close);},[open]);
 const dark=mounted&&resolvedTheme==='dark';
 return <header className="site-header"><div className="container header-inner"><Link href="/" className="wordmark" aria-label="Sky Moon Net, beranda"><span className="logo-frame"><img src="/media/logo.webp" width="44" height="44" alt=""/></span><span>sky moon<span className="wordmark-net"> net.</span><small>GAMING & COMMUNITY</small></span></Link><nav className="desktop-nav" aria-label="Navigasi utama">{links.map(l=><Link href={l.href} key={l.href} aria-current={pathname===l.href?'page':undefined}>{l.label}</Link>)}</nav><div className="header-actions"><button className="icon-button" type="button" onClick={()=>setTheme(dark?'light':'dark')} disabled={!mounted} aria-label={dark?'Gunakan tema terang':'Gunakan tema gelap'} title={dark?'Tema terang':'Tema gelap'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button><Link href="/booking" className="button button-small header-booking">Booking PC</Link><button className="icon-button menu-toggle" ref={menuButton} type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Tutup menu':'Buka menu'} onClick={()=>setOpen(!open)}>{open?<X size={22}/>:<Menu size={22}/>}</button></div></div><nav id="mobile-nav" className="mobile-nav" aria-label="Navigasi ponsel" hidden={!open}>{links.map(l=><Link href={l.href} key={l.href} onClick={()=>setOpen(false)} aria-current={pathname===l.href?'page':undefined}>{l.label}</Link>)}<Link href="/booking" onClick={()=>setOpen(false)}>Booking PC</Link></nav></header>;
}
export function SiteFooter(){return <footer className="site-footer"><div className="container footer-grid"><div><Link href="/" className="wordmark"><Gamepad2 size={28}/><span>sky moon<span className="wordmark-net"> net.</span></span></Link><p>Tempat bermain, bertemu, dan tumbuh bersama komunitas gaming di Jembrana, Bali.</p></div><div><h2>Jelajahi</h2><Link href="/#features">Fasilitas</Link><Link href="/pricing">Paket harga</Link><Link href="/location">Lokasi & galeri</Link></div><div><h2>Tetap terhubung</h2>{SOCIALS.map(s=><a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}</div><div className="footer-invite"><span className="eyebrow">NEXT SESSION?</span><p>Siapkan timmu.<br/>Kami siapkan tempatnya.</p><a className="text-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Tanya booking di Discord</a></div></div><div className="container footer-bottom"><span>© Sky Moon Net · Jembrana, Bali</span><span>Play together. Feel at home.</span></div></footer>}
