import fs from 'fs';

// 1. Add Announcement Styles & Colors to CSS
const CSS_FILE = 'public/assets/index-Co7c7QBo.css';
let css = fs.readFileSync(CSS_FILE, 'utf8');
if (!css.includes('.amgv-ann-gold')) {
  const annCss = `
@keyframes annGlitch {
  0%, 92%, 100% { transform: translateX(0); filter: none; }
  94% { transform: translateX(-2px); filter: hue-rotate(25deg); }
  96% { transform: translateX(2px); }
  98% { transform: translateX(-1px); }
}
@keyframes annWave {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-2px); }
}
.amgv-ann-cyan { --ann-rgb: 56, 189, 248; --ann-text: #7dd3fc; }
.amgv-ann-gold { --ann-rgb: 251, 191, 36; --ann-text: #fde68a; }
.amgv-ann-red { --ann-rgb: 244, 63, 94; --ann-text: #fda4af; }
.amgv-ann-purple { --ann-rgb: 192, 132, 252; --ann-text: #e9d5ff; }
.amgv-ann-emerald { --ann-rgb: 52, 211, 153; --ann-text: #a7f3d0; }
.amgv-ticker-banner {
  border-bottom: 1px solid rgba(var(--ann-rgb, 56, 189, 248), 0.5);
  background: linear-gradient(90deg, rgba(var(--ann-rgb, 56, 189, 248), 0.14), rgba(var(--ann-rgb, 56, 189, 248), 0.3), rgba(10, 14, 24, 0.9), rgba(var(--ann-rgb, 56, 189, 248), 0.3), rgba(var(--ann-rgb, 56, 189, 248), 0.14));
  background-size: 240% 100%;
  animation: tickerSweep 6s ease infinite;
}
.amgv-ticker-item {
  color: var(--ann-text, hsl(var(--primary)));
  text-shadow: 0 0 12px rgba(var(--ann-rgb, 56, 189, 248), 0.65);
}
.amgv-ann-style-glitch .amgv-ticker-item {
  animation: tickerGlowPulse 2s ease-in-out infinite, annGlitch 2.5s infinite;
}
.amgv-ann-style-wave .amgv-ticker-item {
  animation: tickerGlowPulse 2s ease-in-out infinite, annWave 1.6s ease-in-out infinite;
}
.amgv-ann-style-static .amgv-ticker-track {
  animation: none !important;
  width: 100%;
  justify-content: center;
}
.amgv-ann-style-static .amgv-ticker-group {
  min-width: auto;
  padding-right: 0;
  gap: 1.5rem;
  flex-wrap: wrap;
}
/* AMGV-TYPHOON-CSS-END */`;
  css = css.replace('/* AMGV-TYPHOON-CSS-END */', annCss);
  fs.writeFileSync(CSS_FILE, css, 'utf8');
  console.log('✓ Added announcement color & animation style CSS');
}

// 2. Patch public/assets/index-62U8YsPh.js
const JS_FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(JS_FILE, 'utf8');

function replaceRange(startMarker, endMarker, replacement, label) {
  const start = js.indexOf(startMarker);
  if (start === -1) throw new Error(`[${label}] Start marker not found: ${startMarker.slice(0, 80)}`);
  const end = js.indexOf(endMarker, start + startMarker.length);
  if (end === -1) throw new Error(`[${label}] End marker not found: ${endMarker.slice(0, 80)}`);
  js = js.slice(0, start) + replacement + js.slice(end);
  console.log(`✓ Patched ${label}`);
}

function replaceExact(target, replacement, label) {
  const idx = js.indexOf(target);
  if (idx === -1) throw new Error(`[${label}] Target not found: ${target.slice(0, 80)}`);
  js = js.slice(0, idx) + replacement + js.slice(idx + target.length);
  console.log(`✓ Replaced ${label}`);
}

