import fs from 'node:fs';

const FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(FILE, 'utf8');

function replaceExact(label, target, replacement) {
  const idx = js.indexOf(target);
  if (idx === -1) throw new Error(`[MISSING] ${label}`);
  js = js.slice(0, idx) + replacement + js.slice(idx + target.length);
  console.log(`[OK] ${label}`);
}

function replaceBetween(label, startMarker, endMarker, replacement, searchFrom = 0) {
  const s = js.indexOf(startMarker, searchFrom);
  if (s === -1) throw new Error(`[MISSING START] ${label}`);
  const e = js.indexOf(endMarker, s + startMarker.length);
  if (e === -1) throw new Error(`[MISSING END] ${label}`);
  js = js.slice(0, s) + replacement + js.slice(e);
  console.log(`[OK] ${label} (${s}..${e})`);
}

// 1. REALISTIC HTTP 404 ERROR PAGE (Cq) — ZERO SITE GIVEAWAYS, ENTER UNLOCKS PASSWORD
const newCq = `function Cq({onUnlock:e}){
  let[pwOpen,setPwOpen]=(0,_.useState)(false);
  let[t,n]=(0,_.useState)(''),[r,i]=(0,_.useState)('');
  let[meta]=(0,_.useState)(()=>{
    let path=typeof window!=='undefined'?window.location.pathname:'/unknown';
    let host=typeof window!=='undefined'?window.location.host:'site';
    let reqId=Array.from({length:16},()=>Math.floor(Math.random()*16).toString(16)).join('');
    let ts=new Date().toISOString().replace('T',' ').slice(0,19)+' UTC';
    return{path,host,reqId,ts};
  });
  (0,_.useEffect)(()=>{
    let onKey=ev=>{
      if(ev.key==='Enter'&&!pwOpen){
        ev.preventDefault();
        setPwOpen(true);
      }else if(ev.key==='Escape'&&pwOpen){
        setPwOpen(false);
        n('');i('');
      }
    };
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[pwOpen]);
  return(0,L.jsxs)('div',{className:'min-h-screen bg-[#0b0d12] text-[#e5e7eb] flex flex-col justify-between font-sans selection:bg-sky-500/30',children:[
    (0,L.jsx)('header',{className:'w-full border-b border-white/[0.06] px-6 py-4',children:
      (0,L.jsxs)('div',{className:'mx-auto max-w-4xl flex items-center justify-between text-xs text-neutral-400',children:[
        (0,L.jsx)('span',{className:'font-mono tracking-tight text-neutral-300',children:meta.host}),
        (0,L.jsx)('span',{className:'font-mono uppercase tracking-wider text-neutral-500',children:'HTTP/2 · 404'})
      ]})
    }),
    (0,L.jsx)('main',{className:'flex-1 flex items-center justify-center px-6 py-16',children:
      (0,L.jsxs)('div',{className:'w-full max-w-2xl space-y-8',children:[
        (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-7 border-b border-white/[0.08] pb-8',children:[
          (0,L.jsx)('div',{className:'text-7xl sm:text-8xl font-semibold tracking-tighter leading-none text-white select-none font-mono',children:'404'}),
          (0,L.jsxs)('div',{className:'space-y-1.5',children:[
            (0,L.jsx)('h1',{className:'text-2xl sm:text-3xl font-semibold tracking-tight text-white',children:'This page could not be found.'}),
            (0,L.jsx)('p',{className:'text-sm text-neutral-400 leading-relaxed',children:'The requested resource does not exist on this server, was moved, or is temporarily unavailable.'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-3 text-xs font-mono',children:[
          (0,L.jsxs)('div',{className:'grid grid-cols-[120px_1fr] gap-2',children:[
            (0,L.jsx)('span',{className:'text-neutral-500',children:'Status Code'}),
            (0,L.jsx)('span',{className:'text-neutral-200',children:'404 Not Found (NOT_FOUND)'})
          ]}),
          (0,L.jsxs)('div',{className:'grid grid-cols-[120px_1fr] gap-2',children:[
            (0,L.jsx)('span',{className:'text-neutral-500',children:'Requested URL'}),
            (0,L.jsx)('span',{className:'text-neutral-200 break-all',children:meta.path})
          ]}),
          (0,L.jsxs)('div',{className:'grid grid-cols-[120px_1fr] gap-2',children:[
            (0,L.jsx)('span',{className:'text-neutral-500',children:'Timestamp'}),
            (0,L.jsx)('span',{className:'text-neutral-300',children:meta.ts})
          ]}),
          (0,L.jsxs)('div',{className:'grid grid-cols-[120px_1fr] gap-2',children:[
            (0,L.jsx)('span',{className:'text-neutral-500',children:'Request ID'}),
            (0,L.jsx)('span',{className:'text-neutral-300',children:'req_'+meta.reqId})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'space-y-2 text-xs text-neutral-400',children:[
          (0,L.jsx)('p',{className:'font-medium text-neutral-300',children:'What you can try:'}),
          (0,L.jsxs)('ul',{className:'list-disc pl-5 space-y-1',children:[
            (0,L.jsx)('li',{children:'Check the address bar for spelling or capitalization errors.'}),
            (0,L.jsx)('li',{children:'Return to the previous page or navigate back to the homepage.'}),
            (0,L.jsx)('li',{children:'If you followed a bookmark or external link, the resource may have been removed.'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-3 pt-1',children:[
          (0,L.jsx)('button',{type:'button',onClick:()=>{if(window.history.length>1)window.history.back();else window.location.href='/';},className:'rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] transition-colors',children:'Go Back'}),
          (0,L.jsx)(jt,{to:'/',className:'rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-neutral-950 hover:bg-neutral-200 transition-colors',children:'Return Home'})
        ]})
      ]})
    }),
    (0,L.jsx)('footer',{className:'w-full border-t border-white/[0.06] px-6 py-4',children:
      (0,L.jsxs)('div',{className:'mx-auto max-w-4xl flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500',children:[
        (0,L.jsx)('span',{children:'Edge Error · Code NOT_FOUND'}),
        (0,L.jsx)('span',{children:'Reference: '+meta.reqId.slice(0,10)})
      ]})
    }),
    pwOpen&&(0,L.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4',onClick:()=>{setPwOpen(false);n('');i('');},children:
      (0,L.jsxs)('div',{className:'w-full max-w-sm rounded-2xl border border-white/15 bg-[#12151d] p-7 shadow-2xl',onClick:ev=>ev.stopPropagation(),children:[
        (0,L.jsx)('h2',{className:'text-center text-lg font-semibold tracking-tight text-white',children:'Enter Password'}),
        (0,L.jsx)('p',{className:'mt-1 text-center text-xs text-neutral-400',children:'Restricted access.'}),
        (0,L.jsxs)('form',{onSubmit:ev=>{ev.preventDefault();if(t===bq){e(true);}else{i('Incorrect password.');}},className:'mt-5 space-y-3',children:[
          (0,L.jsx)('input',{type:'password',autoFocus:true,value:t,onChange:ev=>{n(ev.target.value);i('');},placeholder:'Password',className:'w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-sky-400'}),
          r&&(0,L.jsx)('p',{className:'text-xs font-medium text-red-400',children:r}),
          (0,L.jsxs)('div',{className:'flex gap-2',children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>{setPwOpen(false);n('');i('');},className:'flex-1 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08]',children:'Cancel'}),
            (0,L.jsx)('button',{type:'submit',className:'flex-1 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-neutral-950 hover:bg-neutral-200',children:'Unlock'})
          ]})
        ]})
      ]})
    })
  ]});
}
`;
replaceBetween('Cq realistic HTTP 404 page', 'function Cq({onUnlock:e}){', 'function wq(){', newCq);

