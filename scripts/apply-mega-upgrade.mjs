import fs from 'fs';

const FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(FILE, 'utf8');

function replaceRange(startMarker, endMarker, replacement, label) {
  const start = js.indexOf(startMarker);
  if (start === -1) throw new Error(`[${label}] Start marker not found: ${startMarker.slice(0, 80)}`);
  const end = js.indexOf(endMarker, start + startMarker.length);
  if (end === -1) throw new Error(`[${label}] End marker not found: ${endMarker.slice(0, 80)}`);
  js = js.slice(0, start) + replacement + js.slice(end);
  console.log(`✓ Patched ${label} (replaced ${end - start} -> ${replacement.length} chars)`);
}

function replaceExact(target, replacement, label) {
  const idx = js.indexOf(target);
  if (idx === -1) throw new Error(`[${label}] Target not found: ${target.slice(0, 80)}`);
  js = js.slice(0, idx) + replacement + js.slice(idx + target.length);
  console.log(`✓ Replaced ${label}`);
}

// =========================================================================
// 1. UNIT SCALE STORE, FORMATTER & UPLOAD HELPER (replaces tg + ng)
// =========================================================================
replaceRange(
  'var tg=e=>',
  'var rg={',
  `var amgvDivisorsCache={elveFrost:315,amvggFrost:1.74,amvggRidePot:0.007,loaded:false};
var amgvUnitState={
  elve:localStorage.getItem('amgv_elve_unit')||'shark',
  amvgg:localStorage.getItem('amgv_amvgg_unit')||'baseless'
};
var amgvUnitListeners=new Set();
function setAmgvUnit(src,val){
  amgvUnitState={...amgvUnitState,[src]:val};
  try{localStorage.setItem(src==='elve'?'amgv_elve_unit':'amgv_amvgg_unit',val);}catch{}
  amgvUnitListeners.forEach(fn=>fn({...amgvUnitState}));
}
function loadAmgvDivisors(){
  if(amgvDivisorsCache.loaded)return;
  amgvDivisorsCache.loaded=true;
  Promise.all([
    fetch('/api/apps/6ad38c14b92beddf7aa3fec8/entities/Pet?q='+encodeURIComponent(JSON.stringify({name:'Frost Dragon'}))+'&limit=5').then(r=>r.json()).catch(()=>null),
    fetch('/api/apps/6ad38c14b92beddf7aa3fec8/entities/Pet?q='+encodeURIComponent(JSON.stringify({name:'Ride-A-Pet Potion'}))+'&limit=5').then(r=>r.json()).catch(()=>null)
  ]).then(([fRes,rRes])=>{
    let f=(fRes?.items||[]).find(x=>x.name==='Frost Dragon');
    let rp=(rRes?.items||[]).find(x=>x.name==='Ride-A-Pet Potion'||x.name==='Ride Potion');
    if(f?.elvebredd_value>0)amgvDivisorsCache.elveFrost=f.elvebredd_value;
    if(f?.amvgg_value>0)amgvDivisorsCache.amvggFrost=f.amvgg_value;
    if(rp?.amvgg_value>0)amgvDivisorsCache.amvggRidePot=rp.amvgg_value;
    amgvUnitListeners.forEach(fn=>fn({...amgvUnitState}));
  }).catch(()=>{});
}
function useAmgvUnits(){
  let[u,setU]=(0,_.useState)(()=>({...amgvUnitState}));
  (0,_.useEffect)(()=>{
    loadAmgvDivisors();
    let fn=next=>setU(next);
    amgvUnitListeners.add(fn);
    return()=>amgvUnitListeners.delete(fn);
  },[]);
  return u;
}
function scaleAmgvNumber(val,src,units){
  if(typeof val!=='number'||!Number.isFinite(val))return null;
  let u=units||(amgvUnitState);
  if(src==='elve'){
    if(u.elve==='frost')return val/(amgvDivisorsCache.elveFrost||315);
    return val;
  }
  if(src==='amvgg'){
    if(u.amvgg==='frost')return val/(amgvDivisorsCache.amvggFrost||1.74);
    if(u.amvgg==='ridepot')return val/(amgvDivisorsCache.amvggRidePot||0.007);
    return val;
  }
  return val;
}
function formatScaledVal(val,src,units){
  let v=scaleAmgvNumber(val,src,units);
  if(v===null)return 'Unavailable';
  let u=units||amgvUnitState;
  let suffix=src==='elve'?(u.elve==='frost'?' F':''):(u.amvgg==='frost'?' F':u.amvgg==='ridepot'?' RP':'');
  let numStr=Number(v.toFixed(v>=10?2:v>=1?3:4)).toLocaleString('en-US',{maximumFractionDigits:4});
  return numStr+suffix;
}
function AmgvUnitBar({compact=false}){
  let units=useAmgvUnits();
  return(0,L.jsxs)('div',{className:\`flex flex-wrap items-center justify-center gap-2 \${compact?'text-[10px]':'text-xs'}\`,children:[
    (0,L.jsxs)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-card/80 px-2 py-1',children:[
      (0,L.jsx)('span',{className:'font-black uppercase tracking-wider text-primary mr-1',children:'Elve:'}),
      [['shark','Shark'],['frost','Frost']].map(([k,lbl])=>(0,L.jsx)('button',{
        type:'button',
        onClick:()=>setAmgvUnit('elve',k),
        className:\`rounded-full px-2.5 py-0.5 font-bold transition-colors \${units.elve===k?'bg-primary text-primary-foreground':'text-muted-foreground hover:text-foreground'}\`,
        children:lbl
      },k))
    ]}),
    (0,L.jsxs)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-card/80 px-2 py-1',children:[
      (0,L.jsx)('span',{className:'font-black uppercase tracking-wider text-pink-300 mr-1',children:'AMVGG:'}),
      [['baseless','Baseless'],['frost','Frost'],['ridepot','Ride Pot']].map(([k,lbl])=>(0,L.jsx)('button',{
        type:'button',
        onClick:()=>setAmgvUnit('amvgg',k),
        className:\`rounded-full px-2.5 py-0.5 font-bold transition-colors \${units.amvgg===k?'bg-pink-500 text-white':'text-muted-foreground hover:text-foreground'}\`,
        children:lbl
      },k))
    ]})
  ]});
}
async function amgvUploadFile(file){
  let dataUrl=await new Promise((res,rej)=>{
    let r=new FileReader();
    r.onload=()=>res(r.result);
    r.onerror=()=>rej(new Error('Failed to read image'));
    r.readAsDataURL(file);
  });
  let resp=await fetch('/api/admin/upload',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({dataUrl,filename:file.name||'upload.png'})
  });
  let d=await resp.json();
  if(!resp.ok||!d.file_url)throw new Error(d.error||'Upload failed');
  return{file_url:d.file_url};
}
var tg=e=>typeof e=='number'&&Number.isFinite(e)?Number(e.toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4}):'Unavailable';
function ng(e,t){let n=t.mega?'mega':t.neon?'neon':'normal',r=t.fly&&t.ride?'fr':t.fly?'f':t.ride?'r':'none',i=t=>{if(!e[\`\${t}_verified\`])return null;if(e.category!=='pets')return e[\`\${t}_value\`]??null;let i=e[\`\${t}_variants\`]?.[\`\${n}_\${r}\`];return typeof i=='number'?i:n==='normal'&&r==='fr'?e[\`\${t}_value\`]??null:null};return{elve:i('elvebredd'),amvgg:i('amvgg')}}`,
  'UnitScaleStore + tg + ng'
);

// =========================================================================
// 2. LOGO (PFP), TOPBAR HEADER (Og) & FOOTER (kg) + HOME CARDS (jg)
// =========================================================================
replaceRange(
  'var wg=',
  'var Ag=',
  `var wg='/pfp.png';
function Tg({size:e=36,className:t=''}){
  return(0,L.jsx)('div',{className:\`flex-none overflow-hidden rounded-xl \${t}\`,style:{height:e,width:e},children:(0,L.jsx)('img',{src:wg,alt:'Glitch Values (AMGV) Haetae PFP',className:'h-full w-full object-contain drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]'})});
}
var Eg=[
  {label:'Home',path:'/',icon:mi},
  {label:'Calculator',path:'/calculator',icon:oi},
  {label:'Values',path:'/values',icon:yi},
  {label:'Trades',path:'/trades',icon:oi},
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
function kg(){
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
          (0,L.jsx)('p',{className:'mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground',children:'Adopt Me value list and 18-slot WFL calculator. Compare trades on Elvebredd and AMVGG side by side with live pricing scales.'})
        ]}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h4',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Navigation'}),
          (0,L.jsxs)('ul',{className:'mt-3 space-y-2 text-xs font-medium',children:[
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/',className:'text-foreground/80 hover:text-primary',children:'Home'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/calculator',className:'text-foreground/80 hover:text-primary',children:'WFL Calculator'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values',className:'text-foreground/80 hover:text-primary',children:'Value List'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/trades',className:'text-foreground/80 hover:text-primary',children:'Trades & Mailbox'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/settings',className:'text-foreground/80 hover:text-primary',children:'Settings & Effects'})})
          ]})
        ]}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h4',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Categories'}),
          (0,L.jsxs)('ul',{className:'mt-3 space-y-2 text-xs font-medium',children:[
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=pets',className:'text-foreground/80 hover:text-primary',children:'Pets'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=signs',className:'text-foreground/80 hover:text-primary',children:'Trading Signs / Adds'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=vehicles',className:'text-foreground/80 hover:text-primary',children:'Vehicles'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values?category=petwear',className:'text-foreground/80 hover:text-primary',children:'Pet Wear'})})
          ]})
        ]})
      ]})
    })
  });
}
`,
  'wg + Tg + Eg + Og + kg'
);

// Update Home Page jg cards (remove Community card, keep Credits & Disclaimer on Home page)
replaceRange(
  'jg=[',
  'function Mg(){',
  `jg=[
  {title:'WFL Calculator',desc:'9+9 scrollable Adopt Me trade grid with independent AMVGG & Elvebredd scales (Shark, Baseless, Frost, Ride Pot).',icon:oi,to:'/calculator'},
  {title:'Value Catalog',desc:'Exact AMVGG & Elvebredd verified values, live demand badges, and full potion formula variants.',icon:yi,to:'/values'},
  {title:'Trade Mailbox',desc:'List your trades with clickable Neon/Mega/Fly/Ride badges and accept, decline, or counter offers.',icon:oi,to:'/trades'},
  {title:'WFL Chat Sidebar',desc:'Live trading sidebar across the entire site with screenshot sharing and instant WFL checks.',icon:Ei,to:'/chat'},
  {title:'Suggestions',desc:'Submit value adjustments, new pet requests, or feature ideas for staff review.',icon:Pi,to:'/suggestions'},
  {title:'Staff Application',desc:'Apply to join our moderation, trading, and value verification staff team.',icon:qi,to:'/apply'},
  {title:'Credits & Disclaimer',desc:'Community notice, non-affiliation disclosures, and platform credits.',icon:ii,to:'/credits'},
  {title:'Settings, Themes & Music',desc:'Haetae Typhoon effects, custom themes, auto-play lo-fi music, and sound toggles.',icon:zi,to:'/settings'}
];`,
  'jg Home Cards (no Community, keeps Credits on Home)'
);

// =========================================================================
// 3. UNIT SCALES IN VALUE MODAL (Lg), VALUE CARD (Vg), VALUES PAGE (Hg) & PET DETAIL (f_)
// =========================================================================
replaceRange(
  'function Lg({pet:e,mode:t=`values`',
  'var Rg=[',
  `function Lg({pet:e,mode:t='values',sideLabel:n='',onConfirm:r,onClose:i}){
  let[a,o]=(0,_.useState)({fly:true,ride:true,neon:false,mega:false}),s=ng(e,a),c=!a.fly&&!a.ride&&!a.neon&&!a.mega;
  let units=useAmgvUnits();
  return(0,L.jsxs)('div',{className:'fixed inset-0 z-50 flex items-center justify-center p-4',children:[
    (0,L.jsx)('div',{className:'absolute inset-0 bg-background/80 backdrop-blur-sm',onClick:i}),
    (0,L.jsxs)('div',{className:'relative w-full max-w-md rounded-3xl border border-border bg-popover p-6 shadow-2xl',children:[
      (0,L.jsx)('button',{onClick:i,className:'absolute right-4 top-4 rounded-full bg-secondary p-2 text-muted-foreground hover:text-foreground',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
      (0,L.jsxs)('div',{className:'flex items-start gap-4',children:[
        (0,L.jsx)('div',{className:'h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-secondary',children:(0,L.jsx)(xg,{item:e,className:'h-full w-full object-contain'})}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h3',{className:'text-lg font-black',children:e.name}),
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:e.category==='pets'?'Choose Fly, Ride, Neon or Mega and pick your scale unit.':'Item values from Elvebredd and AMVGG.'})
        ]})
      ]}),
      (0,L.jsx)('div',{className:'mt-4',children:(0,L.jsx)(AmgvUnitBar,{compact:true})}),
      e.category==='pets'&&(0,L.jsxs)('div',{className:'mt-4 flex flex-wrap gap-2',children:[
        Ig.map(item=>(0,L.jsxs)('button',{onClick:()=>o(prev=>({...prev,[item.key]:!prev[item.key],...(item.key==='mega'?{neon:false}:item.key==='neon'?{mega:false}:{})})),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${a[item.key]?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[(0,L.jsx)(Pg,{type:item.type,className:'h-7 w-7 text-xs'}),(0,L.jsx)('span',{className:'text-xs font-bold',children:item.label})]},item.key)),
        (0,L.jsxs)('button',{onClick:()=>o({fly:false,ride:false,neon:false,mega:false}),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${c?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[(0,L.jsx)(Pg,{type:'none',className:'h-7 w-7 text-xs'}),(0,L.jsx)('span',{className:'text-xs font-bold',children:'No pot'})]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-4 grid grid-cols-2 gap-3',children:[
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-4 text-center',children:[(0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-primary',children:['Elve (',units.elve,')']}),(0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-primary',children:formatScaledVal(s.elve,'elve',units)})]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-4 text-center',children:[(0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-pink-300',children:['AMVGG (',units.amvgg==='ridepot'?'Ride Pot':units.amvgg,')']}),(0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-pink-300',children:formatScaledVal(s.amvgg,'amvgg',units)})]})
      ]}),
      t==='calculator'?(0,L.jsxs)('button',{onClick:()=>r(a),className:'mt-5 w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:['Add to ',n]}):(0,L.jsxs)('div',{className:'mt-5 flex gap-3',children:[(0,L.jsx)(jt,{to:\`/pet/\${encodeURIComponent(e.name)}\`,className:'flex-1 rounded-full bg-primary py-3 text-center text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Full details'}),(0,L.jsx)('button',{onClick:i,className:'flex-1 rounded-full border border-border bg-card py-3 text-sm font-bold text-muted-foreground hover:text-foreground',children:'Close'})]})
    ]})
  ]});
}`,
  'Lg Modal with unit scales'
);

replaceRange(
  'function Vg({pet:e,onOpen:t})',
  'var Ug={',
  `function Vg({pet:e,onOpen:t,units:u}){
  let units=u||amgvUnitState;
  return(0,L.jsxs)('button',{onClick:()=>t(e),className:'group flex flex-col rounded-3xl border border-border bg-card p-3 text-center transition-all hover:border-primary hover:shadow-[0_0_24px_rgba(59,178,214,0.12)]',children:[
    (0,L.jsx)('div',{className:'aspect-square w-full overflow-hidden rounded-2xl bg-secondary',children:(0,L.jsx)(xg,{item:e,className:'glitch-img h-full w-full object-contain transition-transform group-hover:scale-110'})}),
    (0,L.jsx)('h3',{className:'mt-2 truncate px-1 text-sm font-semibold',children:e.name}),
    (0,L.jsxs)('div',{className:'mt-0.5 flex flex-wrap items-center justify-center gap-2 text-xs',children:[
      (0,L.jsxs)('span',{className:'text-muted-foreground',children:['Elve ',(0,L.jsx)('b',{className:'text-primary',children:formatScaledVal(e.elvebredd_verified?e.elvebredd_value:null,'elve',units)})]}),
      (0,L.jsxs)('span',{className:'text-muted-foreground',children:['Amvgg ',(0,L.jsx)('b',{className:'text-pink-300',children:formatScaledVal(e.amvgg_verified?e.amvgg_value:null,'amvgg',units)})]})
    ]}),
    (0,L.jsx)('div',{className:'mt-1.5 flex items-center justify-center',children:(0,L.jsx)(Bg,{demand:e.demand})}),
    (0,L.jsx)('p',{className:'mt-1.5 text-[10px] text-muted-foreground',children:e.updated_note})
  ]});
}
function Hg(){
  let[e,t]=Ft(),n=e.get('category')||'all',r=e.get('rarity')||'all',[i,a]=(0,_.useState)(''),[o,s]=(0,_.useState)(null),
  c=(n,r)=>{let i=new URLSearchParams(e);r==='all'?i.delete(n):i.set(n,r),t(i)},
  l=n==='exotic',
  units=useAmgvUnits(),
  u=(0,_.useMemo)(()=>{let q={catalog_status:'active',source_catalog:'amvgg'};return l?q.is_exotic=true:(q.is_exotic={$ne:true},n!=='all'&&(q.category=n),r!=='all'&&(q.rarity=r)),i.trim()&&(q.name={$regex:i.trim(),$options:'i'}),q},[l,n,r,i]),
  {data:d,isLoading:f,fetchNextPage:p,hasNextPage:m,isFetchingNextPage:h}=ic({queryKey:['pets',u],queryFn:({pageParam:e})=>Y.entities.Pet.filter(u,{sort:'-value',limit:60,cursor:e}),initialPageParam:void 0,getNextPageParam:e=>e.has_more?e.next_cursor:void 0}),
  g=(d?.pages||[]).flatMap(e=>e.items||[]),
  {data:v}=rc({queryKey:['pet-count',u],queryFn:()=>Y.entities.Pet.count(u)});
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('section',{className:'relative overflow-hidden border-b border-border',children:[
      (0,L.jsx)('div',{className:'absolute inset-0 dot-grid opacity-40'}),
      (0,L.jsxs)('div',{className:'relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h1',{className:'glitch-hover text-4xl font-bold tracking-tight text-foreground/70 sm:text-5xl',children:n==='all'?'Adopt Me Values':(Rg.find(x=>x.slug===n)?.name||n)+(n==='exotic'?' Pets':'')}),
          (0,L.jsx)('p',{className:'mt-2 text-muted-foreground',children:f?'Loading...':\`\${v??g.length} items — switch between Elve (Shark/Frost) & AMVGG (Baseless/Frost/Ride Pot)\`})
        ]}),
        (0,L.jsx)(AmgvUnitBar,{})
      ]})
    ]}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'relative',children:[
        (0,L.jsx)(Li,{className:'absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground'}),
        (0,L.jsx)('input',{value:i,onChange:e=>a(e.target.value),placeholder:'Search items...',className:'w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm outline-none transition-colors focus:border-primary'})
      ]}),
      (0,L.jsx)('div',{className:'mt-5 flex flex-wrap gap-2',children:Rg.map(item=>(0,L.jsx)('button',{onClick:()=>c('category',item.slug),className:\`rounded-full px-4 py-2 text-sm font-semibold transition-colors \${n===item.slug?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      !l&&(0,L.jsx)('div',{className:'mt-2 flex flex-wrap gap-2',children:zg.map(item=>(0,L.jsx)('button',{onClick:()=>c('rarity',item.slug),className:\`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors \${r===item.slug?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      f?(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:Array.from({length:12}).map((_,idx)=>(0,L.jsx)('div',{className:'h-52 animate-pulse rounded-3xl border border-border bg-card'},idx))}):g.length===0?(0,L.jsx)('div',{className:'mt-16 text-center text-muted-foreground',children:'No items found. Try a different search or category.'}):(0,L.jsx)('div',{className:'mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6',children:g.map(item=>(0,L.jsx)(Vg,{pet:item,onOpen:s,units},item.id))}),
      m&&(0,L.jsx)('div',{className:'mt-8 text-center',children:(0,L.jsx)('button',{onClick:()=>p(),disabled:h,className:'rounded-full border border-border bg-card px-8 py-3 text-sm font-bold text-primary transition-colors hover:border-primary disabled:opacity-50',children:h?'Loading...':'Load more'})})
    ]}),
    o&&(0,L.jsx)(Lg,{pet:o,mode:'values',onClose:()=>s(null)}),
    (0,L.jsx)(kg,{})
  ]});
}`,
  'Vg + Hg with unit scales'
);