// 2a. Restore old single-row top bar (Og) with WFL Chat simply as a top heading link in Eg
replaceRange(
  'var Eg=[',
  'function kg(){',
  `var Eg=[
  {label:'Home',path:'/',icon:mi},
  {label:'Calculator',path:'/calculator',icon:oi},
  {label:'Values',path:'/values',icon:yi},
  {label:'Updates',path:'/updates',icon:Ui},
  {label:'WFL Chat',path:'/chat',icon:Ei},
  {label:'Suggest',path:'/suggestions',icon:Pi},
  {label:'Credits',path:'/credits',icon:ii},
  {label:'Settings',path:'/settings',icon:zi}
],Dg=(e,t)=>t.pathname===e.path;
function useGlobalSiteSettings(){
  let{data:s}=rc({queryKey:['app-settings'],queryFn:async()=>{try{return await(await fetch('/api/settings')).json();}catch{return{};}},staleTime:15000});
  (0,_.useEffect)(()=>{
    if(!s)return;
    let id='amgv-custom-css-style';
    let el=document.getElementById(id);
    if(s.custom_css&&String(s.custom_css).trim()){
      if(!el){el=document.createElement('style');el.id=id;document.head.appendChild(el);}
      el.textContent=s.custom_css;
    }else if(el){el.textContent='';}
  },[s?.custom_css]);
  return s||{};
}
function Og(){
  let[e,t]=(0,_.useState)(false),n=Re();
  let site=useGlobalSiteSettings();
  let{data:me}=rc({queryKey:['me'],queryFn:()=>Y.auth.me().catch(()=>null)});
  let titleParts=(site.site_title||'GLITCH VALUES').split(' ');
  let firstWord=titleParts[0]||'GLITCH';
  let restWords=titleParts.slice(1).join(' ')||'VALUES';
  let subtitle=site.site_subtitle||'(AMGV)';
  let annEnabled=site.announcement_enabled!==false;
  let annText=annEnabled&&site.announcement&&String(site.announcement).trim();
  let repeatCount=Math.min(50,Math.max(1,parseInt(site.announcement_repeats,10)||8));
  let tickerDur=Math.min(45,Math.max(5,parseInt(site.announcement_speed,10)||20));
  let annStyle=site.announcement_style||'marquee';
  let annColor=site.announcement_color||'cyan';
  let tickerItems=annText?Array.from({length:repeatCount},(_,idx)=>(0,L.jsxs)('span',{className:'amgv-ticker-item',children:[(0,L.jsx)('span',{children:'⚡'}),annText]},idx)):[];
  return(0,L.jsxs)('header',{className:'sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md',children:[
    annText&&(0,L.jsx)('div',{className:\`amgv-ticker-banner amgv-ann-\${annColor} amgv-ann-style-\${annStyle}\`,children:(0,L.jsxs)('div',{className:'amgv-ticker-track',style:{'--amgv-ticker-dur':\`\${tickerDur}s\`},children:[
      (0,L.jsx)('div',{className:'amgv-ticker-group',children:tickerItems}),
      annStyle!=='static'&&(0,L.jsx)('div',{className:'amgv-ticker-group','aria-hidden':'true',children:tickerItems})
    ]})}),
    (0,L.jsxs)('div',{className:'mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6',children:[
      (0,L.jsxs)(jt,{to:'/',onClick:()=>t(false),className:'flex items-center gap-2.5 rounded-xl p-1 hover:bg-secondary/60 transition-colors shrink-0',children:[
        (0,L.jsx)(Tg,{size:34}),
        (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
          (0,L.jsxs)('span',{className:'font-black text-sm sm:text-base tracking-tight whitespace-nowrap',children:[firstWord,' ',(0,L.jsx)('span',{className:'text-primary',children:restWords})]}),
          (0,L.jsx)('span',{className:'text-[9px] font-extrabold tracking-widest text-muted-foreground mt-0.5 whitespace-nowrap',children:subtitle})
        ]})
      ]}),
      (0,L.jsx)('nav',{className:'hidden items-center gap-1 lg:flex',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors \${r?'bg-secondary text-primary':'text-muted-foreground hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-3.5 w-3.5'}),item.label]},item.path);
      })}),
      (0,L.jsxs)('div',{className:'flex items-center gap-2 shrink-0',children:[
        h_(me)&&(0,L.jsx)('div',{className:'hidden xl:block',children:(0,L.jsx)(g_,{compact:true})}),
        (0,L.jsx)('button',{className:'rounded-lg p-1.5 text-foreground lg:hidden',onClick:()=>t(prev=>!prev),'aria-label':'Toggle menu',children:e?(0,L.jsx)(Zi,{className:'h-5 w-5'}):(0,L.jsx)(Ti,{className:'h-5 w-5'})})
      ]})
    ]}),
    e&&(0,L.jsx)('nav',{className:'border-t border-border bg-background px-4 py-3 lg:hidden',children:
      Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,onClick:()=>t(false),className:\`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider \${r?'bg-secondary text-primary':'text-muted-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-4 w-4'}),item.label]},item.path);
      })
    })
  ]});
}
`,
  'Og clean single-row top bar + WFL Chat link + customizable announcement'
);

// 2b. Replace unavailable Food image in Ag
replaceExact(
  "image:`https://amvgg.com/items/Honey%20Candy.webp`",
  "image:`https://amvgg.com/items/Ride-A-Pet%20Potion.webp`",
  'Fix unavailable Food image -> Ride-A-Pet Potion'
);

