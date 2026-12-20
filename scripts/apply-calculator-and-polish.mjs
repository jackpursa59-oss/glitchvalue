import fs from 'fs';

const FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(FILE, 'utf8');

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

// 1. Remove Trades from Eg topbar & show Ocean Owner Crown badge in header
replaceRange(
  'var Eg=[',
  'function kg(){',
  `var Eg=[
  {label:'Home',path:'/',icon:mi},
  {label:'Calculator',path:'/calculator',icon:oi},
  {label:'Values',path:'/values',icon:yi},
  {label:'Suggest',path:'/suggestions',icon:Pi},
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
  return(0,L.jsxs)('header',{className:'sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md',children:[
    site.announcement&&String(site.announcement).trim()&&(0,L.jsx)('div',{className:'overflow-hidden border-b border-primary/30 bg-primary/15 py-1.5 px-3 text-center',children:(0,L.jsxs)('div',{className:'amgv-ticker-track gap-12 text-xs font-extrabold tracking-wide text-primary',children:[
      (0,L.jsx)('span',{children:'⚡ '+site.announcement}),
      (0,L.jsx)('span',{children:'⚡ '+site.announcement}),
      (0,L.jsx)('span',{children:'⚡ '+site.announcement})
    ]})}),
    (0,L.jsxs)('div',{className:'mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6',children:[
      (0,L.jsxs)(jt,{to:'/',onClick:()=>t(false),className:'flex items-center gap-2.5 rounded-xl p-1 hover:bg-secondary/60 transition-colors',children:[
        (0,L.jsx)(Tg,{size:34}),
        (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
          (0,L.jsxs)('span',{className:'font-black text-sm sm:text-base tracking-tight',children:[firstWord,' ',(0,L.jsx)('span',{className:'text-primary',children:restWords})]}),
          (0,L.jsx)('span',{className:'text-[9px] font-extrabold tracking-[0.22em] text-muted-foreground mt-0.5',children:subtitle})
        ]})
      ]}),
      (0,L.jsx)('nav',{className:'hidden items-center gap-1 md:flex',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors \${r?'bg-secondary text-primary':'text-muted-foreground hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-3.5 w-3.5'}),item.label]},item.path);
      })}),
      (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
        h_(me)&&(0,L.jsx)('div',{className:'hidden lg:block',children:(0,L.jsx)(g_,{compact:true})}),
        (0,L.jsxs)('button',{
          type:'button',
          onClick:()=>window.dispatchEvent(new CustomEvent('amgv:toggle-chat')),
          className:'hidden md:inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/15 px-3 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary/25',
          children:[(0,L.jsx)(Ei,{className:'h-3.5 w-3.5'}),'WFL Chat']
        }),
        (0,L.jsx)('button',{className:'rounded-lg p-1.5 text-foreground md:hidden',onClick:()=>t(prev=>!prev),'aria-label':'Toggle menu',children:e?(0,L.jsx)(Zi,{className:'h-5 w-5'}):(0,L.jsx)(Ti,{className:'h-5 w-5'})})
      ]})
    ]}),
    e&&(0,L.jsxs)('nav',{className:'border-t border-border bg-background px-4 py-3 md:hidden',children:[
      Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,onClick:()=>t(false),className:\`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider \${r?'bg-secondary text-primary':'text-muted-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-4 w-4'}),item.label]},item.path);
      }),
      (0,L.jsxs)('button',{
        type:'button',
        onClick:()=>{t(false);window.dispatchEvent(new CustomEvent('amgv:toggle-chat'));},
        className:'mt-2 flex w-full items-center gap-2 rounded-lg border border-primary/40 bg-primary/15 px-3 py-2 text-xs font-bold text-primary',
        children:[(0,L.jsx)(Ei,{className:'h-4 w-4'}),'Open WFL Chat Sidebar']
      })
    ]})
  ]});
}
`,
  'Eg + Og (no Trades, Ocean Crown)'
);