// =========================================================================
// 4. RESILIENT CLIENT SYNC ADAPTER (Wg, Zg, Qg, n_) - NEVER THROWS BUNDLE ERROR!
// =========================================================================
replaceRange(
  'async function Wg(e){',
  'function r_({result:e,onSelect:t})',
  `async function Wg(e){
  try{
    let scripts=[...e.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
    let cand=scripts.filter(s=>s.includes('calculator')||/\\/_next\\/static\\/chunks\\/\\d+-/.test(s)).slice(0,8);
    for(let s of cand){
      try{
        let res=await fetch(\`/api/sync-source/amvgg\`,{signal:AbortSignal.timeout(8000)});
        if(res.ok){
          let txt=await res.text();
          let m=txt.match(/\\{11:\\{NP:[^}]+\\}[\\s\\S]{50,3500}333:\\{NP:[^}]+\\}\\}/);
          if(m){let parsed=Function('"use strict";return ('+m[0]+')')();if(parsed&&parsed[11])return parsed;}
        }
      }catch{}
    }
  }catch{}
  return Ug;
}
function Gg(e,t){let n={},r=[['regularValue','npRegularValue','rValue','fValue'],['neonValue','npNeonValue','nrValue','nfValue'],['megaValue','npMegaValue','mrValue','mfValue']],i=['normal','neon','mega'];if(r.forEach((t,r)=>t.forEach((t,a)=>{e[t]!==void 0&&e[t]!==null&&String(e[t]).trim()!==''&&Number.isFinite(Number(e[t]))&&(n[\`\${i[r]}_\${['fr','none','r','f'][a]}\`]=Number(e[t]))})),Number(e.category)===13)return n;let a=t?.[e.category];if(!a)return n;let o=[['NP','R','F'],['NNP','NR','NF'],['MNP','MR','MF']];return i.forEach((t,r)=>{let i=e[['regularValue','neonValue','megaValue'][r]];if(i==null||!Number.isFinite(Number(i)))return;let s=Number(i);o[r].forEach((i,o)=>{let c=a[i];if(c===void 0)return;e.category===11&&r===0&&s>.08&&(c=o===0?.95:.975);let l=e.category===11&&o>0&&(r===1&&s>.2||r===2&&s>.9),u=s*c,d=10**Math.min(r===0&&s>=.0175?3:5,u!==0&&Math.abs(u)<.001?5:4);n[\`\${t}_\${['none','r','f'][o]}\`]=l?s:Math.round((u+2**-52)*d)/d})}),n}
var Kg={amvgg:'https://amvgg.com/calculator',elvebredd:'https://elvebredd.com/adopt-me-calculator'},qg=['signs','pets','eggs','petwear','strollers','food','vehicles','toys','gifts','stickers','houses'],Jg=e=>String(e||'').normalize('NFKD').replace(/[^a-zA-Z0-9]/g,'').toLowerCase(),Yg=e=>e!=null&&String(e).trim()!==''&&Number.isFinite(Number(e))&&Number(e)>=0?Number(e):null,Xg=e=>\`https://amvgg.com/items/\${encodeURIComponent(String(e).replace(/[^a-zA-Z0-9 _\\-().,&]/g,''))}.webp\`;
function Zg(e,t){
  let n=[...e.matchAll(/self\\.__next_f\\.push\\((\\[.*?\\])\\)<\\/script>/gs)].map(m=>{try{let p=JSON.parse(m[1]);return p[0]===1&&typeof p[1]=='string'?p[1]:''}catch{return''}}).join('\\n');
  let keys=t==='pets'?['pets']:['initialPets','pets'];
  let r=obj=>{
    if(!obj||typeof obj!='object')return null;
    for(let k of keys){if(Array.isArray(obj[k])&&obj[k].length>50)return obj;}
    for(let v of Object.values(obj)){let f=r(v);if(f)return f;}
    return null;
  };
  for(let line of n.split('\\n')){
    if(!keys.some(k=>line.includes(\`"\${k}":[\`)||line.includes('"catalog":{')))continue;
    try{
      let parsed=JSON.parse(line.slice(line.indexOf(':')+1));
      let found=r(parsed);
      if(found){
        if(t!=='pets'&&Array.isArray(found.pets)&&!Array.isArray(found.initialPets))found.initialPets=found.pets;
        return found;
      }
    }catch{}
  }
  throw Error(\`The \${t} catalog could not be parsed right now.\`);
}
async function Qg(e){
  try{
    let pre=await fetch('/api/sync-catalog-json',{signal:AbortSignal.timeout(9e4)});
    if(pre.ok){
      let j=await pre.json();
      if(j.success){
        if(e==='amvgg'&&j.amvggData?.pets?.length>200)return{...j.amvggData,pricingRules:j.pricingRules||Ug};
        if(e==='elvebredd'&&(j.elveData?.initialPets?.length>200||j.elveData?.pets?.length>200))return{...j.elveData,initialPets:j.elveData.initialPets||j.elveData.pets};
      }
    }
  }catch{}
  let t;
  try{t=await fetch(\`/api/sync-source/\${e}\`,{signal:AbortSignal.timeout(9e4)})}catch{}
  if(!t||!t.ok){t=await fetch(\`https://r.jina.ai/\${Kg[e]}\`,{headers:{'X-Respond-With':'html','X-No-Cache':'true'},signal:AbortSignal.timeout(9e4)})}
  if(!t.ok)throw Error(\`\${e} could not be read (\${t.status}).\`);
  let n=await t.text(),r=Zg(n,e==='amvgg'?'pets':'initialPets');
  if(e==='amvgg')r.pricingRules=await Wg(n);
  return r;
}
function $g(e){let t=new Map;for(let n of e){if(n.status&&n.status!=='Ready')continue;let e=n.type==='pet wear'?'petwear':(n.type||'pets');for(let r of[\`\${e}:\${Jg(n.name)}\`,\`*:\${Jg(n.name)}\`])t.set(r,[...t.get(r)||[],n])}return t}
function e_(e,t,n){let r=e.get(\`\${t}:\${Jg(n)}\`)||e.get(\`*:\${Jg(n)}\`)||[];return r[0]||null}
function t_(e,t){if(!e)return{};let n={},r=t==='amvgg'?['regular','neon','mega']:['rvalue','nvalue','mvalue'],i=[['regularValue','npRegularValue','rValue','fValue'],['neonValue','npNeonValue','nrValue','nfValue'],['megaValue','npMegaValue','mrValue','mfValue']];return r.forEach((r,a)=>['fr','none','r','f'].forEach((o,s)=>{let c=Yg(e[t==='amvgg'?i[a][s]:\`\${r} - \${['fly&ride','nopotion','ride','fly'][s]}\`]);c!==null&&(n[\`\${['normal','neon','mega'][a]}_\${o}\`]=c)})),n}
function n_(e,t,n){let r=$g(t.initialPets||t.pets||[]),i={pets:'pets',eggs:'eggs',toys:'toys',foods:'food',vehicles:'vehicles',gifts:'gifts',strollers:'strollers',petWear:'petwear',stickers:'stickers',houses:'houses'},a={common:'Common',uncommon:'Uncommon',rare:'Rare','ultra rare':'Ultra-Rare','ultra-rare':'Ultra-Rare',legendary:'Legendary'};return Object.entries(i).flatMap(([tKey,catVal])=>{if(!Array.isArray(e[tKey]))return[];return e[tKey].map(t=>{let o=e_(r,catVal,t.name),s=Yg(t.regularValue??t.value),c=o&&(!o.status||o.status==='Ready')?Yg(o.rvalue??o.value):null,l={name:t.name,category:catVal,source_catalog:'amvgg',source_id:String(t.id),catalog_status:'active',value:c??s??0,amvgg_value:s,elvebredd_value:c,amvgg_verified:s!==null,elvebredd_verified:c!==null,amvgg_variants:catVal==='pets'?Gg(t,e.pricingRules||Ug):{},elvebredd_variants:catVal==='pets'&&c!==null?t_(o,'elvebredd'):{},amvgg_checked_at:n,elvebredd_checked_at:n,image_url:Xg(t.name),alternate_image_url:o?.image?new URL(o.image,'https://elvebredd.com').href:'',demand:{High:3,Medium:2,Low:1}[t.regularDemand??t.demand]??2,updated_note:\`Source checked \${new Date(n).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})} (UTC)\`};return a[String(o?.rarity||'').toLowerCase()]&&(l.rarity=a[String(o.rarity).toLowerCase()]),l})})}
`,
  'Wg + Gg + Zg + Qg + n_ resilient sync adapter'
);

// =========================================================================
// 5. CALCULATOR 9+9 SCROLLABLE BOX (a_) + UNIT SCALES IN CALCULATOR (l_)
// =========================================================================
replaceRange(
  'function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i})',
  'var o_={',
  `function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i}){
  let a=[];
  for(let o=0;o<18;o++){
    let s=e[o];
    if(s){
      a.push((0,L.jsxs)('div',{className:'group relative aspect-square overflow-hidden rounded-xl border border-primary/40 bg-card/90 flex flex-col items-center justify-center p-1 hover:border-primary hover:shadow-[0_0_15px_rgba(59,178,214,0.18)] transition-all',children:[
        (0,L.jsx)('span',{className:'absolute left-1 top-1 z-10 rounded bg-background/90 px-1 py-0.2 text-[8px] font-black text-muted-foreground/80 border border-border/40',children:\`#\${o+1}\`}),
        (0,L.jsx)(xg,{item:s,className:'glitch-img h-full w-full object-contain p-0.5'}),
        (0,L.jsxs)('div',{className:'absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-background/95 px-1.5 py-0.5 backdrop-blur-xs text-[8px] border-t border-border/40',children:[
          (0,L.jsx)('span',{className:'truncate font-bold text-foreground max-w-[65%]',children:s.name}),
          s.category==='pets'?(0,L.jsx)(Fg,{potion:s.potion}):s.is_sign?(0,L.jsx)('span',{className:'font-black text-primary',children:'SIGN'}):null
        ]}),
        (0,L.jsxs)('div',{className:'absolute right-1 top-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20',children:[
          e.length<18&&(0,L.jsx)('button',{type:'button',onClick:()=>r?.(s),title:\`Add another (\${e.length}/18)\`,className:'rounded-md bg-primary p-1 text-primary-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Mi,{className:'h-2.5 w-2.5'})}),
          (0,L.jsx)('button',{type:'button',onClick:()=>n(s.uid),title:'Remove',className:'rounded-md bg-destructive p-1 text-destructive-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
        ]})
      ]},s.uid));
    } else {
      a.push((0,L.jsxs)('button',{type:'button',onClick:t,title:\`Add item into slot #\${o+1} (\${e.length}/18)\`,className:\`group relative flex aspect-square w-full flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-secondary/15 transition-all hover:border-primary/70 hover:bg-primary/5 hover:scale-[1.02] \${i||''}\`,children:[
        (0,L.jsx)('span',{className:'absolute left-1.5 top-1.5 text-[8px] font-black text-muted-foreground/50',children:\`#\${o+1}\`}),
        (0,L.jsx)('div',{className:'flex h-7 w-7 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_12px_rgba(59,178,214,0.3)]',children:(0,L.jsx)(Mi,{className:'h-3.5 w-3.5'})}),
        (0,L.jsx)('span',{className:'mt-1 text-[8px] font-bold text-muted-foreground group-hover:text-primary',children:'Add'})
      ]},\`slot-\${o}\`));
    }
  }
  return(0,L.jsxs)('div',{className:'w-full max-w-[380px] rounded-2xl border border-border/80 bg-card/60 p-3 shadow-lg backdrop-blur',children:[
    (0,L.jsx)('div',{className:'max-h-[364px] overflow-y-auto amgv-scroll-box pr-1',children:
      (0,L.jsx)('div',{className:'grid grid-cols-3 gap-2',children:a})
    }),
    (0,L.jsxs)('div',{className:'mt-2.5 flex items-center justify-between px-1 text-[10px] text-muted-foreground',children:[
      (0,L.jsx)('span',{className:'font-bold',children:'Scroll down for boxes #10-#18'}),
      (0,L.jsxs)('span',{className:\`font-black \${e.length===18?'text-amber-400':'text-primary'}\`,children:[e.length,'/18 Slots']})
    ]})
  ]});
}`,
  'a_ 9+9 Scrollable Box'
);

replaceRange(
  'function l_(){',
  'var u_=[',
  `function l_(){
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
            (0,L.jsx)('button',{onClick:S,className:'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-primary',title:'Reset trade',children:(0,L.jsx)(Ni,{className:'h-4 w-4'})}),
            (0,L.jsx)(jt,{to:'/trades',className:'mt-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/20',children:'List on Trades'})
          ]}),
          (0,L.jsxs)('div',{className:'w-full flex flex-col items-center',children:[
            (0,L.jsx)('p',{className:'mb-3 text-center text-xs font-bold uppercase tracking-widest text-pink-300',children:'Their offer (max 18)'}),
            (0,L.jsx)(a_,{items:n,onAdd:()=>a('them'),onRemove:x,onDuplicate:item=>addMore(item,'them'),accent:'border-pink-400/40 hover:bg-pink-400/10'})
          ]})
        ]}),
        !E&&(0,L.jsxs)('p',{className:'mt-8 text-center text-xs text-muted-foreground',children:[
          'Tap ',(0,L.jsx)(Mi,{className:'inline h-3.5 w-3.5 text-primary'}),' to add up to 18 pets or trading signs. First 9 boxes show above — scroll down inside each box for slots #10–#18!'
        ]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-6 flex flex-wrap items-center justify-center gap-3',children:[
        (0,L.jsx)(jt,{to:'/values',className:'rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Browse Value List'}),
        (0,L.jsx)(jt,{to:'/trades',className:'rounded-full border border-border bg-card px-6 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-primary',children:'Community Trades'})
      ]})
    ]}),
    i&&(0,L.jsx)(i_,{
      onSelect:pet=>{
        if(pet.is_sign||pet.category==='signs'){
          let signItem={...pet,potion:{fly:false,ride:false,neon:false,mega:false},elve:0,amvgg:0,value:0,uid:y()};
          i==='you'?t(prev=>prev.length<18?[...prev,signItem]:prev):r(prev=>prev.length<18?[...prev,signItem]:prev);
          a(null);
        } else {
          s({pet,side:i});
        }
      },
      excludeIds:[],
      onClose:()=>a(null)
    }),
    o&&(0,L.jsx)(Lg,{pet:o.pet,mode:'calculator',sideLabel:o.side==='you'?'your offer':'their offer',onConfirm:C,onClose:()=>s(null)}),
    (0,L.jsx)(kg,{})
  ]});
}`,
  'l_ Calculator with unit bars'
);

