import fs from 'fs';

// =========================================================================
// 1. Update CSS (public/assets/index-Co7c7QBo.css)
// =========================================================================
const CSS_FILE = 'public/assets/index-Co7c7QBo.css';
let css = fs.readFileSync(CSS_FILE, 'utf8');

// Ensure announcement CSS + updated compact responsive calculator CSS
const calcStart = css.indexOf('.amgv-calc-layout {');
if (calcStart === -1) throw new Error('Could not find .amgv-calc-layout in CSS');

const newTailCss = `.amgv-calc-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;
  justify-items: center;
}
@media (min-width: 520px) {
  .amgv-calc-layout {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: 0.75rem;
  }
}
@media (min-width: 1024px) {
  .amgv-calc-layout {
    gap: 1.25rem;
  }
}
.amgv-calc-wrap {
  width: 100%;
  max-width: 244px;
}
@media (min-width: 640px) {
  .amgv-calc-wrap {
    max-width: 268px;
  }
}
@media (min-width: 1024px) {
  .amgv-calc-wrap {
    max-width: 296px;
  }
}
.amgv-calc-shell {
  border: 2.5px solid hsl(var(--primary) / 0.85);
  border-radius: 1rem;
  background: hsl(var(--primary) / 0.45);
  box-shadow: 0 0 22px hsl(var(--primary) / 0.22), inset 0 0 10px hsl(var(--primary) / 0.14);
  overflow: hidden;
}
.amgv-calc-scroll {
  max-height: 244px;
  overflow-y: auto;
}
@media (min-width: 640px) {
  .amgv-calc-scroll {
    max-height: 268px;
  }
}
@media (min-width: 1024px) {
  .amgv-calc-scroll {
    max-height: 296px;
  }
}
.amgv-calc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  background: hsl(var(--primary) / 0.65);
}
.amgv-calc-cell {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  background: hsl(var(--card));
  box-shadow: inset 0 0 0 1px hsl(var(--primary) / 0.28);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  transition: background-color 0.15s ease, box-shadow 0.15s ease;
}
.amgv-calc-cell:hover {
  background: hsl(var(--primary) / 0.12);
  box-shadow: inset 0 0 0 1px hsl(var(--primary) / 0.65);
}
.amgv-calc-cell-empty {
  aspect-ratio: 1 / 1;
  width: 100%;
  background: hsl(var(--background) / 0.92);
  box-shadow: inset 0 0 0 1px hsl(var(--primary) / 0.22);
}
.amgv-calc-plus {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid hsl(var(--primary) / 0.78);
  background: hsl(var(--primary) / 0.22);
  color: hsl(var(--primary));
  box-shadow: 0 0 14px hsl(var(--primary) / 0.35);
  transition: transform 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}
@media (min-width: 640px) {
  .amgv-calc-plus {
    width: 2.65rem;
    height: 2.65rem;
  }
}
.amgv-calc-cell:hover .amgv-calc-plus {
  transform: scale(1.08);
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
}
.amgv-calc-item-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.2rem;
  background: hsl(var(--background) / 0.92);
  border-top: 1px solid hsl(var(--primary) / 0.35);
  padding: 0.1rem 0.25rem;
  font-size: 7.5px;
}
.amgv-crown-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border-radius: 9999px;
  border: 1px solid rgba(251, 191, 36, 0.72);
  background: linear-gradient(90deg, rgba(245, 158, 11, 0.25), rgba(253, 224, 71, 0.3), rgba(245, 158, 11, 0.25));
  color: #fde68a;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
  box-shadow: 0 0 16px rgba(251, 191, 36, 0.35);
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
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
/* AMGV-TYPHOON-CSS-END */
`;

css = css.slice(0, calcStart) + newTailCss;
fs.writeFileSync(CSS_FILE, css, 'utf8');
console.log('✓ Updated CSS with compact multi-device 18-slot calculator + announcement styles');

// =========================================================================
// 2. Patch public/assets/index-62U8YsPh.js
// =========================================================================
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

// 2a. Fix amgvDivisorsCache, loadAmgvDivisors, scaleAmgvNumber, formatScaledVal
replaceRange(
  'var amgvDivisorsCache={',
  'function AmgvUnitBar(',
  `var amgvDivisorsCache={elveFrost:329,amvggFrost:1.85,amvggRidePot:0.007,loaded:false,loading:false};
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
  if(amgvDivisorsCache.loaded||amgvDivisorsCache.loading)return;
  amgvDivisorsCache.loading=true;
  Promise.all([
    fetch('/api/apps/6ad38c14b92beddf7aa3fec8/entities/Pet?q='+encodeURIComponent(JSON.stringify({name:'Frost Dragon'}))+'&limit=5').then(r=>r.json()).catch(()=>null),
    fetch('/api/apps/6ad38c14b92beddf7aa3fec8/entities/Pet?q='+encodeURIComponent(JSON.stringify({name:'Ride-A-Pet Potion'}))+'&limit=5').then(r=>r.json()).catch(()=>null)
  ]).then(([fRes,rRes])=>{
    let f=(fRes?.items||[]).find(x=>String(x.name||'').toLowerCase()==='frost dragon');
    let rp=(rRes?.items||[]).find(x=>String(x.name||'').toLowerCase()==='ride-a-pet potion'||String(x.name||'').toLowerCase()==='ride potion');
    if(f?.elvebredd_value>0)amgvDivisorsCache.elveFrost=Number(f.elvebredd_value);
    if(f?.amvgg_value>0)amgvDivisorsCache.amvggFrost=Number(f.amvgg_value);
    if(rp?.amvgg_value>0)amgvDivisorsCache.amvggRidePot=Number(rp.amvgg_value);
    amgvDivisorsCache.loaded=true;
    amgvDivisorsCache.loading=false;
    amgvUnitListeners.forEach(fn=>fn({...amgvUnitState}));
  }).catch(()=>{
    amgvDivisorsCache.loading=false;
  });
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
  let u=units||amgvUnitState;
  if(src==='elve'){
    if(u.elve==='frost')return val/(amgvDivisorsCache.elveFrost||329);
    return val;
  }
  if(src==='amvgg'){
    if(u.amvgg==='frost')return val/(amgvDivisorsCache.amvggFrost||1.85);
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
  let dec=v>=100?1:v>=10?2:v>=1?3:4;
  let numStr=Number(v.toFixed(dec)).toLocaleString('en-US',{maximumFractionDigits:4});
  return numStr+suffix;
}
`,
  'Fix amgvDivisorsCache defaults + load retry + scaleAmgvNumber'
);