// 2. UPGRADE MUSIC ENGINE (Vq..Kq) WITH AUDIBLE WARM VOLUME, SEEK, MUTE, PROGRESS, EQ
const newMusicEngine = `Pq=()=>{let raw=localStorage.getItem(kq);if(raw===null)return 0.36;let e=Number(raw);return Number.isFinite(e)&&e>=0?Math.max(0,Math.min(1,e)):0.36},
Fq=()=>localStorage.getItem(Aq)||'dreamland',
Iq=()=>{try{return localStorage.getItem(jq)!=='0'}catch{return true}},
fmtTime=s=>{s=Math.max(0,Math.floor(Number(s)||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},
Lq=new Set,Rq=e=>(Lq.add(e),()=>Lq.delete(e)),
zq=()=>{let e=Bq();Lq.forEach(t=>t(e))},
Bq=()=>({playing:!!Mq?.playing,trackId:Mq?.trackId||Fq(),volume:Mq?.volume??Pq(),muted:!!Mq?.muted,currentTime:Mq?.currentTime||0,duration:Mq?.duration||0});
function Vq(){
  let audio=new Audio();
  audio.preload='metadata';
  audio.loop=true;
  let muted=false;
  let calcVol=v=>muted?0:Math.max(0,Math.min(0.72,v*0.72));
  audio.volume=calcVol(Pq());
  let c=Fq();
  let isPlaying=false;
  let currentUrl='';
  audio.addEventListener('error',()=>{
    let fallback=Nq.find(x=>x.url&&x.url!==currentUrl);
    if(isPlaying&&fallback){
      try{
        currentUrl=fallback.url;
        c=fallback.id;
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
  audio.addEventListener('loadedmetadata',()=>{zq();});
  let lastEmit=0;
  audio.addEventListener('timeupdate',()=>{let now=Date.now();if(now-lastEmit>500){lastEmit=now;zq();}});
  return{
    get playing(){return isPlaying;},
    get trackId(){return c;},
    get volume(){return Pq();},
    get muted(){return muted;},
    get currentTime(){return audio.currentTime||0;},
    get duration(){return Number.isFinite(audio.duration)?audio.duration:0;},
    seek:sec=>{try{if(Number.isFinite(audio.duration)&&audio.duration>0){audio.currentTime=Math.max(0,Math.min(audio.duration,Number(sec)||0));zq();}}catch{}},
    toggleMute:()=>{muted=!muted;audio.volume=calcVol(Pq());zq();},
    setVolume:v=>{
      let safe=Math.max(0,Math.min(1,Number(v)||0));
      if(safe>0&&muted)muted=false;
      audio.volume=calcVol(safe);
    },
    start:trackId=>{
      let tObj=Nq.find(x=>x.id===trackId)||Nq[0];
      c=tObj.id;
      let targetUrl=tObj.url;
      audio.volume=calcVol(Pq());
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
function toggleMusicMute(){Mq||=Vq();Mq.toggleMute();}
function seekMusic(sec){Mq?.seek(sec);}
function cycleTrack(dir=1){
  let idx=Nq.findIndex(t=>t.id===(Mq?.trackId||Fq()));
  let next=Nq[(idx+dir+Nq.length)%Nq.length];
  Hq(next.id);
}
function Gq(){
  if(typeof window>'u'||!Iq())return;
  let tryStart=()=>{
    try{
      if(!Iq())return;
      Mq||=Vq();
      if(!Mq.playing)Hq(Fq());
    }catch{}
  };
  tryStart();
  let unlock=()=>{tryStart();};
  ['pointerdown','keydown','touchstart','click'].forEach(evt=>document.addEventListener(evt,unlock,{once:true,passive:true}));
}
function Kq(){
  let[e,t]=(0,_.useState)(Bq);(0,_.useEffect)(()=>Rq(t),[]);
  let{playing:n,trackId:r,volume:i,muted:mt,currentTime:ct,duration:dur}=e,a=Nq.find(x=>x.id===r)||Nq[0];
  let pct=dur>0?Math.min(100,(ct/dur)*100):0;
  return(0,L.jsxs)('div',{className:'glitch-panel rounded-3xl border border-border bg-card p-6 space-y-5',children:[
    (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
      (0,L.jsxs)('div',{children:[
        (0,L.jsxs)('h2',{className:'flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground',children:[(0,L.jsx)(ki,{className:'h-4 w-4 text-primary'}),'Cozy Lo-Fi Music Player']}),
        (0,L.jsx)('p',{className:'mt-1 text-xs text-muted-foreground',children:'Looping current track automatically until you switch. Zero-voice chill beats.'})
      ]}),
      (0,L.jsx)('span',{className:'rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary',children:'Loop On'})
    ]}),
    (0,L.jsx)('div',{className:'grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3',children:Nq.map(item=>{
      let active=r===item.id;
      return(0,L.jsxs)('button',{type:'button',onClick:()=>Hq(item.id),className:'rounded-2xl border p-3.5 text-left transition-all '+(active?'border-primary bg-primary/12 shadow-md':'border-border bg-secondary/40 hover:border-primary/50'),children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between gap-2',children:[
          (0,L.jsx)('p',{className:'text-sm font-bold truncate',children:item.name}),
          active&&n&&(0,L.jsxs)('span',{className:'flex h-3.5 shrink-0 items-end gap-[2px]','aria-hidden':'true',children:[
            (0,L.jsx)('i',{className:'eq-bar h-2 w-[3px] rounded-full bg-primary',style:{animationDelay:'0s'}}),
            (0,L.jsx)('i',{className:'eq-bar h-3.5 w-[3px] rounded-full bg-primary',style:{animationDelay:'.2s'}}),
            (0,L.jsx)('i',{className:'eq-bar h-2.5 w-[3px] rounded-full bg-primary',style:{animationDelay:'.4s'}})
          ]})
        ]}),
        (0,L.jsx)('p',{className:'mt-1 text-[11px] text-muted-foreground line-clamp-2',children:item.description})
      ]},item.id);
    })}),
    (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/35 p-4 space-y-3',children:[
      (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2 text-xs',children:[
        (0,L.jsxs)('div',{className:'min-w-0',children:[
          (0,L.jsx)('p',{className:'font-black text-foreground truncate',children:a?.name}),
          (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:n?'Now Playing · Looping':'Paused'})
        ]}),
        (0,L.jsxs)('span',{className:'font-mono text-[11px] text-muted-foreground',children:[fmtTime(ct),' / ',fmtTime(dur)]})
      ]}),
      (0,L.jsx)('input',{type:'range',min:'0',max:dur||100,step:'0.5',value:Math.min(ct,dur||100),disabled:!dur,onChange:ev=>seekMusic(Number(ev.target.value)),className:'w-full accent-primary cursor-pointer disabled:opacity-40','aria-label':'Seek track'}),
      (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
        (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
          (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(-1),'aria-label':'Previous track',className:'flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary/60',children:'‹'}),
          (0,L.jsx)('button',{type:'button',onClick:()=>n?Uq():Hq(),'aria-label':n?'Pause music':'Play music',className:'flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:opacity-90',children:n?(0,L.jsx)(ji,{className:'h-5 w-5'}):(0,L.jsx)(ki,{className:'h-5 w-5'})}),
          (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(1),'aria-label':'Next track',className:'flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary/60',children:'›'})
        ]}),
        (0,L.jsxs)('div',{className:'flex items-center gap-2.5 flex-1 min-w-[150px] max-w-xs',children:[
          (0,L.jsx)('button',{type:'button',onClick:toggleMusicMute,'aria-label':mt?'Unmute':'Mute',className:'rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground hover:text-primary',children:mt?'Muted':'Vol'}),
          (0,L.jsx)('input',{type:'range',min:'0',max:'1',step:'0.01',value:mt?0:i,onChange:ev=>Wq(Number(ev.target.value)),className:'w-full accent-primary cursor-pointer','aria-label':'Music volume'}),
          (0,L.jsx)('span',{className:'w-9 text-right font-mono text-[11px] text-muted-foreground',children:mt?'0%':Math.round(i*100)+'%'})
        ]})
      ]})
    ]})
  ]});
}
`;
replaceBetween('Music engine + Settings Kq upgrade', 'Pq=()=>{let raw=localStorage.getItem(kq);', 'function qq(e){', newMusicEngine);