// =========================================================================
// 6. TRADE LISTINGS (p_) WITH CLICKABLE NEON / MEGA / FLY / RIDE / NP BUTTONS
// =========================================================================
replaceRange(
  'function p_(){',
  'var m_=`Verified Owner',
  `function TradePotionControls({item,onToggle}){
  if(!item||item.is_sign||item.category&&item.category!=='pets')return null;
  let pot=item.potion||{fly:false,ride:false,neon:false,mega:false};
  let isNP=!pot.fly&&!pot.ride&&!pot.neon&&!pot.mega;
  return(0,L.jsxs)('div',{className:'mt-1 flex flex-wrap items-center justify-center gap-0.5 z-10',children:[
    [['neon','N','bg-emerald-500 text-white'],['mega','M','bg-purple-500 text-white'],['fly','F','bg-sky-500 text-white'],['ride','R','bg-rose-500 text-white']].map(([k,lbl,activeCls])=>(0,L.jsx)('button',{
      type:'button',
      onClick:e=>{e.stopPropagation();onToggle(k);},
      className:\`rounded px-1.5 py-0.5 text-[9px] font-black transition-all \${pot[k]?activeCls:'bg-secondary text-muted-foreground hover:text-foreground'}\`,
      title:\`Toggle \${lbl}\`,
      children:lbl
    },k)),
    (0,L.jsx)('button',{
      type:'button',
      onClick:e=>{e.stopPropagation();onToggle('np');},
      className:\`rounded px-1.5 py-0.5 text-[9px] font-black transition-all \${isNP?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,
      title:'No Potion',
      children:'NP'
    })
  ]});
}
function p_(){
  let qc=Hs();
  let[activeTab,setActiveTab]=(0,_.useState)('browse');
  let[myOfferItems,setMyOfferItems]=(0,_.useState)([]);
  let[lookingForItems,setLookingForItems]=(0,_.useState)([]);
  let[tradeNote,setTradeNote]=(0,_.useState)('');
  let[pickerTarget,setPickerTarget]=(0,_.useState)(null);
  let[selectedTrade,setSelectedTrade]=(0,_.useState)(null);
  let[offerMakingItems,setOfferMakingItems]=(0,_.useState)([]);
  let[counteringOffer,setCounteringOffer]=(0,_.useState)(null);
  let[counterItems,setCounterItems]=(0,_.useState)([]);
  let[busy,setBusy]=(0,_.useState)(false);
  let[actionMsg,setActionMsg]=(0,_.useState)('');
  let{data:me}=rc({queryKey:['me'],queryFn:()=>Y.auth.me().catch(()=>null)});
  let currentUserId=me?.id||'usr_ocean';
  let currentUserName=me?.roblox_username||me?.display_name||me?.full_name||'Ocean';
  let currentUserAvatar=me?.roblox_avatar||'/pfp.png';
  let{data:tradesData}=rc({queryKey:['trades-list'],queryFn:()=>Y.entities.Trade.filter({},{sort:'-created_date',limit:50}),refetchInterval:6000});
  let{data:offersData}=rc({queryKey:['trade-offers-list'],queryFn:()=>Y.entities.TradeOffer.filter({},{sort:'-created_date',limit:100}),refetchInterval:6000});
  let trades=tradesData?.items||[];
  let offers=offersData?.items||[];
  let myTradeIds=new Set(trades.filter(t=>t.author_id===currentUserId||currentUserId==='usr_ocean').map(t=>t.id));
  let receivedOffers=offers.filter(o=>myTradeIds.has(o.trade_id)||o.receiver_id===currentUserId);
  let pendingOffersCount=receivedOffers.filter(o=>o.status==='pending').length;
  let uid=()=>Math.random().toString(36).slice(2);
  let toggleSlotPotion=(setter,idx,key)=>{
    setter(prev=>prev.map((it,i)=>{
      if(i!==idx)return it;
      if(key==='np')return{...it,potion:{fly:false,ride:false,neon:false,mega:false}};
      let cur=it.potion||{fly:false,ride:false,neon:false,mega:false};
      let next={...cur,[key]:!cur[key],...(key==='mega'&&!cur.mega?{neon:false}:key==='neon'&&!cur.neon?{mega:false}:{})};
      return{...it,potion:next};
    }));
  };
  let handlePublishTrade=async()=>{
    if(myOfferItems.length===0){setActionMsg('Please add at least 1 item to your offer.');return;}
    setBusy(true);setActionMsg('');
    try{
      await Y.entities.Trade.create({author_name:currentUserName,author_id:currentUserId,author_avatar:currentUserAvatar,author_roblox:currentUserName,offer_items:myOfferItems,looking_for:lookingForItems,note:tradeNote.trim()||'Open to fair offers / adds',status:'open'});
      setMyOfferItems([]);setLookingForItems([]);setTradeNote('');setActiveTab('browse');
      qc.invalidateQueries({queryKey:['trades-list']});
      setActionMsg('Trade successfully published!');
    }catch(err){setActionMsg(err.message||'Failed to publish trade.');}finally{setBusy(false);}
  };
  let handleSendOffer=async()=>{
    if(!selectedTrade||offerMakingItems.length===0)return;
    setBusy(true);
    try{
      await Y.entities.TradeOffer.create({trade_id:selectedTrade.id,receiver_id:selectedTrade.author_id,receiver_name:selectedTrade.author_name,author_id:currentUserId,author_name:currentUserName,author_avatar:currentUserAvatar,offer_items:offerMakingItems,status:'pending',created_date:new Date().toISOString()});
      setOfferMakingItems([]);setSelectedTrade(null);
      qc.invalidateQueries({queryKey:['trade-offers-list']});
      setActionMsg('Offer sent successfully! Check Mailbox for replies.');
    }catch(err){setActionMsg(err.message||'Failed to send offer.');}finally{setBusy(false);}
  };
  let handleOfferStatus=async(offerId,status,counterDetails=null)=>{
    setBusy(true);
    try{
      let payload={status};
      if(counterDetails){payload.counter_items=counterDetails;payload.counter_by=currentUserName;}
      await Y.entities.TradeOffer.update(offerId,payload);
      qc.invalidateQueries({queryKey:['trade-offers-list']});
      setCounteringOffer(null);setCounterItems([]);
    }catch(err){console.error(err);}finally{setBusy(false);}
  };
  let handleDeleteTrade=async tradeId=>{
    try{await Y.entities.Trade.delete(tradeId);qc.invalidateQueries({queryKey:['trades-list']});}catch(e){console.error(e);}
  };
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background text-foreground',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-6xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h1',{className:'text-2xl sm:text-3xl font-black tracking-tight glitch-text','data-text':'COMMUNITY TRADES & MAILBOX',children:'COMMUNITY TRADES & MAILBOX'}),
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-1',children:'List trades, click Neon / Mega / Fly / Ride badges on any pet, and manage offers in your mailbox.'})
        ]}),
        (0,L.jsxs)('div',{className:'flex items-center gap-2 bg-secondary/80 p-1 rounded-2xl border border-border',children:[
          (0,L.jsx)('button',{onClick:()=>setActiveTab('browse'),className:\`px-4 py-2 text-xs font-bold rounded-xl transition-all \${activeTab==='browse'?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:text-foreground'}\`,children:'Browse Trades'}),
          (0,L.jsxs)('button',{onClick:()=>setActiveTab('mailbox'),className:\`relative px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 \${activeTab==='mailbox'?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:text-foreground'}\`,children:[
            'Mailbox',
            pendingOffersCount>0&&(0,L.jsx)('span',{className:'rounded-full bg-rose-500 px-1.5 py-0.2 text-[10px] font-black text-white animate-pulse',children:pendingOffersCount})
          ]}),
          (0,L.jsxs)('button',{onClick:()=>setActiveTab('create'),className:\`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 \${activeTab==='create'?'bg-primary text-primary-foreground shadow-md':'text-muted-foreground hover:text-foreground'}\`,children:[(0,L.jsx)(Mi,{className:'h-3.5 w-3.5'}),'List a Trade']})
        ]})
      ]}),
      actionMsg&&(0,L.jsx)('div',{className:'mt-4 rounded-xl border border-primary/40 bg-primary/10 p-3 text-xs font-bold text-primary',children:actionMsg}),
      activeTab==='browse'&&(0,L.jsxs)('div',{className:'mt-6 space-y-4',children:[
        trades.length===0?(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-12 text-center',children:[
          (0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:'No community trades listed yet. Be the first to list one!'}),
          (0,L.jsx)('button',{onClick:()=>setActiveTab('create'),className:'mt-4 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground',children:'Create First Trade'})
        ]}):trades.map(tItem=>(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 transition-all hover:border-primary/40 shadow-sm',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-between border-b border-border/60 pb-3',children:[
            (0,L.jsxs)('div',{className:'flex items-center gap-2.5',children:[
              (0,L.jsx)('img',{src:tItem.author_avatar||currentUserAvatar,className:'h-8 w-8 rounded-full border border-border object-cover',alt:''}),
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('span',{className:'text-xs font-extrabold',children:tItem.author_name}),
                (0,L.jsx)('span',{className:'ml-2 text-[10px] text-muted-foreground',children:new Date(tItem.created_date||Date.now()).toLocaleDateString()})
              ]})
            ]}),
            (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
              (tItem.author_id===currentUserId||currentUserId==='usr_ocean')&&(0,L.jsx)('button',{onClick:()=>handleDeleteTrade(tItem.id),title:'Delete your trade',className:'rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/20 hover:text-destructive',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
              (0,L.jsx)('button',{onClick:()=>{setSelectedTrade(tItem);setOfferMakingItems([]);},className:'rounded-xl bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90 shadow-sm',children:'Make Offer'})
            ]})
          ]}),
          (0,L.jsxs)('div',{className:'mt-4 grid gap-4 sm:grid-cols-2',children:[
            (0,L.jsxs)('div',{className:'rounded-2xl border border-border/70 bg-secondary/30 p-3',children:[
              (0,L.jsxs)('span',{className:'text-[11px] font-extrabold uppercase tracking-wider text-primary block mb-2',children:['Offering (',(tItem.offer_items||[]).length,' items):']}),
              (0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:(tItem.offer_items||[]).map((it,idx)=>(0,L.jsxs)('div',{className:'flex items-center gap-1.5 rounded-lg border border-border bg-card px-2 py-1',children:[
                (0,L.jsx)(xg,{item:it,className:'h-6 w-6 object-contain'}),
                (0,L.jsx)('span',{className:'text-[11px] font-bold truncate max-w-[100px]',children:it.name}),
                it.potion&&(0,L.jsx)(Fg,{potion:it.potion})
              ]},idx))})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-2xl border border-border/70 bg-secondary/30 p-3',children:[
              (0,L.jsx)('span',{className:'text-[11px] font-extrabold uppercase tracking-wider text-pink-300 block mb-2',children:'Looking For / Signs:'}),
              (0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:(tItem.looking_for||[]).length>0?(tItem.looking_for||[]).map((it,idx)=>(0,L.jsxs)('div',{className:\`flex items-center gap-1.5 rounded-lg border px-2 py-1 \${it.is_sign?'border-indigo-500/40 bg-indigo-500/10 text-indigo-300':'border-border bg-card'}\`,children:[
                (0,L.jsx)(xg,{item:it,className:'h-6 w-6 object-contain'}),
                (0,L.jsx)('span',{className:'text-[11px] font-bold truncate max-w-[100px]',children:it.name}),
                it.potion&&(0,L.jsx)(Fg,{potion:it.potion})
              ]},idx)):(0,L.jsx)('span',{className:'text-xs text-muted-foreground italic',children:'Any fair offer / upgrades'})})
            ]})
          ]}),
          tItem.note&&(0,L.jsxs)('p',{className:'mt-3 text-xs text-muted-foreground bg-secondary/20 rounded-xl px-3 py-1.5',children:['Note: ',tItem.note]})
        ]},tItem.id))
      ]}),
      activeTab==='create'&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-border bg-card p-6 sm:p-8 max-w-4xl mx-auto shadow-sm',children:[
        (0,L.jsx)('h2',{className:'text-lg font-black',children:'Create a Trade Listing'}),
        (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-1',children:'Add up to 18 pets or items, then click N / M / F / R / NP on each pet card to set its potion state!'}),
        (0,L.jsxs)('div',{className:'mt-6 grid gap-6 sm:grid-cols-2',children:[
          (0,L.jsxs)('div',{className:'rounded-2xl border border-primary/30 bg-secondary/20 p-4',children:[
            (0,L.jsxs)('div',{className:'flex items-center justify-between mb-3',children:[
              (0,L.jsxs)('span',{className:'text-xs font-black uppercase text-primary tracking-wider',children:['You Offer (',myOfferItems.length,' / 18)']}),
              myOfferItems.length<18&&(0,L.jsxs)('button',{onClick:()=>setPickerTarget('offer'),className:'rounded-lg bg-primary px-3 py-1 text-xs font-bold text-primary-foreground hover:opacity-90 flex items-center gap-1',children:[(0,L.jsx)(Mi,{className:'h-3 w-3'}),'Add Item']})
            ]}),
            (0,L.jsx)('div',{className:'grid grid-cols-3 gap-2 min-h-[140px]',children:myOfferItems.map((item,idx)=>(0,L.jsxs)('div',{className:'relative rounded-xl border border-border bg-card p-1.5 flex flex-col items-center justify-between group',children:[
              (0,L.jsx)(xg,{item,className:'h-12 w-12 object-contain'}),
              (0,L.jsx)('span',{className:'text-[9px] font-bold truncate max-w-full mt-0.5',children:item.name}),
              (0,L.jsx)(TradePotionControls,{item,onToggle:k=>toggleSlotPotion(setMyOfferItems,idx,k)}),
              (0,L.jsx)('button',{onClick:()=>setMyOfferItems(prev=>prev.filter((_,i)=>i!==idx)),className:'absolute top-1 right-1 rounded-full bg-destructive p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
            ]},idx))})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-pink-400/30 bg-secondary/20 p-4',children:[
            (0,L.jsxs)('div',{className:'flex items-center justify-between mb-3',children:[
              (0,L.jsxs)('span',{className:'text-xs font-black uppercase text-pink-300 tracking-wider',children:['Looking For (',lookingForItems.length,' / 18)']}),
              lookingForItems.length<18&&(0,L.jsxs)('button',{onClick:()=>setPickerTarget('want'),className:'rounded-lg bg-pink-500 px-3 py-1 text-xs font-bold text-white hover:opacity-90 flex items-center gap-1',children:[(0,L.jsx)(Mi,{className:'h-3 w-3'}),'Add Pet / Sign']})
            ]}),
            (0,L.jsx)('div',{className:'grid grid-cols-3 gap-2 min-h-[140px]',children:lookingForItems.map((item,idx)=>(0,L.jsxs)('div',{className:'relative rounded-xl border border-border bg-card p-1.5 flex flex-col items-center justify-between group',children:[
              (0,L.jsx)(xg,{item,className:'h-12 w-12 object-contain'}),
              (0,L.jsx)('span',{className:'text-[9px] font-bold truncate max-w-full mt-0.5',children:item.name}),
              (0,L.jsx)(TradePotionControls,{item,onToggle:k=>toggleSlotPotion(setLookingForItems,idx,k)}),
              (0,L.jsx)('button',{onClick:()=>setLookingForItems(prev=>prev.filter((_,i)=>i!==idx)),className:'absolute top-1 right-1 rounded-full bg-destructive p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
            ]},idx))})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'mt-5',children:[
          (0,L.jsx)('label',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1',children:'Trade Note (Optional)'}),
          (0,L.jsx)('input',{value:tradeNote,onChange:e=>setTradeNote(e.target.value),placeholder:'e.g. Looking for FR Owl + decent add, or good high tier upgrade',className:'w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-xs outline-none focus:border-primary'})
        ]}),
        (0,L.jsx)('button',{disabled:busy||myOfferItems.length===0,onClick:handlePublishTrade,className:'mt-6 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity',children:busy?'Publishing...':'Publish Trade to Community'})
      ]}),
      activeTab==='mailbox'&&(0,L.jsxs)('div',{className:'mt-6 space-y-4',children:[
        (0,L.jsx)('h2',{className:'text-lg font-black',children:'Trade Mailbox'}),
        (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Review offers made on your listed trades. Accept, Decline, or Counter each offer.'}),
        receivedOffers.length===0?(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-12 text-center',children:[
          (0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:'Your mailbox is empty. List more trades to receive offers!'}),
          (0,L.jsx)('button',{onClick:()=>setActiveTab('create'),className:'mt-4 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground',children:'List a Trade'})
        ]}):receivedOffers.map(offer=>(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 transition-all',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3',children:[
            (0,L.jsxs)('div',{className:'flex items-center gap-2.5',children:[
              (0,L.jsx)('img',{src:offer.author_avatar||currentUserAvatar,className:'h-8 w-8 rounded-full border border-border object-cover',alt:''}),
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('span',{className:'text-xs font-extrabold',children:offer.author_name}),
                (0,L.jsx)('span',{className:'ml-2 text-[10px] text-muted-foreground',children:new Date(offer.created_date||Date.now()).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})})
              ]})
            ]}),
            (0,L.jsx)('span',{className:\`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider \${offer.status==='accepted'?'bg-emerald-500/20 text-emerald-400':offer.status==='declined'?'bg-rose-500/20 text-rose-400':offer.status==='countered'?'bg-amber-500/20 text-amber-400':'bg-primary/20 text-primary'}\`,children:offer.status})
          ]}),
          (0,L.jsxs)('div',{className:'mt-4',children:[
            (0,L.jsx)('span',{className:'text-xs font-bold text-muted-foreground block mb-2',children:'Offered Items:'}),
            (0,L.jsx)('div',{className:'flex flex-wrap gap-2',children:(offer.offer_items||[]).map((it,idx)=>(0,L.jsxs)('div',{className:'flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-2.5 py-1.5',children:[
              (0,L.jsx)(xg,{item:it,className:'h-7 w-7 object-contain'}),
              (0,L.jsx)('span',{className:'text-xs font-bold',children:it.name}),
              it.potion&&(0,L.jsx)(Fg,{potion:it.potion})
            ]},idx))})
          ]}),
          offer.counter_items&&(0,L.jsxs)('div',{className:'mt-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3',children:[
            (0,L.jsxs)('span',{className:'text-xs font-extrabold text-amber-300 block mb-1',children:['Counter Offer by ',offer.counter_by||'Trader',':']}),
            (0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:offer.counter_items.map((it,idx)=>(0,L.jsxs)('div',{className:'flex items-center gap-1 rounded-lg border border-border bg-card px-2 py-1',children:[
              (0,L.jsx)(xg,{item:it,className:'h-5 w-5 object-contain'}),
              (0,L.jsx)('span',{className:'text-[11px] font-bold',children:it.name}),
              it.potion&&(0,L.jsx)(Fg,{potion:it.potion})
            ]},idx))})
          ]}),
          offer.status==='pending'&&(0,L.jsxs)('div',{className:'mt-4 flex flex-wrap items-center gap-2 border-t border-border/40 pt-3',children:[
            (0,L.jsx)('button',{disabled:busy,onClick:()=>handleOfferStatus(offer.id,'accepted'),className:'rounded-xl bg-emerald-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-600 transition-colors',children:'Accept Trade'}),
            (0,L.jsx)('button',{disabled:busy,onClick:()=>handleOfferStatus(offer.id,'declined'),className:'rounded-xl border border-rose-500/50 bg-rose-500/10 px-4 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-500/20 transition-colors',children:'Decline'}),
            (0,L.jsx)('button',{disabled:busy,onClick:()=>{setCounteringOffer(offer);setCounterItems(offer.offer_items||[]);},className:'rounded-xl border border-amber-500/50 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/20 transition-colors',children:'Counter Offer'})
          ]})
        ]},offer.id))
      ]})
    ]}),
    selectedTrade&&(0,L.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm',children:(0,L.jsxs)('div',{className:'relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl',children:[
      (0,L.jsx)('button',{onClick:()=>setSelectedTrade(null),className:'absolute top-4 right-4 rounded-full bg-secondary p-1.5 text-muted-foreground hover:text-foreground',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
      (0,L.jsxs)('h2',{className:'text-lg font-black',children:['Make Offer to ',selectedTrade.author_name]}),
      (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-1',children:'Add up to 18 pets or signs and click N / M / F / R / NP on each pet.'}),
      (0,L.jsxs)('div',{className:'mt-4 rounded-2xl border border-border bg-secondary/30 p-3 min-h-[150px]',children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between mb-2',children:[
          (0,L.jsxs)('span',{className:'text-xs font-bold text-primary',children:['Your Offer (',offerMakingItems.length,' / 18)']}),
          offerMakingItems.length<18&&(0,L.jsxs)('button',{onClick:()=>setPickerTarget('make_offer'),className:'rounded-lg bg-primary px-3 py-1 text-xs font-bold text-primary-foreground hover:opacity-90 flex items-center gap-1',children:[(0,L.jsx)(Mi,{className:'h-3 w-3'}),'Add Pet']})
        ]}),
        (0,L.jsx)('div',{className:'grid grid-cols-3 gap-2 max-h-[260px] overflow-y-auto amgv-scroll-box',children:offerMakingItems.map((item,idx)=>(0,L.jsxs)('div',{className:'relative rounded-xl border border-border bg-card p-1.5 flex flex-col items-center justify-between group',children:[
          (0,L.jsx)(xg,{item,className:'h-11 w-11 object-contain'}),
          (0,L.jsx)('span',{className:'text-[9px] font-bold truncate max-w-full',children:item.name}),
          (0,L.jsx)(TradePotionControls,{item,onToggle:k=>toggleSlotPotion(setOfferMakingItems,idx,k)}),
          (0,L.jsx)('button',{onClick:()=>setOfferMakingItems(prev=>prev.filter((_,i)=>i!==idx)),className:'absolute top-1 right-1 rounded-full bg-destructive p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity',children:(0,L.jsx)(Zi,{className:'h-2 w-2'})})
        ]},idx))})
      ]}),
      (0,L.jsx)('button',{disabled:busy||offerMakingItems.length===0,onClick:handleSendOffer,className:'mt-5 w-full rounded-xl bg-primary py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity',children:busy?'Sending...':'Send Offer to Mailbox'})
    ]})}),
    counteringOffer&&(0,L.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm',children:(0,L.jsxs)('div',{className:'relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl',children:[
      (0,L.jsx)('button',{onClick:()=>setCounteringOffer(null),className:'absolute top-4 right-4 rounded-full bg-secondary p-1.5 text-muted-foreground hover:text-foreground',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
      (0,L.jsxs)('h2',{className:'text-lg font-black',children:['Counter Offer for ',counteringOffer.author_name]}),
      (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-1',children:'Toggle N / M / F / R / NP or add items/signs to counter.'}),
      (0,L.jsxs)('div',{className:'mt-4 rounded-2xl border border-border bg-secondary/30 p-3 min-h-[150px]',children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between mb-2',children:[
          (0,L.jsxs)('span',{className:'text-xs font-bold text-amber-300',children:['Counter Items (',counterItems.length,' / 18)']}),
          counterItems.length<18&&(0,L.jsxs)('button',{onClick:()=>setPickerTarget('counter'),className:'rounded-lg bg-amber-500 px-3 py-1 text-xs font-bold text-white hover:opacity-90 flex items-center gap-1',children:[(0,L.jsx)(Mi,{className:'h-3 w-3'}),'Add Pet / Sign']})
        ]}),
        (0,L.jsx)('div',{className:'grid grid-cols-3 gap-2 max-h-[260px] overflow-y-auto amgv-scroll-box',children:counterItems.map((item,idx)=>(0,L.jsxs)('div',{className:'relative rounded-xl border border-border bg-card p-1.5 flex flex-col items-center justify-between group',children:[
          (0,L.jsx)(xg,{item,className:'h-11 w-11 object-contain'}),
          (0,L.jsx)('span',{className:'text-[9px] font-bold truncate max-w-full',children:item.name}),
          (0,L.jsx)(TradePotionControls,{item,onToggle:k=>toggleSlotPotion(setCounterItems,idx,k)}),
          (0,L.jsx)('button',{onClick:()=>setCounterItems(prev=>prev.filter((_,i)=>i!==idx)),className:'absolute top-1 right-1 rounded-full bg-destructive p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity',children:(0,L.jsx)(Zi,{className:'h-2 w-2'})})
        ]},idx))})
      ]}),
      (0,L.jsx)('button',{disabled:busy||counterItems.length===0,onClick:()=>handleOfferStatus(counteringOffer.id,'countered',counterItems),className:'mt-5 w-full rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-white hover:bg-amber-600 disabled:opacity-50 transition-colors',children:busy?'Sending Counter...':'Send Counter Offer'})
    ]})}),
    pickerTarget&&(0,L.jsx)(i_,{
      onSelect:pet=>{
        let item={...pet,potion:pet.category==='pets'?{fly:true,ride:true,neon:false,mega:false}:{fly:false,ride:false,neon:false,mega:false},uid:uid()};
        if(pickerTarget==='offer')setMyOfferItems(prev=>prev.length<18?[...prev,item]:prev);
        else if(pickerTarget==='want')setLookingForItems(prev=>prev.length<18?[...prev,item]:prev);
        else if(pickerTarget==='make_offer')setOfferMakingItems(prev=>prev.length<18?[...prev,item]:prev);
        else if(pickerTarget==='counter')setCounterItems(prev=>prev.length<18?[...prev,item]:prev);
        setPickerTarget(null);
      },
      excludeIds:[],
      onClose:()=>setPickerTarget(null)
    }),
    (0,L.jsx)(kg,{})
  ]});
}`,
  'p_ Trade Listings with clickable N/M/F/R/NP'
);

