// import {useEffect} from 'react';
// export const run=(e,code)=>new Function('event',code).call(e.currentTarget,e.nativeEvent);
// const loaded={};
// const load=src=>loaded[src]??=new Promise(done=>{const s=document.createElement('script');s.src=src;s.onload=s.onerror=done;document.body.appendChild(s);});
// // Applies a page's CSS and runs its original JS; everything is undone on route change.
// export default function useLegacy({title,css,js}){
//   useEffect(()=>{
//     let alive=true; const undo=[];
//     document.title=title;
//     const links=css.map(href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);return l;});
//     (async()=>{
//       for(const s of js){
//         if(s.src?.startsWith('http')){await load(s.src);continue;}
//         const code=s.code??await (await fetch(s.src)).text();
//         if(!alive)return;
//         const originals=[window,document].map(t=>{const add=t.addEventListener;t.addEventListener=(type,fn,o)=>{
//           if(type==='DOMContentLoaded'||type==='load')return fn(new Event(type));
//           add.call(t,type,fn,o);undo.push(()=>t.removeEventListener(type,fn,o));};return[t,add];});
//         const expose=[...code.matchAll(/^(?:async )?function (\w+)/gm)].map(m=>`window.${m[1]}=${m[1]};`).join('');
//         try{new Function(code+'\n'+expose)();}catch(e){console.warn(s.src,e);}
//         finally{originals.forEach(([t,add])=>t.addEventListener=add);}
//       }
//     })();
//     return()=>{alive=false;undo.forEach(f=>f());links.forEach(l=>l.remove());window.ScrollTrigger?.getAll().forEach(t=>t.kill());};
//   },[]);
// }


import {useEffect} from 'react';
export const run=(e,code)=>new Function('event',code).call(e.currentTarget,e.nativeEvent);
const loaded={};
const load=src=>loaded[src]??=new Promise(done=>{const s=document.createElement('script');s.src=src;s.onload=s.onerror=done;document.body.appendChild(s);});
// Applies a page's CSS and runs its original JS; everything is undone on route change.
export default function useLegacy({title,css,js}){
  useEffect(()=>{
    let alive=true; const undo=[];
    document.title=title;
    const links=css.map(href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);return l;});
    (async()=>{
      const ready=[]; // like the browser: DOMContentLoaded/load fire after ALL scripts have run
      for(const s of js){
        if(s.src?.startsWith('http')){await load(s.src);continue;}
        const code=s.code??await (await fetch(s.src)).text();
        if(!alive)return;
        const originals=[window,document].map(t=>{const add=t.addEventListener;t.addEventListener=(type,fn,o)=>{
          if(type==='DOMContentLoaded'||type==='load')return void ready.push([fn,type]);
          add.call(t,type,fn,o);undo.push(()=>t.removeEventListener(type,fn,o));};return[t,add];});
        const expose=[...code.matchAll(/^(?:async )?function (\w+)/gm)].map(m=>`window.${m[1]}=${m[1]};`).join('');
        // navbar.js uses its own URL to find navbar.css and navbar.html
        if(s.src)Object.defineProperty(document,'currentScript',{configurable:true,get:()=>({src:new URL(s.src,location.origin).href})});
        try{new Function(code+'\n'+expose)();}catch(e){console.warn(s.src,e);}
        finally{delete document.currentScript;originals.forEach(([t,add])=>t.addEventListener=add);}
      }
      ready.forEach(([fn,type])=>{try{fn(new Event(type));}catch(e){console.warn(e);}});
    })();
    return()=>{alive=false;undo.forEach(f=>f());links.forEach(l=>l.remove());window.ScrollTrigger?.getAll().forEach(t=>t.kill());};
  },[]);
}