// 3. UPGRADE FLOATING BOTTOM-LEFT MINI PLAYER (WY)
const newWy = `function WY(){
  let[e,t]=(0,_.useState)(Bq);
  (0,_.useEffect)(()=>{let unsub=Rq(t);Gq();return unsub;},[]);
  let n=Nq.find(x=>x.id===e.trackId)||Nq[0];
  let pct=e.duration>0?Math.min(100,(e.currentTime/e.duration)*100):0;
  return(0,L.jsxs)('div',{className:'fixed bottom-4 left-4 z-[70] overflow-hidden flex items-center gap-1.5 rounded-full border border-border bg-popover/95 py-2 px-3 text-xs font-bold shadow-2xl backdrop-blur-md transition-colors hover:border-primary/60',children:[
    (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(-1),title:'Previous track',className:'rounded-full px-1.5 py-0.5 text-sm text-muted-foreground hover:text-primary',children:'‹'}),
    (0,L.jsxs)('button',{type:'button',onClick:()=>e.playing?Uq():Hq(),title:e.playing?'Pause music':'Play music',className:'flex items-center gap-2',children:[
      e.playing?(0,L.jsxs)('span',{className:'flex h-3.5 items-end gap-[2px]','aria-hidden':'true',children:[
        (0,L.jsx)('i',{className:'eq-bar h-1.5 w-[3px] rounded-full bg-primary',style:{animationDelay:'0s'}}),
        (0,L.jsx)('i',{className:'eq-bar h-3 w-[3px] rounded-full bg-primary',style:{animationDelay:'.22s'}}),
        (0,L.jsx)('i',{className:'eq-bar h-2 w-[3px] rounded-full bg-primary',style:{animationDelay:'.44s'}})
      ]}):(0,L.jsx)(ki,{className:'h-3.5 w-3.5 text-primary'}),
      (0,L.jsx)('span',{className:'max-w-[135px] truncate',children:n?.name||'In Dreamland'}),
      e.playing&&(0,L.jsx)(ji,{className:'h-3.5 w-3.5 text-primary'})
    ]}),
    (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(1),title:'Next track',className:'rounded-full px-1.5 py-0.5 text-sm text-muted-foreground hover:text-primary',children:'›'}),
    (0,L.jsx)('button',{type:'button',onClick:toggleMusicMute,title:e.muted?'Unmute':'Mute',className:'ml-0.5 rounded-full border border-border/70 px-1.5 py-0.5 text-[10px] font-black uppercase text-muted-foreground hover:text-primary',children:e.muted?'M':'♪'}),
    (0,L.jsx)('div',{className:'pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-white/5',children:
      (0,L.jsx)('div',{className:'h-full bg-primary transition-all duration-300',style:{width:pct+'%'}})
    })
  ]});
}
`;
replaceBetween('Mini-player WY upgrade', 'function WY(){', 'function ChatSidebar(){', newWy);

