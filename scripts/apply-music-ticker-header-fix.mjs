import fs from 'fs';
import path from 'path';

const bundlePath = path.resolve('public/assets/index-62U8YsPh.js');
const cssPath = path.resolve('public/assets/index-Co7c7QBo.css');

let js = fs.readFileSync(bundlePath, 'utf8');
let css = fs.readFileSync(cssPath, 'utf8');

function replaceExact(src, target, replacement, label) {
  const idx = src.indexOf(target);
  if (idx === -1) throw new Error(`Target not found: [${label}]`);
  console.log(`✓ Patched [${label}] at @${idx}`);
  return src.slice(0, idx) + replacement + src.slice(idx + target.length);
}

// 1. Keep announcement banner smoothly moving on hover (never pause!)
css = replaceExact(
  css,
  `.amgv-ticker-banner:hover .amgv-ticker-track {\n  animation-play-state: paused;\n}`,
  `.amgv-ticker-banner:hover .amgv-ticker-track {\n  animation-play-state: running;\n}`,
  'Ticker banner CSS (keep moving on hover)'
);

// 2. Make header logo, nav buttons, icons, and spacing larger & evenly distributed across full header width
const oldHeaderPart = `(0,L.jsxs)('div',{className:'mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-5',children:[
      (0,L.jsxs)(jt,{to:'/',className:'flex items-center gap-2 rounded-xl p-1 hover:bg-secondary/60 transition-colors shrink-0',children:[
        (0,L.jsx)(Tg,{size:30}),
        (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
          (0,L.jsxs)('span',{className:'font-black text-xs sm:text-sm tracking-tight whitespace-nowrap',children:[firstWord,' ',(0,L.jsx)('span',{className:'text-primary',children:restWords})]}),
          (0,L.jsx)('span',{className:'text-[8.5px] font-extrabold tracking-widest text-muted-foreground mt-0.5 whitespace-nowrap',children:subtitle})
        ]})
      ]}),
      (0,L.jsx)('nav',{'aria-label':'Main navigation',className:'flex flex-1 items-center gap-1 overflow-x-auto no-scrollbar py-0.5 justify-start md:justify-center',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors \${r?'bg-primary/15 text-primary ring-1 ring-primary/40':'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-3.5 w-3.5 shrink-0'}),item.label]},item.path);
      })}),
      null
    ]})`;

const newHeaderPart = `(0,L.jsxs)('div',{className:'mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6',children:[
      (0,L.jsxs)(jt,{to:'/',className:'flex items-center gap-2.5 rounded-xl px-1.5 py-1 hover:bg-secondary/60 transition-colors shrink-0',children:[
        (0,L.jsx)(Tg,{size:38}),
        (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
          (0,L.jsxs)('span',{className:'font-black text-sm sm:text-base tracking-tight whitespace-nowrap',children:[firstWord,' ',(0,L.jsx)('span',{className:'text-primary',children:restWords})]}),
          (0,L.jsx)('span',{className:'text-[9.5px] font-extrabold tracking-widest text-muted-foreground mt-0.5 whitespace-nowrap',children:subtitle})
        ]})
      ]}),
      (0,L.jsx)('nav',{'aria-label':'Main navigation',className:'flex flex-1 items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 justify-start md:justify-between md:pl-4',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center justify-center gap-2 whitespace-nowrap shrink-0 md:flex-1 rounded-xl px-3.5 sm:px-4 py-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-wider transition-all \${r?'bg-primary/15 text-primary ring-1 ring-primary/45 shadow-sm':'text-muted-foreground hover:bg-secondary/75 hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-4 w-4 shrink-0'}),item.label]},item.path);
      })})
    ]})`;

js = replaceExact(js, oldHeaderPart, newHeaderPart, 'Header Og (larger, evenly filled nav bar)');

// 3. Replace Nq track list and robotic oscillator Vq() with real 128kbps stereo MP3 chill/lo-fi streams
const nqStart = js.indexOf('Nq=[');
const pqStart = js.indexOf('],Pq=') !== -1 ? js.indexOf('],Pq=') : js.indexOf('],\nPq=');
if (nqStart === -1 || pqStart === -1) throw new Error('Could not locate Nq list');