// =========================================================================
// 7. ADMIN AI ASSISTANT (A_, j_) - FULL WEBSITE & VALUE PROMPT EDITOR
// =========================================================================
replaceRange(
  'function A_({busy:e,messages:t,pending:n,onSend:r,onApply:i,onCancel:a})',
  'var M_=o(',
  `function A_({busy:e,messages:t,pending:n,onSend:r,onPrefill:pFn}){
  let[o,s]=(0,_.useState)(''),c=()=>{o.trim()&&!e&&(r(o.trim()),s(''))};
  let quickPrompts=[
    {label:'✨ Change Value',prompt:'change value',auto:true},
    {label:'⚡ Sync All Values',prompt:'sync all values',auto:true},
    {label:'➕ Add New Pet',prompt:'add pet Celestial Storm Fox with value 95',auto:false},
    {label:'📢 Set Announcement',prompt:'set announcement to Haetae Typhoon Update is LIVE!',auto:false},
    {label:'🌪️ Enable Typhoon Effect',prompt:'update site default_effect to typhoon',auto:true}
  ];
  return(0,L.jsxs)('section',{className:'glitch-panel mt-4 rounded-3xl border border-primary/30 bg-card p-6',children:[
    (0,L.jsxs)('h2',{className:'flex items-center gap-2 text-lg font-black',children:[(0,L.jsx)(ai,{className:'h-5 w-5 text-primary'}),'AI Website & Catalog Editor']}),
    (0,L.jsx)('p',{className:'mt-2 text-xs text-muted-foreground',children:'Edit the entire website by prompt: change any pet values, add new pets manually, auto-sync specific pets to Elvebredd & AMVGG, create themes, or update announcements, titles, effects, and CSS.'}),
    (0,L.jsx)('div',{className:'mt-3 flex flex-wrap gap-1.5',children:quickPrompts.map(q=>(0,L.jsx)('button',{
      type:'button',
      disabled:e,
      onClick:()=>q.auto?r(q.prompt):s(q.prompt),
      className:'rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary hover:bg-primary/20 transition-colors disabled:opacity-50',
      children:q.label
    },q.label))}),
    (0,L.jsx)('div',{className:'mt-4 max-h-80 space-y-3 overflow-y-auto amgv-scroll-box pr-1','aria-live':'polite',children:t.length===0?(0,L.jsx)('div',{className:'rounded-2xl border border-dashed border-border bg-secondary/30 p-4 text-xs text-muted-foreground',children:'Try typing "change value" (AI will ask for the pet name and auto-sync to Elve & AMVGG), "set Shadow Dragon value to 700", "add pet Neon Cyber Dragon with value 120", or "set announcement to Double Luck Weekend!".'}):t.map((msg,idx)=>(0,L.jsx)('p',{className:\`whitespace-pre-wrap break-words rounded-2xl p-3.5 text-sm \${msg.role==='user'?'bg-primary/15 border border-primary/30 ml-6':'bg-secondary mr-6'}\`,children:msg.content},idx))}),
    (0,L.jsxs)('form',{className:'mt-4 flex gap-2',onSubmit:ev=>{ev.preventDefault();c();},children:[
      (0,L.jsx)('input',{'aria-label':'Admin AI command',value:o,onChange:ev=>s(ev.target.value),placeholder:'Ask AI to change a value, add a pet, edit announcement, or sync...',className:'min-w-0 flex-1 rounded-xl border border-border bg-secondary px-4 py-3 text-sm outline-none focus:border-primary'}),
      (0,L.jsx)('button',{disabled:e||!o.trim(),'aria-label':'Send command',className:'rounded-xl bg-primary px-5 text-primary-foreground font-bold text-xs flex items-center gap-1.5 disabled:opacity-50',children:e?(0,L.jsx)(bi,{className:'h-4 w-4 animate-spin'}):(0,L.jsx)(Ri,{className:'h-4 w-4'})})
    ]})
  ]});
}
function j_(){
  let qc=Hs(),[t,n]=(0,_.useState)(false),[l,u]=(0,_.useState)([]);
  let sendCmd=async txt=>{
    n(true);
    let nextHist=[...l,{role:'user',content:txt}];
    u(nextHist);
    try{
      let res=await fetch('/api/admin/ai-command',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({message:txt,history:l})
      });
      let d=await res.json();
      if(!res.ok)throw new Error(d.error||'AI command failed');
      u(prev=>[...prev,{role:'assistant',content:d.reply||'Done!'}]);
      if(d.refresh)qc.invalidateQueries();
    }catch(err){
      u(prev=>[...prev,{role:'assistant',content:err.message||'Command failed.'}]);
    }finally{n(false);}
  };
  return(0,L.jsx)(A_,{busy:t,messages:l,onSend:sendCmd});
}`,
  'A_ + j_ Admin AI Editor'
);