// 4. DISCORD-SAFE ADMIN PANEL (siteLoaded guard, clearCreditField, live ticking countdown, Overview dashboard, Sidebar layout)
replaceExact(
  'Tq default tab overview + siteLoaded + ticking clock',
  "let[adminTab,setAdminTab]=(0,_.useState)('site');",
  "let[adminTab,setAdminTab]=(0,_.useState)('overview');\n  let[siteLoaded,setSiteLoaded]=(0,_.useState)(false);\n  let[savedSnap,setSavedSnap]=(0,_.useState)(null);\n  let[nowTick,setNowTick]=(0,_.useState)(()=>Date.now());\n  (0,_.useEffect)(()=>{let iv=setInterval(()=>setNowTick(Date.now()),1000);return()=>clearInterval(iv);},[]);"
);

replaceExact(
  'Tq load settings marks siteLoaded + savedSnap',
  "fetch('/api/settings').then(r=>r.json()).then(d=>{setSiteForm(prev=>({...prev,...d}));}).catch(()=>{});",
  "fetch('/api/settings').then(r=>r.json()).then(d=>{setSiteForm(prev=>{let next={...prev,...d};setSavedSnap(JSON.stringify(next));return next;});setSiteLoaded(true);}).catch(()=>{setSiteLoaded(true);});"
);