// 2. Remove Trades & Signs from Footer (kg)
replaceRange(
  'function kg(){',
  'var Ag=[',
  `function kg(){
  return(0,L.jsx)('footer',{className:'border-t border-border bg-card/80',children:
    (0,L.jsx)('div',{className:'mx-auto max-w-7xl px-4 py-10 sm:px-6',children:
      (0,L.jsxs)('div',{className:'grid gap-8 md:grid-cols-4 items-start',children:[
        (0,L.jsxs)('div',{className:'md:col-span-2',children:[
          (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
            (0,L.jsx)(jt,{to:'/admin',title:'Staff Admin Panel',className:'inline-flex rounded-xl p-1 ring-1 ring-primary/30 hover:ring-2 hover:ring-primary transition-all hover:scale-105',children:(0,L.jsx)(Tg,{size:44})}),
            (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
              (0,L.jsxs)('span',{className:'text-base font-black tracking-tight',children:['GLITCH ',(0,L.jsx)('span',{className:'text-primary',children:'VALUES'})]}),
              (0,L.jsx)('span',{className:'text-[10px] font-extrabold tracking-[0.2em] text-muted-foreground mt-1',children:'(AMGV)'})
            ]})
          ]}),
          (0,L.jsx)('p',{className:'mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground',children:'Adopt Me value list and 18-slot WFL calculator. Compare values on Elvebredd and AMVGG side by side with live pricing scales.'})
        ]}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h4',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Navigation'}),
          (0,L.jsxs)('ul',{className:'mt-3 space-y-2 text-xs font-medium',children:[
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/',className:'text-foreground/80 hover:text-primary',children:'Home'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/calculator',className:'text-foreground/80 hover:text-primary',children:'WFL Calculator'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values',className:'text-foreground/80 hover:text-primary',children:'Value List'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/suggestions',className:'text-foreground/80 hover:text-primary',children:'Suggestions'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/settings',className:'text-foreground/80 hover:text-primary',children:'Settings & Effects'})})
          ]})
        ]}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h4',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Categories'}),
          (0,L.jsxs)('ul',{className:'mt-3 space-y-2 text-xs font-medium',children:[
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=pets',className:'text-foreground/80 hover:text-primary',children:'Pets'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=eggs',className:'text-foreground/80 hover:text-primary',children:'Eggs'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=vehicles',className:'text-foreground/80 hover:text-primary',children:'Vehicles'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=petwear',className:'text-foreground/80 hover:text-primary',children:'Pet Wear'})})
          ]})
        ]})
      ]})
    })
  });
}
`,
  'kg Footer (no Trades/Signs)'
);

// 3. Remove Trade Mailbox card from Home jg
replaceRange(
  'jg=[',
  'function Mg(){',
  `jg=[
  {title:'WFL Calculator',desc:'9-box Adopt Me trade grid that unlocks 9 extra slots after filling 9, with AMVGG & Elvebredd scales.',icon:oi,to:'/calculator'},
  {title:'Value Catalog',desc:'Exact AMVGG & Elvebredd verified values, AMVGG-synced demand badges, and full potion variants.',icon:yi,to:'/values'},
  {title:'WFL Chat Sidebar',desc:'Live trading sidebar across the entire site with screenshot sharing and instant WFL checks.',icon:Ei,to:'/chat'},
  {title:'Suggestions',desc:'Submit value adjustments, new pet requests, or feature ideas for staff review.',icon:Pi,to:'/suggestions'},
  {title:'Staff Application',desc:'Apply to join our moderation, trading, and value verification staff team.',icon:qi,to:'/apply'},
  {title:'Credits & YouTube',desc:'Creator credits, YouTube channel links, and community platform disclosures.',icon:ii,to:'/credits'},
  {title:'Settings, Themes & Music',desc:'Haetae Typhoon effects, custom themes, auto-play lo-fi music, and sound toggles.',icon:zi,to:'/settings'}
];`,
  'jg Home Cards (no Trades, includes Credits & YouTube)'
);