// 2b. Fix ng(e, t) so AMVGG & Elve variants NEVER falsely return null / Unavailable
replaceRange(
  'function ng(e,t){',
  'var rg={',
  `function ng(e,t){
  if(!e)return{elve:null,amvgg:null};
  let n=t?.mega?'mega':t?.neon?'neon':'normal',
  r=t?.fly&&t?.ride?'fr':t?.fly?'f':t?.ride?'r':'none',
  pick=src=>{
    let vars=e[\`\${src}_variants\`]||{};
    let rawBase=e[\`\${src}_value\`];
    let base=typeof rawBase==='number'&&Number.isFinite(rawBase)?rawBase:null;
    if(e.category!=='pets')return base;
    let exact=vars[\`\${n}_\${r}\`];
    if(typeof exact==='number'&&Number.isFinite(exact))return exact;
    let tierKeys=[\`\${n}_fr\`,\`\${n}_r\`,\`\${n}_f\`,\`\${n}_none\`];
    for(let k of tierKeys){
      if(typeof vars[k]==='number'&&Number.isFinite(vars[k]))return vars[k];
    }
    if(base!==null){
      if(n==='normal')return base;
      if(n==='neon')return Number((base*3.5).toFixed(4));
      if(n==='mega')return Number((base*14).toFixed(4));
    }
    return null;
  };
  return{elve:pick('elvebredd'),amvgg:pick('amvgg')};
}
`,
  'ng() graceful variant & verified fallback (fixes AMVGG Baseless/RidePot/Frost Unavailable)'
);

// 2c. Remove WflChatTopBar + restore clean always-accessible single-row top navigation bar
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
  let n=Re();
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
    (0,L.jsxs)('div',{className:'mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-5',children:[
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
      h_(me)&&(0,L.jsx)('div',{className:'hidden xl:block shrink-0',children:(0,L.jsx)(g_,{compact:true})})
    ]})
  ]});
}
`,
  'Og classic top bar across all devices + removed WflChatTopBar'
);

// 2d. Replace unavailable Food image in Ag & update jg chat card description
replaceExact(
  "image:`https://amvgg.com/items/Honey%20Candy.webp`",
  "image:`https://amvgg.com/items/Ride-A-Pet%20Potion.webp`",
  'Fix unavailable Food image -> Ride-A-Pet Potion'
);
replaceExact(
  "{title:'WFL Chat Top Bar',desc:'Live trading chat docked cleanly at the top of the entire site with screenshot sharing.',icon:Ei,to:'/chat'},",
  "{title:'WFL Trading Chat',desc:'Live trading chat with W/F/L community polls, replies, and screenshot sharing.',icon:Ei,to:'/chat'},",
  'Update Home feature card for WFL Chat'
);

