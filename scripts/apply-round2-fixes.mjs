import fs from 'fs';

// 1. Update public/assets/index-Co7c7QBo.css
const CSS_FILE = 'public/assets/index-Co7c7QBo.css';
let css = fs.readFileSync(CSS_FILE, 'utf8');

const extraCss = `
@keyframes tickerSweep {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes tickerGlowPulse {
  0%, 100% { opacity: 0.9; text-shadow: 0 0 10px hsl(var(--primary) / 0.55); }
  50% { opacity: 1; text-shadow: 0 0 18px hsl(var(--primary) / 0.95), 0 0 28px hsl(var(--primary) / 0.45); }
}
.amgv-ticker-banner {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid hsl(var(--primary) / 0.45);
  background: linear-gradient(90deg, hsl(var(--primary) / 0.14), hsl(var(--primary) / 0.28), hsl(var(--background) / 0.88), hsl(var(--primary) / 0.28), hsl(var(--primary) / 0.14));
  background-size: 240% 100%;
  animation: tickerSweep 7s ease infinite;
  padding: 0.42rem 0;
}
.amgv-ticker-track {
  display: flex;
  width: max-content;
  align-items: center;
  will-change: transform;
  animation: marqueeTicker var(--amgv-ticker-dur, 20s) linear infinite;
}
.amgv-ticker-banner:hover .amgv-ticker-track {
  animation-play-state: paused;
}
.amgv-ticker-group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 2.5rem;
  padding-right: 2.5rem;
  min-width: 100vw;
  justify-content: space-around;
}
.amgv-ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  white-space: nowrap;
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: hsl(var(--primary));
  animation: tickerGlowPulse 2.2s ease-in-out infinite;
}
.amgv-calc-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  align-items: center;
  justify-items: center;
}
@media (min-width: 1024px) {
  .amgv-calc-layout {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: 1.5rem;
  }
}
.amgv-calc-wrap {
  width: 100%;
  max-width: 360px;
}
.amgv-calc-shell {
  border: 3px solid hsl(var(--primary) / 0.85);
  border-radius: 1.125rem;
  background: hsl(var(--primary) / 0.45);
  box-shadow: 0 0 26px hsl(var(--primary) / 0.25), inset 0 0 12px hsl(var(--primary) / 0.14);
  overflow: hidden;
}
.amgv-calc-scroll {
  max-height: 366px;
  overflow-y: auto;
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
  padding: 0.35rem;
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
  width: 3.15rem;
  height: 3.15rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid hsl(var(--primary) / 0.78);
  background: hsl(var(--primary) / 0.22);
  color: hsl(var(--primary));
  box-shadow: 0 0 18px hsl(var(--primary) / 0.35);
  transition: transform 0.15s ease, background-color 0.15s ease, color 0.15s ease;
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
  gap: 0.25rem;
  background: hsl(var(--background) / 0.92);
  border-top: 1px solid hsl(var(--primary) / 0.35);
  padding: 0.15rem 0.35rem;
  font-size: 8px;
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
`;

const oldTickerCssRegex = /\.amgv-ticker-track\s*\{[^}]*\}/;
if (!oldTickerCssRegex.test(css)) throw new Error('Could not find .amgv-ticker-track in CSS');
css = css.replace(oldTickerCssRegex, extraCss);
fs.writeFileSync(CSS_FILE, css, 'utf8');
console.log('✓ Updated CSS with animated ticker + crisp 9->18 calculator boxes + crown badge');

// 2. Update public/assets/index-62U8YsPh.js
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