// 4. Remove signs from Rg and add Infinite Scroll to Hg (/values)
replaceRange(
  'var Rg=[',
  'function Bg({demand:e})',
  `var Rg=[{name:'All',slug:'all'},{name:'Pets',slug:'pets'},{name:'Eggs',slug:'eggs'},{name:'Houses',slug:'houses'},{name:'Pet Wear',slug:'petwear'},{name:'Strollers',slug:'strollers'},{name:'Food',slug:'food'},{name:'Vehicles',slug:'vehicles'},{name:'Toys',slug:'toys'},{name:'Gifts',slug:'gifts'},{name:'Stickers',slug:'stickers'}],zg=[{name:'Legendary',slug:'Legendary'},{name:'Ultra-Rare',slug:'Ultra-Rare'},{name:'Rare',slug:'Rare'},{name:'Uncommon',slug:'Uncommon'},{name:'Common',slug:'Common'}];`,
  'Rg (removed Signs)'
);

replaceRange(
  'function Hg(){',
  'var Ug={',
  `function Hg(){
  let[e,t]=Ft(),n=e.get('category')||'all',r=e.get('rarity')||'all',[i,a]=(0,_.useState)(''),[debQ,setDebQ]=(0,_.useState)(''),[o,s]=(0,_.useState)(null),
  sentinelRef=(0,_.useRef)(null),
  c=(n,r)=>{let i=new URLSearchParams(e);r==='all'?i.delete(n):i.set(n,r),t(i)},
  l=n==='exotic',
  units=useAmgvUnits();
  (0,_.useEffect)(()=>{let tm=setTimeout(()=>setDebQ(i.trim()),150);return()=>clearTimeout(tm);},[i]);
  let u=(0,_.useMemo)(()=>{let q={catalog_status:'active'};return l?q.is_exotic=true:(q.is_exotic={$ne:true},n!=='all'&&(q.category=n),r!=='all'&&(q.rarity=r)),debQ&&(q.name={$regex:debQ.replace(/[.*+?^$\{}()|[\\]\\\\]/g,'\\\\$&'),$options:'i'}),q},[l,n,r,debQ]),
  {data:d,isLoading:f,fetchNextPage:p,hasNextPage:m,isFetchingNextPage:h}=ic({queryKey:['pets',u],queryFn:({pageParam:e})=>Y.entities.Pet.filter(u,{sort:'-value',limit:60,cursor:e}),initialPageParam:void 0,getNextPageParam:e=>e.has_more?e.next_cursor:void 0}),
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
          (0,L.jsx)('h1',{className:'glitch-hover text-4xl font-bold tracking-tight text-foreground/70 sm:text-5xl',children:n==='all'?'Adopt Me Values':(Rg.find(x=>x.slug===n)?.name||n)+(n==='exotic'?' Pets':'')}),
          (0,L.jsx)('p',{className:'mt-2 text-muted-foreground',children:f?'Loading...':\`\${v??g.length} items — AMVGG synced demand · switch Elve (Shark/Frost) & AMVGG (Baseless/Frost/Ride Pot)\`})
        ]}),
        (0,L.jsx)(AmgvUnitBar,{})
      ]})
    ]}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'relative',children:[
        (0,L.jsx)(Li,{className:'absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground'}),
        (0,L.jsx)('input',{value:i,onChange:e=>a(e.target.value),placeholder:'Search items (e.g. bat dragon, giraffe)...',className:'w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm outline-none transition-colors focus:border-primary'})
      ]}),
      (0,L.jsx)('div',{className:'mt-5 flex flex-wrap gap-2',children:Rg.map(item=>(0,L.jsx)('button',{onClick:()=>c('category',item.slug),className:\`rounded-full px-4 py-2 text-sm font-semibold transition-colors \${n===item.slug?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      !l&&(0,L.jsx)('div',{className:'mt-2 flex flex-wrap gap-2',children:zg.map(item=>(0,L.jsx)('button',{onClick:()=>c('rarity',item.slug),className:\`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors \${r===item.slug?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      f?(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:Array.from({length:12}).map((_,idx)=>(0,L.jsx)('div',{className:'h-52 animate-pulse rounded-3xl border border-border bg-card'},idx))}):g.length===0?(0,L.jsx)('div',{className:'mt-16 text-center text-muted-foreground',children:'No items found. Try a different search or category.'}):(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:g.map(item=>(0,L.jsx)(Vg,{pet:item,onOpen:s,units},item.id))}),
      (0,L.jsx)('div',{ref:sentinelRef,className:'h-4'}),
      m&&(0,L.jsx)('div',{className:'mt-6 text-center',children:(0,L.jsx)('button',{onClick:()=>p(),disabled:h,className:'rounded-full border border-border bg-card px-8 py-3 text-sm font-bold text-primary transition-colors hover:border-primary disabled:opacity-50',children:h?'Loading more...':'Load more'})})
    ]}),
    o&&(0,L.jsx)(Lg,{pet:o,mode:'values',onClose:()=>s(null)}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'Hg Infinite Scroll & Case-Insensitive Search'
);

// 5. Remove signs from qg & update demand mapping in n_
replaceExact(
  "qg=['signs','pets','eggs','petwear','strollers','food','vehicles','toys','gifts','stickers','houses']",
  "qg=['pets','eggs','petwear','strollers','food','vehicles','toys','gifts','stickers','houses']",
  'qg (removed signs)'
);
replaceExact(
  "demand:{High:3,Medium:2,Low:1}[t.regularDemand??t.demand]??2",
  "demand:(v=>{let s=String(v??'').toLowerCase();return s.includes('high')||s==='3'?3:s.includes('low')||s==='1'?1:2})(t.regularDemand??t.demand)",
  'n_ demand mapping synced with AMVGG'
);

// 6. Infinite scroll in Calculator Picker (r_, i_) + remove signs
replaceRange(
  'function r_({result:e,onSelect:t})',
  'function a_(',
  `function r_({result:e,onSelect:t}){
  let n=(e.data?.pages||[]).flatMap(e=>e.items||[]);
  let sentinelRef=(0,_.useRef)(null);
  (0,_.useEffect)(()=>{
    let el=sentinelRef.current;
    if(!el||!e.hasNextPage||e.isFetchingNextPage)return;
    let obs=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting)e.fetchNextPage();},{rootMargin:'220px'});
    obs.observe(el);
    return()=>obs.disconnect();
  },[e.hasNextPage,e.isFetchingNextPage,e.fetchNextPage]);
  return(0,L.jsxs)('div',{className:'mt-4 min-h-0 flex-1 overflow-y-auto amgv-scroll-box pr-1',children:[
    e.isLoading?(0,L.jsx)('p',{className:'py-12 text-center text-sm text-muted-foreground',children:'Loading items…'}):
    e.isError?(0,L.jsxs)('div',{className:'py-8 text-center',children:[(0,L.jsx)('p',{role:'alert',className:'text-sm text-destructive',children:e.error.message}),(0,L.jsx)('button',{onClick:()=>e.refetch(),className:'mt-3 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground',children:'Try again'})]}):
    n.length?(0,L.jsx)('div',{className:'grid grid-cols-3 gap-3 sm:grid-cols-6',children:n.map(item=>(0,L.jsxs)('button',{onClick:()=>t(item),className:'glitch-panel min-w-0 rounded-2xl border border-border bg-card p-2 text-center hover:border-primary',children:[
      (0,L.jsx)('div',{className:'aspect-square rounded-xl bg-secondary',children:(0,L.jsx)(xg,{item,className:'glitch-img h-full w-full object-contain'})}),
      (0,L.jsx)('p',{className:'mt-2 truncate text-xs font-bold',children:item.name}),
      (0,L.jsx)('div',{className:'mt-1 flex items-center justify-center',children:(0,L.jsx)('span',{className:\`rounded px-1.5 py-0.5 text-[9px] font-black uppercase \${item.demand===3?'bg-emerald-500/20 text-emerald-400':item.demand===1?'bg-slate-500/20 text-slate-400':'bg-amber-500/20 text-amber-400'}\`,children:item.demand===3?'🔥 High':item.demand===1?'❄ Low':'⚡ Med'})})
    ]},item.id))}):(0,L.jsx)('p',{className:'py-12 text-center text-sm text-muted-foreground',children:'No items found.'}),
    (0,L.jsx)('div',{ref:sentinelRef,className:'h-4'}),
    e.hasNextPage&&(0,L.jsx)('button',{onClick:()=>e.fetchNextPage(),disabled:e.isFetchingNextPage,className:'mx-auto mt-3 mb-2 block rounded-full border border-border px-6 py-2 text-xs font-bold text-primary disabled:opacity-50',children:e.isFetchingNextPage?'Loading more...':'Load more items'})
  ]});
}
function i_({onSelect:e,excludeIds:t,onClose:n}){
  let[r,i]=(0,_.useState)(''),[a,o]=(0,_.useState)(''),[s,c]=(0,_.useState)('all');
  (0,_.useEffect)(()=>{let tm=setTimeout(()=>o(r.trim()),150);return()=>clearTimeout(tm);},[r]);
  let l={catalog_status:'active'};
  s!=='all'&&(l.category=s);
  a&&(l.name={$regex:a.replace(/[.*+?^$\{}()|[\\]\\\\]/g,'\\\\$&'),$options:'i'});
  let u=ic({queryKey:['picker',l],queryFn:({pageParam:p})=>Y.entities.Pet.filter(l,{sort:'-value',limit:48,cursor:p}),initialPageParam:void 0,getNextPageParam:p=>p.has_more?p.next_cursor:void 0});
  return(0,L.jsxs)('div',{className:'fixed inset-0 z-50 flex items-center justify-center p-4',role:'dialog','aria-modal':'true','aria-label':'Choose a pet or item',children:[
    (0,L.jsx)('div',{className:'absolute inset-0 bg-background/80 backdrop-blur-sm',onClick:n}),
    (0,L.jsxs)('div',{className:'relative flex max-h-[85vh] w-full max-w-3xl flex-col rounded-3xl border border-border bg-popover p-5 shadow-2xl',children:[
      (0,L.jsxs)('div',{className:'mb-3 flex items-center justify-between',children:[
        (0,L.jsx)('h2',{className:'font-black',children:'Pets & items (scroll for more)'}),
        (0,L.jsx)('button',{onClick:n,'aria-label':'Close picker',className:'rounded-lg bg-secondary p-2',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})})
      ]}),
      (0,L.jsxs)('div',{className:'relative',children:[
        (0,L.jsx)(Li,{className:'absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground'}),
        (0,L.jsx)('input',{autoFocus:true,value:r,onChange:ev=>i(ev.target.value),placeholder:'Search pets or items (e.g. bat dragon, giraffe)...',className:'w-full rounded-xl border border-border bg-card py-3 pl-12 pr-3 outline-none focus:border-primary'})
      ]}),
      (0,L.jsx)('div',{className:'mt-3 flex flex-wrap gap-2',children:['all',...qg].map(cat=>(0,L.jsx)('button',{onClick:()=>c(cat),className:\`rounded-full px-3 py-1.5 text-xs font-bold capitalize \${s===cat?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground'}\`,children:cat==='petwear'?'Pet wear':cat},cat))}),
      (0,L.jsx)(r_,{result:u,onSelect:pet=>{e(pet),n()}})
    ]})
  ]});
}
`,
  'r_ + i_ Infinite Scroll & Non-Capitals Search'
);

// 7. Calculator 9-box Glitch Values Grid (unlocks 9 more after 9 filled, + only in next open slot, max 18, no cutoff) + l_ (no Trades/Signs)
replaceRange(
  'function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i})',
  'var u_=[',
  `function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i}){
  let totalBoxes=e.length>=9?18:9;
  let a=[];
  for(let o=0;o<totalBoxes;o++){
    let s=e[o];
    if(s){
      a.push((0,L.jsxs)('div',{className:'group relative aspect-square bg-card/95 flex flex-col items-center justify-center p-1.5 hover:bg-primary/10 transition-colors',children:[
        (0,L.jsx)(xg,{item:s,className:'glitch-img h-full w-full object-contain p-1'}),
        (0,L.jsxs)('div',{className:'absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-background/90 px-1.5 py-0.5 text-[8px] border-t border-primary/25',children:[
          (0,L.jsx)('span',{className:'truncate font-bold text-foreground max-w-[68%]',children:s.name}),
          s.category==='pets'?(0,L.jsx)(Fg,{potion:s.potion}):null
        ]}),
        (0,L.jsxs)('div',{className:'absolute right-1 top-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20',children:[
          e.length<18&&(0,L.jsx)('button',{type:'button',onClick:()=>r?.(s),title:\`Add another (\${e.length}/18)\`,className:'rounded-md bg-primary p-1 text-primary-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Mi,{className:'h-2.5 w-2.5'})}),
          (0,L.jsx)('button',{type:'button',onClick:()=>n(s.uid),title:'Remove',className:'rounded-md bg-destructive p-1 text-destructive-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
        ]})
      ]},s.uid));
    } else if(o===e.length&&e.length<18){
      a.push((0,L.jsx)('button',{type:'button',onClick:t,title:\`Add item into slot #\${o+1} (\${e.length}/18)\`,className:'group relative flex aspect-square w-full items-center justify-center bg-card/90 transition-all hover:bg-primary/10',children:
        (0,L.jsx)('div',{className:'flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-primary/60 bg-primary/20 text-primary shadow-[0_0_16px_hsl(var(--primary)/0.3)] transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground',children:(0,L.jsx)(Mi,{className:'h-6 w-6 stroke-[2.5]'})})
      },\`next-slot-\${o}\`));
    } else {
      a.push((0,L.jsx)('div',{className:'aspect-square w-full bg-card/85'},\`empty-slot-\${o}\`));
    }
  }
  return(0,L.jsxs)('div',{className:'w-full max-w-[360px]',children:[
    (0,L.jsx)('div',{className:'rounded-2xl border-[3px] border-primary/80 bg-primary/45 shadow-[0_0_24px_hsl(var(--primary)/0.25)] overflow-hidden',children:
      (0,L.jsx)('div',{className:totalBoxes>9?'max-h-[400px] overflow-y-auto amgv-scroll-box':'',children:
        (0,L.jsx)('div',{className:'grid grid-cols-3 gap-[2px]',children:a})
      })
    }),
    (0,L.jsxs)('div',{className:'mt-2 flex items-center justify-between px-1 text-[10px] text-muted-foreground',children:[
      (0,L.jsx)('span',{className:'font-bold',children:e.length>=9?'Slots #10–#18 unlocked — scroll grid':'Fill 9 slots to unlock 9 more (18 max)'}),
      (0,L.jsxs)('span',{className:\`font-black \${e.length===18?'text-amber-400':'text-primary'}\`,children:[e.length,'/18']})
    ]})
  ]});
}
var o_={WIN:'bg-gradient-to-r from-green-500 to-emerald-400 text-white',FAIR:'bg-gradient-to-r from-amber-500 to-yellow-400 text-white',LOSE:'bg-gradient-to-r from-red-500 to-rose-400 text-white',UNPRICED:'bg-secondary text-muted-foreground'};
function s_(e,t){let n=Math.max(e,t);return n<=0||Math.abs(e-t)/n<.1?'FAIR':e>t?'WIN':'LOSE'}
var c_=(you,them)=>{if(!you&&!them)return 50;if(you<=0)return 0;if(them<=0)return 100;let pct=Math.round((you/(you+them))*100);return Math.min(Math.max(pct,5),95);};
var calcVerdict=(you,them)=>{if(!you&&!them)return{status:'FAIR',text:'Fair Trade',diff:0,pct:0};let diff=you-them,base=Math.max(you,them,1),ratio=(diff/base)*100;if(Math.abs(ratio)<=6)return{status:'FAIR',text:'Fair Trade',diff,pct:ratio};if(ratio>18)return{status:'WIN',text:\`+\${diff.toFixed(2)} OP Win\`,diff,pct:ratio};if(ratio>6)return{status:'WIN',text:\`+\${diff.toFixed(2)} Small Win\`,diff,pct:ratio};if(ratio<-18)return{status:'LOSE',text:\`\${diff.toFixed(2)} Big Underpay\`,diff,pct:ratio};return{status:'LOSE',text:\`\${diff.toFixed(2)} Small Lose\`,diff,pct:ratio};};
function l_(){
  let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)('both'),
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
        (0,L.jsxs)('div',{className:'grid items-start justify-items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-6',children:[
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
        (0,L.jsx)(jt,{to:'/values',className:'rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Browse Value List'})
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
  'a_ + l_ (9-box Glitch grid -> 18 boxes, + in next slot, no Trades/Signs)'
);

// 8. Verified Owner - Ocean + Owner Crown SVG (m_ + g_)
replaceRange(
  'var m_=`Verified Owner',
  'function __(){',
  `var m_='Verified Owner - Ocean';
function h_(e){return!!e&&String(e.email||'').toLowerCase()==='stephenjamesc2012@gmail.com'}
function OwnerCrownIcon({className='h-3.5 w-3.5'}){
  return(0,L.jsx)('svg',{viewBox:'0 0 24 24',fill:'currentColor',className:\`\${className} text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.75)]\`,'aria-hidden':'true',children:(0,L.jsx)('path',{d:'M3 18h18v2H3v-2zm0-2l-1-9 5.5 4L12 4l4.5 7L22 7l-1 9H3z'})});
}
function g_({compact:e=false}){
  return(0,L.jsxs)('span',{className:\`inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-gradient-to-r from-amber-500/25 via-yellow-300/30 to-amber-500/25 font-black uppercase tracking-wider text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.38)] \${e?'px-2.5 py-0.5 text-[9px]':'px-3 py-1 text-[10px]'}\`,children:[
    (0,L.jsx)(OwnerCrownIcon,{className:e?'h-3 w-3':'h-3.5 w-3.5'}),
    m_
  ]});
}
`,
  'm_ + OwnerCrownIcon + g_ (Verified Owner - Ocean)'
);

// Show Ocean Owner Crown badge inside ChatSidebar as well
replaceExact(
  "(0,L.jsx)('span',{className:'font-black text-primary',children:m.author_name}),",
  "(0,L.jsx)('span',{className:'font-black text-primary',children:m.author_name}),(m.author_id===me?.id||m.author_name==='Ocean')&&h_(me)&&(0,L.jsx)(g_,{compact:true}),",
  'ChatSidebar Owner Crown badge'
);

// 9. Remove Real Analytics from Admin Panel (Tq) & Add YouTube Credits Settings
replaceExact(
  "let{data:realAnalytics}=rc({queryKey:['real-analytics-summary'],queryFn:()=>fetch('/api/analytics/summary').then(r=>r.json()).catch(()=>({}))});",
  "",
  'Remove realAnalytics query from Tq'
);
replaceExact(
  "['analytics','📊 Analytics & Backup']",
  "['analytics','🧰 Audit & Backup']",
  'Rename analytics tab in Tq'
);
replaceExact(
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,community_url:'',custom_css:''});",
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  'Add youtube credits defaults to siteForm'
);
replaceRange(
  "adminTab==='site'&&(0,L.jsxs)('div'",
  "adminTab==='mailbox'&&",
  `adminTab==='site'&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-border bg-card p-6 space-y-5',children:[
      (0,L.jsx)('h2',{className:'text-lg font-black',children:'Site Appearance, Broadcast & YouTube Credits'}),
      (0,L.jsxs)('div',{className:'grid gap-4 sm:grid-cols-2 text-xs',children:[
        (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
          (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Live Top Announcement Ticker'}),
          (0,L.jsx)('input',{value:siteForm.announcement||'',onChange:ev=>setSiteForm({...siteForm,announcement:ev.target.value}),placeholder:'Leave blank to hide banner, or type e.g. Haetae Typhoon Update is LIVE!',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary'})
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
    `,
  'Admin Site + YouTube Credits Settings'
);

replaceRange(
  "adminTab==='analytics'&&(0,L.jsxs)('div'",
  'var Eq=[',
  `adminTab==='analytics'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-5',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h2',{className:'text-lg font-black',children:'Admin Audit Log & JSON Backup'}),
            (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Download full JSON catalog backups and review recent admin or AI edits.'})
          ]}),
          (0,L.jsx)('a',{href:'/api/admin/export',download:true,className:'rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90',children:'Export JSON Backup'})
        ]}),
        (0,L.jsxs)('div',{className:'space-y-2',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
            (0,L.jsx)('h3',{className:'text-xs font-black uppercase tracking-wider text-muted-foreground',children:'Recent Admin & AI Audit Log'}),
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
  'Admin Analytics removed -> Audit & Backup only'
);

// 10. Update CreditsPage to render YouTube Credits from /api/settings + Redirect /trades to /calculator
replaceRange(
  'function CreditsPage(){',
  'var GY=()=>{',
  `function CreditsPage(){
  let site=useGlobalSiteSettings();
  let ytUrl=site.youtube_channel_url&&String(site.youtube_channel_url).trim();
  let ytName=site.youtube_channel_name||'Ocean';
  let ytNote=site.youtube_credits||'Official AMGV YouTube Credits — Follow & subscribe for Adopt Me updates & values!';
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14',children:[
      (0,L.jsxs)('div',{className:'text-center',children:[
        (0,L.jsxs)('div',{className:'mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary',children:[(0,L.jsx)(Tg,{size:20}),'Credits & YouTube']}),
        (0,L.jsxs)('h1',{className:'text-4xl font-black tracking-tight sm:text-5xl glitch-text','data-text':'CREDITS & YOUTUBE',children:['CREDITS & ',(0,L.jsx)('span',{className:'text-primary',children:'YOUTUBE'})]}),
        (0,L.jsx)('p',{className:'mx-auto mt-4 max-w-2xl text-base text-muted-foreground',children:'Glitch Values (AMGV) is an independent, non-commercial fan community utility built for Adopt Me players.'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 rounded-3xl border border-red-500/40 bg-gradient-to-br from-red-500/10 via-card to-card p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5',children:[
        (0,L.jsxs)('div',{className:'space-y-2 text-center sm:text-left',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-center sm:justify-start gap-2',children:[
            (0,L.jsx)('span',{className:'rounded-full bg-red-500/20 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-400',children:'YouTube Credits'}),
            (0,L.jsx)(g_,{compact:true})
          ]}),
          (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:ytName}),
          (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:ytNote})
        ]}),
        ytUrl&&(0,L.jsx)('a',{href:ytUrl,target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-red-600 px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-red-500 transition-colors',children:'Visit YouTube'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 grid gap-6 md:grid-cols-2',children:[
        (0,L.jsxs)('div',{className:'rounded-3xl border border-primary/20 bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Not Affiliated with AMVGG or Elvebredd'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'AMGV compares values across amvgg.com and elvebredd.com side by side with multi-unit scaling (Baseless, Shark, Frost, Ride Pot). AMGV is not endorsed or sponsored by amvgg.com or elvebredd.com.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Roblox & Uplift Games Notice'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Adopt Me! and Roblox are registered trademarks of Uplift Games LLC and Roblox Corporation respectively.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Verified Owner - Ocean'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Built and maintained for everyday Adopt Me traders with 18-slot WFL calculating, Haetae Typhoon ambiance, and live WFL chat.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Fair Trading Pledge'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Always verify your trade slots in-game before accepting and compare both Elvebredd and AMVGG scales.'})]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'CreditsPage with YouTube Credits'
);

replaceExact(
  "(0,L.jsx)(mt,{path:'/trades',element:(0,L.jsx)(p_,{})}),",
  "(0,L.jsx)(mt,{path:'/trades',element:(0,L.jsx)(ft,{to:'/calculator',replace:true})}),",
  'Redirect /trades -> /calculator'
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('Done! Bundle size:', js.length);
