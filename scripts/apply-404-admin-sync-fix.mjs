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

// 1. FIX Qg() SO "The initialPets catalog could not be parsed right now." NEVER CRASHES SYNC
const newQg = `async function Qg(e){
  try{
    let pre=await fetch('/api/sync-catalog-json',{signal:AbortSignal.timeout(9e4)});
    if(pre.ok){
      let j=await pre.json();
      if(j.success){
        if(e==='amvgg'&&j.amvggData?.pets?.length>200)return{...j.amvggData,pricingRules:j.pricingRules||Ug};
        if(e==='elvebredd'){
          let list=j.elveData?.initialPets||j.elveData?.pets||[];
          return{...j.elveData,initialPets:list,elveStatus:j.elveStatus||(list.length>200?'live':'cached')};
        }
      }
    }
  }catch{}
  let t;
  try{t=await fetch(\`/api/sync-source/\${e}\`,{signal:AbortSignal.timeout(45e3)})}catch{}
  if(!t||!t.ok){
    if(e==='elvebredd')return{initialPets:[],elveStatus:'cached'};
    try{t=await fetch(\`https://r.jina.ai/\${Kg[e]}\`,{headers:{'X-Respond-With':'html','X-No-Cache':'true'},signal:AbortSignal.timeout(45e3)})}catch{}
  }
  if(!t||!t.ok){
    if(e==='elvebredd')return{initialPets:[],elveStatus:'cached'};
    throw Error(\`\${e} could not be read (\${t?.status||'network error'}).\`);
  }
  let n=await t.text();
  try{
    let r=Zg(n,e==='amvgg'?'pets':'initialPets');
    if(e==='amvgg')r.pricingRules=await Wg(n);
    return r;
  }catch(err){
    if(e==='elvebredd')return{initialPets:[],elveStatus:'cached'};
    throw err;
  }
}`;
replaceBetween('Qg resilient Elvebredd parser', 'async function Qg(e){', 'function $g(e){', newQg);