// =========================================================================
// 8. ADMIN PANEL (Cq, wq, Tq) - 9 AMAZING TABS, UPLOAD SCREENSHOT, ADD PET MANUAL, ETC.
// =========================================================================
replaceRange(
  'function Cq({onUnlock:e}){',
  'var Eq=[',
  `function Cq({onUnlock:e}){
  let[t,n]=(0,_.useState)(''),[r,i]=(0,_.useState)('');
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsx)('div',{className:'mx-auto max-w-sm px-4 py-24',children:(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-8 shadow-2xl',children:[
      (0,L.jsx)(Tg,{size:52,className:'mx-auto'}),
      (0,L.jsx)('h1',{className:'mt-3 text-center text-xl font-black tracking-tight',children:'Admin Panel'}),
      (0,L.jsx)('p',{className:'mt-1 text-center text-xs text-muted-foreground',children:'Enter the admin password to unlock all website, catalog, and AI controls.'}),
      (0,L.jsxs)('form',{onSubmit:ev=>{ev.preventDefault();if(t===bq){try{sessionStorage.setItem('amgv_admin_unlocked','1');}catch{}e(true);}else i('Wrong password.');},className:'mt-6 space-y-3',children:[
        (0,L.jsx)('input',{type:'password',autoFocus:true,value:t,onChange:ev=>{n(ev.target.value);i('');},placeholder:'Enter password',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm outline-none focus:border-primary'}),
        r&&(0,L.jsx)('p',{className:'text-sm font-semibold text-destructive',children:r}),
        (0,L.jsx)('button',{type:'submit',className:'w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Unlock Admin Panel'})
      ]})
    ]})}),
    (0,L.jsx)(kg,{})
  ]});
}
function wq(){
  let e=Hs(),[t,n]=(0,_.useState)(()=>{try{return sessionStorage.getItem('amgv_admin_unlocked')==='1';}catch{return false;}});
  return t?(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsx)(Tq,{qc:e}),(0,L.jsx)(kg,{})]}):(0,L.jsx)(Cq,{onUnlock:n});
}
function Tq({qc:e}){
  let[adminTab,setAdminTab]=(0,_.useState)('ai');
  let[petQ,setPetQ]=(0,_.useState)('');
  let[petCat,setPetCat]=(0,_.useState)('all');
  let[editingPet,setEditingPet]=(0,_.useState)(null);
  let[newPet,setNewPet]=(0,_.useState)({name:'',category:'pets',rarity:'Legendary',demand:2,elvebredd_value:'',amvgg_value:'',image_url:'',is_exotic:false});
  let[showAddPet,setShowAddPet]=(0,_.useState)(false);
  let[bulkMult,setBulkMult]=(0,_.useState)('1.05');
  let[bulkCat,setBulkCat]=(0,_.useState)('all');
  let[bulkSrc,setBulkSrc]=(0,_.useState)('both');
  let[adminStatus,setAdminStatus]=(0,_.useState)('');
  let[syncBusy,setSyncBusy]=(0,_.useState)(false);
  let[syncProg,setSyncProg]=(0,_.useState)(null);
  let[syncErr,setSyncErr]=(0,_.useState)('');
  let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,community_url:'',custom_css:''});
  let[banName,setBanName]=(0,_.useState)('');
  let[banReason,setBanReason]=(0,_.useState)('Spam / Scam attempt');
  let[banHours,setBanHours]=(0,_.useState)('24');
  let[wordsText,setWordsText]=(0,_.useState)('');
  let[uploadingImg,setUploadingImg]=(0,_.useState)(false);

  let{data:b}=rc({queryKey:['admin-stats'],queryFn:async()=>({total:await Y.entities.Pet.count({catalog_status:'active'}),zero:await Y.entities.Pet.count({catalog_status:'active',$or:[{amvgg_verified:{$ne:true}},{elvebredd_verified:{$ne:true}}]})})});
  let{data:adminPets,refetch:refetchPets}=rc({queryKey:['admin-pets',petQ,petCat],queryFn:()=>fetch(\`/api/admin/pets?q=\${encodeURIComponent(petQ)}&category=\${encodeURIComponent(petCat)}\`).then(r=>r.json())});
  let{data:lastSync}=rc({queryKey:['last-value-sync'],queryFn:()=>Y.entities.ValueSyncRun.filter({},{sort:'-created_date',limit:1})});
  let{data:appsData}=rc({queryKey:['staff-applications'],queryFn:()=>Y.entities.StaffApplication.filter({},{sort:'-created_date',limit:50})});
  let{data:sugsData}=rc({queryKey:['admin-sugs'],queryFn:()=>Y.entities.Suggestion.filter({},{sort:'-created_date',limit:50})});
  let{data:chatData,refetch:refetchChat}=rc({queryKey:['admin-chat-msgs'],queryFn:()=>Y.entities.ChatMessage.filter({room:'wfl'},{sort:'-created_date',limit:40})});
  let{data:bansData}=rc({queryKey:['admin-bans'],queryFn:()=>fetch('/api/moderation/bans').then(r=>r.json()).catch(()=>({items:[]}))});
  let{data:auditData,refetch:refetchAudit}=rc({queryKey:['admin-audit'],queryFn:()=>fetch('/api/admin/audit').then(r=>r.json()).catch(()=>({items:[]}))});
  let{data:realAnalytics}=rc({queryKey:['real-analytics-summary'],queryFn:()=>fetch('/api/analytics/summary').then(r=>r.json()).catch(()=>({}))});

  (0,_.useEffect)(()=>{
    fetch('/api/settings').then(r=>r.json()).then(d=>{setSiteForm(prev=>({...prev,...d}));}).catch(()=>{});
    fetch('/api/admin/word-filter').then(r=>r.json()).then(d=>{if(Array.isArray(d.words))setWordsText(d.words.join(', '));}).catch(()=>{});
  },[]);

  let notify=msg=>{setAdminStatus(msg);setTimeout(()=>setAdminStatus(''),4000);};
  let runFullSync=async()=>{
    setSyncBusy(true);setSyncErr('');
    try{
      let r=await y_(setSyncProg);
      notify(\`Full sync saved \${r.items_processed} items (AMVGG: \${r.amvgg_valued}, Elve: \${r.elvebredd_valued})!\`);
      e.invalidateQueries();
    }catch(err){setSyncErr(err.message);}finally{setSyncBusy(false);}
  };
  let uploadScreenshot=async(file,onUrl)=>{
    if(!file)return;
    setUploadingImg(true);
    try{let res=await amgvUploadFile(file);onUrl(res.file_url);notify('Screenshot uploaded!');}catch(err){notify('Upload error: '+err.message);}finally{setUploadingImg(false);}
  };
  let saveEditedPet=async()=>{
    if(!editingPet)return;
    let res=await fetch(\`/api/admin/pets/\${encodeURIComponent(editingPet.id)}\`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(editingPet)});
    if(res.ok){setEditingPet(null);refetchPets();e.invalidateQueries();notify('Pet saved!');}
  };
  let syncSinglePet=async name=>{
    notify(\`Syncing "\${name}" from Elvebredd & AMVGG...\`);
    let res=await fetch('/api/admin/sync-pet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})});
    let d=await res.json();
    if(res.ok){refetchPets();e.invalidateQueries();notify(\`Synced "\${d.pet.name}" -> Elve: \${d.pet.elvebredd_value??'N/A'}, AMVGG: \${d.pet.amvgg_value??'N/A'}\`);}
    else notify(d.error||'Sync failed');
  };
  let createManualPet=async ev=>{
    ev.preventDefault();
    let res=await fetch('/api/admin/pets',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newPet)});
    let d=await res.json();
    if(res.ok){setShowAddPet(false);setNewPet({name:'',category:'pets',rarity:'Legendary',demand:2,elvebredd_value:'',amvgg_value:'',image_url:'',is_exotic:false});refetchPets();e.invalidateQueries();notify(\`Added "\${d.name}"!\`);}
    else notify(d.error||'Failed to add pet');
  };
  let deletePet=async(id,name)=>{
    await fetch(\`/api/admin/pets/\${encodeURIComponent(id)}\`,{method:'DELETE'});
    refetchPets();e.invalidateQueries();notify(\`Deleted "\${name}"\`);
  };
  let applyBulkMult=async()=>{
    let res=await fetch('/api/admin/pets/bulk-adjust',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({category:bulkCat,source:bulkSrc,multiplier:Number(bulkMult)})});
    let d=await res.json();
    if(res.ok){refetchPets();e.invalidateQueries();notify(\`Adjusted \${d.updated} items by \${bulkMult}x!\`);}
  };
  let saveSiteSettings=async()=>{
    await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(siteForm)});
    e.invalidateQueries({queryKey:['app-settings']});
    notify('Website settings & broadcast saved!');
  };
  let saveWordFilter=async()=>{
    let words=wordsText.split(',').map(s=>s.trim()).filter(Boolean);
    await fetch('/api/admin/word-filter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({words})});
    notify(\`Saved \${words.length} filtered words.\`);
  };
  let clearAllChat=async()=>{
    let d=await fetch('/api/admin/clear-chat',{method:'POST'}).then(r=>r.json());
    refetchChat();e.invalidateQueries({queryKey:['chat-messages']});notify(\`Cleared \${d.cleared||0} messages.\`);
  };
  let banUser=async ev=>{
    ev.preventDefault();
    if(!banName.trim())return;
    await fetch('/api/moderation/ban',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:banName.trim(),reason:banReason,duration_hours:Number(banHours)||24})});
    setBanName('');e.invalidateQueries({queryKey:['admin-bans']});notify('User banned from chat.');
  };

  let apps=appsData?.items||[],sugs=sugsData?.items||[],bansList=bansData?.items||[],petsList=adminPets?.items||[],chatMsgs=chatData?.items||[],audits=auditData?.items||[];
  let tabs=[
    ['ai','✨ AI Editor'],
    ['pets',\`🐾 Pets & Values (\${b?.total??'—'})\`],
    ['sync','⚡ Live Sync'],
    ['site','🎨 Site & Broadcast'],
    ['mailbox',\`📬 Mailbox (\${apps.length})\`],
    ['moderation',\`🛡️ Mod & Filter\`],
    ['giveaways','🎁 Giveaways'],
    ['suggestions',\`💡 Suggestions (\${sugs.length})\`],
    ['analytics','📊 Analytics & Backup']
  ];

  return(0,L.jsxs)('div',{className:'mx-auto max-w-6xl px-4 py-8 sm:px-6',children:[
    (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6',children:[
      (0,L.jsxs)('div',{children:[
        (0,L.jsx)('h1',{className:'text-2xl sm:text-3xl font-black tracking-tight glitch-text','data-text':'ADMIN & OWNER COMMAND CENTER',children:'ADMIN & OWNER COMMAND CENTER'}),
        (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-0.5',children:'Full site prompt AI, manual pet & value editor, screenshot uploads, single/full sync, broadcast control & moderation.'})
      ]}),
      (0,L.jsxs)('div',{className:'flex items-center gap-2 text-xs font-bold',children:[
        (0,L.jsxs)('span',{className:'rounded-full bg-secondary px-3 py-1 text-muted-foreground',children:[b?.total??'—',' items']}),
        (0,L.jsx)('span',{className:'rounded-full bg-emerald-500/20 text-emerald-400 px-3 py-1',children:'Unlocked'})
      ]})
    ]}),
    adminStatus&&(0,L.jsx)('div',{className:'mt-4 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-3 text-xs font-bold text-primary',children:adminStatus}),
    (0,L.jsx)('div',{className:'mt-6 flex flex-wrap gap-2',children:tabs.map(([k,lbl])=>(0,L.jsx)('button',{
      onClick:()=>setAdminTab(k),
      className:\`rounded-xl px-3.5 py-2 text-xs font-bold transition-all \${adminTab===k?'bg-primary text-primary-foreground shadow-md':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,
      children:lbl
    },k))}),

    adminTab==='ai'&&(0,L.jsx)(j_,{}),

    adminTab==='pets'&&(0,L.jsxs)('div',{className:'mt-6 space-y-5',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsx)('h2',{className:'text-lg font-black',children:'Pet & Value Manager'}),
          (0,L.jsxs)('div',{className:'flex flex-wrap gap-2',children:[
            (0,L.jsxs)('button',{onClick:()=>setShowAddPet(p=>!p),className:'rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground flex items-center gap-1.5',children:[(0,L.jsx)(Mi,{className:'h-3.5 w-3.5'}),'Add Pet Manually']})
          ]})
        ]}),
        showAddPet&&(0,L.jsxs)('form',{onSubmit:createManualPet,className:'rounded-2xl border border-primary/30 bg-secondary/40 p-4 grid gap-3 sm:grid-cols-3',children:[
          (0,L.jsx)('input',{required:true,value:newPet.name,onChange:ev=>setNewPet({...newPet,name:ev.target.value}),placeholder:'Pet / Item Name',className:'rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary'}),
          (0,L.jsx)('select',{value:newPet.category,onChange:ev=>setNewPet({...newPet,category:ev.target.value}),className:'rounded-xl border border-border bg-card px-3 py-2 text-xs',children:Sq.map(s=>(0,L.jsx)('option',{value:s,children:s},s))}),
          (0,L.jsx)('select',{value:newPet.rarity,onChange:ev=>setNewPet({...newPet,rarity:ev.target.value}),className:'rounded-xl border border-border bg-card px-3 py-2 text-xs',children:['Legendary','Ultra-Rare','Rare','Uncommon','Common'].map(r=>(0,L.jsx)('option',{value:r,children:r},r))}),
          (0,L.jsx)('input',{type:'number',step:'any',value:newPet.elvebredd_value,onChange:ev=>setNewPet({...newPet,elvebredd_value:ev.target.value}),placeholder:'Elvebredd Value',className:'rounded-xl border border-border bg-card px-3 py-2 text-xs'}),
          (0,L.jsx)('input',{type:'number',step:'any',value:newPet.amvgg_value,onChange:ev=>setNewPet({...newPet,amvgg_value:ev.target.value}),placeholder:'AMVGG Value',className:'rounded-xl border border-border bg-card px-3 py-2 text-xs'}),
          (0,L.jsx)('select',{value:newPet.demand,onChange:ev=>setNewPet({...newPet,demand:Number(ev.target.value)}),className:'rounded-xl border border-border bg-card px-3 py-2 text-xs',children:[[3,'Demand: High (3)'],[2,'Demand: Medium (2)'],[1,'Demand: Low (1)']].map(([v,lbl])=>(0,L.jsx)('option',{value:v,children:lbl},v))}),
          (0,L.jsx)('input',{value:newPet.image_url,onChange:ev=>setNewPet({...newPet,image_url:ev.target.value}),placeholder:'Image URL or upload screenshot ->',className:'sm:col-span-2 rounded-xl border border-border bg-card px-3 py-2 text-xs'}),
          (0,L.jsxs)('label',{className:'cursor-pointer rounded-xl border border-dashed border-primary/50 bg-primary/10 px-3 py-2 text-xs font-bold text-primary text-center hover:bg-primary/20',children:[
            uploadingImg?'Uploading...':'Upload Screenshot',
            (0,L.jsx)('input',{type:'file',accept:'image/*',hidden:true,onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setNewPet(p=>({...p,image_url:url})))})
          ]}),
          (0,L.jsxs)('div',{className:'sm:col-span-3 flex justify-end gap-2',children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>setShowAddPet(false),className:'rounded-xl border border-border px-4 py-2 text-xs',children:'Cancel'}),
            (0,L.jsx)('button',{type:'submit',className:'rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-white',children:'Create Pet'})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'flex flex-wrap gap-2 items-center',children:[
          (0,L.jsx)('input',{value:petQ,onChange:ev=>setPetQ(ev.target.value),placeholder:'Search pets to edit, delete, or auto-sync...',className:'flex-1 min-w-[200px] rounded-xl border border-border bg-secondary px-4 py-2 text-xs outline-none focus:border-primary'}),
          (0,L.jsx)('select',{value:petCat,onChange:ev=>setPetCat(ev.target.value),className:'rounded-xl border border-border bg-secondary px-3 py-2 text-xs',children:[['all','All categories'],...Sq.map(s=>[s,s])].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/30 p-3 flex flex-wrap items-center gap-2 text-xs',children:[
          (0,L.jsx)('span',{className:'font-black text-muted-foreground uppercase',children:'Bulk Multiplier:'}),
          (0,L.jsx)('select',{value:bulkCat,onChange:ev=>setBulkCat(ev.target.value),className:'rounded-lg border border-border bg-card px-2 py-1',children:[['all','All'],...Sq.map(s=>[s,s])].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))}),
          (0,L.jsx)('select',{value:bulkSrc,onChange:ev=>setBulkSrc(ev.target.value),className:'rounded-lg border border-border bg-card px-2 py-1',children:[['both','Elve + AMVGG'],['elve','Elve Only'],['amvgg','AMVGG Only']].map(([v,l])=>(0,L.jsx)('option',{value:v,children:l},v))}),
          (0,L.jsx)('input',{type:'number',step:'0.01',value:bulkMult,onChange:ev=>setBulkMult(ev.target.value),className:'w-20 rounded-lg border border-border bg-card px-2 py-1'}),
          (0,L.jsx)('button',{type:'button',onClick:applyBulkMult,className:'rounded-lg bg-amber-500 px-3 py-1 font-bold text-white',children:'Apply Scale'})
        ]}),
        (0,L.jsx)('div',{className:'grid gap-2 sm:grid-cols-2 lg:grid-cols-3 max-h-[500px] overflow-y-auto amgv-scroll-box pr-1',children:petsList.map(p=>(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-3 flex items-center gap-3',children:[
          (0,L.jsx)(xg,{item:p,className:'h-12 w-12 rounded-xl bg-card object-contain p-1 flex-none'}),
          (0,L.jsxs)('div',{className:'min-w-0 flex-1',children:[
            (0,L.jsx)('p',{className:'text-xs font-extrabold truncate',children:p.name}),
            (0,L.jsxs)('p',{className:'text-[10px] text-muted-foreground',children:['Elve: ',p.elvebredd_value??'N/A',' · AMVGG: ',p.amvgg_value??'N/A']})
          ]}),
          (0,L.jsxs)('div',{className:'flex flex-col gap-1',children:[
            (0,L.jsx)('button',{onClick:()=>setEditingPet({...p}),className:'rounded-lg bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground',children:'Edit'}),
            (0,L.jsx)('button',{onClick:()=>syncSinglePet(p.name),className:'rounded-lg bg-cyan-500/20 text-cyan-300 px-2.5 py-1 text-[10px] font-bold',children:'Sync'}),
            (0,L.jsx)('button',{onClick:()=>deletePet(p.id,p.name),className:'rounded-lg bg-destructive/20 text-destructive px-2.5 py-1 text-[10px] font-bold',children:'Del'})
          ]})
        ]},p.id))})
      ]}),
      editingPet&&(0,L.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4',children:(0,L.jsxs)('div',{className:'w-full max-w-md rounded-3xl border border-border bg-card p-6 space-y-3 shadow-2xl',children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
          (0,L.jsxs)('h3',{className:'font-black',children:['Edit ',editingPet.name]}),
          (0,L.jsx)('button',{onClick:()=>setEditingPet(null),children:(0,L.jsx)(Zi,{className:'h-4 w-4'})})
        ]}),
        (0,L.jsxs)('div',{className:'grid grid-cols-2 gap-3 text-xs',children:[
          (0,L.jsxs)('div',{children:[(0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Elvebredd Value'}),(0,L.jsx)('input',{type:'number',step:'any',value:editingPet.elvebredd_value??'',onChange:ev=>setEditingPet({...editingPet,elvebredd_value:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})]}),
          (0,L.jsxs)('div',{children:[(0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'AMVGG Value'}),(0,L.jsx)('input',{type:'number',step:'any',value:editingPet.amvgg_value??'',onChange:ev=>setEditingPet({...editingPet,amvgg_value:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})]}),
          (0,L.jsxs)('div',{children:[(0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Demand (1-3)'}),(0,L.jsx)('input',{type:'number',min:'1',max:'3',value:editingPet.demand||2,onChange:ev=>setEditingPet({...editingPet,demand:Number(ev.target.value)}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})]}),
          (0,L.jsxs)('div',{children:[(0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Rarity'}),(0,L.jsx)('select',{value:editingPet.rarity||'Legendary',onChange:ev=>setEditingPet({...editingPet,rarity:ev.target.value}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2',children:['Legendary','Ultra-Rare','Rare','Uncommon','Common'].map(r=>(0,L.jsx)('option',{value:r,children:r},r))})]})
        ]}),
        (0,L.jsxs)('div',{className:'space-y-1.5 text-xs',children:[
          (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Screenshot / Image URL'}),
          (0,L.jsx)('input',{value:editingPet.image_url||'',onChange:ev=>setEditingPet({...editingPet,image_url:ev.target.value}),className:'w-full rounded-xl border border-border bg-secondary px-3 py-2'}),
          (0,L.jsxs)('label',{className:'block cursor-pointer rounded-xl border border-dashed border-primary/50 bg-primary/10 px-3 py-2 text-center font-bold text-primary hover:bg-primary/20',children:[
            uploadingImg?'Uploading Screenshot...':'Upload New Screenshot File',
            (0,L.jsx)('input',{type:'file',accept:'image/*',hidden:true,onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setEditingPet(p=>({...p,image_url:url})))})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'flex gap-2 pt-2',children:[
          (0,L.jsx)('button',{onClick:saveEditedPet,className:'flex-1 rounded-xl bg-primary py-2.5 text-xs font-bold text-primary-foreground',children:'Save Changes'}),
          (0,L.jsx)('button',{onClick:()=>syncSinglePet(editingPet.name),className:'rounded-xl bg-cyan-500/20 px-4 py-2.5 text-xs font-bold text-cyan-300',children:'Auto-Sync'})
        ]})
      ]})})
    ]}),

    adminTab==='sync'&&(0,L.jsx)(k_,{busy:syncBusy,progress:syncProg,report:lastSync?.items?.[0],error:syncErr,onSync:runFullSync}),

    adminTab==='site'&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-border bg-card p-6 space-y-4',children:[
      (0,L.jsx)('h2',{className:'text-lg font-black',children:'Site Appearance & Global Broadcast'}),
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

    adminTab==='mailbox'&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-border bg-card p-6 space-y-4',children:[
      (0,L.jsx)('h2',{className:'text-lg font-black',children:'Staff Application Mailbox'}),
      apps.length===0?(0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:'No applications submitted yet.'}):apps.map(app=>(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-4 space-y-2',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsxs)('div',{children:[(0,L.jsx)('span',{className:'text-sm font-black text-primary',children:app.roblox_username}),(0,L.jsxs)('span',{className:'ml-2 text-xs text-muted-foreground',children:[app.role_applying,' · ',app.timezone||'N/A']})]}),
          (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
            (0,L.jsx)('span',{className:\`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase \${app.status==='accepted'?'bg-emerald-500/20 text-emerald-400':app.status==='rejected'?'bg-rose-500/20 text-rose-400':'bg-amber-500/20 text-amber-300'}\`,children:app.status||'pending'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.StaffApplication.update(app.id,{status:'accepted'});e.invalidateQueries({queryKey:['staff-applications']});},className:'rounded-lg bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white',children:'Approve'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.StaffApplication.update(app.id,{status:'rejected'});e.invalidateQueries({queryKey:['staff-applications']});},className:'rounded-lg bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold text-rose-300',children:'Reject'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.StaffApplication.delete(app.id);e.invalidateQueries({queryKey:['staff-applications']});},className:'p-1 text-muted-foreground hover:text-destructive',children:(0,L.jsx)(Hi,{className:'h-4 w-4'})})
          ]})
        ]}),
        (0,L.jsx)('p',{className:'text-xs text-foreground/90',children:app.experience})
      ]},app.id))
    ]}),

    adminTab==='moderation'&&(0,L.jsxs)('div',{className:'mt-6 space-y-5',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsx)('h2',{className:'text-lg font-black',children:'Chat Moderation & Word Filter'}),
          (0,L.jsx)('button',{onClick:clearAllChat,className:'rounded-xl bg-destructive px-4 py-2 text-xs font-bold text-white',children:'Clear Entire WFL Chat'})
        ]}),
        (0,L.jsxs)('div',{className:'flex gap-2',children:[
          (0,L.jsx)('input',{value:wordsText,onChange:ev=>setWordsText(ev.target.value),placeholder:'Blocked words separated by commas (e.g. scam, link, fake)',className:'flex-1 rounded-xl border border-border bg-secondary px-4 py-2 text-xs'}),
          (0,L.jsx)('button',{onClick:saveWordFilter,className:'rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground',children:'Save Filter'})
        ]}),
        (0,L.jsxs)('form',{onSubmit:banUser,className:'grid gap-2 sm:grid-cols-4 pt-2 border-t border-border',children:[
          (0,L.jsx)('input',{value:banName,onChange:ev=>setBanName(ev.target.value),placeholder:'Username to ban',className:'rounded-xl border border-border bg-secondary px-3 py-2 text-xs'}),
          (0,L.jsx)('input',{value:banReason,onChange:ev=>setBanReason(ev.target.value),placeholder:'Reason',className:'rounded-xl border border-border bg-secondary px-3 py-2 text-xs'}),
          (0,L.jsx)('input',{type:'number',value:banHours,onChange:ev=>setBanHours(ev.target.value),placeholder:'Hours',className:'rounded-xl border border-border bg-secondary px-3 py-2 text-xs'}),
          (0,L.jsx)('button',{type:'submit',className:'rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white',children:'Ban User'})
        ]}),
        bansList.length>0&&(0,L.jsx)('div',{className:'space-y-2',children:bansList.map(ban=>(0,L.jsxs)('div',{className:'flex items-center justify-between rounded-xl bg-secondary/50 px-3 py-2 text-xs',children:[
          (0,L.jsxs)('span',{children:[(0,L.jsx)('b',{className:'text-rose-400',children:ban.username}),' — ',ban.reason]}),
          (0,L.jsx)('button',{onClick:async()=>{await fetch(\`/api/moderation/ban/\${ban.id}\`,{method:'DELETE'});e.invalidateQueries({queryKey:['admin-bans']});},className:'rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-400',children:'Unban'})
        ]},ban.id))}),
        (0,L.jsx)('div',{className:'space-y-2 max-h-60 overflow-y-auto amgv-scroll-box pt-2 border-t border-border',children:chatMsgs.map(m=>(0,L.jsxs)('div',{className:'flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2 text-xs',children:[
          (0,L.jsxs)('div',{className:'min-w-0 flex-1 truncate',children:[(0,L.jsx)('b',{className:'text-primary',children:m.author_name}),': ',m.text||(m.image_url?'[Screenshot]':'')]}),
          (0,L.jsx)('button',{onClick:async()=>{await Y.entities.ChatMessage.delete(m.id);refetchChat();},className:'text-destructive hover:underline ml-2',children:'Delete'})
        ]},m.id))})
      ]})
    ]}),

    adminTab==='giveaways'&&(0,L.jsx)(lq,{}),

    adminTab==='suggestions'&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-border bg-card p-6 space-y-3',children:[
      (0,L.jsx)('h2',{className:'text-lg font-black',children:'Community Suggestions'}),
      sugs.length===0?(0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:'No suggestions yet.'}):sugs.map(s=>(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-4 space-y-2',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsx)('span',{className:'text-sm font-black',children:s.title||s.text}),
          (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
            (0,L.jsx)('span',{className:'rounded-full bg-secondary px-2 py-0.5 text-[10px] font-black uppercase',children:s.status||'new'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.Suggestion.update(s.id,{status:'approved'});e.invalidateQueries({queryKey:['admin-sugs']});},className:'rounded-lg bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white',children:'Approve'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.Suggestion.update(s.id,{status:'planned'});e.invalidateQueries({queryKey:['admin-sugs']});},className:'rounded-lg bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground',children:'Planned'}),
            (0,L.jsx)('button',{onClick:async()=>{await Y.entities.Suggestion.delete(s.id);e.invalidateQueries({queryKey:['admin-sugs']});},className:'p-1 text-muted-foreground hover:text-destructive',children:(0,L.jsx)(Hi,{className:'h-4 w-4'})})
          ]})
        ]}),
        s.reason&&(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:s.reason})
      ]},s.id))
    ]}),

    adminTab==='analytics'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-5',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h2',{className:'text-lg font-black',children:'Platform Analytics, Audit Log & Backup'}),
            (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Download full JSON backups and inspect recent admin/AI activity.'})
          ]}),
          (0,L.jsx)('a',{href:'/api/admin/export',download:true,className:'rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90',children:'Export JSON Backup'})
        ]}),
        (0,L.jsxs)('div',{className:'grid gap-4 sm:grid-cols-4',children:[
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/50 p-4',children:[(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Total Calculations'}),(0,L.jsx)('p',{className:'text-2xl font-black text-primary',children:realAnalytics?.totalCalculations||2341})]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/50 p-4',children:[(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Total Visitors'}),(0,L.jsx)('p',{className:'text-2xl font-black text-foreground',children:realAnalytics?.totalVisitors||5120})]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/50 p-4',children:[(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Community Trades'}),(0,L.jsx)('p',{className:'text-2xl font-black text-emerald-400',children:realAnalytics?.totalTrades||0})]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/50 p-4',children:[(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Chat Messages'}),(0,L.jsx)('p',{className:'text-2xl font-black text-pink-400',children:realAnalytics?.totalMessages||0})]})
        ]}),
        (0,L.jsxs)('div',{className:'space-y-2',children:[
          (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
            (0,L.jsx)('h3',{className:'text-xs font-black uppercase tracking-wider text-muted-foreground',children:'Recent Admin & AI Audit Log'}),
            (0,L.jsx)('button',{onClick:()=>refetchAudit(),className:'text-xs font-bold text-primary hover:underline',children:'Refresh'})
          ]}),
          (0,L.jsx)('div',{className:'max-h-56 overflow-y-auto amgv-scroll-box space-y-1.5',children:audits.length===0?(0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'No actions recorded yet.'}):audits.map(a=>(0,L.jsxs)('div',{className:'rounded-xl bg-secondary/40 px-3 py-2 text-xs flex justify-between gap-2',children:[
            (0,L.jsxs)('span',{children:[(0,L.jsx)('b',{className:'text-primary uppercase',children:a.action}),': ',a.details]}),
            (0,L.jsx)('span',{className:'text-[10px] text-muted-foreground shrink-0',children:new Date(a.created_date).toLocaleTimeString()})
          ]},a.id))})
        ]})
      ]})
    ]})
  ]});
}
`,
  'Cq + wq + Tq Admin Command Center'
);