replaceExact(
  'saveSiteSettings guards unloaded + syncs savedSnap + preserves Discord',
  "let saveSiteSettings=async()=>{\n    await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(siteForm)});\n    e.invalidateQueries({queryKey:['app-settings']});\n    notify('Website settings & broadcast saved!');\n  };",
  "let refreshSiteFromServer=()=>fetch('/api/settings').then(r=>r.json()).then(d=>{setSiteForm(prev=>{let next={...prev,...d};setSavedSnap(JSON.stringify(next));return next;});setSiteLoaded(true);}).catch(()=>{});\n  let saveSiteSettings=async(extraBody)=>{\n    if(!siteLoaded){notify('Still loading saved settings — please wait a second.');return;}\n    let payload={...siteForm,...(extraBody||{})};\n    let res=await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});\n    let saved=await res.json().catch(()=>payload);\n    setSiteForm(prev=>{let next={...prev,...saved};setSavedSnap(JSON.stringify(next));return next;});\n    e.invalidateQueries({queryKey:['app-settings']});\n    notify('All changes saved — Discord & Credits preserved!');\n  };\n  let clearCreditField=async(fieldKey)=>{\n    let res=await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({[fieldKey]:'',clear_fields:[fieldKey]})});\n    let saved=await res.json().catch(()=>null);\n    if(saved){setSiteForm(prev=>{let next={...prev,...saved};setSavedSnap(JSON.stringify(next));return next;});}\n    else{setSiteForm(prev=>({...prev,[fieldKey]:''}));}\n    e.invalidateQueries({queryKey:['app-settings']});\n    notify('Cleared '+fieldKey.replace(/_/g,' '));\n  };"
);

// Update explicit Clear buttons in Credits tab to use clearCreditField
replaceExact(
  'Clear Discord PFP calls clearCreditField',
  "onClick:()=>setSiteForm({...siteForm,discord_pfp:''})",
  "onClick:()=>clearCreditField('discord_pfp')"
);
replaceExact(
  'Clear Discord Banner calls clearCreditField',
  "onClick:()=>setSiteForm({...siteForm,discord_banner:''})",
  "onClick:()=>clearCreditField('discord_banner')"
);