// 2e. Remove AmgvUnitBar from clicked Pet Modal (Lg)
replaceRange(
  'function Lg({',
  'function Bg({',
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
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:e.category==='pets'?'Choose Fly, Ride, Neon or Mega.':'Item values from Elvebredd and AMVGG.'})
        ]})
      ]}),
      e.category==='pets'&&(0,L.jsxs)('div',{className:'mt-4 flex flex-wrap gap-2',children:[
        Ig.map(item=>(0,L.jsxs)('button',{onClick:()=>o(prev=>({...prev,[item.key]:!prev[item.key],...(item.key==='mega'?{neon:false}:item.key==='neon'?{mega:false}:{})})),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${a[item.key]?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[(0,L.jsx)(Pg,{type:item.type,className:'h-7 w-7 text-xs'}),(0,L.jsx)('span',{className:'text-xs font-bold',children:item.label})]},item.key)),
        (0,L.jsxs)('button',{onClick:()=>o({fly:false,ride:false,neon:false,mega:false}),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${c?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[(0,L.jsx)(Pg,{type:'none',className:'h-7 w-7 text-xs'}),(0,L.jsx)('span',{className:'text-xs font-bold',children:'No pot'})]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-4 grid grid-cols-2 gap-3',children:[
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-4 text-center',children:[
          (0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-primary',children:['Elve (',units.elve,')']}),
          (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-primary',children:formatScaledVal(s.elve,'elve',units)})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-4 text-center',children:[
          (0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-pink-300',children:['AMVGG (',units.amvgg==='ridepot'?'Ride Pot':units.amvgg,')']}),
          (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-pink-300',children:formatScaledVal(s.amvgg,'amvgg',units)})
        ]})
      ]}),
      t==='calculator'?(0,L.jsxs)('button',{onClick:()=>r(a),className:'mt-5 w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:['Add to ',n]}):(0,L.jsxs)('div',{className:'mt-5 flex gap-3',children:[
        (0,L.jsx)(jt,{to:\`/pet/\${encodeURIComponent(e.name)}\`,className:'flex-1 rounded-full bg-primary py-3 text-center text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'View details'}),
        (0,L.jsx)(jt,{to:'/calculator',className:'rounded-full border border-border bg-card px-5 py-3 text-sm font-bold transition-colors hover:border-primary',children:'Calculator'})
      ]})
    ]})
  ]});
}
`,
  'Lg() removed unit toggle from clicked pet modal'
);

// 2f. Fix Vg pet card so numeric values always format properly without false Unavailable
replaceRange(
  'function Vg({',
  'function Hg(){',
  `function Vg({pet:e,onOpen:t,units:u}){
  let units=u||amgvUnitState;
  let elveNum=typeof e.elvebredd_value==='number'&&Number.isFinite(e.elvebredd_value)?e.elvebredd_value:null;
  let amvggNum=typeof e.amvgg_value==='number'&&Number.isFinite(e.amvgg_value)?e.amvgg_value:null;
  return(0,L.jsxs)('button',{onClick:()=>t(e),className:'group flex flex-col rounded-3xl border border-border bg-card p-3 text-center transition-all hover:border-primary hover:shadow-[0_0_24px_rgba(59,178,214,0.12)]',children:[
    (0,L.jsx)('div',{className:'aspect-square w-full overflow-hidden rounded-2xl bg-secondary',children:(0,L.jsx)(xg,{item:e,className:'glitch-img h-full w-full object-contain transition-transform group-hover:scale-110'})}),
    (0,L.jsx)('h3',{className:'mt-2 truncate px-1 text-sm font-semibold',children:e.name}),
    (0,L.jsxs)('div',{className:'mt-0.5 flex flex-wrap items-center justify-center gap-2 text-xs',children:[
      (0,L.jsxs)('span',{className:'text-muted-foreground',children:['Elve ',(0,L.jsx)('b',{className:'text-primary',children:formatScaledVal(elveNum,'elve',units)})]}),
      (0,L.jsxs)('span',{className:'text-muted-foreground',children:['Amvgg ',(0,L.jsx)('b',{className:'text-pink-300',children:formatScaledVal(amvggNum,'amvgg',units)})]})
    ]}),
    (0,L.jsx)('div',{className:'mt-1.5 flex items-center justify-center',children:(0,L.jsx)(Bg,{demand:e.demand})}),
    (0,L.jsx)('p',{className:'mt-1.5 text-[10px] text-muted-foreground',children:e.updated_note})
  ]});
}
`,
  'Vg() numeric check'
);

// 2g. Update Hg() Values page with Sort, Demand Filter & Exotics Filter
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
      (0,L.jsxs)('div',{className:'relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h1',{className:'glitch-hover text-3xl font-bold tracking-tight text-foreground/75 sm:text-5xl',children:n==='all'?'Adopt Me Values':n==='exotic'?'Exotic Pets':(Rg.find(x=>x.slug===n)?.name||n)}),
          (0,L.jsx)('p',{className:'mt-1.5 text-sm text-muted-foreground',children:f?'Loading...':\`\${v??g.length} items — AMVGG synced demand · auto-updates every hour\`})
        ]}),
        (0,L.jsx)(AmgvUnitBar,{})
      ]})
    ]}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-7 sm:px-6',children:[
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
      (0,L.jsx)('div',{className:'mt-4 flex flex-wrap gap-2',children:[...Rg,{name:'Exotics',slug:'exotic'}].map(item=>(0,L.jsx)('button',{onClick:()=>c('category',item.slug),className:\`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors \${n===item.slug?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug))}),
      (0,L.jsxs)('div',{className:'mt-2 flex flex-wrap items-center gap-2',children:[
        !l&&zg.map(item=>(0,L.jsx)('button',{onClick:()=>c('rarity',item.slug),className:\`rounded-full px-3 py-1 text-xs font-semibold transition-colors \${r===item.slug?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:item.name},item.slug)),
        [['all','All Demand'],['3','🔥 High Demand'],['2','⚡ Med Demand'],['1','❄ Low Demand']].map(([dVal,dLbl])=>(0,L.jsx)('button',{onClick:()=>c('demand',dVal),className:\`rounded-full px-3 py-1 text-xs font-semibold transition-colors \${dem===dVal?'bg-amber-500 text-black':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:dLbl},dVal))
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
  'Hg Sort, Demand & Exotics filter'
);

// 2h. Upgrade a_() (compact 18-slot grid + click potion badge to cycle FR->NFR->MFR->NP->R->F),
//     fix s_(), c_(), calcVerdict(), and upgrade l_() (WFL bar + swap sides + balance trade + copy + recent history)
replaceRange(
  'function a_(',
  'var u_=[',
  `var amgvPotionCycle=[
  {fly:true,ride:true,neon:false,mega:false,label:'FR'},
  {fly:true,ride:true,neon:true,mega:false,label:'NFR'},
  {fly:true,ride:true,neon:false,mega:true,label:'MFR'},
  {fly:false,ride:false,neon:false,mega:false,label:'NP'},
  {fly:false,ride:true,neon:false,mega:false,label:'R'},
  {fly:true,ride:false,neon:false,mega:false,label:'F'}
];
function getNextPotionPreset(p){
  let idx=amgvPotionCycle.findIndex(x=>Boolean(x.fly)===Boolean(p?.fly)&&Boolean(x.ride)===Boolean(p?.ride)&&Boolean(x.neon)===Boolean(p?.neon)&&Boolean(x.mega)===Boolean(p?.mega));
  return amgvPotionCycle[(idx+1)%amgvPotionCycle.length];
}
function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,onCyclePotion:cp,accent:i}){
  let totalBoxes=e.length>=9?18:9;
  let a=[];
  for(let o=0;o<totalBoxes;o++){
    let s=e[o];
    if(s){
      a.push((0,L.jsxs)('div',{className:'group amgv-calc-cell',children:[
        (0,L.jsx)(xg,{item:s,className:'glitch-img h-full w-full object-contain p-1'}),
        (0,L.jsxs)('div',{className:'amgv-calc-item-bar',children:[
          (0,L.jsx)('span',{className:'truncate font-bold text-foreground',children:s.name}),
          s.category==='pets'?(0,L.jsx)('button',{type:'button',onClick:ev=>{ev.stopPropagation();cp?.(s);},title:'Click to switch FR / NFR / MFR / NP / R / F',className:'shrink-0 cursor-pointer hover:scale-110 transition-transform',children:(0,L.jsx)(Fg,{potion:s.potion,badgeClassName:'h-3.5 w-3.5 text-[7px]'})}):null
        ]}),
        (0,L.jsxs)('div',{className:'absolute right-0.5 top-0.5 flex gap-0.5 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-20',children:[
          e.length<18&&(0,L.jsx)('button',{type:'button',onClick:()=>r?.(s),title:\`Add another (\${e.length}/18)\`,className:'rounded bg-primary p-0.5 text-primary-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Mi,{className:'h-2.5 w-2.5'})}),
          (0,L.jsx)('button',{type:'button',onClick:()=>n(s.uid),title:'Remove',className:'rounded bg-destructive p-0.5 text-destructive-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
        ]})
      ]},s.uid));
    } else if(o===e.length&&e.length<18){
      a.push((0,L.jsx)('button',{type:'button',onClick:t,title:\`Add item into slot #\${o+1} (\${e.length}/18)\`,className:'amgv-calc-cell cursor-pointer',children:
        (0,L.jsx)('div',{className:'amgv-calc-plus',children:(0,L.jsx)(Mi,{className:'h-4 w-4 sm:h-5 sm:w-5'})})
      },'next-slot-'+o));
    } else {
      a.push((0,L.jsx)('div',{className:'amgv-calc-cell-empty'},'empty-slot-'+o));
    }
  }
  return(0,L.jsxs)('div',{className:'amgv-calc-wrap',children:[
    (0,L.jsx)('div',{className:'amgv-calc-shell',children:
      (0,L.jsx)('div',{className:totalBoxes>9?'amgv-calc-scroll amgv-scroll-box':'',children:
        (0,L.jsx)('div',{className:'amgv-calc-grid',children:a})
      })
    }),
    (0,L.jsxs)('div',{className:'mt-1.5 flex items-center justify-between px-1 text-[9.5px] text-muted-foreground',children:[
      (0,L.jsx)('span',{className:'font-bold truncate',children:e.length>=9?'#10–#18 unlocked (scroll)':'9 boxes · fills unlock 18'}),
      (0,L.jsxs)('span',{className:\`font-black shrink-0 \${e.length===18?'text-amber-400':'text-primary'}\`,children:[e.length,'/18']})
    ]})
  ]});
}
var o_={WIN:'bg-gradient-to-r from-green-500 to-emerald-400 text-white shadow-[0_0_12px_rgba(34,197,94,0.4)]',FAIR:'bg-gradient-to-r from-amber-500 to-yellow-400 text-black',LOSE:'bg-gradient-to-r from-red-500 to-rose-400 text-white shadow-[0_0_12px_rgba(244,63,94,0.4)]',UNPRICED:'bg-secondary text-muted-foreground'};
function s_(you,them){
  let m=Math.max(you,them);
  if(m<=0||Math.abs(them-you)/m<0.06)return 'FAIR';
  return them>you?'WIN':'LOSE';
}
var c_=(you,them)=>{
  if(!you&&!them)return 50;
  if(you<=0)return 0;
  if(them<=0)return 100;
  return Number(((you/(you+them))*100).toFixed(1));
};
var calcVerdict=(you,them)=>{
  if(!you&&!them)return{status:'FAIR',text:'Fair',diff:0,pct:0};
  let diff=them-you,base=Math.max(you,1),pct=(diff/base)*100;
  let status=s_(you,them);
  return{status,text:\`\${diff>=0?'+':''}\${pct.toFixed(0)}%\`,diff,pct};
};
function l_(){
  let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)('both'),
  [copied,setCopied]=(0,_.useState)(false),
  [history,setHistory]=(0,_.useState)(()=>{try{return JSON.parse(localStorage.getItem('amgv_calc_history')||'[]');}catch{return[];}}),
  [balItems,setBalItems]=(0,_.useState)([]),
  units=useAmgvUnits(),
  u=(list,k)=>list.reduce((acc,x)=>acc+(typeof x[k]==='number'&&Number.isFinite(x[k])?x[k]:0),0),
  d=u(e,'elve'),f=u(n,'elve'),p=u(e,'amvgg'),m=u(n,'amvgg'),
  h=s_(d,f),g=s_(p,m),
  v=(x,y)=>x>0||y>0,
  y=()=>Math.random().toString(36).slice(2),
  b=uid=>t(prev=>prev.filter(x=>x.uid!==uid)),
  x=uid=>r(prev=>prev.filter(x=>x.uid!==uid)),
  S=()=>{t([]),r([]),setBalItems([])},
  swapSides=()=>{let tmp=e;t(n);r(tmp);},
  addMore=(item,side)=>{
    let list=side==='you'?e:n;
    if(list.length>=18)return;
    let copy={...item,uid:y()};
    side==='you'?t(prev=>[...prev,copy]):r(prev=>[...prev,copy]);
  },
  cycleSlotPotion=(item,side)=>{
    if(item.category!=='pets')return;
    let nextPot=getNextPotionPreset(item.potion);
    let nextVals=ng(item,nextPot);
    let updater=prev=>prev.map(it=>it.uid===item.uid?{...it,potion:{fly:nextPot.fly,ride:nextPot.ride,neon:nextPot.neon,mega:nextPot.mega},elve:nextVals.elve,amvgg:nextVals.amvgg,value:nextVals.amvgg}:it);
    side==='you'?t(updater):r(updater);
  },
  saveTrade=()=>{
    if(!e.length&&!n.length)return;
    let rec={id:Date.now(),at:new Date().toISOString(),you:e,them:n,amvgg:g,elve:h,amvggYou:p,amvggThem:m,elveYou:d,elveThem:f};
    let next=[rec,...history].slice(0,8);
    setHistory(next);
    try{localStorage.setItem('amgv_calc_history',JSON.stringify(next));}catch{}
  },
  copySummary=()=>{
    let fmtSide=list=>list.length?list.map(it=>\`\${it.name}\${it.category==='pets'?(it.potion?.mega?' (M':it.potion?.neon?' (N':' (')+(it.potion?.fly?'F':'')+(it.potion?.ride?'R':'')+(!it.potion?.fly&&!it.potion?.ride?'NP':'')+')':''}\`).join(', '):'Empty';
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
  let rawGap=Math.abs(m-p);
  let trailingSide=m>p?'you':p>m?'them':null;
  (0,_.useEffect)(()=>{
    if(!trailingSide||rawGap<=0.002||(e.length===0&&n.length===0)){setBalItems([]);return;}
    let ctrl=new AbortController();
    fetch(\`/api/pets/suggest-balance?src=amvgg&diff=\${encodeURIComponent(rawGap)}\`,{signal:ctrl.signal})
      .then(res=>res.json()).then(data=>setBalItems(data?.items||[])).catch(()=>{});
    return()=>ctrl.abort();
  },[rawGap,trailingSide,e.length,n.length]);
  let addSuggestedPet=pet=>{
    if(!trailingSide)return;
    let pot={fly:true,ride:true,neon:false,mega:false};
    let aVal=ng(pet,pot);
    let cItem={...pet,potion:pot,elve:aVal.elve,amvgg:aVal.amvgg,value:aVal.amvgg,uid:y()};
    trailingSide==='you'?t(prev=>prev.length<18?[...prev,cItem]:prev):r(prev=>prev.length<18?[...prev,cItem]:prev);
  };
  let missingCount=k=>[...e,...n].filter(item=>typeof item[k]!=='number'||!Number.isFinite(item[k])).length;
  let hasAny=k=>[...e,...n].length===0||[...e,...n].some(item=>typeof item[k]==='number'&&Number.isFinite(item[k]));
  let T=[
    {key:'AMVGG',src:'amvgg',you:p,them:m,complete:hasAny('amvgg'),missing:missingCount('amvgg'),status:hasAny('amvgg')?g:'UNPRICED'},
    {key:'ELVE',src:'elve',you:d,them:f,complete:hasAny('elve'),missing:missingCount('elve'),status:hasAny('elve')?h:'UNPRICED'}
  ];
  let E=e.length>0||n.length>0;
  let D=T.filter(item=>c==='both'||(c==='amvgg'?item.key==='AMVGG':item.key==='ELVE'));
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background text-foreground',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6',children:[
      (0,L.jsxs)('div',{className:'relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/30 via-primary/5 to-pink-500/20 p-px shadow-xl',children:[
        (0,L.jsxs)('div',{className:'rounded-3xl bg-card px-4 py-4 sm:px-7 sm:py-5',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
            (0,L.jsx)('div',{className:'flex flex-wrap items-center gap-1.5',children:[['both','Both'],['amvgg','AMVGG'],['elve','Elvebredd']].map(([eVal,tLabel])=>(0,L.jsx)('button',{onClick:()=>l(eVal),className:\`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors \${c===eVal?'bg-primary text-primary-foreground':'bg-secondary text-muted-foreground hover:text-foreground'}\`,children:tLabel},eVal))}),
            (0,L.jsx)(AmgvUnitBar,{compact:true})
          ]}),
          D.map(item=>{
            let youPct=c_(item.you,item.them);
            let themPct=Number((100-youPct).toFixed(1));
            let diffVal=item.them-item.you;
            let pctDelta=item.you>0?((diffVal/item.you)*100):(item.them>0?100:0);
            let active=item.complete&&v(item.you,item.them);
            return(0,L.jsxs)('div',{className:'mt-3.5',children:[
              (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
                (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
                  (0,L.jsxs)('span',{className:'text-[11px] font-black uppercase tracking-wider text-muted-foreground',children:[item.key,' (',item.src==='elve'?units.elve:units.amvgg==='ridepot'?'ride pot':units.amvgg,')']}),
                  item.missing>0&&(0,L.jsxs)('span',{className:'text-[10px] font-semibold text-amber-400',children:['(',item.missing,' unpriced)']})
                ]}),
                (0,L.jsxs)('div',{className:'flex items-center gap-2 sm:gap-3',children:[
                  (0,L.jsx)('span',{className:'text-xs sm:text-sm font-black text-primary',children:formatScaledVal(item.complete?item.you:null,item.src,units)}),
                  (0,L.jsxs)('span',{className:\`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider \${o_[item.status]}\`,children:[
                    item.status,
                    active&&item.status!=='FAIR'?\` (\${diffVal>=0?'+':''}\${Math.abs(pctDelta)>999?'999+':pctDelta.toFixed(0)}%)\`:''
                  ]}),
                  (0,L.jsx)('span',{className:'text-xs sm:text-sm font-black text-pink-300',children:formatScaledVal(item.complete?item.them:null,item.src,units)})
                ]})
              ]}),
              (0,L.jsxs)('div',{className:'relative mt-1.5 flex h-3 overflow-hidden rounded-full bg-secondary',children:[
                (0,L.jsx)('div',{className:'pointer-events-none absolute left-1/2 top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-white/60',title:'50% Fair Midpoint'}),
                active?(0,L.jsxs)(L.Fragment,{children:[
                  (0,L.jsx)('div',{className:'h-full bg-gradient-to-r from-primary to-cyan-300 transition-all duration-300',style:{width:\`\${youPct}%\`}}),
                  (0,L.jsx)('div',{className:\`h-full flex-1 transition-all duration-300 \${item.status==='WIN'?'bg-gradient-to-r from-emerald-400/80 to-green-500/80':item.status==='LOSE'?'bg-gradient-to-r from-pink-400/50 to-rose-500/60':'bg-gradient-to-r from-pink-300/60 to-pink-400/60'}\`})
                ]}):null
              ]}),
              active&&(0,L.jsxs)('div',{className:'mt-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider',children:[
                (0,L.jsxs)('span',{className:'text-primary',children:['You ',youPct,'%']}),
                (0,L.jsxs)('span',{className:diffVal>0?'text-emerald-400':diffVal<0?'text-rose-400':'text-amber-300',children:[diffVal>=0?'+':'',formatScaledVal(diffVal,item.src,units),' ',diffVal>0?'Profit':diffVal<0?'Overpay':'Even']}),
                (0,L.jsxs)('span',{className:'text-pink-300',children:['Them ',themPct,'%']})
              ]})
            ]},item.key);
          })
        ]}),
        (0,L.jsx)('div',{className:'scan-sweep'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-4 rounded-3xl border border-border bg-card p-3 sm:p-5',children:[
        (0,L.jsxs)('div',{className:'amgv-calc-layout',children:[
          (0,L.jsxs)('div',{className:'w-full flex flex-col items-center',children:[
            (0,L.jsx)('p',{className:'mb-2 text-center text-[11px] font-bold uppercase tracking-widest text-primary',children:'Your offer (max 18)'}),
            (0,L.jsx)(a_,{items:e,onAdd:()=>a('you'),onRemove:b,onDuplicate:item=>addMore(item,'you'),onCyclePotion:item=>cycleSlotPotion(item,'you'),accent:'border-primary/40 hover:bg-primary/10'})
          ]}),
          (0,L.jsxs)('div',{className:'flex flex-row sm:flex-col items-center justify-center gap-2 self-center',children:[
            (0,L.jsx)('span',{className:'text-xl font-black tracking-tight text-primary sm:text-3xl',children:'WFL'}),
            (0,L.jsx)('button',{type:'button',onClick:swapSides,className:'flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary text-xs font-black text-foreground transition-colors hover:border-primary hover:text-primary',title:'Swap Your Offer & Their Offer',children:'⇄'}),
            (0,L.jsx)('button',{type:'button',onClick:S,className:'flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-primary',title:'Reset trade',children:(0,L.jsx)(Ni,{className:'h-3.5 w-3.5'})})
          ]}),
          (0,L.jsxs)('div',{className:'w-full flex flex-col items-center',children:[
            (0,L.jsx)('p',{className:'mb-2 text-center text-[11px] font-bold uppercase tracking-widest text-pink-300',children:'Their offer (max 18)'}),
            (0,L.jsx)(a_,{items:n,onAdd:()=>a('them'),onRemove:x,onDuplicate:item=>addMore(item,'them'),onCyclePotion:item=>cycleSlotPotion(item,'them'),accent:'border-pink-400/40 hover:bg-pink-400/10'})
          ]})
        ]}),
        !E?(0,L.jsxs)('p',{className:'mt-4 text-center text-[11px] text-muted-foreground',children:[
          'Tap ',(0,L.jsx)('b',{className:'text-primary',children:'+'}),' to add items (fills 9 boxes, then unlocks 9 more). Click a pet\\'s badge to switch FR/NFR/MFR/NP!'
        ]}):balItems.length>0&&(trailingSide==='you'?e.length<18:n.length<18)&&(0,L.jsxs)('div',{className:'mt-4 rounded-2xl border border-primary/25 bg-primary/5 px-3 py-2.5',children:[
          (0,L.jsxs)('p',{className:'text-[10px] font-black uppercase tracking-wider text-primary mb-2',children:['Balance Trade — Add to ',trailingSide==='you'?'Your Offer':'Their Offer',':']}),
          (0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:balItems.map(bp=>(0,L.jsxs)('button',{type:'button',onClick:()=>addSuggestedPet(bp),className:'flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-bold hover:border-primary transition-colors',children:[
            (0,L.jsx)(xg,{item:bp,className:'h-4 w-4 object-contain'}),
            (0,L.jsx)('span',{children:bp.name}),
            (0,L.jsx)('span',{className:'text-pink-300 text-[10px]',children:formatScaledVal(bp.amvgg_value,'amvgg',units)})
          ]},bp.id))})
        ]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-4 flex flex-wrap items-center justify-center gap-2.5',children:[
        E&&(0,L.jsx)('button',{type:'button',onClick:copySummary,className:'rounded-full border border-primary/40 bg-primary/15 px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/25',children:copied?'Copied Summary!':'Copy WFL Summary'}),
        E&&(0,L.jsx)('button',{type:'button',onClick:saveTrade,className:'rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-primary',children:'Save Trade Check'}),
        (0,L.jsx)(jt,{to:'/values',className:'rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Browse Value List'})
      ]}),
      history.length>0&&(0,L.jsxs)('div',{className:'mt-5 rounded-3xl border border-border bg-card p-4 space-y-2.5',children:[
        (0,L.jsxs)('div',{className:'flex items-center justify-between',children:[
          (0,L.jsx)('h2',{className:'text-xs font-black uppercase tracking-wider',children:'Recent Saved WFL Checks'}),
          (0,L.jsx)('button',{type:'button',onClick:()=>{setHistory([]);try{localStorage.removeItem('amgv_calc_history');}catch{}},className:'text-xs font-bold text-muted-foreground hover:text-destructive',children:'Clear History'})
        ]}),
        (0,L.jsx)('div',{className:'grid gap-2 sm:grid-cols-2',children:history.map(item=>(0,L.jsxs)('button',{type:'button',onClick:()=>{t(item.you||[]);r(item.them||[]);},className:'flex items-center justify-between rounded-2xl border border-border bg-secondary/40 px-3.5 py-2 text-left text-xs hover:border-primary transition-colors',children:[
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
  'Compact 18-slot a_() + fixed s_/c_/calcVerdict + enhanced l_()'
);

// 2i. Update f_() Pet Detail page: formatScaledVal + move AmgvUnitBar to top header bar (NOT inside Potion card)
replaceRange(
  'function f_(){',
  'function TradePotionControls(',
  `function f_(){
  let units=useAmgvUnits();
  let{name:e}=Ge(),t=decodeURIComponent(e),[n,r]=(0,_.useState)({fly:true,ride:true,neon:false,mega:false}),{data:i,isLoading:a}=rc({queryKey:['pet',t],queryFn:()=>Y.entities.Pet.filter({name:t},{limit:1})}),o=i?.items?.[0],s=o?ng(o,n):{elve:null,amvgg:null},c=!n.fly&&!n.ride&&!n.neon&&!n.mega;
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('div',{className:'mx-auto max-w-4xl px-4 py-8 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'mb-6 flex flex-wrap items-center justify-between gap-3',children:[
        (0,L.jsxs)(jt,{to:'/values',className:'inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary',children:[(0,L.jsx)(ni,{className:'h-4 w-4'}),' Back to values']}),
        (0,L.jsx)(AmgvUnitBar,{compact:true})
      ]}),
      a?(0,L.jsx)('div',{className:'h-80 animate-pulse rounded-2xl border border-border bg-card'}):o?(0,L.jsxs)('div',{className:'grid gap-6 sm:grid-cols-2',children:[
        (0,L.jsx)('div',{className:'flex items-center justify-center rounded-3xl border border-border bg-card p-8',children:(0,L.jsx)(xg,{item:o,className:'h-56 w-56 object-contain'})}),
        (0,L.jsxs)('div',{className:'flex flex-col justify-center',children:[
          (0,L.jsx)('h1',{className:'glitch-text text-3xl font-black tracking-tight','data-text':o.name,children:o.name}),
          (0,L.jsxs)('div',{className:'mt-2 flex items-center gap-2',children:[
            (0,L.jsx)('span',{className:'rounded-md bg-secondary px-2 py-0.5 text-xs font-bold uppercase text-muted-foreground',children:o.category}),
            (0,L.jsx)('span',{className:'rounded-md bg-secondary px-2 py-0.5 text-xs font-bold uppercase text-muted-foreground',children:o.rarity})
          ]}),
          (0,L.jsxs)('div',{className:'mt-6 grid grid-cols-2 gap-3',children:[
            (0,L.jsxs)('div',{className:'rounded-xl border border-border bg-card p-4 text-center',children:[
              (0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-primary',children:['Elvebredd (',units.elve,')']}),
              (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-primary',children:formatScaledVal(s.elve,'elve',units)})
            ]}),
            (0,L.jsxs)('div',{className:'rounded-xl border border-border bg-card p-4 text-center',children:[
              (0,L.jsxs)('p',{className:'text-[10px] font-bold uppercase tracking-widest text-pink-300',children:['AMVGG (',units.amvgg==='ridepot'?'Ride Pot':units.amvgg,')']}),
              (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-pink-300',children:formatScaledVal(s.amvgg,'amvgg',units)})
            ]})
          ]}),
          o.category==='pets'&&(0,L.jsxs)('div',{className:'mt-3 rounded-xl border border-border bg-card p-4',children:[
            (0,L.jsx)('span',{className:'text-sm font-semibold text-muted-foreground',children:'Potion'}),
            (0,L.jsxs)('div',{className:'mt-2.5 flex flex-wrap gap-2',children:[
              u_.map(item=>(0,L.jsxs)('button',{onClick:()=>r(t=>({...t,[item.key]:!t[item.key],...(item.key==='mega'?{neon:false}:item.key==='neon'?{mega:false}:{})})),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${n[item.key]?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[
                (0,L.jsx)(Pg,{type:item.type,className:'h-7 w-7 text-xs'}),
                (0,L.jsx)('span',{className:'text-xs font-bold',children:item.label})
              ]},item.key)),
              (0,L.jsxs)('button',{onClick:()=>r({fly:false,ride:false,neon:false,mega:false}),className:\`flex items-center gap-1.5 rounded-full border p-1 pr-3 transition-colors \${c?'border-primary bg-primary/10':'border-border bg-card'}\`,children:[
                (0,L.jsx)(Pg,{type:'none',className:'h-7 w-7 text-xs'}),
                (0,L.jsx)('span',{className:'text-xs font-bold',children:'No pot'})
              ]})
            ]})
          ]}),
          (0,L.jsxs)('div',{className:'mt-3 flex items-center justify-between rounded-xl border border-border bg-card p-4',children:[
            (0,L.jsx)('span',{className:'text-sm font-semibold text-muted-foreground',children:'Demand'}),
            (0,L.jsx)(d_,{demand:o.demand})
          ]}),
          (0,L.jsxs)('div',{className:'mt-3 flex items-center justify-between rounded-xl border border-border bg-card p-4',children:[
            (0,L.jsx)('span',{className:'text-sm font-semibold text-muted-foreground',children:'Last updated'}),
            (0,L.jsx)('span',{className:'text-sm font-semibold',children:o.updated_note})
          ]}),
          (0,L.jsx)(jt,{to:'/calculator',className:'mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90',children:'Use in Calculator'})
        ]})
      ]}):(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground',children:[
        'Item not found. ',
        (0,L.jsx)(jt,{to:'/values',className:'text-primary hover:underline',children:'Browse all values'})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}
`,
  'f_() moved AmgvUnitBar to top header & formatted scaled units'
);

// 2j. Upgrade WFL Chat __() with interactive W / F / L quick polls + reply fix
replaceExact(
  "n&&e.reply_to_name&&(0,L.jsxs)(`span`,{className:`truncate rounded-md bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground`,children:[`↩ `,e.reply_to_name,`: `,e.reply_to_text]})",
  "e.reply_to_name&&(0,L.jsxs)(`span`,{className:`truncate rounded-md bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground`,children:[`↩ `,e.reply_to_name,`: `,e.reply_to_text]})",
  'Fix reply badge visibility in WFL Chat'
);
replaceExact(
  "e.image_url&&(0,L.jsx)(`div`,{className:`mt-2 max-w-xs overflow-hidden rounded-xl`,children:(0,L.jsx)(bg,{src:e.image_url,alt:`Trade screenshot`,className:`w-full`,fittingType:`fit`})})]})},e.id)}",
  `e.image_url&&(0,L.jsx)('div',{className:'mt-2 max-w-xs overflow-hidden rounded-xl',children:(0,L.jsx)(bg,{src:e.image_url,alt:'Trade screenshot',className:'w-full',fittingType:'fit'})}),
    (0,L.jsx)('div',{className:'mt-2 flex items-center gap-1.5',children:[['win','W','text-emerald-400 hover:bg-emerald-500/20'],['fair','F','text-amber-300 hover:bg-amber-500/20'],['lose','L','text-rose-400 hover:bg-rose-500/20']].map(([vk,vl,vc])=>(0,L.jsxs)('button',{type:'button',onClick:async()=>{try{let res=await fetch(\`/api/chat/\${e.id}/vote\`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({vote:vk})});if(res.ok){let upd=await res.json();l(prev=>prev.map(m=>m.id===e.id?upd:m));}}catch{}},className:\`rounded-md border border-border/60 bg-background/50 px-2 py-0.5 text-[10px] font-black transition-colors \${vc}\`,children:[vl,' ',e.wfl_votes?.[vk]||0]},vk))})
  ]})},e.id)}`,
  'Add interactive W/F/L poll buttons to WFL Chat messages'
);

// 2k. Remove lq() analytics component completely
replaceRange(
  'function lq(){',
  'var uq=e=>',
  '',
  'Remove old lq() Site analytics component'
);

// 2l. Require Admin Password EVERY TIME (remove sessionStorage bypass in wq and Cq)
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

// 2m. Update Tq: default tab 'site' (no AI required), remove giveaways & analytics, add full announcement studio + direct theme creator + download zip button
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
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Everything included (server, assets, 1,778+ items, auto-sync). Upload to any Node host with zero AI Studio required.'})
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
console.log('Done Round 5! JS size:', js.length);