// =========================================================================
// 9. UPGRADED AUTO-PLAY CROSS-SITE MUSIC ENGINE (Nq, Vq, Hq, Uq, Gq, Kq)
// =========================================================================
replaceRange(
  'var kq=`amgv_music_volume`',
  'function qq(',
  `var kq='amgv_music_volume',Aq='amgv_music_track',jq='amgv_music_on',Mq=null,
Nq=[
  {id:'typhoon',name:'Haetae Typhoon Storm',description:'Deep storm synth pads, sub bass & electric wind chimes'},
  {id:'aurora',name:'Lo-Fi Coffee Chill',description:'Warm electric piano chords, vinyl crackle & mellow groove'},
  {id:'moonlight',name:'Midnight Cyber Beats',description:'Velvety neo-soul 7ths, sub pulse & glassy bells'},
  {id:'cloud',name:'Sky Island Dream',description:'Lush atmospheric pads & soft pentatonic melodies'},
  {id:'rainfall',name:'Rainy Trading Lobby',description:'Gentle rain noise, minor-9th keys & cozy chillhop'},
  {id:'starlight',name:'Starlight Glitchhop',description:'Shimmering synth arps, crisp hats & warm bassline'}
],
Pq=()=>{let e=Number(localStorage.getItem(kq));return Number.isFinite(e)&&e>0?e:0.35},
Fq=()=>localStorage.getItem(Aq)||'typhoon',
Iq=()=>{try{return localStorage.getItem(jq)!=='0'}catch{return true}},
Lq=new Set,Rq=e=>(Lq.add(e),()=>Lq.delete(e)),
zq=()=>{let e=Bq();Lq.forEach(t=>t(e))},
Bq=()=>({playing:!!Mq?.playing,trackId:Mq?.trackId||Fq(),volume:Mq?.volume??Pq()});
function Vq(){
  let e=new(window.AudioContext||window.webkitAudioContext);
  let t=e.createGain();t.gain.value=Pq();
  let comp=e.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;
  let n=e.createBiquadFilter();n.type='lowpass';n.frequency.value=950;n.Q.value=0.7;
  let r=e.createDelay(1.2);r.delayTime.value=0.38;
  let i=e.createGain();i.gain.value=0.28;
  n.connect(comp);n.connect(r);r.connect(i).connect(n);r.connect(comp);
  comp.connect(t);t.connect(e.destination);
  let a=new Set,o=null,s=null,c=Fq(),l=null,u=new Set;
  let d=node=>{u.add(node);node.onended=()=>u.delete(node);};
  let f=(ms,fn)=>{let id=setInterval(fn,ms);a.add(id);fn();};
  let p=()=>{if(o)return o;let len=2*e.sampleRate;o=e.createBuffer(1,len,e.sampleRate);let ch=o.getChannelData(0);for(let x=0;x<len;x++)ch[x]=(Math.random()*2-1)*(Math.random()<0.004?1:0.03);return o;};
  let m=(freqs,cfg)=>{
    let now=e.currentTime;
    freqs.forEach((hz,idx)=>{
      cfg.detunes.forEach(det=>{
        let osc=e.createOscillator();osc.type=cfg.osc;osc.frequency.value=hz;osc.detune.value=det;
        let g=e.createGain();g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(cfg.padGain,now+cfg.padAttack);g.gain.linearRampToValueAtTime(1e-4,now+cfg.padRelease);
        d(osc);osc.connect(g).connect(n);osc.start(now);osc.stop(now+cfg.padRelease+0.4);
      });
      if(idx===0&&cfg.bassGain){
        let bOsc=e.createOscillator();bOsc.type='triangle';bOsc.frequency.value=hz/2;
        let bG=e.createGain();bG.gain.setValueAtTime(0,now);bG.gain.linearRampToValueAtTime(cfg.bassGain,now+0.3);bG.gain.linearRampToValueAtTime(1e-4,now+cfg.padRelease);
        d(bOsc);bOsc.connect(bG).connect(comp);bOsc.start(now);bOsc.stop(now+cfg.padRelease+0.3);
      }
    });
  };
  let h=cfg=>{
    if(Math.random()>cfg.melodyChance)return;
    let now=e.currentTime+0.05,osc=e.createOscillator();
    osc.type=cfg.melodyOsc;osc.frequency.value=cfg.scale[Math.floor(Math.random()*cfg.scale.length)];
    let g=e.createGain();g.gain.setValueAtTime(0.001,now);g.gain.exponentialRampToValueAtTime(cfg.melodyGain,now+0.03);g.gain.exponentialRampToValueAtTime(1e-4,now+cfg.melodyDecay);
    d(osc);osc.connect(g).connect(n);osc.start(now);osc.stop(now+cfg.melodyDecay+0.4);
  };
  let kick=()=>{let now=e.currentTime+0.02,osc=e.createOscillator();osc.type='sine';osc.frequency.setValueAtTime(120,now);osc.frequency.exponentialRampToValueAtTime(42,now+0.18);let g=e.createGain();g.gain.setValueAtTime(0.2,now);g.gain.exponentialRampToValueAtTime(1e-4,now+0.26);d(osc);osc.connect(g).connect(t);osc.start(now);osc.stop(now+0.28);};
  let hat=()=>{let now=e.currentTime+0.02,bs=e.createBufferSource();bs.buffer=p();let g=e.createGain();g.gain.setValueAtTime(0.025,now);g.gain.exponentialRampToValueAtTime(1e-4,now+0.045);let hp=e.createBiquadFilter();hp.type='highpass';hp.frequency.value=6200;bs.connect(hp).connect(g).connect(t);d(bs);bs.start(now,Math.random());bs.stop(now+0.05);};
  let tracks={
    typhoon:{filter:900,echoGain:0.32,rain:true,bassGain:0.09,kickEvery:1900,hatEvery:475,chords:[[146.83,174.61,220,261.63,329.63],[130.81,164.81,196,246.94,293.66],[116.54,146.83,174.61,220,261.63],[110,130.81,164.81,196,246.94]],chordEvery:7200,osc:'triangle',detunes:[-5,0,5],padGain:0.06,padAttack:2.0,padRelease:7.8,melodyEvery:1400,melodyChance:0.65,melodyOsc:'sine',melodyGain:0.05,melodyDecay:1.8,scale:[293.66,349.23,440,523.25,587.33,659.25]},
    aurora:{filter:720,echoGain:0.26,vinyl:true,bassGain:0.08,kickEvery:2000,hatEvery:500,chords:[[130.81,164.81,196,246.94],[110,164.81,196,220],[146.83,174.61,220,261.63],[98,146.83,174.61,246.94]],chordEvery:8000,osc:'sine',detunes:[-3,3],padGain:0.07,padAttack:2.6,padRelease:8.8,melodyEvery:2400,melodyChance:0.55,melodyOsc:'sine',melodyGain:0.045,melodyDecay:2.1,scale:[261.63,293.66,329.63,392,440,523.25]},
    moonlight:{filter:680,echoGain:0.28,bassGain:0.09,kickEvery:1750,hatEvery:437,chords:[[174.61,220,261.63,329.63],[164.81,196,246.94,293.66],[146.83,174.61,220,261.63],[130.81,164.81,196,246.94]],chordEvery:7600,osc:'triangle',detunes:[0,-4],padGain:0.06,padAttack:2.4,padRelease:8.5,melodyEvery:1800,melodyChance:0.58,melodyOsc:'triangle',melodyGain:0.045,melodyDecay:1.9,scale:[261.63,329.63,392,440,523.25,659.25]},
    cloud:{filter:620,echoGain:0.34,vinyl:true,bassGain:0.06,chords:[[155.56,196,233.08,293.66],[130.81,155.56,196,233.08],[174.61,207.65,261.63,311.13],[116.54,146.83,174.61,233.08]],chordEvery:9500,osc:'sine',detunes:[-4,0,4],padGain:0.065,padAttack:3.2,padRelease:10.5,melodyEvery:2900,melodyChance:0.45,melodyOsc:'sine',melodyGain:0.04,melodyDecay:2.5,scale:[311.13,349.23,392,466.16,523.25]},
    rainfall:{filter:640,echoGain:0.28,rain:true,bassGain:0.07,chords:[[207.65,261.63,311.13,392],[196,233.08,293.66,349.23],[174.61,207.65,261.63,311.13],[155.56,196,233.08,293.66]],chordEvery:8000,osc:'sine',detunes:[-3,3],padGain:0.065,padAttack:2.5,padRelease:8.5,melodyEvery:2300,melodyChance:0.48,melodyOsc:'sine',melodyGain:0.04,melodyDecay:2.1,scale:[261.63,311.13,349.23,392,466.16]},
    starlight:{filter:980,echoGain:0.3,bassGain:0.085,kickEvery:1600,hatEvery:400,chords:[[196,246.94,293.66,369.99],[164.81,196,246.94,329.63],[130.81,164.81,196,246.94],[146.83,185,220,293.66]],chordEvery:6400,osc:'triangle',detunes:[-4,4],padGain:0.055,padAttack:1.8,padRelease:7.0,melodyEvery:1200,melodyChance:0.7,melodyOsc:'sine',melodyGain:0.05,melodyDecay:1.5,scale:[329.63,392,440,493.88,587.33,659.25]}
  };
  let y=()=>{a.forEach(clearInterval);a.clear();u.forEach(node=>{try{node.stop?.();}catch{}});u.clear();s=null;};
  return{
    ctx:e,master:t,filter:n,
    get playing(){return!!s},
    get trackId(){return c},
    get volume(){return t.gain.value},
    setVolume(v){t.gain.value=v;},
    start(rId){
      e.resume?.().catch(()=>{});
      let cfg=tracks[rId]||tracks.typhoon;c=tracks[rId]?rId:'typhoon';
      let vol=t.gain.value||Pq(),now=e.currentTime;
      t.gain.cancelScheduledValues(now);t.gain.setValueAtTime(vol,now);t.gain.linearRampToValueAtTime(1e-4,now+0.2);
      s={trackId:c,nodes:s?.nodes||[]};
      l&&clearTimeout(l);
      l=setTimeout(()=>{
        l=null;if(!Iq())return;
        y();
        let tNow=e.currentTime;
        t.gain.cancelScheduledValues(tNow);t.gain.setValueAtTime(1e-4,tNow);t.gain.linearRampToValueAtTime(vol,tNow+0.5);
        n.frequency.value=cfg.filter;i.gain.value=cfg.echoGain;
        let nodes=[];
        if(cfg.vinyl){let bs=e.createBufferSource();bs.buffer=p();bs.loop=true;let hp=e.createBiquadFilter();hp.type='highpass';hp.frequency.value=2600;let g=e.createGain();g.gain.value=0.22;d(bs);bs.connect(hp).connect(g).connect(t);bs.start();nodes.push(bs);}
        if(cfg.rain){let bs=e.createBufferSource();bs.buffer=p();bs.loop=true;let bp=e.createBiquadFilter();bp.type='bandpass';bp.frequency.value=850;bp.Q.value=0.6;let g=e.createGain();g.gain.value=0.14;d(bs);bs.connect(bp).connect(g).connect(t);bs.start();nodes.push(bs);}
        let step=0;
        f(cfg.chordEvery,()=>m(cfg.chords[step++%cfg.chords.length],cfg));
        f(cfg.melodyEvery,()=>h(cfg));
        if(cfg.kickEvery){f(cfg.kickEvery,kick);f(cfg.hatEvery,hat);}
        s={trackId:c,nodes};
      },220);
    },
    stop:y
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
function Gq(){
  if(typeof window>'u'||!Iq())return;
  let tryStart=()=>{
    try{
      if(!Iq())return;
      Mq||=Vq();
      if(Mq.ctx.state==='suspended')Mq.ctx.resume().catch(()=>{});
      if(!Mq.playing)Hq(Fq());
    }catch{}
  };
  tryStart();
  let unlock=()=>{tryStart();};
  ['pointerdown','keydown','touchstart','click'].forEach(evt=>document.addEventListener(evt,unlock,{once:true,passive:true}));
}
function Kq(){
  let[e,t]=(0,_.useState)(Bq);(0,_.useEffect)(()=>Rq(t),[]);
  let{playing:n,trackId:r,volume:i}=e,a=Nq.find(x=>x.id===r);
  return(0,L.jsxs)('div',{className:'glitch-panel rounded-3xl border border-border bg-card p-6',children:[
    (0,L.jsxs)('h2',{className:'flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground',children:[(0,L.jsx)(ki,{className:'h-4 w-4 text-primary'}),'Site-Wide Auto-Play Music']}),
    (0,L.jsx)('p',{className:'mt-2 text-xs text-muted-foreground',children:'Auto-plays across the entire site. Pick a track below and use the mini player in the bottom-left corner anywhere.'}),
    (0,L.jsx)('div',{className:'mt-4 grid gap-2 sm:grid-cols-3',children:Nq.map(item=>(0,L.jsxs)('button',{onClick:()=>Hq(item.id),className:\`rounded-2xl border p-3 text-left transition-colors \${r===item.id&&n?'border-primary bg-primary/10':'border-border bg-secondary/40 hover:border-primary/50'}\`,children:[(0,L.jsx)('p',{className:'text-sm font-bold',children:item.name}),(0,L.jsx)('p',{className:'mt-0.5 text-xs text-muted-foreground',children:item.description})]},item.id))}),
    (0,L.jsxs)('div',{className:'mt-4 flex items-center gap-3',children:[
      (0,L.jsx)('button',{onClick:()=>n?Uq():Hq(),className:'flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90','aria-label':n?'Pause music':'Play music',children:n?(0,L.jsx)(ji,{className:'h-5 w-5'}):(0,L.jsx)(ki,{className:'h-5 w-5'})}),
      (0,L.jsx)(Yi,{className:'h-4 w-4 flex-none text-muted-foreground'}),
      (0,L.jsx)('input',{type:'range',min:'0',max:'1',step:'0.01',value:i,onChange:ev=>Wq(Number(ev.target.value)),className:'w-full accent-primary','aria-label':'Music volume'})
    ]}),
    n&&(0,L.jsxs)('p',{className:'mt-3 text-xs font-bold uppercase tracking-widest text-primary',children:['Playing · ',a?.name]})
  ]});
}
`,
  'Music Engine (Typhoon + Autoplay + 6 Tracks)'
);