const newNq = `Nq=[
  {id:'typhoon',name:'Chillhop Lo-Fi',description:'Smooth lo-fi hip-hop beats & chill grooves (Live Radio)',url:'https://streams.fluxfm.de/Chillhop/mp3-128/streams.fluxfm.de/'},
  {id:'aurora',name:'Nightwave Plaza',description:'Aesthetic late-night vaporwave & chill beats (Live Radio)',url:'https://radio.plaza.one/mp3'},
  {id:'moonlight',name:'Chillout Lounge',description:'Warm downtempo electronic & lounge vibes (Live Radio)',url:'https://streams.fluxfm.de/chillout/mp3-128/streams.fluxfm.de/'},
  {id:'cloud',name:'Ambient Dream',description:'Calm atmospheric soundscapes & soft pads (Live Radio)',url:'https://streams.fluxfm.de/ambient/mp3-128/streams.fluxfm.de/'},
  {id:'rainfall',name:'Box Lofi Beats',description:'Cozy lo-fi study & trading beats (Live Radio)',url:'https://stream.zeno.fm/0r0xa792kwzuv'},
  {id:'starlight',name:'Jazzy Chill',description:'Warm jazzy instrumentals & relaxed rhythms (Live Radio)',url:'https://streams.fluxfm.de/jazzy/mp3-128/streams.fluxfm.de/'}
`;
js = js.slice(0, nqStart) + newNq + js.slice(pqStart);
console.log('✓ Updated Nq with 6 real 128kbps stereo chill/lo-fi streams');

const vqStart = js.indexOf('function Vq()');
const gqStart = js.indexOf('function Gq()');
if (vqStart === -1 || gqStart === -1) throw new Error('Could not locate Vq..Gq');

const newRealStreamVq = `function Vq(){
  let audio=new Audio();
  audio.preload='none';
  audio.loop=true;
  audio.volume=Math.max(0,Math.min(1,Pq()));
  let c=Fq();
  let isPlaying=false;
  let currentUrl='';
  audio.addEventListener('error',()=>{
    // Fallback cleanly if one radio stream hiccups
    let fallback=Nq.find(x=>x.url&&x.url!==currentUrl);
    if(isPlaying&&fallback){
      try{
        currentUrl=fallback.url;
        audio.src=fallback.url;
        audio.play().catch(()=>{isPlaying=false;zq();});
      }catch{isPlaying=false;zq();}
    }else{
      isPlaying=false;
      zq();
    }
  });
  audio.addEventListener('playing',()=>{isPlaying=true;zq();});
  audio.addEventListener('pause',()=>{if(!audio.ended){isPlaying=false;zq();}});
  return{
    get playing(){return isPlaying;},
    get trackId(){return c;},
    get volume(){return Pq();},
    setVolume:v=>{
      let safe=Math.max(0,Math.min(1,Number(v)||0));
      audio.volume=safe;
    },
    start:trackId=>{
      let tObj=Nq.find(x=>x.id===trackId)||Nq[0];
      c=tObj.id;
      let targetUrl=tObj.url;
      audio.volume=Math.max(0,Math.min(1,Pq()));
      if(currentUrl!==targetUrl){
        currentUrl=targetUrl;
        audio.src=targetUrl;
        try{audio.load();}catch{}
      }
      isPlaying=true;
      let p=audio.play();
      if(p&&typeof p.catch==='function'){
        p.catch(()=>{isPlaying=false;zq();});
      }
      zq();
    },
    stop:()=>{
      isPlaying=false;
      try{audio.pause();}catch{}
      zq();
    }
  };
}
function Hq(trackId){
  if(typeof window>'u')return;
  Mq||=Vq();
  try{localStorage.setItem(jq,'1');localStorage.setItem(Aq,trackId||Fq());}catch{}
  Mq.start(trackId||Fq());
  zq();
}
function Uq(){try{localStorage.setItem(jq,'0');}catch{}Mq?.stop();zq();}
function Wq(v){try{localStorage.setItem(kq,String(v));}catch{}Mq?.setVolume(v);zq();}
function cycleTrack(dir=1){
  let idx=Nq.findIndex(t=>t.id===(Mq?.trackId||Fq()));
  let next=Nq[(idx+dir+Nq.length)%Nq.length];
  Hq(next.id);
}
`;

js = js.slice(0, vqStart) + newRealStreamVq + js.slice(gqStart);
console.log('✓ Replaced robotic synth Vq() with real HTML5 stereo MP3 stream player');

fs.writeFileSync(bundlePath, js, 'utf8');
fs.writeFileSync(cssPath, css, 'utf8');
console.log('✅ All 3 fixes applied cleanly!');