// 2a. Update Eg + Og: add Chat & Credits back to top heading, animated announcement ticker with configurable repeat count
replaceRange(
  'var Eg=[',
  'function kg(){',
  `var Eg=[
  {label:'Home',path:'/',icon:mi},
  {label:'Calculator',path:'/calculator',icon:oi},
  {label:'Values',path:'/values',icon:yi},
  {label:'Chat',path:'/chat',icon:Ei},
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
  let annText=site.announcement&&String(site.announcement).trim();
  let repeatCount=Math.min(50,Math.max(1,parseInt(site.announcement_repeats,10)||8));
  let tickerDur=Math.min(45,Math.max(6,parseInt(site.announcement_speed,10)||20));
  let tickerItems=annText?Array.from({length:repeatCount},(_,idx)=>(0,L.jsxs)('span',{className:'amgv-ticker-item',children:[(0,L.jsx)('span',{children:'⚡'}),annText]},idx)):[];
  return(0,L.jsxs)('header',{className:'sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md',children:[
    annText&&(0,L.jsx)('div',{className:'amgv-ticker-banner',children:(0,L.jsxs)('div',{className:'amgv-ticker-track',style:{'--amgv-ticker-dur':\`\${tickerDur}s\`},children:[
      (0,L.jsx)('div',{className:'amgv-ticker-group',children:tickerItems}),
      (0,L.jsx)('div',{className:'amgv-ticker-group','aria-hidden':'true',children:tickerItems})
    ]})}),
    (0,L.jsxs)('div',{className:'mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6',children:[
      (0,L.jsxs)(jt,{to:'/',onClick:()=>t(false),className:'flex items-center gap-2.5 rounded-xl p-1 hover:bg-secondary/60 transition-colors shrink-0',children:[
        (0,L.jsx)(Tg,{size:34}),
        (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
          (0,L.jsxs)('span',{className:'font-black text-sm sm:text-base tracking-tight whitespace-nowrap',children:[firstWord,' ',(0,L.jsx)('span',{className:'text-primary',children:restWords})]}),
          (0,L.jsx)('span',{className:'text-[9px] font-extrabold tracking-widest text-muted-foreground mt-0.5 whitespace-nowrap',children:subtitle})
        ]})
      ]}),
      (0,L.jsx)('nav',{className:'hidden items-center gap-1 md:flex',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors \${r?'bg-secondary text-primary':'text-muted-foreground hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-3.5 w-3.5'}),item.label]},item.path);
      })}),
      (0,L.jsxs)('div',{className:'flex items-center gap-2 shrink-0',children:[
        h_(me)&&(0,L.jsx)('div',{className:'hidden lg:block',children:(0,L.jsx)(g_,{compact:true})}),
        (0,L.jsxs)('button',{
          type:'button',
          onClick:()=>window.dispatchEvent(new CustomEvent('amgv:toggle-chat')),
          className:'hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-primary/40 bg-primary/15 px-3 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary/25',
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
  'Eg + Og (added Chat & Credits to top heading + animated repeat banner)'
);

// 2b. Add Chat & Credits to Footer Navigation too
replaceExact(
  "(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values',className:'text-foreground/80 hover:text-primary',children:'Value List'})}),",
  "(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values',className:'text-foreground/80 hover:text-primary',children:'Value List'})}),(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/chat',className:'text-foreground/80 hover:text-primary',children:'Live Chat'})}),(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/credits',className:'text-foreground/80 hover:text-primary',children:'Credits & YouTube'})}),",
  'Footer links (Chat & Credits)'
);

// 2c. Update a_ & l_ to use solid CSS classes (.amgv-calc-*) so grid lines & 9/18 boxes are always crisp and visible
replaceRange(
  'function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i}){',
  'var o_={',
  `function a_({items:e,onAdd:t,onRemove:n,onDuplicate:r,accent:i}){
  let totalBoxes=e.length>=9?18:9;
  let a=[];
  for(let o=0;o<totalBoxes;o++){
    let s=e[o];
    if(s){
      a.push((0,L.jsxs)('div',{className:'group amgv-calc-cell',children:[
        (0,L.jsx)(xg,{item:s,className:'glitch-img h-full w-full object-contain p-1'}),
        (0,L.jsxs)('div',{className:'amgv-calc-item-bar',children:[
          (0,L.jsx)('span',{className:'truncate font-bold text-foreground',children:s.name}),
          s.category==='pets'?(0,L.jsx)(Fg,{potion:s.potion}):null
        ]}),
        (0,L.jsxs)('div',{className:'absolute right-1 top-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20',children:[
          e.length<18&&(0,L.jsx)('button',{type:'button',onClick:()=>r?.(s),title:\`Add another (\${e.length}/18)\`,className:'rounded-md bg-primary p-1 text-primary-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Mi,{className:'h-2.5 w-2.5'})}),
          (0,L.jsx)('button',{type:'button',onClick:()=>n(s.uid),title:'Remove',className:'rounded-md bg-destructive p-1 text-destructive-foreground shadow hover:scale-110 transition-transform',children:(0,L.jsx)(Zi,{className:'h-2.5 w-2.5'})})
        ]})
      ]},s.uid));
    } else if(o===e.length&&e.length<18){
      a.push((0,L.jsx)('button',{type:'button',onClick:t,title:\`Add item into slot #\${o+1} (\${e.length}/18)\`,className:'amgv-calc-cell cursor-pointer',children:
        (0,L.jsx)('div',{className:'amgv-calc-plus',children:(0,L.jsx)(Mi,{className:'h-6 w-6'})})
      },\`next-slot-\${o}\`));
    } else {
      a.push((0,L.jsx)('div',{className:'amgv-calc-cell-empty'},\`empty-slot-\${o}\`));
    }
  }
  return(0,L.jsxs)('div',{className:'amgv-calc-wrap',children:[
    (0,L.jsx)('div',{className:'amgv-calc-shell',children:
      (0,L.jsx)('div',{className:totalBoxes>9?'amgv-calc-scroll amgv-scroll-box':'',children:
        (0,L.jsx)('div',{className:'amgv-calc-grid',children:a})
      })
    }),
    (0,L.jsxs)('div',{className:'mt-2 flex items-center justify-between px-1 text-[10px] text-muted-foreground',children:[
      (0,L.jsx)('span',{className:'font-bold',children:e.length>=9?'Slots #10–#18 unlocked — scroll grid':'Fill 9 slots to unlock 9 more (18 max)'}),
      (0,L.jsxs)('span',{className:\`font-black \${e.length===18?'text-amber-400':'text-primary'}\`,children:[e.length,'/18']})
    ]})
  ]});
}
`,
  'a_ solid calculator grid CSS'
);

replaceExact(
  "className:'grid items-start justify-items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-6'",
  "className:'amgv-calc-layout'",
  'l_ 3-column layout class'
);

// 2d. Update g_ to use .amgv-crown-badge
replaceExact(
  "className:`inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-gradient-to-r from-amber-500/25 via-yellow-300/30 to-amber-500/25 font-black uppercase tracking-wider text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.38)] ${e?'px-2.5 py-0.5 text-[9px]':'px-3 py-1 text-[10px]'}`",
  "className:`amgv-crown-badge ${e?'px-2.5 py-0.5 text-[9px]':'px-3 py-1 text-[10px]'}`",
  'g_ Owner Crown badge solid CSS'
);

// 2e. Add announcement_repeats & announcement_speed controls in Admin Panel Site & Broadcast (Tq)
replaceExact(
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',announcement_repeats:8,announcement_speed:20,site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  'siteForm add announcement_repeats & announcement_speed'
);

replaceExact(
  `(0,L.jsxs)('div',{className:'sm:col-span-2',children:[
          (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Live Top Announcement Ticker'}),
          (0,L.jsx)('input',{value:siteForm.announcement||'',onChange:ev=>setSiteForm({...siteForm,announcement:ev.target.value}),placeholder:'Leave blank to hide banner, or type e.g. Haetae Typhoon Update is LIVE!',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary'})
        ]}),`,
  `(0,L.jsxs)('div',{className:'sm:col-span-2 grid gap-3 sm:grid-cols-4',children:[
          (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Live Top Announcement Ticker'}),
            (0,L.jsx)('input',{value:siteForm.announcement||'',onChange:ev=>setSiteForm({...siteForm,announcement:ev.target.value}),placeholder:'Leave blank to hide banner, or type e.g. NEW VALUE UPDATE OUT!!',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'How Many Repeats (1–50)'}),
            (0,L.jsx)('input',{type:'number',min:1,max:50,value:siteForm.announcement_repeats??8,onChange:ev=>setSiteForm({...siteForm,announcement_repeats:Math.min(50,Math.max(1,Number(ev.target.value)||1))}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold uppercase text-muted-foreground',children:'Scroll Speed (sec)'}),
            (0,L.jsx)('input',{type:'number',min:6,max:45,value:siteForm.announcement_speed??20,onChange:ev=>setSiteForm({...siteForm,announcement_speed:Math.min(45,Math.max(6,Number(ev.target.value)||20))}),className:'mt-1 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary'})
          ]})
        ]}),`,
  'Admin form repeat count + speed inputs'
);

fs.writeFileSync(JS_FILE, js, 'utf8');
console.log('Done updating JS! Size:', js.length);
