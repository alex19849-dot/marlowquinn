'use client';
import Script from 'next/script';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cleanAnalyticsUrl } from './ShopEvents';
import {useEffect,useRef,useState} from 'react';
const key='marlow-analytics-v1';
const id='G-BXBMNNQ1TH';
export default function AnalyticsChoice(){
 const [allowed,setAllowed]=useState(false);
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 useEffect(() => {
   const w = window as Window & {mqAnalyticsReady?:boolean; gtag?:(...args:unknown[])=>void; dataLayer?:unknown[]};
   if (!allowed) return;
   w.dataLayer ||= [];
   w.gtag ||= function(){ w.dataLayer!.push(arguments); };
   const page = {page_location: cleanAnalyticsUrl(location.href), page_referrer: cleanAnalyticsUrl(document.referrer)};
   w.gtag('set', page);
   if (!w.mqAnalyticsReady) {
     w.gtag('js', new Date());
     // Do not send Stripe receipt query parameters to Analytics.
     w.gtag('config',id,page);
     w.mqAnalyticsReady=true;
     window.dispatchEvent(new Event('mq-analytics-ready'));
   }
 },[allowed,pathname]);
 const trigger=useRef<HTMLButtonElement>(null);
 const firstChoice=useRef<HTMLButtonElement>(null);
 const requested=useRef(false);
 useEffect(()=>{try{const value=localStorage.getItem(key);setAllowed(value==='allow');setOpen(value===null);}catch{setOpen(true);}function settings(){requested.current=true;setOpen(true);}window.addEventListener('marlow-cookie-settings',settings);return()=>window.removeEventListener('marlow-cookie-settings',settings);},[]);
 useEffect(()=>{if(open&&requested.current)firstChoice.current?.focus();},[open]);
 function choose(value:boolean){
   try{localStorage.setItem(key,value?'allow':'decline');}catch{}
   if(!value){
     const disabledWindow=window as unknown as Record<string,unknown>;disabledWindow['ga-disable-'+id]=true;
     for(const cookie of document.cookie.split(';')){
       const name=cookie.split('=')[0].trim();
       if(name==='_ga'||name.startsWith('_ga_')||name==='_gid'||name.startsWith('_gat')){
         for(const domain of ['',location.hostname,'.marlowquinn.com'])document.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');
       }
     }
   }else{const analyticsWindow=window as unknown as Record<string,unknown>;analyticsWindow['ga-disable-'+id]=false;}
   const wasAllowed=allowed;setAllowed(value);setOpen(false);
   if(requested.current){document.getElementById('cookie-settings')?.focus();requested.current=false;}
   if(wasAllowed&&!value)location.reload();
 }
 return <>{allowed&&<><Script src={'https://www.googletagmanager.com/gtag/js?id='+id} strategy="afterInteractive" referrerPolicy="no-referrer"/></>}{open&&<section className="privacy-banner" aria-labelledby="cookie-heading"><h2 id="cookie-heading">Optional analytics</h2><p>Allow Google Analytics to measure visits and shopping activity? <Link className="text-link" href="/privacy">Privacy notice</Link>.</p><div className="button-row"><button ref={firstChoice} className="button-secondary" onClick={()=>choose(false)}>Decline</button><button ref={trigger} className="button-primary" onClick={()=>choose(true)}>Allow</button></div></section>}</>;
}
export function CookieSettings(){return <button id="cookie-settings" type="button" onClick={()=>window.dispatchEvent(new Event('marlow-cookie-settings'))}>Cookie settings</button>;}