// 2c. Add Sort, Demand Filter & Exotic quick toggle to Values page (Hg)
replaceRange(
  'function Hg(){',
  'var Ug={',
  `function Hg(){
  let[e,t]=Ft(),n=e.get('category')||'all',r=e.get('rarity')||'all',dem=e.get('demand')||'all',sortBy=e.get('sort')||'-value',[i,a]=(0,_.useState)(''),[debQ,setDebQ]=(0,_.useState)(''),[o,s]=(0,_.useState)(null),
  sentinelRef=(0,_.useRef)(null),
  c=(nKey,rVal)=>{let i=new URLSearchParams(e);rVal==='all'?i.delete(nKey):i.set(nKey,rVal),t(i)},
  l=n==='exotic',
  units=useAmgvUnits();
  (0,_.useEffect)(()=>{let tm=setTimeout(()=>setDebQ(i.trim()),150);return()=>clearTimeout(tm);},[i]);
  let u=(0,_.useMemo)(()=>{
    let q={catalog_status:'active'};
    l?q.is_exotic=true:(n!=='all'&&(q.category=n),r!=='all'&&(q.rarity=r));
    if(dem!=='all')q.demand=Number(dem);
    debQ&&(q.name={$regex:debQ.replace(/[.*+?^$\{}()|[\\]\\\\]/g,'\\\\$&'),$options:'i'});
    return q;
  },[l,n,r,dem,debQ]),
  {data:d,isLoading:f,fetchNextPage:p,hasNextPage:m,isFetchingNextPage:h}=ic({queryKey:['pets',u,sortBy],queryFn:({pageParam:e})=>Y.entities.Pet.filter(u,{sort:sortBy,limit:60,cursor:e}),initialPageParam:void 0,getNextPageParam:e=>e.has_more?e.next_cursor:void 0}),
  g=(d?.pages||[]).flatMap(e=>e.items||[]),
  {data:v}=rc({queryKey:['pet-count',u],queryFn:()=>Y.entities.Pet.count(u)});
  (0,_.useEffect)(()=>{
    let el=sentinelRef.current;
    if(!el||!m||h)return;
    let obs=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting)p();},{rootMargin:'260px'});
    obs.observe(el);
    return()=>obs.disconnect();
  },[m,h,p]);
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('section',{className:'relative overflow-hidden border-b border-border',children:[
      (0,L.jsx)('div',{className:'absolute inset-0 dot-grid opacity-40'}),
      (0,L.jsxs)('div',{className:'relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h1',{className:'glitch-hover text-4xl font-bold tracking-tight text-foreground/70 sm:text-5xl',children:n==='all'?'Adopt Me Values':n==='exotic'?'Exotic Pets':(Rg.find(x=>x.slug===n)?.name||n)}),
          (0,L.jsx)('p',{className:'mt-2 text-muted-foreground',children:f?'Loading...':\`\${v??g.length} items — AMVGG synced demand · auto-updates every hour\`})
        ]}),
        (0,L.jsx)(AmgvUnitBar,{})
      ]})
    ]}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'flex flex-col gap-3 sm:flex-row',children:[
        (0,L.jsxs)('div',{className:'relative flex-1',children:[
          (0,L.jsx)(Li,{className:'absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground'}),
          (0,L.jsx)('input',{value:i,onChange:e=>a(e.target.value),placeholder:'Search items (e.g. bat dragon, giraffe)...',className:'w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm outline-none transition-colors focus:border-primary'})
        ]}),
        (0,L.jsx)('select',{value:sortBy,onChange:ev=>{let next=new URLSearchParams(e);next.set('sort',ev.target.value);t(next);},className:'rounded-full border border-border bg-card px-4 py-3 text-xs font-bold outline-none focus:border-primary',children:[
          ['-value','Sort: Highest Value'],
          ['value','Sort: Lowest Value'],
          ['-demand','Sort: Highest Demand'],
          ['name','Sort: Name A–Z']
        ].map(([val,lbl])=>(0,L.jsx)('option',{value:val,children:lbl},val))})
      ]}),
      (0,L.jsx)('div',{className:'mt-5 flex flex-wrap gap-2',children:[...Rg,{name:'Exotics',slug:'exotic'}].map(item=>(0,L.jsx)('button',{onClick:()=>c('category',item.slug),className:\`rounded-full px-4 py-2 text-sm font-semibold transition-colors \${n===item.slug?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      (0,L.jsxs)('div',{className:'mt-2 flex flex-wrap items-center gap-2',children:[
        !l&&zg.map(item=>(0,L.jsx)('button',{onClick:()=>c('rarity',item.slug),className:\`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors \${r===item.slug?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug)),
        [['all','All Demand'],['3','🔥 High Demand'],['2','⚡ Med Demand'],['1','❄ Low Demand']].map(([dVal,dLbl])=>(0,L.jsx)('button',{onClick:()=>c('demand',dVal),className:\`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors \${dem===dVal?'bg-amber-500 text-black':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:dLbl},dVal))
      ]}),
      f?(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:Array.from({length:12}).map((_,idx)=>(0,L.jsx)('div',{className:'h-52 animate-pulse rounded-3xl border border-border bg-card'},idx))}):g.length===0?(0,L.jsx)('div',{className:'mt-16 text-center text-muted-foreground',children:'No items found. Try a different search or category.'}):(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:g.map(item=>(0,L.jsx)(Vg,{pet:item,onOpen:s,units},item.id))}),
      (0,L.jsx)('div',{ref:sentinelRef,className:'h-4'}),
      m&&(0,L.jsx)('div',{className:'mt-6 text-center',children:(0,L.jsx)('button',{onClick:()=>p(),disabled:h,className:'rounded-full border border-border bg-card px-8 py-3 text-sm font-bold text-primary transition-colors hover:border-primary disabled:opacity-50',children:h?'Loading more...':'Load more'})})
    ]}),
    o&&(0,L.jsx)(Lg,{pet:o,mode:'values',onClose:()=>s(null)}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'Hg Sort, Demand Filter & Exotics Filter'
);

// 2d. Add Copy Trade Summary & Saved Recent Trades History to Calculator (l_)
replaceRange(
  'function l_(){',
  'var u_=[',
  `function l_(){
  let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)('both'),
  [copied,setCopied]=(0,_.useState)(false),
  [history,setHistory]=(0,_.useState)(()=>{try{return JSON.parse(localStorage.getItem('amgv_calc_history')||'[]');}catch{return[];}}),
  units=useAmgvUnits(),
  u=(list,k)=>list.reduce((acc,x)=>acc+(x[k]||0),0),
  d=u(e,'elve'),f=u(n,'elve'),p=u(e,'amvgg'),m=u(n,'amvgg'),
  h=s_(d,f),g=s_(p,m),
  v=(x,y)=>x>0||y>0,
  y=()=>Math.random().toString(36).slice(2),
  b=uid=>t(prev=>prev.filter(x=>x.uid!==uid)),
  x=uid=>r(prev=>prev.filter(x=>x.uid!==uid)),
  S=()=>{t([]),r([])},
  addMore=(item,side)=>{
    let list=side==='you'?e:n;
    if(list.length>=18)return;
    let copy={...item,uid:y()};
    side==='you'?t(prev=>[...prev,copy]):r(prev=>[...prev,copy]);
  },
  saveTrade=()=>{
    if(!e.length&&!n.length)return;
    let rec={id:Date.now(),at:new Date().toISOString(),you:e,them:n,amvgg:g,elve:h,amvggYou:p,amvggThem:m,elveYou:d,elveThem:f};
    let next=[rec,...history].slice(0,8);
    setHistory(next);
    try{localStorage.setItem('amgv_calc_history',JSON.stringify(next));}catch{}
  },
  copySummary=()=>{
    let fmtSide=list=>list.length?list.map(it=>\`\${it.name}\${it.potion&&it.potion!=='normal_fr'?' ('+it.potion+')':''}\`).join(', '):'Empty';
    let txt=\`AMGV WFL Check\\nYou: \${fmtSide(e)}\\nThem: \${fmtSide(n)}\\nAMVGG: \${formatScaledVal(p,'amvgg',units)} vs \${formatScaledVal(m,'amvgg',units)} (\${g})\\nElve: \${formatScaledVal(d,'elve',units)} vs \${formatScaledVal(f,'elve',units)} (\${h})\`;
    navigator.clipboard?.writeText(txt).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),1800);}).catch(()=>{});
  },
  C=pot=>{
    let{pet:nItem,side:iSide}=o;
    let aVal=ng(nItem,pot);
    let cItem={...nItem,potion:pot,elve:aVal.elve,amvgg:aVal.amvgg,value:aVal.amvgg,uid:y()};
    iSide==='you'?t(prev=>prev.length<18?[...prev,cItem]:prev):r(prev=>prev.length<18?[...prev,cItem]:prev);
    s(null);
  };
  (0,_.useEffect)(()=>{
    let handler=evt=>{evt.key==='Escape'&&(a(null),s(null))};
    return window.addEventListener('keydown',handler),()=>window.removeEventListener('keydown',handler);
  },[]);
  let w=k=>[...e,...n].every(item=>typeof item[k]=='number');
  let T=[
    {key:'Amvgg',src:'amvgg',you:p,them:m,complete:w('amvgg'),status:w('amvgg')?g:'UNPRICED'},
    {key:'Elve',src:'elve',you:d,them:f,complete:w('elve'),status:w('elve')?h:'UNPRICED'}
  ];
  let E=e.length>0||n.length>0;
  let D=T.filter(item=>c==='both'||(c==='amvgg'?item.key==='Amvgg':item.key==='Elve'));
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background text-foreground',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10',children:[
      (0,L.jsxs)('div',{className:'relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-primary/5 to-pink-500/20 p-px shadow-xl',children:[
        (0,L.jsxs)('div',{className:'rounded-[2.5rem] bg-card px-6 py-6 sm:px-12 sm:py-8',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-center gap-6',children:[
            (0,L.jsx)('span',{className:'text-xs font-bold uppercase tracking-widest text-primary',children:'Your offer value'}),
            (0,L.jsx)('span',{className:'text-xs font-bold uppercase tracking-widest text-pink-300',children:'Their offer value'})
          ]}),
          (0,L.jsx)('div',{className:'mt-3 flex flex-wrap justify-center gap-2',children:[['both','Both scales'],['amvgg','AMVGG scale'],['elve','Elvebredd scale']].map(([eVal,tLabel])=>(0,L.jsx)('button',{onClick:()=>l(eVal),className:\`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors \${c===eVal?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:tLabel},eVal))}),
          (0,L.jsx)('div',{className:'mt-3',children:(0,L.jsx)(AmgvUnitBar,{compact:true})}),
          D.map(item=>(0,L.jsxs)('div',{className:'mt-5',children:[
            (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
              (0,L.jsxs)('span',{className:'text-xs font-bold uppercase tracking-widest text-muted-foreground',children:[item.key,' (',item.src==='elve'?units.elve:units.amvgg==='ridepot'?'ride pot':units.amvgg,')']}),
              (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
                (0,L.jsx)('span',{className:'text-sm font-black text-primary',children:formatScaledVal(item.complete?item.you:null,item.src,units)}),
                (0,L.jsx)('span',{className:\`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest \${o_[item.status]}\`,children:item.status}),
                (0,L.jsx)('span',{className:'text-sm font-black text-pink-300',children:formatScaledVal(item.complete?item.them:null,item.src,units)})
              ]})
            ]}),
            (0,L.jsx)('div',{className:'mt-1.5 flex h-3 gap-1 overflow-hidden rounded-full bg-secondary',children:item.complete&&v(item.you,item.them)?(0,L.jsxs)(L.Fragment,{children:[
              (0,L.jsx)('div',{className:'h-full rounded-full bg-gradient-to-r from-primary to-cyan-300 transition-all duration-300',style:{width:\`\${c_(item.you,item.them)}%\`}}),
              (0,L.jsx)('div',{className:'h-full flex-1 rounded-full bg-gradient-to-r from-pink-300/50 to-pink-400/50'})
            ]}):null}),
            item.complete&&v(item.you,item.them)&&(0,L.jsxs)('div',{className:'mt-1 flex justify-between text-[10px] font-bold uppercase tracking-widest',children:[
              (0,L.jsxs)('span',{className:'text-primary',children:['You ',c_(item.you,item.them),'%']}),
              (0,L.jsxs)('span',{className:'text-pink-300',children:['Them ',100-c_(item.you,item.them),'%']})
            ]})
          ]},item.key))
        ]}),
        (0,L.jsx)('div',{className:'scan-sweep'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-6 rounded-[2.5rem] border border-border bg-card p-5 sm:p-10',children:[
        (0,L.jsxs)('div',{className:'amgv-calc-layout',children:[
          (0,L.jsxs)('div',{className:'w-full flex flex-col items-center',children:[
            (0,L.jsx)('p',{className:'mb-3 text-center text-xs font-bold uppercase tracking-widest text-primary',children:'Your offer (max 18)'}),
            (0,L.jsx)(a_,{items:e,onAdd:()=>a('you'),onRemove:b,onDuplicate:item=>addMore(item,'you'),accent:'border-primary/40 hover:bg-primary/10'})
          ]}),
          (0,L.jsxs)('div',{className:'flex flex-col items-center gap-3 self-center',children:[
            (0,L.jsx)('span',{className:'text-3xl font-black tracking-tight text-primary sm:text-5xl',children:'WFL'}),
            (0,L.jsx)('button',{onClick:S,className:'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-primary',title:'Reset trade',children:(0,L.jsx)(Ni,{className:'h-4 w-4'})})
          ]}),
          (0,L.jsxs)('div',{className:'w-full flex flex-col items-center',children:[
            (0,L.jsx)('p',{className:'mb-3 text-center text-xs font-bold uppercase tracking-widest text-pink-300',children:'Their offer (max 18)'}),
            (0,L.jsx)(a_,{items:n,onAdd:()=>a('them'),onRemove:x,onDuplicate:item=>addMore(item,'them'),accent:'border-pink-400/40 hover:bg-pink-400/10'})
          ]})
        ]}),
        !E&&(0,L.jsxs)('p',{className:'mt-8 text-center text-xs text-muted-foreground',children:[
          'Click the ',(0,L.jsx)('b',{className:'text-primary',children:'+'}),' in the open slot to add pets or items. Fill all 9 slots to unlock 9 extra boxes (18 max).'
        ]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-6 flex flex-wrap items-center justify-center gap-3',children:[
        E&&(0,L.jsx)('button',{type:'button',onClick:copySummary,className:'rounded-full border border-primary/40 bg-primary/15 px-5 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-primary/25',children:copied?'Copied Summary!':'Copy WFL Summary'}),
        E&&(0,L.jsx)('button',{type:'button',onClick:saveTrade,className:'rounded-full border border-border bg-card px-5 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-primary',children:'Save Trade Check'}),
        (0,L.jsx)(jt,{to:'/values',className:'rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Browse Value List'})
      ]}),
      history.length>0&&(0,L.jsxs)('div',{className:'mt-8 rounded-3xl border border-border bg-card p-5 space-y-3',children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
          (0,L.jsx)('h2',{className:'text-sm font-black',children:'Recent Saved WFL Checks'}),
          (0,L.jsx)('button',{type:'button',onClick:()=>{setHistory([]);try{localStorage.removeItem('amgv_calc_history');}catch{}},className:'text-xs font-bold text-muted-foreground hover:text-destructive',children:'Clear History'})
        ]}),
        (0,L.jsx)('div',{className:'grid gap-2 sm:grid-cols-2',children:history.map(item=>(0,L.jsxs)('button',{type:'button',onClick:()=>{t(item.you||[]);r(item.them||[]);},className:'flex items-center justify-between rounded-2xl border border-border bg-secondary/40 px-4 py-2.5 text-left text-xs hover:border-primary transition-colors',children:[
          (0,L.jsxs)('div',{className:'min-w-0 pr-2',children:[
            (0,L.jsx)('p',{className:'font-bold truncate text-foreground',children:\`\${(item.you||[]).length} vs \${(item.them||[]).length} items · \${item.amvgg||'FAIR'}\`}),
            (0,L.jsx)('p',{className:'text-[10px] text-muted-foreground truncate',children:(item.you||[]).map(x=>x.name).join(', ')||'Empty'})
          ]}),
          (0,L.jsx)('span',{className:'shrink-0 text-[10px] font-bold text-primary',children:'Load'})
        ]},item.id))})
      ]})
    ]}),
    i&&(0,L.jsx)(i_,{
      onSelect:pet=>s({pet,side:i}),
      excludeIds:[],
      onClose:()=>a(null)
    }),
    o&&(0,L.jsx)(Lg,{pet:o.pet,mode:'calculator',sideLabel:o.side==='you'?'your offer':'their offer',onConfirm:C,onClose:()=>s(null)}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'l_ Copy Summary + Recent Trade History'
);

// 2e. Remove lq() analytics component completely
replaceRange(
  'function lq(){',
  'var uq=e=>',
  '',
  'Remove old lq() Site analytics component'
);

// 2f. Require Admin Password EVERY TIME (remove sessionStorage persistence in wq and Cq)
replaceRange(
  'var bq=`oceanzyadm1n`,xq=`oceanzy`,Sq=[`pets`,`eggs`,`petwear`,`strollers`,`vehicles`,`toys`,`food`,`gifts`,`stickers`,`houses`];function Cq({onUnlock:e}){',
  'function Tq({qc:e}){',
  `var bq='oceanzyadm1n',xq='oceanzy',Sq=['pets','eggs','petwear','strollers','vehicles','toys','food','gifts','stickers','houses'];
function Cq({onUnlock:e}){
  let[t,n]=(0,_.useState)(''),[r,i]=(0,_.useState)('');
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsx)('div',{className:'mx-auto max-w-sm px-4 py-24',children:(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-8 shadow-2xl',children:[
      (0,L.jsx)(Tg,{size:52,className:'mx-auto'}),
      (0,L.jsx)('h1',{className:'mt-3 text-center text-xl font-black tracking-tight',children:'Admin Panel'}),
      (0,L.jsx)('p',{className:'mt-1 text-center text-xs text-muted-foreground',children:'Enter password every visit to access admin controls.'}),
      (0,L.jsxs)('form',{onSubmit:ev=>{ev.preventDefault();if(t===bq){e(true);}else i('Wrong password.');},className:'mt-6 space-y-3',children:[
        (0,L.jsx)('input',{type:'password',autoFocus:true,value:t,onChange:ev=>{n(ev.target.value);i('');},placeholder:'Enter admin password',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm outline-none focus:border-primary'}),
        r&&(0,L.jsx)('p',{className:'text-sm font-semibold text-destructive',children:r}),
        (0,L.jsx)('button',{type:'submit',className:'w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Unlock Admin Panel'})
      ]})
    ]})})
  ]});
}
function wq(){
  let e=Hs(),[t,n]=(0,_.useState)(false);
  return t?(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsx)(Tq,{qc:e}),(0,L.jsx)(kg,{})]}):(0,L.jsx)(Cq,{onUnlock:n});
}
`,
  'wq + Cq require password every visit'
);

// 2g. Update Tq: default tab 'site' (no AI required), remove giveaways & analytics, add full announcement studio + direct theme creator + download zip button
replaceExact(
  "let[adminTab,setAdminTab]=(0,_.useState)('ai');",
  "let[adminTab,setAdminTab]=(0,_.useState)('site');let[themeDraft,setThemeDraft]=(0,_.useState)({name:'',hue:'190',bgDark:'222 45% 8%',rainbow:false});",
  'Default adminTab -> site + themeDraft state'
);

replaceExact(
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',announcement_repeats:8,announcement_speed:20,site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',announcement_enabled:true,announcement_repeats:8,announcement_speed:20,announcement_style:'marquee',announcement_color:'cyan',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  'siteForm add announcement_enabled, style, color'
);

replaceRange(
  '  let tabs=[',
  "return(0,L.jsxs)('div',{className:'mx-auto max-w-6xl",
  `  let tabs=[
    ['site','🎨 Site & Announcements'],
    ['pets',\`🐾 Pets & Values (\${b?.total??'—'})\`],
    ['sync','⚡ Live Sync'],
    ['updates',\`📝 Updates (\${adminUpdates.length})\`],
    ['ai','✨ AI Editor (Optional)'],
    ['mailbox',\`📬 Mailbox (\${apps.length})\`],
    ['moderation','🛡️ Mod & Filter'],
    ['suggestions',\`💡 Suggestions (\${sugs.length})\`],
    ['audit','🧰 Backup & Download']
  ];
  `,
  'Admin tabs (removed giveaways & analytics, optional AI, direct Site & Backup)'
);

replaceRange(
  "adminTab==='site'&&(0,L.jsxs)('div'",
  "adminTab==='mailbox'&&",
  `adminTab==='site'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-5',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsx)('h2',{className:'text-lg font-black',children:'Direct Site, Announcement & YouTube Controls (No AI Needed)'}),
          (0,L.jsxs)('div',{className:'flex flex-wrap gap-2 text-[11px]',children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>setSiteForm({...siteForm,announcement:'NEW VALUE UPDATE OUT!!',announcement_enabled:true}),className:'rounded-lg border border-primary/40 bg-primary/15 px-3 py-1 font-bold text-primary',children:'Preset: Value Update'}),
            (0,L.jsx)('button',{type:'button',onClick:()=>setSiteForm({...siteForm,announcement:'',announcement_enabled:false}),className:'rounded-lg border border-border bg-secondary px-3 py-1 font-bold text-muted-foreground',children:'Hide Banner'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'grid gap-4 sm:grid-cols-2 text-xs',children:[
          (0,L.jsxs)('div',{className:'sm:col-span-2 rounded-2xl border border-primary/30 bg-primary/5 p-4 space-y-3',children:[
            (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
              (0,L.jsx)('h3',{className:'text-xs font-black uppercase tracking-wider text-primary',children:'Announcement Banner Studio'}),
              (0,L.jsxs)('label',{className:'flex items-center gap-2 font-bold cursor-pointer',children:[(0,L.jsx)('input',{type:'checkbox',checked:siteForm.announcement_enabled!==false,onChange:ev=>setSiteForm({...siteForm,announcement_enabled:ev.target.checked})}),'Show Banner']})
            ]}),
            (0,L.jsxs)('div',{className:'grid gap-3 sm:grid-cols-4',children:[
              (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Announcement Text'}),
                (0,L.jsx)('input',{value:siteForm.announcement||'',onChange:ev=>setSiteForm({...siteForm,announcement:ev.target.value}),placeholder:'e.g. NEW VALUE UPDATE OUT!!',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary'})
              ]}),
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Repeats (1–50)'}),
                (0,L.jsx)('input',{type:'number',min:1,max:50,value:siteForm.announcement_repeats??8,onChange:ev=>setSiteForm({...siteForm,announcement_repeats:Math.min(50,Math.max(1,Number(ev.target.value)||1))}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary'})
              ]}),
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Speed (5–45 sec, lower = faster)'}),
                (0,L.jsx)('input',{type:'number',min:5,max:45,value:siteForm.announcement_speed??20,onChange:ev=>setSiteForm({...siteForm,announcement_speed:Math.min(45,Math.max(5,Number(ev.target.value)||20))}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary'})
              ]}),
              (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Animation Style'}),
                (0,L.jsx)('select',{value:siteForm.announcement_style||'marquee',onChange:ev=>setSiteForm({...siteForm,announcement_style:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2',children:[['marquee','Smooth Continuous Scroll'],['glitch','Cyber Glitch Scroll'],['wave','Floating Glow Wave'],['static','Centered Pulse (No Scroll)']].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))})
              ]}),
              (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Banner Color Theme'}),
                (0,L.jsx)('select',{value:siteForm.announcement_color||'cyan',onChange:ev=>setSiteForm({...siteForm,announcement_color:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2',children:[['cyan','Typhoon Cyan'],['gold','Owner Gold'],['red','Alert Crimson'],['purple','Neon Purple'],['emerald','Mint Emerald']].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))})
              ]})
            ]})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Site Header Title'}),
            (0,L.jsx)('input',{value:siteForm.site_title||'GLITCH VALUES',onChange:ev=>setSiteForm({...siteForm,site_title:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Subtitle Under Title'}),
            (0,L.jsx)('input',{value:siteForm.site_subtitle||'(AMGV)',onChange:ev=>setSiteForm({...siteForm,site_subtitle:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5'})
          ]}),
          (0,L.jsxs)('div',{className:'sm:col-span-2 rounded-2xl border border-red-500/30 bg-red-500/5 p-4 space-y-3',children:[
            (0,L.jsx)('h3',{className:'text-xs font-black uppercase tracking-wider text-red-400',children:'YouTube Credits & Platform Settings'}),
            (0,L.jsxs)('div',{className:'grid gap-3 sm:grid-cols-2',children:[
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'YouTube Creator / Channel Name'}),
                (0,L.jsx)('input',{value:siteForm.youtube_channel_name||'',onChange:ev=>setSiteForm({...siteForm,youtube_channel_name:ev.target.value}),placeholder:'e.g. Ocean',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
              ]}),
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'YouTube Channel URL'}),
                (0,L.jsx)('input',{value:siteForm.youtube_channel_url||'',onChange:ev=>setSiteForm({...siteForm,youtube_channel_url:ev.target.value}),placeholder:'https://youtube.com/@yourchannel',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
              ]}),
              (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
                (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'YouTube Credits Description (shown on Credits page)'}),
                (0,L.jsx)('input',{value:siteForm.youtube_credits||'',onChange:ev=>setSiteForm({...siteForm,youtube_credits:ev.target.value}),placeholder:'Credits & shoutouts for your YouTube channel...',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
              ]})
            ]})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Default Effect'}),
            (0,L.jsx)('select',{value:siteForm.default_effect||'typhoon',onChange:ev=>setSiteForm({...siteForm,default_effect:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5',children:[['typhoon','Haetae Typhoon'],['glitch','Glitch'],['cyberRain','Cyber Rain'],['aurora','Aurora Orbs'],['sparkles','Starlight Embers'],['none','None']].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))})
          ]}),
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-4 pt-5',children:[
            (0,L.jsxs)('label',{className:'flex items-center gap-2 font-bold cursor-pointer',children:[(0,L.jsx)('input',{type:'checkbox',checked:!!siteForm.staff_hiring_active,onChange:ev=>setSiteForm({...siteForm,staff_hiring_active:ev.target.checked})}),'Staff Hiring Open']}),
            (0,L.jsxs)('label',{className:'flex items-center gap-2 font-bold cursor-pointer',children:[(0,L.jsx)('input',{type:'checkbox',checked:!!siteForm.chat_locked,onChange:ev=>setSiteForm({...siteForm,chat_locked:ev.target.checked})}),'Lock WFL Chat']}),
            (0,L.jsxs)('label',{className:'flex items-center gap-2 font-bold cursor-pointer',children:[(0,L.jsx)('input',{type:'checkbox',checked:siteForm.music_autoplay!==false,onChange:ev=>setSiteForm({...siteForm,music_autoplay:ev.target.checked})}),'Music Autoplay']})]
          }),
          (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Global Custom CSS Injection'}),
            (0,L.jsx)('textarea',{rows:3,value:siteForm.custom_css||'',onChange:ev=>setSiteForm({...siteForm,custom_css:ev.target.value}),placeholder:'Optional CSS rules applied across the whole site...',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 font-mono text-xs'})
          ]})
        ]}),
        (0,L.jsx)('button',{onClick:saveSiteSettings,className:'rounded-xl bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground',children:'Save & Publish Site Changes'})
      ]}),
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-4 text-xs',children:[
        (0,L.jsx)('h3',{className:'text-base font-black',children:'Direct Public Theme Creator (No AI Needed)'}),
        (0,L.jsxs)('div',{className:'grid gap-3 sm:grid-cols-3',children:[
          (0,L.jsx)('input',{value:themeDraft.name,onChange:ev=>setThemeDraft({...themeDraft,name:ev.target.value}),placeholder:'Theme name (e.g. Frost Storm)',className:'rounded-xl border border-border bg-secondary px-3 py-2.5'}),
          (0,L.jsx)('select',{value:themeDraft.hue,onChange:ev=>setThemeDraft({...themeDraft,hue:ev.target.value}),className:'rounded-xl border border-border bg-secondary px-3 py-2.5',children:[['190','Electric Cyan'],['45','Solar Gold'],['340','Crimson Rose'],['270','Neon Violet'],['155','Emerald Mint']].map(([hVal,hLbl])=>(0,L.jsx)('option',{value:hVal,children:hLbl},hVal))}),
          (0,L.jsxs)('label',{className:'flex items-center gap-2 rounded-xl border border-border bg-secondary px-3 py-2.5 font-bold cursor-pointer',children:[(0,L.jsx)('input',{type:'checkbox',checked:!!themeDraft.rainbow,onChange:ev=>setThemeDraft({...themeDraft,rainbow:ev.target.checked})}),'Rainbow Glow Mode']})
        ]}),
        (0,L.jsx)('button',{type:'button',onClick:async()=>{if(!themeDraft.name.trim())return;let h=themeDraft.hue||'190';await fetch('/api/themes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:themeDraft.name.trim(),description:'Custom Ocean Admin Theme',animation:themeDraft.rainbow?'rainbow':null,colors:{background:\`\${h} 35% 7%\`,foreground:'0 0% 98%',card:\`\${h} 30% 11%\`,'card-foreground':'0 0% 98%',popover:\`\${h} 30% 11%\`,'popover-foreground':'0 0% 98%',primary:\`\${h} 85% 56%\`,'primary-foreground':'222 47% 8%',secondary:\`\${h} 24% 16%\`,'secondary-foreground':'0 0% 98%',muted:\`\${h} 20% 18%\`,'muted-foreground':'215 20% 72%',accent:\`\${h} 75% 52%\`,'accent-foreground':'0 0% 98%',border:\`\${h} 25% 22%\`,input:\`\${h} 25% 22%\`,ring:\`\${h} 85% 56%\`}})});setThemeDraft({name:'',hue:'190',bgDark:'222 45% 8%',rainbow:false});e.invalidateQueries();notify('Created public theme!');},className:'rounded-xl bg-primary px-5 py-2.5 font-bold text-primary-foreground',children:'Create & Publish Theme'})
      ]})
    ]}),
    `,
  'Admin Site + Announcement Studio + Direct Theme Builder'
);

replaceExact(
  "adminTab==='giveaways'&&(0,L.jsx)(lq,{}),",
  "",
  'Remove giveaways-analytics view in Tq'
);

replaceRange(
  "adminTab==='analytics'&&",
  'var Eq=[',
  `adminTab==='audit'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-primary/40 bg-primary/10 p-6 flex flex-wrap items-center justify-between gap-4',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h2',{className:'text-lg font-black text-primary',children:'Self-Hosted Full Website Package (.zip)'}),
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Everything included (server, assets, 1,778+ items, offline/hosted AI, auto-sync). Upload to any Node host with zero AI Studio required.'})
        ]}),
        (0,L.jsx)('a',{href:'/api/admin/download-package',download:'glitch-values-full-package.zip',className:'rounded-xl bg-primary px-5 py-3 text-xs font-black text-primary-foreground shadow hover:opacity-90',children:'Download Full Package (.zip)'})
      ]}),
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-5',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h2',{className:'text-lg font-black',children:'Admin Audit Log & JSON Backup'}),
            (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Download full JSON catalog backups and review recent admin edits.'})
          ]}),
          (0,L.jsx)('a',{href:'/api/admin/export',download:true,className:'rounded-xl bg-secondary px-4 py-2 text-xs font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition-colors',children:'Export JSON Backup'})
        ]}),
        (0,L.jsxs)('div',{className:'space-y-2',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
            (0,L.jsx)('h3',{className:'text-xs font-black uppercase tracking-wider text-muted-foreground',children:'Recent Admin Audit Log'}),
            (0,L.jsx)('button',{onClick:()=>refetchAudit(),className:'text-xs font-bold text-primary hover:underline',children:'Refresh'})
          ]}),
          (0,L.jsx)('div',{className:'max-h-64 overflow-y-auto amgv-scroll-box space-y-1.5',children:audits.length===0?(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'No actions recorded yet.'}):audits.map(a=>(0,L.jsxs)('div',{className:'rounded-xl bg-secondary/40 px-3 py-2 text-xs flex justify-between gap-2',children:[
            (0,L.jsxs)('span',{children:[(0,L.jsx)('b',{className:'text-primary uppercase',children:a.action}),': ',a.details]}),
            (0,L.jsx)('span',{className:'text-[10px] text-muted-foreground shrink-0',children:new Date(a.created_date).toLocaleTimeString()})
          ]},a.id))})
        ]})
      ]})
    ]})
  ]});
}
`,
  'Admin Backup & Self-Hosted ZIP Download Tab (no analytics)'
);

fs.writeFileSync(JS_FILE, js, 'utf8');
console.log('Done Round 4! JS size:', js.length);