// 2. FIX Cq (HIDDEN ADMIN 404 GATE) — 100% DARK OBSIDIAN, ZERO WHITE SECTIONS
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
  return(0,L.jsxs)('div',{className:'amgv-404-shell',children:[
    (0,L.jsx)('header',{className:'amgv-404-bar',children:
      (0,L.jsxs)('div',{className:'amgv-404-bar-inner',children:[
        (0,L.jsx)('span',{children:meta.host}),
        (0,L.jsx)('span',{children:'HTTP/2 · 404'})
      ]})
    }),
    (0,L.jsx)('main',{className:'amgv-404-main',children:
      (0,L.jsxs)('div',{className:'amgv-404-wrap',children:[
        (0,L.jsxs)('div',{className:'amgv-404-head',children:[
          (0,L.jsx)('div',{className:'amgv-404-code',children:'404'}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h1',{className:'amgv-404-title',children:'This page could not be found.'}),
            (0,L.jsx)('p',{className:'amgv-404-sub',children:'The requested resource does not exist on this server, was moved, or is temporarily unavailable.'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'amgv-404-meta',children:[
          (0,L.jsxs)('div',{className:'amgv-404-row',children:[
            (0,L.jsx)('span',{className:'amgv-404-k',children:'Status Code'}),
            (0,L.jsx)('span',{className:'amgv-404-v',children:'404 Not Found (NOT_FOUND)'})
          ]}),
          (0,L.jsxs)('div',{className:'amgv-404-row',children:[
            (0,L.jsx)('span',{className:'amgv-404-k',children:'Requested URL'}),
            (0,L.jsx)('span',{className:'amgv-404-v',children:meta.path})
          ]}),
          (0,L.jsxs)('div',{className:'amgv-404-row',children:[
            (0,L.jsx)('span',{className:'amgv-404-k',children:'Timestamp'}),
            (0,L.jsx)('span',{className:'amgv-404-v',children:meta.ts})
          ]}),
          (0,L.jsxs)('div',{className:'amgv-404-row',children:[
            (0,L.jsx)('span',{className:'amgv-404-k',children:'Request ID'}),
            (0,L.jsx)('span',{className:'amgv-404-v',children:'req_'+meta.reqId})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'amgv-404-tips',children:[
          (0,L.jsx)('strong',{children:'What you can try:'}),
          (0,L.jsxs)('ul',{children:[
            (0,L.jsx)('li',{children:'Check the address bar for spelling or capitalization errors.'}),
            (0,L.jsx)('li',{children:'Return to the previous page or navigate back to the homepage.'}),
            (0,L.jsx)('li',{children:'If you followed a bookmark or external link, the resource may have been removed.'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'amgv-404-actions',children:[
          (0,L.jsx)('button',{type:'button',onClick:()=>{if(window.history.length>1)window.history.back();else window.location.href='/';},className:'amgv-404-btn-sec',children:'Go Back'}),
          (0,L.jsx)(jt,{to:'/',className:'amgv-404-btn-pri',children:'Return Home'})
        ]})
      ]})
    }),
    (0,L.jsx)('footer',{className:'amgv-404-foot',children:
      (0,L.jsxs)('div',{className:'amgv-404-bar-inner',children:[
        (0,L.jsx)('span',{children:'Edge Error · Code NOT_FOUND'}),
        (0,L.jsx)('span',{children:'Reference: '+meta.reqId.slice(0,10)})
      ]})
    }),
    pwOpen&&(0,L.jsx)('div',{className:'amgv-404-modal-bg',onClick:()=>{setPwOpen(false);n('');i('');},children:
      (0,L.jsxs)('div',{className:'amgv-404-modal',onClick:ev=>ev.stopPropagation(),children:[
        (0,L.jsx)('h2',{style:{textAlign:'center',fontSize:'18px',fontWeight:700,color:'#f1f5f9',margin:0},children:'Enter Password'}),
        (0,L.jsx)('p',{style:{textAlign:'center',fontSize:'12px',color:'#94a3b8',margin:'6px 0 0'},children:'Restricted access.'}),
        (0,L.jsxs)('form',{onSubmit:ev=>{ev.preventDefault();if(t===bq){e(true);}else{i('Incorrect password.');}},style:{marginTop:'18px',display:'flex',flexDirection:'column',gap:'12px'},children:[
          (0,L.jsx)('input',{type:'password',autoFocus:true,value:t,onChange:ev=>{n(ev.target.value);i('');},placeholder:'Password',className:'amgv-404-input'}),
          r&&(0,L.jsx)('p',{style:{fontSize:'12px',fontWeight:600,color:'#f87171',margin:0},children:r}),
          (0,L.jsxs)('div',{style:{display:'flex',gap:'10px'},children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>{setPwOpen(false);n('');i('');},className:'amgv-404-btn-sec',style:{flex:1},children:'Cancel'}),
            (0,L.jsx)('button',{type:'submit',className:'amgv-404-btn-pri',style:{flex:1},children:'Unlock'})
          ]})
        ]})
      ]})
    })
  ]});
}
`;
replaceBetween('Cq dark obsidian 404 page', 'function Cq({onUnlock:e}){', 'function wq(){', newCq);

// 3. FIX NORMAL SPA FALLBACK 404 (REMOVE ALL bg-slate-50 / bg-slate-100 / text-slate-800 WHITE SECTIONS)
replaceExact(
  'SPA 404 dark shell',
  'className:`min-h-screen flex items-center justify-center p-6 bg-slate-50`',
  'className:`amgv-404-shell amgv-404-main`'
);
replaceExact(
  'SPA 404 dark code',
  'className:`text-7xl font-light text-slate-300`',
  'className:`amgv-404-code`'
);
replaceExact(
  'SPA 404 dark divider',
  'className:`h-0.5 w-16 bg-slate-200 mx-auto`',
  'style:{height:`2px`,width:`64px`,background:`#1e293b`,margin:`0 auto`}'
);
replaceExact(
  'SPA 404 dark heading',
  'className:`text-2xl font-medium text-slate-800`',
  'className:`amgv-404-title`'
);
replaceExact(
  'SPA 404 dark body',
  'className:`text-slate-600 leading-relaxed`',
  'className:`amgv-404-sub`'
);
replaceExact(
  'SPA 404 dark path span',
  'className:`font-medium text-slate-700`',
  'style:{color:`#e2e8f0`,fontFamily:`ui-monospace,monospace`}'
);
replaceExact(
  'SPA 404 dark admin note box',
  'className:`mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200`',
  'className:`amgv-404-meta`,style:{marginTop:`24px`}'
);
replaceExact(
  'SPA 404 dark admin note title',
  'className:`text-sm font-medium text-slate-700`',
  'style:{fontSize:`13px`,fontWeight:700,color:`#f1f5f9`}'
);
replaceExact(
  'SPA 404 dark admin note text',
  'className:`text-sm text-slate-600 leading-relaxed`',
  'style:{fontSize:`13px`,color:`#94a3b8`,lineHeight:1.5}'
);

// 4. FIX ADMIN PANEL OVERFLOW (USE .amgv-admin-layout / .amgv-admin-nav) + ADD DIAGNOSTICS, THEME SWITCHER, QUICK BROADCAST, TOP PETS & EXPORTS
replaceExact(
  'Add admin-diagnostics query in Tq',
  "let{data:autoSyncStatus,refetch:refetchAutoSync}=rc({queryKey:['admin-auto-sync-status'],queryFn:()=>fetch('/api/admin/auto-sync-status').then(r=>r.json()).catch(()=>null),refetchInterval:30000});",
  "let{data:autoSyncStatus,refetch:refetchAutoSync}=rc({queryKey:['admin-auto-sync-status'],queryFn:()=>fetch('/api/admin/auto-sync-status').then(r=>r.json()).catch(()=>null),refetchInterval:30000});\n  let{data:diag,refetch:refetchDiag}=rc({queryKey:['admin-diagnostics'],queryFn:()=>fetch('/api/admin/diagnostics').then(r=>r.json()).catch(()=>null),refetchInterval:30000});"
);

replaceExact(
  'Admin sidebar grid layout (fixes off-page overflow)',
  "className:'mt-6 grid gap-6 lg:grid-cols-[240px_1fr] items-start'",
  "className:'amgv-admin-layout'"
);
replaceExact(
  'Admin sidebar wrapper',
  "className:'lg:sticky lg:top-20 rounded-3xl border border-border bg-card p-3 shadow-lg'",
  "className:'amgv-admin-sidebar rounded-3xl border border-border bg-card p-3 shadow-lg'"
);
replaceExact(
  'Admin sidebar nav wrapping',
  "className:'flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0'",
  "className:'amgv-admin-nav'"
);
replaceExact(
  'Admin sidebar nav buttons',
  "className:`shrink-0 lg:w-full rounded-2xl px-3.5 py-2.5 text-left transition-all ${adminTab===k?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:bg-secondary hover:text-foreground'}`",
  "className:`amgv-admin-nav-btn ${adminTab===k?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:bg-secondary hover:text-foreground'}`"
);
replaceExact(
  'Admin main column overflow guard',
  "      (0,L.jsxs)('div',{className:'min-w-0',children:[\n        adminTab==='overview'&&",
  "      (0,L.jsxs)('div',{className:'amgv-admin-main',children:[\n        adminTab==='overview'&&"
);

// Add extra rich sections inside Overview right before Recent Activity closes
const overviewExtra = `          (0,L.jsxs)('div',{className:'grid gap-5 xl:grid-cols-2',children:[
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[
              (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Quick Broadcast'}),
              (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row gap-2',children:[
                (0,L.jsx)('input',{value:siteForm.announcement||'',onChange:ev=>setSiteForm({...siteForm,announcement:ev.target.value}),placeholder:'Live banner announcement...',className:'flex-1 rounded-xl border border-border bg-secondary px-3.5 py-2.5 text-xs outline-none focus:border-primary'}),
                (0,L.jsx)('button',{type:'button',onClick:()=>saveSiteSettings({announcement_enabled:true}),className:'rounded-xl bg-primary px-4 py-2.5 text-xs font-black text-primary-foreground hover:opacity-90',children:'Publish'})
              ]}),
              (0,L.jsxs)('div',{className:'flex flex-wrap gap-1.5 pt-1',children:[
                ['Haetae Typhoon','Rainbow Prism','Midnight Gold','Sakura Neon','Violet Abyss','Cyber Emerald'].map(tn=>(0,L.jsx)('button',{
                  type:'button',
                  onClick:()=>saveSiteSettings({default_theme:tn}),
                  className:'rounded-lg border px-2.5 py-1 text-[10px] font-bold transition-colors '+(siteForm.default_theme===tn?'border-primary bg-primary/20 text-primary':'border-border bg-secondary text-muted-foreground hover:text-foreground'),
                  children:tn
                },tn))
              ]}),
              (0,L.jsxs)('div',{className:'flex flex-wrap gap-2 pt-2 text-[11px]',children:[
                (0,L.jsx)('a',{href:'/api/admin/export-pets',download:'glitchvalues-pets-backup.json',className:'rounded-lg border border-border bg-secondary px-3 py-1.5 font-bold hover:border-primary/50',children:'Export Pets JSON'}),
                (0,L.jsx)(jt,{to:'/updates',className:'rounded-lg border border-border bg-secondary px-3 py-1.5 font-bold hover:border-primary/50',children:'Value Updates'}),
                (0,L.jsx)('button',{type:'button',onClick:()=>{refetchDiag();refetchAutoSync();refreshSiteFromServer();notify('Dashboard refreshed!');},className:'rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 font-bold text-primary',children:'Refresh Stats'})
              ]})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[
              (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
                (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Catalog Health & Top Pets'}),
                (0,L.jsxs)('span',{className:'text-[10px] font-mono text-muted-foreground',children:['AMVGG ',diag?.amvgg_valued??'—',' · Elve ',diag?.elvebredd_valued??'—']})
              ]}),
              (0,L.jsxs)('div',{className:'grid grid-cols-3 gap-2 text-center text-[11px]',children:[
                (0,L.jsxs)('div',{className:'rounded-xl bg-secondary/60 p-2',children:[(0,L.jsx)('p',{className:'font-black text-foreground',children:diag?.exotics_count??'—'}),(0,L.jsx)('p',{className:'text-[10px] text-muted-foreground',children:'Exotics'})]}),
                (0,L.jsxs)('div',{className:'rounded-xl bg-secondary/60 p-2',children:[(0,L.jsx)('p',{className:'font-black text-foreground',children:diag?.value_history_count??'—'}),(0,L.jsx)('p',{className:'text-[10px] text-muted-foreground',children:'Price Logs'})]}),
                (0,L.jsxs)('div',{className:'rounded-xl bg-secondary/60 p-2',children:[(0,L.jsx)('p',{className:'font-black text-foreground',children:diag?.sync_runs_count??'—'}),(0,L.jsx)('p',{className:'text-[10px] text-muted-foreground',children:'Sync Runs'})]})
              ]}),
              (diag?.top_pets?.length>0)&&(0,L.jsx)('div',{className:'grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1',children:diag.top_pets.map(tp=>(0,L.jsxs)('div',{className:'flex items-center gap-2 rounded-xl border border-border/70 bg-secondary/40 p-2 min-w-0',children:[
                tp.image_url&&(0,L.jsx)('img',{src:tp.image_url,alt:tp.name,className:'h-7 w-7 rounded-md object-contain shrink-0'}),
                (0,L.jsxs)('div',{className:'min-w-0',children:[
                  (0,L.jsx)('p',{className:'text-[11px] font-bold truncate',children:tp.name}),
                  (0,L.jsxs)('p',{className:'text-[10px] text-primary font-mono',children:[tp.elvebredd_value??tp.amvgg_value??'—']})
                ]})
              ]},tp.id))})
            ]})
          ]}),
`;

replaceExact(
  'Insert Quick Broadcast, Theme Switcher, Export & Diagnostics inside Overview',
  "          (0,L.jsxs)('div',{className:'grid gap-5 xl:grid-cols-2',children:[\n            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[\n              (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[\n                (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Live Credits Preview'}),",
  overviewExtra + "          (0,L.jsxs)('div',{className:'grid gap-5 xl:grid-cols-2',children:[\n            (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-3',children:[\n              (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[\n                (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'Live Credits Preview'}),"
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('ALL 404, ADMIN OVERFLOW, DIAGNOSTICS & SYNC PATCHES APPLIED!');