// Upgrade header + add sidebar layout + Overview dashboard tab
const tqPos = js.indexOf('function Tq(');
const newAdminShell = `let tabs=[
    ['overview','Overview','Dashboard & live stats'],
    ['site','Site & Banner','Title, theme & marquee'],
    ['credits','Credits & Discord','Invite, PFP, banner & pins'],
    ['pets',\`Pets & Values (\${b?.total??'—'})\`,'Edit & bulk adjust'],
    ['sync','Auto-Sync','Hourly & manual sync'],
    ['ai','AI Command','Instant owner prompts'],
    ['updates',\`Updates (\${adminUpdates.length})\`,'Changelog posts'],
    ['mailbox',\`Mailbox (\${apps.length})\`,'Staff applications'],
    ['moderation','Mod & Filter','Bans & word filter'],
    ['suggestions',\`Suggestions (\${sugs.length})\`,'Player feedback'],
    ['audit','Backup & Logs','Audit trail & export']
  ];
  let pinnedArr=Array.isArray(siteForm.pinned_credits)?siteForm.pinned_credits:['discord'];
  let isDirty=savedSnap!==null&&JSON.stringify(siteForm)!==savedSnap;
  let nextSyncMs=autoSyncStatus?.next_sync_at?Math.max(0,new Date(autoSyncStatus.next_sync_at).getTime()-nowTick):null;
  let syncCountdown=nextSyncMs!==null?(String(Math.floor(nextSyncMs/60000)).padStart(2,'0')+':'+String(Math.floor((nextSyncMs%60000)/1000)).padStart(2,'0')):'--:--';
  let discHref=siteForm.discord_url?(/^https?:\\/\\//i.test(siteForm.discord_url)?siteForm.discord_url:'https://'+siteForm.discord_url.replace(/^\\/+/, '')):'';
  let ytHref=siteForm.youtube_channel_url?(/^https?:\\/\\//i.test(siteForm.youtube_channel_url)?siteForm.youtube_channel_url:'https://'+siteForm.youtube_channel_url.replace(/^\\/+/, '')):'';
  let creditDefs=[
    {id:'discord',label:'Discord Server',desc:'Invite card with PFP & banner'},
    {id:'youtube',label:'YouTube Channel',desc:'Channel card with PFP & banner'},
    {id:'not_affiliated',label:'Not Affiliated',desc:'Roblox & Uplift Games notice'},
    {id:'sources',label:'Value Sources Notice',desc:'Elvebredd & AMVGG disclaimer'}
  ];
  let quickToggleBanner=async()=>{
    let next=!siteForm.announcement_enabled;
    await saveSiteSettings({announcement_enabled:next});
  };
  return(0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8',children:[
    (0,L.jsxs)('div',{className:'rounded-3xl border border-primary/35 bg-gradient-to-r from-primary/14 via-card to-card p-5 sm:p-6 shadow-xl',children:[
      (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-4',children:[
        (0,L.jsxs)('div',{className:'space-y-1',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-2',children:[
            (0,L.jsx)('span',{className:'inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-emerald-300',children:'Owner Console'}),
            isDirty?(0,L.jsx)('span',{className:'inline-flex items-center rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-300',children:'Unsaved Changes'}):(0,L.jsx)('span',{className:'inline-flex items-center rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground',children:siteLoaded?'All Saved':'Loading…'})
          ]}),
          (0,L.jsx)('h1',{className:'text-2xl sm:text-3xl font-black tracking-tight glitch-text','data-text':'ADMIN COMMAND CENTER',children:'ADMIN COMMAND CENTER'})
        ]}),
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-2',children:[
          isDirty&&(0,L.jsx)('button',{type:'button',onClick:()=>saveSiteSettings(),className:'rounded-xl bg-amber-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-black hover:bg-amber-300 shadow',children:'Save Changes'}),
          (0,L.jsx)('button',{type:'button',disabled:syncBusy,onClick:runFullSync,className:'rounded-xl bg-primary px-4 py-2 text-xs font-black uppercase tracking-wider text-primary-foreground shadow hover:opacity-90 disabled:opacity-50',children:syncBusy?'Syncing…':'Sync Now'}),
          (0,L.jsx)(jt,{to:'/',className:'rounded-xl border border-border bg-secondary px-3.5 py-2 text-xs font-bold text-foreground hover:border-primary/50',children:'View Site'}),
          onLock&&(0,L.jsx)('button',{type:'button',onClick:onLock,className:'rounded-xl border border-border bg-secondary px-3.5 py-2 text-xs font-bold text-foreground hover:border-destructive hover:text-destructive transition-colors',children:'Lock'})
        ]})
      ]})
    ]}),
    adminStatus&&(0,L.jsx)('div',{className:'mt-4 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-3 text-xs font-bold text-primary shadow',children:adminStatus}),
    (0,L.jsxs)('div',{className:'mt-6 grid gap-6 lg:grid-cols-[240px_1fr] items-start',children:[
      (0,L.jsx)('aside',{className:'lg:sticky lg:top-20 rounded-3xl border border-border bg-card p-3 shadow-lg',children:
        (0,L.jsx)('nav',{className:'flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0',children:tabs.map(([k,lbl,sub])=>(0,L.jsxs)('button',{
          type:'button',
          onClick:()=>{setAdminTab(k);if(k==='overview'||k==='credits'||k==='site')refreshSiteFromServer();},
          className:\`shrink-0 lg:w-full rounded-2xl px-3.5 py-2.5 text-left transition-all \${adminTab===k?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:bg-secondary hover:text-foreground'}\`,
          children:[
            (0,L.jsx)('p',{className:'text-xs font-black leading-tight',children:lbl}),
            (0,L.jsx)('p',{className:\`hidden lg:block text-[10px] mt-0.5 truncate \${adminTab===k?'text-primary-foreground/75':'text-muted-foreground'}\`,children:sub})
          ]
        },k))})
      }),
      (0,L.jsxs)('div',{className:'min-w-0',children:[
        adminTab==='overview'&&(0,L.jsxs)('div',{className:'space-y-5',children:[
          (0,L.jsxs)('div',{className:'grid gap-3 sm:grid-cols-2 xl:grid-cols-3 text-xs',children:[
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Catalog Items'}),
              (0,L.jsx)('p',{className:'text-3xl font-black text-foreground',children:autoSyncStatus?.total_items??b?.total??'—'}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:'AMVGG + Elvebredd active'})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Next Hourly Auto-Sync'}),
              (0,L.jsx)('p',{className:'text-3xl font-black font-mono text-primary',children:autoSyncStatus?.is_syncing?'LIVE':syncCountdown}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:autoSyncStatus?.last_synced?'Last: '+new Date(autoSyncStatus.last_synced).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'Waiting for first sync'})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-indigo-500/35 bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-indigo-300',children:'Discord Card'}),
              (0,L.jsx)('p',{className:'text-lg font-black text-foreground truncate',children:discHref?'Connected':(siteForm.discord_server_name?'Missing URL':'Not Set')}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:discHref||'Open Credits & Discord to add'})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Pinned Credits'}),
              (0,L.jsx)('p',{className:'text-3xl font-black text-amber-300',children:pinnedArr.length}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:pinnedArr.length?pinnedArr.join(', '):'None pinned'})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Banner Status'}),
              (0,L.jsx)('p',{className:'text-lg font-black '+(siteForm.announcement_enabled&&siteForm.announcement?'text-emerald-400':'text-muted-foreground'),children:siteForm.announcement_enabled&&siteForm.announcement?'Live Marquee':'Hidden'}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:siteForm.announcement||'No announcement text'})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-1 shadow-md',children:[
              (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Default Theme'}),
              (0,L.jsx)('p',{className:'text-lg font-black text-foreground truncate',children:siteForm.default_theme||'Haetae Typhoon'}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:'Full effects enabled'})
            ]})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-4',children:[
            (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Quick Actions'}),
            (0,L.jsxs)('div',{className:'grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs',children:[
              (0,L.jsx)('button',{type:'button',onClick:runFullSync,disabled:syncBusy,className:'rounded-2xl border border-primary/40 bg-primary/12 px-4 py-3 font-black text-primary hover:bg-primary/20 disabled:opacity-50',children:syncBusy?'Syncing…':'Run Full Sync'}),
              (0,L.jsx)('button',{type:'button',onClick:quickToggleBanner,className:'rounded-2xl border border-border bg-secondary px-4 py-3 font-bold hover:border-primary/50',children:siteForm.announcement_enabled?'Hide Banner':'Show Banner'}),
              (0,L.jsx)('button',{type:'button',onClick:()=>setAdminTab('credits'),className:'rounded-2xl border border-indigo-500/40 bg-indigo-500/12 px-4 py-3 font-bold text-indigo-300 hover:bg-indigo-500/20',children:'Edit Discord & Pins'}),
              (0,L.jsx)('button',{type:'button',onClick:()=>setAdminTab('ai'),className:'rounded-2xl border border-border bg-secondary px-4 py-3 font-bold hover:border-primary/50',children:'Open AI Command'})
            ]})
          ]}),
          (0,L.jsxs)('div',{className:'grid gap-5 xl:grid-cols-2',children:[
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[
              (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
                (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Live Credits Preview'}),
                (0,L.jsx)(jt,{to:'/credits',className:'text-[11px] font-bold text-primary hover:underline',children:'Open page'})
              ]}),
              (discHref||siteForm.discord_server_name)?(0,L.jsxs)('div',{className:'overflow-hidden rounded-2xl border border-indigo-500/40 bg-indigo-500/10 p-3.5 flex items-center gap-3',children:[
                siteForm.discord_pfp?(0,L.jsx)('img',{src:siteForm.discord_pfp,alt:'Discord',className:'h-11 w-11 rounded-xl object-cover border border-indigo-400/50'}):(0,L.jsx)('div',{className:'flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/30 font-black text-indigo-200',children:'D'}),
                (0,L.jsxs)('div',{className:'min-w-0 flex-1',children:[
                  (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
                    (0,L.jsx)('p',{className:'text-sm font-black truncate',children:siteForm.discord_server_name||'Discord Server'}),
                    pinnedArr.includes('discord')&&(0,L.jsx)('span',{className:'rounded-full bg-amber-400/20 px-2 py-0.5 text-[9px] font-black uppercase text-amber-300',children:'Pinned'})
                  ]}),
                  (0,L.jsx)('p',{className:'text-[11px] text-indigo-200/80 truncate',children:discHref||'No invite URL set'})
                ]})
              ]}):(0,L.jsx)('p',{className:'text-xs text-muted-foreground rounded-2xl border border-dashed border-border p-4',children:'Discord server not configured yet.'}),
              (ytHref||siteForm.youtube_channel_name)&&(0,L.jsxs)('div',{className:'rounded-2xl border border-red-500/35 bg-red-500/10 p-3.5 flex items-center gap-3',children:[
                siteForm.youtube_pfp?(0,L.jsx)('img',{src:siteForm.youtube_pfp,alt:'YouTube',className:'h-11 w-11 rounded-full object-cover border border-red-400/50'}):(0,L.jsx)('div',{className:'flex h-11 w-11 items-center justify-center rounded-full bg-red-500/30 font-black text-red-200',children:'Y'}),
                (0,L.jsxs)('div',{className:'min-w-0 flex-1',children:[
                  (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
                    (0,L.jsx)('p',{className:'text-sm font-black truncate',children:siteForm.youtube_channel_name||'YouTube'}),
                    pinnedArr.includes('youtube')&&(0,L.jsx)('span',{className:'rounded-full bg-amber-400/20 px-2 py-0.5 text-[9px] font-black uppercase text-amber-300',children:'Pinned'})
                  ]}),
                  (0,L.jsx)('p',{className:'text-[11px] text-red-200/80 truncate',children:ytHref||'No channel URL set'})
                ]})
              ]})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[
              (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
                (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Recent Activity'}),
                (0,L.jsx)('button',{type:'button',onClick:()=>setAdminTab('audit'),className:'text-[11px] font-bold text-primary hover:underline',children:'View all'})
              ]}),
              audits.length===0?(0,L.jsx)('p',{className:'text-xs text-muted-foreground rounded-2xl border border-dashed border-border p-4',children:'No recent audit events yet.'}):(0,L.jsx)('div',{className:'space-y-2',children:audits.slice(0,5).map(a=>(0,L.jsxs)('div',{className:'flex items-start justify-between gap-3 rounded-xl bg-secondary/45 px-3.5 py-2.5 text-xs',children:[
                (0,L.jsxs)('div',{className:'min-w-0',children:[
                  (0,L.jsx)('p',{className:'font-bold text-foreground truncate',children:a.action}),
                  (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:a.details})
                ]}),
                (0,L.jsx)('span',{className:'shrink-0 text-[10px] font-mono text-muted-foreground',children:new Date(a.created_date).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})})
              ]},a.id))})
            ]})
          ]})
        ]}),
        `;

replaceBetween('Tq modern sidebar + Overview dashboard', 'let tabs=[', "adminTab==='credits'&&", newAdminShell, tqPos);

// Close the two new wrapper divs (main workspace col + sidebar grid) at the very end of Tq
replaceExact(
  'Close Tq sidebar grid wrappers',
  "ext-muted-foreground shrink-0',children:new Date(a.created_date).toLocaleTimeString()})\n          ]},a.id))})\n        ]})\n      ]})\n    ]})\n  ]});\n}\nvar Eq=",
  "ext-muted-foreground shrink-0',children:new Date(a.created_date).toLocaleTimeString()})\n          ]},a.id))})\n        ]})\n      ]})\n    ]})\n      ]})\n    ]})\n  ]});\n}\nvar Eq="
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('ALL ULTIMATE UPGRADE PATCHES APPLIED!');