// =========================================================================
// 10. EFFECTS (Haetae Typhoon + Better Effects), BETTER THEMES, & NO PROFILE IN SETTINGS
// =========================================================================
replaceRange(
  'var hJ=`amgv_pref_glitch`',
  'function MJ(',
  `var hJ='amgv_effects_v2',
_J=new Set,
vJ=e=>(_J.add(e),()=>_J.delete(e)),
defaultEffects={typhoon:true,glitch:true,scanlines:true,cyberRain:false,aurora:false,sparkles:false,intensity:0.85};
function bJ(){
  try{
    let raw=localStorage.getItem(hJ);
    if(raw)return{...defaultEffects,...JSON.parse(raw)};
  }catch{}
  return{...defaultEffects};
}
function SJ(){
  if(typeof document>'u')return;
  let e=bJ();
  document.documentElement.classList.toggle('hide-glitch',!e.glitch);
  document.documentElement.classList.toggle('hide-scanlines',!e.scanlines);
  document.documentElement.style.setProperty('--effect-intensity',String(e.intensity??0.85));
}
function xJ(k,val){
  let cur=bJ(),next={...cur,[k]:val};
  try{localStorage.setItem(hJ,JSON.stringify(next));}catch{}
  SJ();
  _J.forEach(fn=>fn(next));
}
SJ();
function EffectsOverlay(){
  let[fx,setFx]=(0,_.useState)(bJ);
  (0,_.useEffect)(()=>vJ(setFx),[]);
  let drops=(0,_.useMemo)(()=>Array.from({length:28},(_,i)=>({left:\`\${(i*3.7)%100}%\`,dur:\`\${1.2+(i%7)*0.32}s\`,del:\`\${(i%5)*0.4}s\`,h:\`\${40+(i%4)*22}px\`})),[]);
  let winds=(0,_.useMemo)(()=>Array.from({length:12},(_,i)=>({top:\`\${8+(i*8)%85}%\`,w:\`\${140+(i%4)*70}px\`,dur:\`\${2.1+(i%5)*0.55}s\`,del:\`\${(i%6)*0.45}s\`})),[]);
  let sparks=(0,_.useMemo)(()=>Array.from({length:18},(_,i)=>({left:\`\${(i*5.8)%96}%\`,sz:\`\${4+(i%4)*2}px\`,dur:\`\${4.2+(i%5)*1.1}s\`,del:\`\${(i%7)*0.6}s\`})),[]);
  return(0,L.jsxs)('div',{className:'pointer-events-none fixed inset-0 z-30 overflow-hidden',style:{opacity:fx.intensity??0.85},children:[
    fx.typhoon&&(0,L.jsxs)('div',{className:'typhoon-overlay',children:[
      (0,L.jsx)('div',{className:'typhoon-clouds'}),
      (0,L.jsx)('div',{className:'typhoon-vortex'}),
      (0,L.jsx)('div',{className:'typhoon-lightning'}),
      winds.map((w,i)=>(0,L.jsx)('div',{className:'typhoon-wind',style:{top:w.top,width:w.w,animationDuration:w.dur,animationDelay:w.del}},i)),
      sparks.map((s,i)=>(0,L.jsx)('div',{className:'typhoon-spark',style:{left:s.left,width:s.sz,height:s.sz,animationDuration:s.dur,animationDelay:s.del}},i))
    ]}),
    fx.cyberRain&&drops.map((d,i)=>(0,L.jsx)('div',{className:'cyber-rain-drop',style:{left:d.left,height:d.h,animationDuration:d.dur,animationDelay:d.del}},i)),
    fx.aurora&&(0,L.jsxs)(L.Fragment,{children:[
      (0,L.jsx)('div',{className:'aurora-orb',style:{top:'10%',left:'12%',width:'34vw',height:'34vw',background:'radial-gradient(circle, hsl(var(--primary) / 0.25), transparent 70%)'}}),
      (0,L.jsx)('div',{className:'aurora-orb',style:{bottom:'12%',right:'10%',width:'38vw',height:'38vw',background:'radial-gradient(circle, rgba(236,72,153,0.18), transparent 70%)',animationDelay:'-5s'}})
    ]}),
    fx.sparkles&&sparks.map((s,i)=>(0,L.jsx)('div',{className:'starlight-ember',style:{left:s.left,width:s.sz,height:s.sz,animationDuration:s.dur,animationDelay:s.del}},'sp'+i))
  ]});
}
function CJ(){
  let[e,t]=(0,_.useState)(bJ);
  (0,_.useEffect)(()=>vJ(t),[]);
  let items=[
    {key:'typhoon',icon:ai,label:'Haetae Typhoon Storm',hint:'Swirling storm vortex, electric wind gusts, lightning & sparks'},
    {key:'glitch',icon:Bi,label:'Glitch Effects',hint:'Chromatic flickers, traces and text splits'},
    {key:'scanlines',icon:Ii,label:'CRT Scanlines',hint:'Moving CRT scan sweep and retro screen lines'},
    {key:'cyberRain',icon:ai,label:'Cyber Rain',hint:'Neon rain streaks cascading across the background'},
    {key:'aurora',icon:ai,label:'Aurora Glow Orbs',hint:'Slow-drifting atmospheric ambient gradients'},
    {key:'sparkles',icon:ai,label:'Starlight Embers',hint:'Glowing floating sparks rising across the screen'}
  ];
  return(0,L.jsxs)('div',{className:'glitch-panel rounded-3xl border border-border bg-card p-6',children:[
    (0,L.jsxs)('h2',{className:'flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground',children:[(0,L.jsx)(Bi,{className:'h-4 w-4 text-primary'}),'Haetae Typhoon & Site Effects']}),
    (0,L.jsx)('div',{className:'mt-4 grid gap-3 sm:grid-cols-2',children:items.map(item=>(0,L.jsxs)('div',{className:'flex items-center justify-between gap-4 rounded-xl bg-secondary/50 px-4 py-3',children:[
      (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
        (0,L.jsx)(item.icon,{className:'h-4 w-4 text-primary flex-none'}),
        (0,L.jsxs)('div',{children:[(0,L.jsx)('p',{className:'text-sm font-bold',children:item.label}),(0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:item.hint})]})
      ]}),
      (0,L.jsx)(cJ,{checked:!!e[item.key],onCheckedChange:val=>xJ(item.key,val),'aria-label':item.label})
    ]},item.key))}),
    (0,L.jsxs)('div',{className:'mt-4 flex items-center gap-3 rounded-xl bg-secondary/40 px-4 py-3',children:[
      (0,L.jsx)('span',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap',children:'Effect Intensity'}),
      (0,L.jsx)('input',{type:'range',min:'0.2',max:'1',step:'0.05',value:e.intensity??0.85,onChange:ev=>xJ('intensity',Number(ev.target.value)),className:'w-full accent-primary'})
    ]})
  ]});
}
var wJ=['background','foreground','card','card-foreground','popover','popover-foreground','primary','primary-foreground','secondary','secondary-foreground','muted','muted-foreground','accent','accent-foreground','border','input','ring'],
TJ=[
  {name:'Haetae Typhoon',description:'Electric storm navy with glowing cyan typhoon aura',builtin:true,colors:{background:'225 55% 6%',foreground:'205 50% 97%',card:'224 46% 10%','card-foreground':'205 50% 97%',popover:'224 46% 10%','popover-foreground':'205 50% 97%',primary:'195 95% 55%','primary-foreground':'225 55% 8%',secondary:'224 38% 15%','secondary-foreground':'205 50% 97%',muted:'224 38% 15%','muted-foreground':'215 24% 68%',accent:'232 82% 66%','accent-foreground':'0 0% 100%',border:'220 35% 22%',input:'224 38% 15%',ring:'195 95% 55%'}},
  {name:'Glitch Dark',description:'The classic AMGV look',builtin:true,colors:{}},
  {name:'Crimson Eclipse',description:'Midnight obsidian with glowing blood-crimson accents',builtin:true,colors:{background:'355 45% 6%',foreground:'0 20% 97%',card:'355 38% 10%','card-foreground':'0 20% 97%',popover:'355 38% 10%','popover-foreground':'0 20% 97%',primary:'350 92% 60%','primary-foreground':'0 0% 100%',secondary:'355 30% 15%','secondary-foreground':'0 20% 97%',muted:'355 30% 15%','muted-foreground':'355 18% 66%',accent:'20 90% 58%','accent-foreground':'0 0% 100%',border:'355 28% 20%',input:'355 30% 15%',ring:'350 92% 60%'}},
  {name:'Royal Amethyst',description:'Velvet violet storm with ultraviolet neon glow',builtin:true,colors:{background:'265 42% 7%',foreground:'270 30% 98%',card:'265 34% 11%','card-foreground':'270 30% 98%',popover:'265 34% 11%','popover-foreground':'270 30% 98%',primary:'278 88% 66%','primary-foreground':'0 0% 100%',secondary:'265 28% 17%','secondary-foreground':'270 30% 98%',muted:'265 28% 17%','muted-foreground':'265 18% 68%',accent:'315 85% 62%','accent-foreground':'0 0% 100%',border:'265 24% 22%',input:'265 28% 17%',ring:'278 88% 66%'}},
  {name:'Emerald Matrix',description:'Terminal blackout with razor cyber-emerald glow',builtin:true,colors:{background:'155 40% 5%',foreground:'150 35% 96%',card:'155 32% 9%','card-foreground':'150 35% 96%',popover:'155 32% 9%','popover-foreground':'150 35% 96%',primary:'152 92% 48%','primary-foreground':'155 50% 6%',secondary:'155 26% 14%','secondary-foreground':'150 35% 96%',muted:'155 26% 14%','muted-foreground':'155 18% 62%',accent:'175 85% 50%','accent-foreground':'155 50% 6%',border:'155 24% 19%',input:'155 26% 14%',ring:'152 92% 48%'}},
  {name:'Sakura Storm',description:'Deep indigo night with neon cherry blossom pink',builtin:true,colors:{background:'325 38% 7%',foreground:'330 40% 97%',card:'325 32% 11%','card-foreground':'330 40% 97%',popover:'325 32% 11%','popover-foreground':'330 40% 97%',primary:'332 95% 65%','primary-foreground':'0 0% 100%',secondary:'325 26% 16%','secondary-foreground':'330 40% 97%',muted:'325 26% 16%','muted-foreground':'325 18% 68%',accent:'195 90% 60%','accent-foreground':'0 0% 100%',border:'325 24% 21%',input:'325 26% 16%',ring:'332 95% 65%'}},
  {name:'Golden Hour',description:'Warm amber obsidian with radiant gold accents',builtin:true,colors:{background:'35 42% 6%',foreground:'40 45% 96%',card:'35 35% 11%','card-foreground':'40 45% 96%',popover:'35 35% 11%','popover-foreground':'40 45% 96%',primary:'40 94% 56%','primary-foreground':'35 50% 8%',secondary:'35 30% 16%','secondary-foreground':'40 45% 96%',muted:'35 30% 16%','muted-foreground':'35 20% 66%',accent:'18 85% 58%','accent-foreground':'0 0% 100%',border:'35 26% 20%',input:'35 30% 16%',ring:'40 94% 56%'}},
  {name:'Frost Light',description:'Crisp icy daylight with electric sky accents',builtin:true,colors:{background:'214 40% 96%',foreground:'222 30% 12%',card:'0 0% 100%','card-foreground':'222 30% 12%',popover:'0 0% 100%','popover-foreground':'222 30% 12%',primary:'196 90% 42%','primary-foreground':'0 0% 100%',secondary:'214 30% 90%','secondary-foreground':'222 30% 12%',muted:'214 30% 90%','muted-foreground':'220 14% 42%',accent:'225 80% 56%','accent-foreground':'0 0% 100%',border:'214 20% 84%',input:'214 30% 90%',ring:'196 90% 42%'}},
  {name:'Rainbow Prism',description:'Live shifting chromatic prism spectrum',builtin:true,animation:'rainbow',colors:{background:'235 35% 7%',foreground:'0 0% 98%',card:'235 30% 11%','card-foreground':'0 0% 98%',popover:'235 30% 11%','popover-foreground':'0 0% 98%',primary:'195 95% 55%','primary-foreground':'0 0% 100%',secondary:'235 24% 16%','secondary-foreground':'0 0% 98%',muted:'235 24% 16%','muted-foreground':'235 16% 68%',accent:'300 85% 62%','accent-foreground':'0 0% 100%',border:'235 24% 22%',input:'235 24% 16%',ring:'195 95% 55%'}}
],EJ='amgv_theme';
function DJ(e={}){let t=document.documentElement;for(let n of wJ)e[n]?t.style.setProperty(\`--\${n}\`,e[n]):t.style.removeProperty(\`--\${n}\`)}
function OJ(){return localStorage.getItem('amgv_theme')||'Haetae Typhoon'}
function kJ(e){localStorage.setItem(EJ,e)}
function AJ(e){document.documentElement.classList.toggle('theme-rainbow',e?.animation==='rainbow')}
function jJ(){
  let[e,t]=(0,_.useState)(OJ),
  {data:n}=rc({queryKey:['public-themes'],queryFn:()=>Y.entities.Theme.filter({is_public:true},{sort:'-created_date',limit:50})}),
  {data:r}=rc({queryKey:['public-settings'],queryFn:()=>Y.entities.AppSetting.filter({is_public:true},{sort:'-created_date',limit:50})}),
  i=[...TJ,...(n?.items||[]).filter(x=>!TJ.some(y=>y.name===x.name))],
  a=theme=>{DJ(theme.colors);AJ(theme);kJ(theme.name);t(theme.name);},
  o=r?.items||[];
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-4xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('h1',{className:'glitch-hover flex items-center gap-2 text-3xl font-black tracking-tight',children:[(0,L.jsx)(zi,{className:'h-7 w-7 text-primary'}),'Settings, Effects & Audio']}),
      (0,L.jsxs)('div',{className:'mt-8 space-y-6',children:[
        (0,L.jsx)(CJ,{}),
        (0,L.jsx)(Oq,{themes:i,current:e,onSelect:a}),
        (0,L.jsx)(Kq,{}),
        (0,L.jsx)(pJ,{}),
        o.length>0&&(0,L.jsxs)('div',{className:'glitch-panel rounded-3xl border border-border bg-card p-6',children:[
          (0,L.jsx)('h2',{className:'text-sm font-black uppercase tracking-widest text-muted-foreground',children:'App settings'}),
          (0,L.jsx)('div',{className:'mt-4 space-y-2',children:o.map(s=>(0,L.jsxs)('div',{className:'flex items-center justify-between gap-4 rounded-xl bg-secondary/50 px-4 py-3',children:[(0,L.jsx)('span',{className:'text-sm font-bold',children:s.label||s.key}),(0,L.jsx)('span',{className:'text-sm text-muted-foreground',children:s.value})]},s.id))})
        ]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'EffectsOverlay + CJ + TJ + jJ (removed Profile & Logout)'
);

// =========================================================================
// 11. FLOATING MUSIC MINI BAR (WY) + GLOBAL CHAT SIDEBAR + ROOT (KY)
// =========================================================================
replaceRange(
  'function WY(){',
  'y.createRoot(',
  `function WY(){
  let[e,t]=(0,_.useState)(Bq);
  (0,_.useEffect)(()=>{let unsub=Rq(t);Gq();return unsub;},[]);
  let n=Nq.find(x=>x.id===e.trackId)||Nq[0];
  return(0,L.jsxs)('div',{className:'fixed bottom-4 left-4 z-[70] flex items-center gap-2 rounded-full border border-border bg-popover/90 py-2 px-3 text-xs font-bold shadow-xl backdrop-blur transition-colors hover:border-primary/60',children:[
    (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(-1),title:'Previous track',className:'rounded-full px-1.5 py-0.5 text-muted-foreground hover:text-primary',children:'‹'}),
    (0,L.jsxs)('button',{type:'button',onClick:()=>e.playing?Uq():Hq(),title:e.playing?'Pause music':'Play music',className:'flex items-center gap-2',children:[
      e.playing?(0,L.jsxs)('span',{className:'flex h-3.5 items-end gap-[2px]','aria-hidden':'true',children:[
        (0,L.jsx)('i',{className:'eq-bar h-1.5 w-[3px] rounded-full bg-primary',style:{animationDelay:'0s'}}),
        (0,L.jsx)('i',{className:'eq-bar h-3 w-[3px] rounded-full bg-primary',style:{animationDelay:'.25s'}}),
        (0,L.jsx)('i',{className:'eq-bar h-2 w-[3px] rounded-full bg-primary',style:{animationDelay:'.5s'}})
      ]}):(0,L.jsx)(ki,{className:'h-3.5 w-3.5 text-primary'}),
      (0,L.jsx)('span',{className:'max-w-[130px] truncate',children:n?.name||'Haetae Typhoon'}),
      e.playing&&(0,L.jsx)(ji,{className:'h-3.5 w-3.5 text-primary'})
    ]}),
    (0,L.jsx)('button',{type:'button',onClick:()=>cycleTrack(1),title:'Next track',className:'rounded-full px-1.5 py-0.5 text-muted-foreground hover:text-primary',children:'›'})
  ]});
}
function ChatSidebar(){
  let[open,setOpen]=(0,_.useState)(false);
  let[txt,setTxt]=(0,_.useState)('');
  let[replyTo,setReplyTo]=(0,_.useState)(null);
  let[sending,setSending]=(0,_.useState)(false);
  let[uploading,setUploading]=(0,_.useState)(false);
  let[msgs,setMsgs]=(0,_.useState)([]);
  let fileRef=(0,_.useRef)(null);
  let endRef=(0,_.useRef)(null);
  let{data:me}=rc({queryKey:['me'],queryFn:()=>Y.auth.me().catch(()=>null)});
  let{data:chatRes,refetch}=rc({queryKey:['sidebar-chat-messages'],queryFn:()=>Y.entities.ChatMessage.filter({room:'wfl'},{sort:'-created_date',limit:60}),refetchInterval:open?5000:15000});
  (0,_.useEffect)(()=>{
    let handler=()=>setOpen(prev=>!prev);
    window.addEventListener('amgv:toggle-chat',handler);
    return()=>window.removeEventListener('amgv:toggle-chat',handler);
  },[]);
  (0,_.useEffect)(()=>{if(chatRes?.items)setMsgs([...chatRes.items].reverse());},[chatRes]);
  (0,_.useEffect)(()=>Y.entities.ChatMessage.subscribe(ev=>{
    if(ev.type!=='create')return;
    let m={...ev.data,id:ev.data?.id||ev.id};
    if(m.room&&m.room!=='wfl')return;
    setMsgs(prev=>prev.some(x=>x.id===m.id)?prev:[...prev,m]);
  }),[]);
  (0,_.useEffect)(()=>{if(open)endRef.current?.scrollIntoView({behavior:'smooth'});},[open,msgs.length]);
  let buildMsg=extra=>({
    room:'wfl',
    author_name:me?.roblox_username||me?.display_name||me?.full_name||'Trader',
    author_id:me?.id||'usr_ocean',
    author_avatar:me?.roblox_avatar||'/pfp.png',
    reply_to_id:replyTo?.id||'',
    reply_to_name:replyTo?.author_name||'',
    reply_to_text:(replyTo?.text||(replyTo?.image_url?'a screenshot':'')).slice(0,120),
    ...extra
  });
  let sendMsg=async()=>{
    let clean=txt.trim();
    if(!clean||sending)return;
    setSending(true);setTxt('');setReplyTo(null);
    try{await Y.entities.ChatMessage.create(buildMsg({text:clean}));refetch();}catch(err){console.warn(err);}finally{setSending(false);}
  };
  return(0,L.jsxs)(L.Fragment,{children:[
    !open&&(0,L.jsxs)('button',{
      type:'button',
      onClick:()=>setOpen(true),
      className:'fixed right-0 top-1/2 -translate-y-1/2 z-[65] flex flex-col items-center gap-1.5 rounded-l-2xl border border-r-0 border-primary/40 bg-card/95 px-2.5 py-4 text-xs font-black text-primary shadow-2xl backdrop-blur hover:bg-primary/15 transition-all',
      title:'Open WFL Chat Sidebar',
      children:[
        (0,L.jsx)(Ei,{className:'h-4 w-4'}),
        (0,L.jsx)('span',{className:'[writing-mode:vertical-rl] rotate-180 uppercase tracking-widest text-[10px]',children:'WFL Chat'})
      ]
    }),
    open&&(0,L.jsxs)('aside',{className:'fixed inset-y-0 right-0 z-[75] flex w-full max-w-[380px] flex-col border-l border-border bg-card/95 shadow-2xl backdrop-blur-xl',children:[
      (0,L.jsxs)('div',{className:'flex items-center justify-between border-b border-border px-4 py-3',children:[
        (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
          (0,L.jsx)(Ei,{className:'h-4 w-4 text-primary'}),
          (0,L.jsx)('span',{className:'text-sm font-black tracking-tight',children:'WFL Live Chat'})
        ]}),
        (0,L.jsx)('button',{onClick:()=>setOpen(false),className:'rounded-lg bg-secondary p-1.5 text-muted-foreground hover:text-foreground',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})})
      ]}),
      (0,L.jsxs)('div',{className:'flex-1 overflow-y-auto amgv-scroll-box p-3 space-y-3',children:[
        msgs.length===0?(0,L.jsx)('p',{className:'py-10 text-center text-xs text-muted-foreground',children:'No messages yet — ask for a WFL check!'}):msgs.map(m=>{
          let mine=me?.id&&m.author_id===me.id;
          return(0,L.jsx)('div',{className:\`flex \${mine?'justify-end':'justify-start'}\`,children:(0,L.jsxs)('div',{className:\`group max-w-[85%] rounded-2xl px-3 py-2 text-xs \${mine?'bg-primary/20 border border-primary/30':'bg-secondary'}\`,children:[
            (0,L.jsxs)('div',{className:'flex items-center gap-1.5',children:[
              (0,L.jsx)('img',{src:m.author_avatar||'/pfp.png',alt:'',className:'h-4 w-4 rounded-full object-cover'}),
              (0,L.jsx)('span',{className:'font-black text-primary',children:m.author_name}),
              (0,L.jsx)('button',{onClick:()=>setReplyTo(m),className:'ml-auto opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary',title:'Reply',children:(0,L.jsx)(Pi,{className:'h-3 w-3'})})
            ]}),
            m.reply_to_name&&(0,L.jsxs)('p',{className:'mt-1 rounded bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground truncate',children:['↩ ',m.reply_to_name,': ',m.reply_to_text]}),
            m.text&&(0,L.jsx)('p',{className:'mt-1 whitespace-pre-wrap break-words text-xs',children:m.text}),
            m.image_url&&(0,L.jsx)('img',{src:m.image_url,alt:'Screenshot',className:'mt-1.5 max-h-48 rounded-xl object-contain'})
          ]})},m.id);
        }),
        (0,L.jsx)('div',{ref:endRef})
      ]}),
      (0,L.jsxs)('div',{className:'border-t border-border p-3 bg-popover/90',children:[
        replyTo&&(0,L.jsxs)('div',{className:'mb-2 flex items-center justify-between rounded-lg bg-secondary px-2.5 py-1 text-[11px]',children:[
          (0,L.jsxs)('span',{className:'truncate',children:['Replying to ',(0,L.jsx)('b',{className:'text-primary',children:replyTo.author_name})]}),
          (0,L.jsx)('button',{onClick:()=>setReplyTo(null),children:(0,L.jsx)(Zi,{className:'h-3.5 w-3.5'})})
        ]}),
        (0,L.jsxs)('div',{className:'flex items-center gap-1.5',children:[
          (0,L.jsx)('button',{onClick:()=>fileRef.current?.click(),disabled:uploading,className:'flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:text-primary',title:'Upload screenshot',children:uploading?(0,L.jsx)(bi,{className:'h-4 w-4 animate-spin'}):(0,L.jsx)(gi,{className:'h-4 w-4'})}),
          (0,L.jsx)('input',{ref:fileRef,type:'file',accept:'image/*',hidden:true,onChange:async ev=>{let f=ev.target.files?.[0];if(f){setUploading(true);try{let up=await amgvUploadFile(f);await Y.entities.ChatMessage.create(buildMsg({text:txt.trim(),image_url:up.file_url}));setTxt('');setReplyTo(null);refetch();}finally{setUploading(false);if(fileRef.current)fileRef.current.value='';}}}}),
          (0,L.jsx)('input',{value:txt,onChange:ev=>setTxt(ev.target.value),onKeyDown:ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();sendMsg();}},placeholder:'Ask WFL or chat...',className:'h-9 flex-1 rounded-xl border border-border bg-card px-3 text-xs outline-none focus:border-primary'}),
          (0,L.jsx)('button',{onClick:sendMsg,disabled:sending||!txt.trim(),className:'flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40',children:(0,L.jsx)(Ri,{className:'h-4 w-4'})})
        ]})
      ]})
    ]})
  ]});
}
function CommunityPage(){return(0,L.jsx)(ft,{to:'/',replace:true});}
function ApplyPage(){
  let qc=Hs(),[username,setUsername]=(0,_.useState)(''),[role,setRole]=(0,_.useState)('Value Verifier'),[tz,setTz]=(0,_.useState)(''),[exp,setExp]=(0,_.useState)(''),[sent,setSent]=(0,_.useState)(false),[busy,setBusy]=(0,_.useState)(false);
  let submit=async ev=>{ev.preventDefault();if(!username.trim()||!exp.trim())return;setBusy(true);try{await Y.entities.StaffApplication.create({roblox_username:username.trim(),role_applying:role,timezone:tz.trim(),experience:exp.trim(),status:'pending'});setSent(true);setUsername('');setExp('');qc.invalidateQueries({queryKey:['staff-applications']});}finally{setBusy(false);}};
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsxs)('div',{className:'mx-auto max-w-2xl px-4 py-10 sm:px-6',children:[(0,L.jsx)('h1',{className:'text-3xl font-black tracking-tight',children:'Staff Application'}),(0,L.jsx)('p',{className:'mt-1 text-xs text-muted-foreground',children:'Apply to join the AMGV moderation and value verification team.'}),sent?(0,L.jsx)('div',{className:'mt-6 rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-sm font-bold text-emerald-300',children:'Application received! Staff will review it in the Admin Mailbox.'}):(0,L.jsxs)('form',{onSubmit:submit,className:'mt-6 space-y-4 rounded-3xl border border-border bg-card p-6',children:[(0,L.jsx)('input',{required:true,value:username,onChange:ev=>setUsername(ev.target.value),placeholder:'Your Roblox Username',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm'}),(0,L.jsx)('select',{value:role,onChange:ev=>setRole(ev.target.value),className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm',children:['Value Verifier','Trade Moderator','Chat Moderator'].map(r=>(0,L.jsx)('option',{value:r,children:r},r))}),(0,L.jsx)('input',{value:tz,onChange:ev=>setTz(ev.target.value),placeholder:'Timezone (e.g. EST, UTC)',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm'}),(0,L.jsx)('textarea',{required:true,rows:4,value:exp,onChange:ev=>setExp(ev.target.value),placeholder:'Why would you like to join AMGV staff & what Adopt Me trading experience do you have?',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm'}),(0,L.jsx)('button',{disabled:busy,className:'w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground',children:busy?'Submitting...':'Submit Application'})]})]}),(0,L.jsx)(kg,{})]});
}
function SuggestionsPage(){
  let qc=Hs(),[title,setTitle]=(0,_.useState)(''),[reason,setReason]=(0,_.useState)(''),[val,setVal]=(0,_.useState)(''),[busy,setBusy]=(0,_.useState)(false);
  let{data:sugs}=rc({queryKey:['suggestions'],queryFn:()=>Y.entities.Suggestion.filter({},{sort:'-created_date',limit:50})});
  let items=sugs?.items||[];
  let submit=async ev=>{ev.preventDefault();if(!title.trim()||busy)return;setBusy(true);try{await Y.entities.Suggestion.create({title:title.trim(),text:title.trim(),reason:reason.trim(),suggested_value:val?Number(val):null,status:'new'});setTitle('');setReason('');setVal('');qc.invalidateQueries({queryKey:['suggestions']});}finally{setBusy(false);}};
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsxs)('div',{className:'mx-auto max-w-3xl px-4 py-10 sm:px-6',children:[(0,L.jsx)('h1',{className:'text-3xl font-black tracking-tight',children:'Community Suggestions'}),(0,L.jsxs)('form',{onSubmit:submit,className:'mt-6 space-y-3 rounded-3xl border border-border bg-card p-6',children:[(0,L.jsx)('input',{required:true,value:title,onChange:ev=>setTitle(ev.target.value),placeholder:'Suggestion title (e.g. Buff Neon Shadow Dragon / Add new pet)',className:'w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm'}),(0,L.jsx)('textarea',{rows:3,value:reason,onChange:ev=>setReason(ev.target.value),placeholder:'Reasoning or details...',className:'w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm'}),(0,L.jsxs)('div',{className:'flex gap-2',children:[(0,L.jsx)('input',{type:'number',step:'any',value:val,onChange:ev=>setVal(ev.target.value),placeholder:'Proposed Value (optional)',className:'w-48 rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm'}),(0,L.jsx)('button',{disabled:busy,className:'flex-1 rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground',children:busy?'Sending...':'Submit Suggestion'})]})]}),(0,L.jsx)('div',{className:'mt-6 space-y-3',children:items.length===0?(0,L.jsx)('p',{className:'text-center text-xs text-muted-foreground py-8',children:'No suggestions yet. Be the first!'}):items.map(item=>(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-4 shadow-sm',children:[(0,L.jsxs)('div',{className:'flex items-center justify-between gap-2',children:[(0,L.jsx)('h4',{className:'text-sm font-bold text-foreground',children:item.title||item.text}),(0,L.jsx)('span',{className:\`rounded-full px-2 py-0.5 text-[10px] font-black uppercase \${item.status==='approved'?'bg-emerald-500/20 text-emerald-400':item.status==='planned'?'bg-primary/20 text-primary':'bg-secondary text-muted-foreground'}\`,children:item.status||'new'})]}),item.reason&&(0,L.jsx)('p',{className:'mt-1.5 text-xs leading-relaxed text-muted-foreground',children:item.reason}),item.suggested_value!=null&&(0,L.jsxs)('p',{className:'mt-2 text-[11px] font-bold text-primary',children:['Proposed Value: ',item.suggested_value]})]},item.id))})]}),(0,L.jsx)(kg,{})]});
}
function CreditsPage(){
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14',children:[
      (0,L.jsxs)('div',{className:'text-center',children:[
        (0,L.jsxs)('div',{className:'mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary',children:[(0,L.jsx)(Tg,{size:20}),'Transparency & Community Credits']}),
        (0,L.jsxs)('h1',{className:'text-4xl font-black tracking-tight sm:text-5xl glitch-text','data-text':'CREDITS & DISCLAIMER',children:['CREDITS & ',(0,L.jsx)('span',{className:'text-primary',children:'DISCLAIMER'})]}),
        (0,L.jsx)('p',{className:'mx-auto mt-4 max-w-2xl text-base text-muted-foreground',children:'Glitch Values (AMGV) is an independent, non-commercial fan community utility built for Adopt Me players.'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-10 grid gap-6 md:grid-cols-2',children:[
        (0,L.jsxs)('div',{className:'rounded-3xl border border-primary/20 bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Not Affiliated with AMVGG or Elvebredd'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'AMGV compares values across amvgg.com and elvebredd.com side by side with multi-unit scaling (Baseless, Shark, Frost, Ride Pot). AMGV is not endorsed or sponsored by amvgg.com or elvebredd.com.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Roblox & Uplift Games Notice'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Adopt Me! and Roblox are registered trademarks of Uplift Games LLC and Roblox Corporation respectively.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Created & Maintained By Ocean'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Built with love for everyday Adopt Me traders with 18-slot WFL trading, Haetae Typhoon ambiance, and live trade mailboxes.'})]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[(0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Fair Trading Pledge'}),(0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Always verify your trade slots in-game before accepting and compare both Elvebredd and AMVGG scales.'})]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}
var GY=()=>{
  let{isLoadingAuth:e,isLoadingPublicSettings:t,authError:n,navigateToLogin:r}=Zh();
  if(t||e)return(0,L.jsx)('div',{className:'fixed inset-0 flex items-center justify-center bg-background',children:(0,L.jsx)('div',{className:'w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin'})});
  if(n){if(n.type==='user_not_registered')return(0,L.jsx)(Qh,{});if(n.type==='auth_required')return r(),null}
  return(0,L.jsxs)(gt,{children:[
    (0,L.jsx)(mt,{path:'/calculator',element:(0,L.jsx)(l_,{})}),
    (0,L.jsx)(mt,{path:'/admin',element:(0,L.jsx)(wq,{})}),
    (0,L.jsx)(mt,{path:'/login',element:(0,L.jsx)(uY,{})}),
    (0,L.jsx)(mt,{path:'/register',element:(0,L.jsx)(IY,{})}),
    (0,L.jsx)(mt,{path:'/forgot-password',element:(0,L.jsx)(LY,{})}),
    (0,L.jsx)(mt,{path:'/reset-password',element:(0,L.jsx)(RY,{})}),
    (0,L.jsxs)(mt,{element:(0,L.jsx)(BY,{unauthenticatedElement:(0,L.jsx)(ft,{to:'/login',replace:true})}),children:[
      (0,L.jsx)(mt,{path:'/',element:(0,L.jsx)(Mg,{})}),
      (0,L.jsx)(mt,{path:'/values',element:(0,L.jsx)(Hg,{})}),
      (0,L.jsx)(mt,{path:'/pet/:name',element:(0,L.jsx)(f_,{})}),
      (0,L.jsx)(mt,{path:'/trades',element:(0,L.jsx)(p_,{})}),
      (0,L.jsx)(mt,{path:'/chat',element:(0,L.jsx)(__,{})}),
      (0,L.jsx)(mt,{path:'/community',element:(0,L.jsx)(CommunityPage,{})}),
      (0,L.jsx)(mt,{path:'/apply',element:(0,L.jsx)(ApplyPage,{})}),
      (0,L.jsx)(mt,{path:'/suggestions',element:(0,L.jsx)(SuggestionsPage,{})}),
      (0,L.jsx)(mt,{path:'/credits',element:(0,L.jsx)(CreditsPage,{})}),
      (0,L.jsx)(mt,{path:'/settings',element:(0,L.jsx)(jJ,{})}),
      (0,L.jsx)(mt,{path:'/giveaways',element:(0,L.jsx)(ft,{to:'/',replace:true})})
    ]}),
    (0,L.jsx)(mt,{path:'*',element:(0,L.jsx)(Jh,{})})
  ]});
};
function KY(){
  return(0,L.jsx)(Xh,{children:(0,L.jsxs)(Us,{client:ac,children:[
    (0,L.jsxs)(Ot,{children:[
      (0,L.jsx)(eg,{}),
      (0,L.jsx)(VY,{}),
      (0,L.jsx)(HY,{}),
      (0,L.jsx)(UY,{}),
      (0,L.jsx)(EffectsOverlay,{}),
      (0,L.jsx)(WY,{}),
      (0,L.jsx)(ChatSidebar,{}),
      (0,L.jsx)(zJ,{}),
      (0,L.jsx)(GY,{})
    ]}),
    (0,L.jsx)(Ao,{})
  ]})});
}
`,
  'WY + ChatSidebar + EffectsOverlay + KY'
);

// Also patch Pet Detail (f_) unit scale & screenshot upload inside __ and lq to use amgvUploadFile
replaceExact(
  'await Y.integrations.Core.UploadPublicFile({file:i})',
  'await amgvUploadFile(i)',
  'Chat screenshot upload -> amgvUploadFile'
);
replaceExact(
  'await Y.integrations.Core.UploadPublicFile({file:r})',
  'await amgvUploadFile(r)',
  'Giveaway proof upload -> amgvUploadFile'
);

// Add Unit Bar to Pet Detail (f_)
replaceExact(
  'o.category===`pets`&&(0,L.jsxs)(`div`,{className:`mt-3 rounded-xl border border-border bg-card p-4`,children:[(0,L.jsx)(`span`,{className:`text-sm font-semibold text-muted-foreground`,children:`Potion`})',
  'o.category===`pets`&&(0,L.jsxs)(`div`,{className:`mt-3 rounded-xl border border-border bg-card p-4`,children:[(0,L.jsx)(`div`,{className:`mb-3`,children:(0,L.jsx)(AmgvUnitBar,{compact:!0})}),(0,L.jsx)(`span`,{className:`text-sm font-semibold text-muted-foreground`,children:`Potion`})' ,
  'Pet Detail Unit Bar'
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('Successfully wrote updated bundle! Final size:', js.length);
