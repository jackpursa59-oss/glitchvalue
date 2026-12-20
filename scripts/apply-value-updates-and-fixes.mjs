import fs from 'fs';
import path from 'path';

const bundlePath = path.resolve('public/assets/index-62U8YsPh.js');
const cssPath = path.resolve('public/assets/index-Co7c7QBo.css');

let js = fs.readFileSync(bundlePath, 'utf8');
let css = fs.readFileSync(cssPath, 'utf8');

function replaceExact(src, target, replacement, label) {
  const idx = src.indexOf(target);
  if (idx === -1) {
    throw new Error(`Could not find target for [${label}]`);
  }
  const second = src.indexOf(target, idx + 1);
  if (second !== -1) {
    console.warn(`Warning: multiple occurrences for [${label}], replacing first at ${idx}`);
  }
  console.log(`✓ Patched [${label}] at @${idx}`);
  return src.slice(0, idx) + replacement + src.slice(idx + target.length);
}

// 1. Remove WFL Chat & Suggest from header nav Eg and rename Updates -> Value Updates
js = replaceExact(
  js,
  `var Eg=[\n  {label:'Home',path:'/',icon:mi},\n  {label:'Calculator',path:'/calculator',icon:oi},\n  {label:'Values',path:'/values',icon:yi},\n  {label:'Updates',path:'/updates',icon:Ui},\n  {label:'WFL Chat',path:'/chat',icon:Ei},\n  {label:'Suggest',path:'/suggestions',icon:Pi},\n  {label:'Credits',path:'/credits',icon:ii},\n  {label:'Settings',path:'/settings',icon:zi}\n]`,
  `var Eg=[\n  {label:'Home',path:'/',icon:mi},\n  {label:'Calculator',path:'/calculator',icon:oi},\n  {label:'Values',path:'/values',icon:yi},\n  {label:'Value Updates',path:'/updates',icon:Ui},\n  {label:'Credits',path:'/credits',icon:ii},\n  {label:'Settings',path:'/settings',icon:zi}\n]`,
  'Navbar Eg (remove WFL Chat & Suggest, rename Updates -> Value Updates)'
);

// 2. Footer navigation kg: rename Update Log -> Value Updates and remove Live Chat link
js = replaceExact(
  js,
  `(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/updates',className:'text-foreground/80 hover:text-primary',children:'Update Log'})}),\n            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/chat',className:'text-foreground/80 hover:text-primary',children:'Live Chat'})}),`,
  `(0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/updates',className:'text-foreground/80 hover:text-primary',children:'Value Updates'})}),`,
  'Footer kg (remove Live Chat, rename Update Log -> Value Updates)'
);

// 3. Home page feature cards jg: remove WFL Trading Chat & Suggestions, rename Updates & Changelog -> Value Updates
js = replaceExact(
  js,
  `{title:'WFL Trading Chat',desc:'Live trading chat with W/F/L community polls, replies, and screenshot sharing.',icon:Ei,to:'/chat'},{title:'Updates & Changelog',desc:'All value sync updates, new pet additions, and site feature releases in one live log.',icon:Ui,to:'/updates'},\n  {title:'Suggestions',desc:'Submit value adjustments, new pet requests, or feature ideas for staff review.',icon:Pi,to:'/suggestions'},`,
  `{title:'Value Updates',desc:'Search any pet for day-over-day Elvebredd & AMVGG value changes, rising & falling trends, and all neon, mega & potion toggles.',icon:Ui,to:'/updates'},`,
  'Home cards jg (remove WFL Chat & Suggestions, rename Updates -> Value Updates)'
);

// 4. Redirect /chat and /suggestions routes to /
js = replaceExact(
  js,
  `(0,L.jsx)(mt,{path:'/chat',element:(0,L.jsx)(__,{})}),`,
  `(0,L.jsx)(mt,{path:'/chat',element:(0,L.jsx)(ft,{to:'/',replace:true})}),`,
  'Router /chat redirect'
);
js = replaceExact(
  js,
  `(0,L.jsx)(mt,{path:'/suggestions',element:(0,L.jsx)(SuggestionsPage,{})}),`,
  `(0,L.jsx)(mt,{path:'/suggestions',element:(0,L.jsx)(ft,{to:'/',replace:true})}),`,
  'Router /suggestions redirect'
);

// 5. Fix click sounds (fJ, pJ, UY) so AudioContext properly unlocks & resumes, is clearly audible, and has Settings test/volume/style controls
const oldSoundStart = js.indexOf('var lJ=`amgv_click_sounds`');
const oldSoundEnd = js.indexOf('function mJ()');
if (oldSoundStart === -1 || oldSoundEnd === -1) {
  throw new Error('Could not locate click sound block (lJ..mJ)');
}
const newSoundBlock = `var lJ='amgv_click_sounds',
amgvVolKey='amgv_click_volume',
amgvStyleKey='amgv_click_style',
uJ=()=>{try{return localStorage.getItem(lJ)!=='off'}catch{return!0}},
getClickVol=()=>{try{let v=parseFloat(localStorage.getItem(amgvVolKey));return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0.55}catch{return 0.55}},
getClickStyle=()=>{try{return localStorage.getItem(amgvStyleKey)||'soft'}catch{return'soft'}},
dJ=null,amgvLastClickAt=0;
function amgvEnsureAudio(){
  if(typeof window==='undefined')return null;
  let Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return null;
  if(!dJ)dJ=new Ctx();
  if(dJ.state==='suspended'){try{dJ.resume().catch(()=>{})}catch{}}
  return dJ;
}
function amgvPlaySynth(ctx){
  try{
    let vol=getClickVol();
    if(vol<=0.001)return;
    let style=getClickStyle();
    let t=ctx.currentTime+0.001;
    let osc=ctx.createOscillator();
    let gain=ctx.createGain();
    let filter=ctx.createBiquadFilter();
    let peak=Math.min(0.42,0.08+vol*0.30);
    if(style==='crisp'){
      osc.type='triangle';
      osc.frequency.setValueAtTime(1180,t);
      osc.frequency.exponentialRampToValueAtTime(420,t+0.045);
      filter.type='lowpass';filter.frequency.value=3200;filter.Q.value=0.8;
      gain.gain.setValueAtTime(0.0001,t);
      gain.gain.linearRampToValueAtTime(peak,t+0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001,t+0.055);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t);osc.stop(t+0.065);
    }else if(style==='glitch'){
      osc.type='square';
      osc.frequency.setValueAtTime(640,t);
      osc.frequency.setValueAtTime(980,t+0.018);
      osc.frequency.exponentialRampToValueAtTime(240,t+0.06);
      filter.type='bandpass';filter.frequency.value=1400;filter.Q.value=1.2;
      gain.gain.setValueAtTime(0.0001,t);
      gain.gain.linearRampToValueAtTime(peak*0.65,t+0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001,t+0.065);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t);osc.stop(t+0.075);
    }else if(style==='bubble'){
      osc.type='sine';
      osc.frequency.setValueAtTime(320,t);
      osc.frequency.exponentialRampToValueAtTime(760,t+0.075);
      filter.type='lowpass';filter.frequency.value=2600;filter.Q.value=0.7;
      gain.gain.setValueAtTime(0.0001,t);
      gain.gain.linearRampToValueAtTime(peak*0.9,t+0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001,t+0.09);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t);osc.stop(t+0.1);
    }else{
      osc.type='sine';
      osc.frequency.setValueAtTime(520,t);
      osc.frequency.exponentialRampToValueAtTime(260,t+0.055);
      filter.type='lowpass';filter.frequency.value=2200;filter.Q.value=0.6;
      gain.gain.setValueAtTime(0.0001,t);
      gain.gain.linearRampToValueAtTime(peak,t+0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001,t+0.065);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t);osc.stop(t+0.075);
    }
  }catch{}
}
function fJ(force){
  if(typeof window==='undefined')return!1;
  if(!force&&!uJ())return!1;
  let now=Date.now();
  if(!force&&now-amgvLastClickAt<45)return!0;
  amgvLastClickAt=now;
  try{
    let ctx=amgvEnsureAudio();
    if(!ctx)return!1;
    if(ctx.state==='suspended'){
      ctx.resume().then(()=>amgvPlaySynth(ctx)).catch(()=>{});
    }else{
      amgvPlaySynth(ctx);
    }
    return!0;
  }catch{return!1}
}
function pJ(){
  let[e,t]=(0,_.useState)(uJ);
  let[vol,setVol]=(0,_.useState)(getClickVol);
  let[style,setStyle]=(0,_.useState)(getClickStyle);
  let[status,setStatus]=(0,_.useState)('');
  let supported=typeof window!=='undefined'&&!!(window.AudioContext||window.webkitAudioContext);
  let testSound=()=>{
    let ok=fJ(!0);
    setStatus(ok?'Played click sound!':'Audio unavailable in this browser.');
    setTimeout(()=>setStatus(''),2200);
  };
  return(0,L.jsxs)('div',{className:'glitch-panel rounded-3xl border border-border bg-card p-6 space-y-4',children:[
    (0,L.jsxs)('div',{className:'flex items-center justify-between gap-4',children:[
      (0,L.jsxs)('div',{children:[
        (0,L.jsxs)('h2',{className:'flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground',children:[(0,L.jsx)(Yi,{className:'h-4 w-4 text-primary'}),'Click Sounds']}),
        (0,L.jsx)('p',{className:'mt-1 text-xs text-muted-foreground',children:supported?'Interactive tactile audio when tapping buttons, tabs, pills and links.':'Your browser does not support Web Audio click sounds.'})
      ]}),
      (0,L.jsx)(cJ,{checked:e,onCheckedChange:val=>{t(val);try{localStorage.setItem(lJ,val?'on':'off')}catch{}if(val)fJ(!0)},'aria-label':'Toggle click sounds'})
    ]}),
    (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-3 pt-1 border-t border-border/60',children:[
      (0,L.jsxs)('div',{className:'flex items-center gap-2 flex-1 min-w-[180px]',children:[
        (0,L.jsx)('span',{className:'text-[11px] font-bold uppercase tracking-wider text-muted-foreground shrink-0',children:'Volume'}),
        (0,L.jsx)('input',{type:'range',min:0,max:100,value:Math.round(vol*100),onChange:ev=>{let next=Number(ev.target.value)/100;setVol(next);try{localStorage.setItem(amgvVolKey,String(next))}catch{}},className:'flex-1 accent-primary cursor-pointer'}),
        (0,L.jsx)('span',{className:'text-xs font-bold tabular-nums w-9 text-right text-foreground',children:Math.round(vol*100)+'%'})
      ]}),
      (0,L.jsx)('button',{type:'button',onClick:testSound,className:'rounded-xl bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90 transition-opacity',children:'Test Sound'})
    ]}),
    (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
      (0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:[['soft','Soft Blip'],['crisp','Crisp Tap'],['glitch','Glitch Pop'],['bubble','Bubble']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>{setStyle(k);try{localStorage.setItem(amgvStyleKey,k)}catch{}fJ(!0)},className:\`rounded-full px-3 py-1 text-[11px] font-bold transition-colors \${style===k?'bg-primary/20 text-primary ring-1 ring-primary/50':'border border-border bg-secondary/50 text-muted-foreground hover:text-foreground'}\`,children:lbl},k))}),
      status&&(0,L.jsx)('span',{className:'text-[11px] font-bold text-primary',children:status})
    ]})
  ]})
}`;
js = js.slice(0, oldSoundStart) + newSoundBlock + js.slice(oldSoundEnd);
console.log('✓ Patched click sounds (fJ & pJ)');

// Upgrade UY listener to also unlock AudioContext on first gesture
js = replaceExact(
  js,
  `function UY(){return(0,_.useEffect)(()=>{let e=e=>{e.target?.closest?.(\`button, a, [role="button"], select, input[type="checkbox"], input[type="radio"]\`)&&fJ()};return document.addEventListener(\`pointerdown\`,e,!0),()=>document.removeEventListener(\`pointerdown\`,e,!0)},[]),null}`,
  `function UY(){return(0,_.useEffect)(()=>{let unlock=()=>{try{let c=amgvEnsureAudio();if(c&&c.state==='suspended')c.resume().catch(()=>{})}catch{}};let onTap=ev=>{unlock();let el=ev.target?.closest?.('button, a, [role="button"], select, input[type="checkbox"], input[type="radio"], [data-click-sound]');if(el&&!el.disabled)fJ(!1)};document.addEventListener('pointerdown',onTap,!0);document.addEventListener('touchstart',unlock,{capture:!0,passive:!0});document.addEventListener('keydown',unlock,{capture:!0,passive:!0});return()=>{document.removeEventListener('pointerdown',onTap,!0);document.removeEventListener('touchstart',unlock,!0);document.removeEventListener('keydown',unlock,!0)}},[]),null}`,
  'UY global click sound listener & AudioContext unlock'
);

// 6. Replace UpdatesPage with full real-data Value Updates page (matching user screenshot + full search/history/toggles)
const updStart = js.indexOf('function UpdatesPage()');
const updEnd = js.indexOf('function CreditsPage()');
if (updStart === -1 || updEnd === -1) {
  throw new Error('Could not locate UpdatesPage..CreditsPage');
}

const newValueUpdatesPage = `function UpdatesPage(){
  let units=useAmgvUnits();
  let[source,setSource]=(0,_.useState)('elve');
  let[tier,setTier]=(0,_.useState)('all');
  let[pot,setPot]=(0,_.useState)('all');
  let[petTier,setPetTier]=(0,_.useState)('normal');
  let[petPot,setPetPot]=(0,_.useState)('none');
  let[searchInput,setSearchInput]=(0,_.useState)('');
  let[selectedPet,setSelectedPet]=(0,_.useState)('');
  let[showDropdown,setShowDropdown]=(0,_.useState)(false);
  let[showAllTrends,setShowAllTrends]=(0,_.useState)(false);
  let[expandedBatch,setExpandedBatch]=(0,_.useState)(null);

  let{data:feedRes,isLoading:feedLoading,refetch:refetchFeed}=rc({
    queryKey:['value-updates-feed'],
    queryFn:()=>fetch('/api/value-updates').then(r=>r.json()).catch(()=>({success:false,batches:[],gains:[],losses:[],trends:[],localChanges:[]})),
    staleTime:120000
  });

  let{data:searchSuggestRes}=rc({
    queryKey:['vu-search',searchInput.trim().toLowerCase()],
    enabled:searchInput.trim().length>=1,
    queryFn:()=>Y.entities.Pet.filter({name:{$regex:b_(searchInput.trim()),$options:'i'},catalog_status:'active'},{sort:'-value',limit:12}).catch(()=>({items:[]})),
    staleTime:30000
  });

  let{data:petDetailRes,isLoading:petLoading}=rc({
    queryKey:['vu-pet-history',selectedPet],
    enabled:!!selectedPet,
    queryFn:()=>fetch('/api/value-updates/pet?name='+encodeURIComponent(selectedPet)).then(r=>r.json()).catch(()=>null),
    staleTime:120000
  });

  let formatDateLong=iso=>{
    try{
      let d=new Date(iso);
      return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    }catch{return iso||'';}
  };
  let formatDateShort=iso=>{
    try{
      let d=new Date(iso);
      return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
    }catch{return iso||'';}
  };
  let formatScaled=(raw,srcOverride)=>{
    let src=srcOverride||source;
    if(raw==null||!Number.isFinite(Number(raw)))return'Unavailable';
    return formatScaledVal(Number(raw),src,units);
  };
  let formatSignedPct=p=>{
    if(p==null||!Number.isFinite(Number(p)))return'0%';
    let r=Math.round(Number(p));
    return(r>0?'+':'')+r+'%';
  };

  let handleSelectPet=(name,tOverride,pOverride)=>{
    setSelectedPet(name);
    setSearchInput(name);
    setShowDropdown(false);
    if(tOverride)setPetTier(tOverride);
    if(pOverride)setPetPot(pOverride);
    try{window.scrollTo({top:0,behavior:'smooth'})}catch{}
  };

  let handleSearchSubmit=ev=>{
    ev.preventDefault();
    let trimmed=searchInput.trim();
    if(!trimmed){setSelectedPet('');return;}
    let top=searchSuggestRes?.items?.[0];
    handleSelectPet(top?top.name:trimmed);
  };

  let filterTrend=item=>{
    if(tier!=='all'&&item.tier!==tier)return false;
    if(pot!=='all'&&item.pot!==pot)return false;
    return true;
  };

  let gains=(feedRes?.gains||[]).filter(filterTrend);
  let losses=(feedRes?.losses||[]).filter(filterTrend);
  let limit=showAllTrends?24:6;
  let visibleGains=gains.slice(0,limit);
  let visibleLosses=losses.slice(0,limit);
  let batches=feedRes?.batches||[];
  let latestBatch=batches[0]||null;
  let localChanges=feedRes?.localChanges||[];

  let renderVariantBadge=(tierName,potName)=>{
    let isNeon=tierName==='neon',isMega=tierName==='mega';
    let pills=[];
    if(isNeon)pills.push((0,L.jsx)('span',{className:'amgv-vu-badge-neon',children:'N'},'n'));
    if(isMega)pills.push((0,L.jsx)('span',{className:'amgv-vu-badge-mega',children:'M'},'m'));
    if(potName==='f'||potName==='fr')pills.push((0,L.jsx)('span',{className:'amgv-vu-badge-fly',children:'F'},'f'));
    if(potName==='r'||potName==='fr')pills.push((0,L.jsx)('span',{className:'amgv-vu-badge-ride',children:'R'},'r'));
    if(pills.length===0&&!isNeon&&!isMega)return null;
    return(0,L.jsx)('div',{className:'flex items-center justify-center gap-0.5 mt-0.5',children:pills});
  };

  let renderTrendPill=(item,idx,isLoss)=>(0,L.jsxs)('button',{
    type:'button',
    onClick:()=>handleSelectPet(item.name,item.tier,item.pot),
    className:\`amgv-vu-trend-pill group w-full flex items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left transition-all hover:scale-[1.01] \${isLoss?'amgv-vu-trend-loss':'amgv-vu-trend-gain'}\`,
    children:[
      (0,L.jsxs)('div',{className:'flex items-center gap-3 min-w-0',children:[
        (0,L.jsxs)('div',{className:'flex flex-col items-center shrink-0 w-10',children:[
          (0,L.jsx)(xg,{item,className:'h-9 w-9 object-contain drop-shadow-md'}),
          renderVariantBadge(item.tier,item.pot)
        ]}),
        (0,L.jsxs)('div',{className:'min-w-0',children:[
          (0,L.jsx)('div',{className:'truncate text-sm font-bold text-white group-hover:text-primary transition-colors',children:item.name}),
          (0,L.jsx)('div',{className:'text-[10px] font-semibold text-white/60 tabular-nums',children:formatScaled(item.baselineValue,'elve')+' → '+formatScaled(item.currentValue,'elve')})
        ]})
      ]}),
      (0,L.jsx)('span',{className:\`shrink-0 text-sm font-black tabular-nums \${isLoss?'text-rose-400':'text-white'}\`,children:formatSignedPct(item.percent)})
    ]
  },item.variantId||item.name+idx);

  let activePet=petDetailRes?.pet||null;
  let activeVariantKey=petTier+'_'+petPot;
  let elveVariantHist=petDetailRes?.histories?.[activeVariantKey]||null;
  let amvggCur=activePet?.amvgg_variants?.[activeVariantKey]??(activeVariantKey==='normal_fr'?activePet?.amvgg_value:null);
  let elveCur=activePet?.elvebredd_variants?.[activeVariantKey]??elveVariantHist?.currentValue??(activeVariantKey==='normal_fr'?activePet?.elvebredd_value:null);
  let histList=(elveVariantHist?.history||[]).slice().sort((a,b)=>new Date(b.effectiveAt||0)-new Date(a.effectiveAt||0));
  let localPetHist=(petDetailRes?.localHistory||[]).filter(h=>h.source===source&&(h.variant_key===activeVariantKey||source==='amvgg'));
  let comp7=elveVariantHist?.comparisons?.['7d'];
  let comp30=elveVariantHist?.comparisons?.['30d'];
  let comp365=elveVariantHist?.comparisons?.['365d'];

  let tierChoices=[['normal','Regular'],['neon','Neon (N)'],['mega','Mega (M)']];
  let potChoices=[['none','NP'],['r','R'],['f','F'],['fr','FR']];

  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10 space-y-7',children:[
      (0,L.jsxs)('div',{className:'space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsxs)('h1',{className:'text-3xl sm:text-4xl font-black tracking-tight glitch-text','data-text':'VALUE UPDATES',children:['VALUE ',(0,L.jsx)('span',{className:'text-primary',children:'UPDATES'})]}),
            (0,L.jsx)('p',{className:'mt-1 text-xs text-muted-foreground',children:'Live Elvebredd & AMVGG price changes, 7-day rising & falling trends, and full day-over-day pet history.'})
          ]}),
          (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>refetchFeed(),className:'rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-bold text-muted-foreground hover:border-primary hover:text-foreground transition-colors',children:'Refresh'})
          ]})
        ]}),

        (0,L.jsxs)('form',{onSubmit:handleSearchSubmit,className:'relative',children:[
          (0,L.jsxs)('div',{className:'amgv-vu-search-bar flex items-center rounded-full border border-white/60 bg-black/35 px-5 py-3 shadow-lg backdrop-blur-md focus-within:border-primary transition-colors',children:[
            (0,L.jsx)('input',{
              type:'text',
              value:searchInput,
              onFocus:()=>setShowDropdown(true),
              onBlur:()=>setTimeout(()=>setShowDropdown(false),180),
              onChange:ev=>{setSearchInput(ev.target.value);setShowDropdown(true);if(!ev.target.value.trim())setSelectedPet('');},
              placeholder:'Search for pets or items (e.g. Dog, Shadow Dragon, Bat Dragon...)',
              className:'flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-white/60 outline-none'
            }),
            searchInput&&(0,L.jsx)('button',{type:'button',onClick:()=>{setSearchInput('');setSelectedPet('');setShowDropdown(false);},className:'mr-2 rounded-full p-1 text-white/60 hover:text-white','aria-label':'Clear search',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
            (0,L.jsx)('button',{type:'submit',className:'text-white/80 hover:text-primary transition-colors','aria-label':'Search',children:(0,L.jsx)(Li,{className:'h-5 w-5'})})
          ]}),
          showDropdown&&searchInput.trim().length>=1&&(searchSuggestRes?.items||[]).length>0&&(0,L.jsx)('div',{className:'absolute left-0 right-0 top-full z-40 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-xl',children:
            (searchSuggestRes.items||[]).map(item=>(0,L.jsxs)('button',{
              type:'button',
              onMouseDown:ev=>{ev.preventDefault();handleSelectPet(item.name);},
              className:'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-secondary/80 transition-colors',
              children:[
                (0,L.jsxs)('div',{className:'flex items-center gap-2.5 min-w-0',children:[
                  (0,L.jsx)(xg,{item,className:'h-8 w-8 object-contain shrink-0'}),
                  (0,L.jsxs)('div',{className:'min-w-0',children:[
                    (0,L.jsx)('div',{className:'truncate text-xs font-bold text-foreground',children:item.name}),
                    (0,L.jsx)('div',{className:'text-[10px] text-muted-foreground capitalize',children:(item.rarity||'')+(item.category?' · '+item.category:'')})
                  ]})
                ]}),
                (0,L.jsxs)('div',{className:'text-right text-[11px] font-bold tabular-nums shrink-0',children:[
                  (0,L.jsx)('div',{className:'text-primary',children:'Elve '+formatScaled(item.elvebredd_value,'elve')}),
                  (0,L.jsx)('div',{className:'text-pink-300',children:'AMVGG '+formatScaled(item.amvgg_value,'amvgg')})
                ]})
              ]
            },item.id||item.name))
          })
        ]}),

        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border bg-card/70 p-3 backdrop-blur-sm',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-2',children:[
            (0,L.jsxs)('div',{className:'flex items-center gap-0.5 rounded-full border border-border bg-secondary/70 p-0.5 text-[11px]',children:[
              [['elve','Elvebredd'],['amvgg','AMVGG']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setSource(k),className:\`rounded-full px-3 py-1 font-bold transition-colors \${source===k?(k==='amvgg'?'amgv-unit-pink-active':'bg-primary text-primary-foreground'):'text-muted-foreground hover:text-foreground'}\`,children:lbl},k))
            ]}),
            (0,L.jsx)(AmgvUnitBar,{compact:true,scale:source})
          ]}),
          selectedPet&&(0,L.jsx)('button',{type:'button',onClick:()=>{setSelectedPet('');setSearchInput('');},className:'rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-bold text-foreground hover:border-primary',children:'← Back to Trends'})
        ]})
      ]}),

      selectedPet?(0,L.jsxs)('section',{className:'space-y-5',children:[
        petLoading?(0,L.jsxs)('div',{className:'space-y-3',children:[
          (0,L.jsx)('div',{className:'h-36 animate-pulse rounded-3xl border border-border bg-card'}),
          (0,L.jsx)('div',{className:'h-64 animate-pulse rounded-3xl border border-border bg-card'})
        ]}):(0,L.jsxs)(L.Fragment,{children:[
          (petDetailRes?.matches||[]).length>1&&(0,L.jsx)('div',{className:'flex flex-wrap gap-1.5',children:petDetailRes.matches.map(m=>(0,L.jsx)('button',{type:'button',onClick:()=>handleSelectPet(m.name),className:\`rounded-full px-3 py-1 text-[11px] font-bold transition-colors \${m.name===activePet?.name?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:m.name},m.name))}),

          (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-lg space-y-5',children:[
            (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row sm:items-center justify-between gap-4',children:[
              (0,L.jsxs)('div',{className:'flex items-center gap-4',children:[
                (0,L.jsx)('div',{className:'h-20 w-20 rounded-2xl border border-border bg-secondary/70 p-2 flex items-center justify-center shrink-0',children:activePet?(0,L.jsx)(xg,{item:activePet,className:'h-full w-full object-contain'}):(0,L.jsx)('span',{className:'text-xs font-bold',children:selectedPet.slice(0,2).toUpperCase()})}),
                (0,L.jsxs)('div',{children:[
                  (0,L.jsx)('h2',{className:'text-2xl font-black tracking-tight text-foreground',children:activePet?.name||selectedPet}),
                  (0,L.jsxs)('div',{className:'mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground',children:[
                    activePet?.rarity&&(0,L.jsx)('span',{className:'rounded-full border border-border bg-secondary px-2.5 py-0.5 font-bold capitalize',children:activePet.rarity}),
                    activePet?.category&&(0,L.jsx)('span',{className:'capitalize',children:activePet.category}),
                    activePet?.demand&&(0,L.jsx)('span',{className:\`font-bold \${activePet.demand===3?'text-emerald-400':activePet.demand===2?'text-amber-300':'text-muted-foreground'}\`,children:'Demand: '+(activePet.demand===3?'High':activePet.demand===2?'Medium':'Low')})
                  ]})
                ]})
              ]}),
              (0,L.jsxs)('div',{className:'flex flex-wrap gap-3',children:[
                (0,L.jsxs)('div',{className:\`rounded-2xl border px-4 py-2.5 min-w-[130px] \${source==='elve'?'border-primary bg-primary/10':'border-border bg-secondary/40'}\`,children:[
                  (0,L.jsx)('div',{className:'text-[10px] font-black uppercase tracking-wider text-primary',children:'Elvebredd'}),
                  (0,L.jsx)('div',{className:'text-xl font-black tabular-nums text-foreground',children:formatScaled(elveCur,'elve')})
                ]}),
                (0,L.jsxs)('div',{className:\`rounded-2xl border px-4 py-2.5 min-w-[130px] \${source==='amvgg'?'border-pink-400/70 bg-pink-500/10':'border-border bg-secondary/40'}\`,children:[
                  (0,L.jsx)('div',{className:'text-[10px] font-black uppercase tracking-wider text-pink-300',children:'AMVGG'}),
                  (0,L.jsx)('div',{className:'text-xl font-black tabular-nums text-foreground',children:formatScaled(amvggCur,'amvgg')})
                ]})
              ]})
            ]}),

            (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-3 pt-3 border-t border-border/60',children:[
              (0,L.jsx)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-secondary/60 p-1',children:tierChoices.map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPetTier(k),className:\`rounded-full px-3 py-1 text-xs font-bold transition-colors \${petTier===k?'bg-primary text-primary-foreground':'text-muted-foreground hover:text-foreground'}\`,children:lbl},k))}),
              (0,L.jsx)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-secondary/60 p-1',children:potChoices.map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPetPot(k),className:\`rounded-full px-3 py-1 text-xs font-bold transition-colors \${petPot===k?(k==='fr'?'amgv-unit-pink-active':'bg-primary text-primary-foreground'):'text-muted-foreground hover:text-foreground'}\`,children:lbl},k))}),
              activePet&&(0,L.jsx)(jt,{to:'/pet/'+encodeURIComponent(activePet.name),className:'ml-auto text-xs font-bold text-primary hover:underline',children:'Full Pet Page →'})
            ]}),

            (comp7||comp30||comp365)&&(0,L.jsx)('div',{className:'grid grid-cols-3 gap-2.5',children:[['7 Days',comp7],['30 Days',comp30],['1 Year',comp365]].map(([lbl,c])=>{
              let pct=c?.percent??0;
              return(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-center',children:[
                (0,L.jsx)('div',{className:'text-[10px] font-bold uppercase tracking-wider text-muted-foreground',children:lbl}),
                (0,L.jsx)('div',{className:\`mt-1 text-lg font-black tabular-nums \${pct>0?'text-emerald-400':pct<0?'text-rose-400':'text-foreground'}\`,children:formatSignedPct(pct)}),
                c?.value!=null&&(0,L.jsx)('div',{className:'text-[10px] text-muted-foreground tabular-nums',children:'was '+formatScaled(Number(c.value),'elve')})
              ]},lbl);
            })})
          ]}),

          (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-4',children:[
            (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
              (0,L.jsx)('h3',{className:'text-base font-black text-foreground',children:'Value Update History ('+(petTier==='normal'?'Regular':petTier==='neon'?'Neon':'Mega')+' · '+petPot.replace('none','NP').toUpperCase()+')'}),
              (0,L.jsx)('span',{className:'text-[11px] font-semibold text-muted-foreground',children:(source==='elve'?'Elvebredd':'AMVGG')+' · '+(histList.length+localPetHist.length)+' recorded updates'})
            ]}),
            localPetHist.length>0&&(0,L.jsx)('div',{className:'space-y-2',children:localPetHist.map(h=>(0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 text-xs',children:[
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('span',{className:'font-bold text-foreground',children:formatDateShort(h.effectiveAt)}),
                (0,L.jsx)('span',{className:'ml-2 text-[10px] uppercase font-bold text-primary',children:h.source+' · '+h.variant_key.replace('_',' ')})
              ]}),
              (0,L.jsxs)('div',{className:'flex items-center gap-3 font-bold tabular-nums',children:[
                (0,L.jsx)('span',{className:'text-muted-foreground',children:formatScaled(h.old_value,h.source)+' →'}),
                (0,L.jsx)('span',{className:'text-foreground',children:formatScaled(h.new_value,h.source)}),
                h.percent!=null&&(0,L.jsx)('span',{className:h.percent>0?'text-emerald-400':h.percent<0?'text-rose-400':'text-muted-foreground',children:formatSignedPct(h.percent)})
              ]})
            ]},h.id))}),
            histList.length===0&&localPetHist.length===0?(0,L.jsx)('p',{className:'rounded-2xl border border-border bg-secondary/30 px-4 py-6 text-center text-xs text-muted-foreground',children:'No historical value changes recorded yet for this variant. Live AMVGG & Elvebredd sync checks every hour.'}):(0,L.jsx)('div',{className:'space-y-2',children:histList.map((entry,idx)=>{
              let pct=entry.percent;
              let diff=entry.change;
              return(0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/35 px-4 py-3 text-xs hover:border-primary/40 transition-colors',children:[
                (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
                  (0,L.jsx)('span',{className:\`inline-block h-2.5 w-2.5 rounded-full \${diff>0?'bg-emerald-400':diff<0?'bg-rose-400':'bg-slate-400'}\`}),
                  (0,L.jsxs)('div',{children:[
                    (0,L.jsx)('div',{className:'font-bold text-foreground',children:formatDateLong(entry.effectiveAt)}),
                    (0,L.jsx)('div',{className:'text-[10px] text-muted-foreground',children:entry.previousValue==null?'Initial value added':'Elvebredd Update #'+(entry.batchId||'')})
                  ]})
                ]}),
                (0,L.jsxs)('div',{className:'flex items-center gap-3 font-bold tabular-nums',children:[
                  entry.previousValue!=null&&(0,L.jsx)('span',{className:'text-muted-foreground',children:formatScaled(entry.previousValue,'elve')+' →'}),
                  (0,L.jsx)('span',{className:'text-sm text-foreground',children:formatScaled(entry.newValue,'elve')}),
                  pct!=null&&(0,L.jsx)('span',{className:\`rounded-full px-2.5 py-0.5 text-[11px] font-black \${pct>0?'bg-emerald-500/15 text-emerald-400':pct<0?'bg-rose-500/15 text-rose-400':'bg-secondary text-muted-foreground'}\`,children:formatSignedPct(pct)})
                ]})
              ]},entry.id||idx);
            })})
          ]}),

          activePet&&(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-3',children:[
            (0,L.jsx)('h3',{className:'text-sm font-black uppercase tracking-wider text-muted-foreground',children:'All Variants (Click any cell to view its history)'}),
            (0,L.jsx)('div',{className:'overflow-x-auto',children:(0,L.jsxs)('table',{className:'w-full text-xs text-left border-collapse',children:[
              (0,L.jsx)('thead',{children:(0,L.jsxs)('tr',{className:'border-b border-border text-[11px] uppercase text-muted-foreground',children:[
                (0,L.jsx)('th',{className:'py-2 pr-3',children:'Form'}),
                potChoices.map(([pk,pl])=>(0,L.jsx)('th',{className:'py-2 px-2 text-right',children:pl},pk))
              ]})}),
              (0,L.jsx)('tbody',{className:'divide-y divide-border/50',children:tierChoices.map(([tk,tl])=>(0,L.jsxs)('tr',{children:[
                (0,L.jsx)('td',{className:'py-2.5 pr-3 font-black text-foreground',children:tl}),
                potChoices.map(([pk])=>{
                  let vk=tk+'_'+pk;
                  let vMap=source==='amvgg'?activePet.amvgg_variants:activePet.elvebredd_variants;
                  let rawV=vMap?.[vk];
                  let isSel=petTier===tk&&petPot===pk;
                  return(0,L.jsx)('td',{className:'py-1.5 px-1 text-right',children:(0,L.jsx)('button',{type:'button',onClick:()=>{setPetTier(tk);setPetPot(pk);},className:\`w-full rounded-xl px-2.5 py-2 text-right font-bold tabular-nums transition-colors \${isSel?'bg-primary text-primary-foreground':'bg-secondary/40 text-foreground hover:bg-secondary'}\`,children:formatScaled(rawV,source)})},vk);
                })
              ]},tk))})
            ]})})
          ]})
        ]})
      ]}):(0,L.jsxs)('div',{className:'space-y-8',children:[
        (0,L.jsxs)('section',{className:'space-y-3',children:[
          (0,L.jsx)('h2',{className:'text-xl font-medium tracking-tight text-white/90',children:'Latest'}),
          feedLoading?(0,L.jsx)('div',{className:'h-14 animate-pulse rounded-full bg-white/10'}):latestBatch?(0,L.jsxs)('div',{className:'space-y-2',children:[
            (0,L.jsxs)('button',{
              type:'button',
              onClick:()=>setExpandedBatch(expandedBatch===latestBatch.id?null:latestBatch.id),
              className:'amgv-vu-latest-pill w-full flex items-center justify-between rounded-full px-6 py-3.5 text-left shadow-xl transition-transform hover:scale-[1.005]',
              children:[
                (0,L.jsxs)('span',{className:'text-sm sm:text-base font-bold text-[#1f1c18]',children:[formatDateLong(latestBatch.effectiveAt)]}),
                (0,L.jsxs)('span',{className:'flex items-center gap-2 text-sm font-semibold text-[#1f1c18]/80 tabular-nums',children:[latestBatch.changeCount+' changes',(0,L.jsx)(ri,{className:\`h-4 w-4 transition-transform \${expandedBatch===latestBatch.id?'rotate-90':''}\`})]})
              ]
            }),
            expandedBatch===latestBatch.id&&(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card/90 p-5 space-y-3 backdrop-blur-md',children:[
              (0,L.jsx)('div',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Recent Update Batches'}),
              (0,L.jsx)('div',{className:'grid gap-2 sm:grid-cols-2 md:grid-cols-3',children:batches.slice(0,9).map(b=>(0,L.jsxs)('div',{className:'flex items-center justify-between rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-xs',children:[
                (0,L.jsx)('span',{className:'font-semibold text-foreground',children:formatDateShort(b.effectiveAt)}),
                (0,L.jsx)('span',{className:'font-bold text-primary tabular-nums',children:b.changeCount+' changes'})
              ]},b.id))}),
              localChanges.length>0&&(0,L.jsxs)('div',{className:'pt-2 border-t border-border/60 space-y-1.5',children:[
                (0,L.jsx)('div',{className:'text-[11px] font-bold uppercase tracking-wider text-primary',children:'Local Sync & Admin Changes'}),
                localChanges.slice(0,8).map(c=>(0,L.jsxs)('button',{type:'button',onClick:()=>handleSelectPet(c.name),className:'flex w-full items-center justify-between rounded-xl bg-secondary/30 px-3 py-2 text-xs hover:bg-secondary',children:[
                  (0,L.jsxs)('span',{className:'font-bold text-foreground',children:[c.name,' (',c.source,')']}),
                  (0,L.jsxs)('span',{className:'tabular-nums font-bold',children:[formatScaled(c.old_value,c.source)+' → '+formatScaled(c.new_value,c.source),' ',c.percent!=null&&(0,L.jsx)('span',{className:c.percent>0?'text-emerald-400':'text-rose-400',children:formatSignedPct(c.percent)})]})
                ]},c.id))
              ]})
            ]})
          ]}):(0,L.jsx)('div',{className:'rounded-full border border-border bg-card px-6 py-3.5 text-sm text-muted-foreground',children:'Live update feed temporarily unavailable — try Refresh or search any pet above.'})
        ]}),

        (0,L.jsxs)('section',{className:'space-y-4',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
            (0,L.jsx)('h2',{className:'text-xl font-medium tracking-tight text-white/90',children:'Trends last 7 days'}),
            (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-1.5 text-[11px]',children:[
              [['all','All'],['normal','Regular'],['neon','Neon'],['mega','Mega']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setTier(k),className:\`rounded-full px-2.5 py-1 font-bold transition-colors \${tier===k?'bg-primary text-primary-foreground':'border border-white/15 bg-black/30 text-white/70 hover:text-white'}\`,children:lbl},k)),
              [['all','All Pots'],['none','NP'],['r','R'],['f','F'],['fr','FR']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPot(k),className:\`rounded-full px-2.5 py-1 font-bold transition-colors \${pot===k?'bg-white/20 text-white ring-1 ring-white/40':'border border-white/15 bg-black/30 text-white/70 hover:text-white'}\`,children:lbl},k))
            ]})
          ]}),

          feedLoading?(0,L.jsx)('div',{className:'grid grid-cols-1 md:grid-cols-2 gap-3',children:[1,2,3,4,5,6,7,8].map(i=>(0,L.jsx)('div',{className:'h-16 animate-pulse rounded-full bg-white/10'},i))}):(
            visibleGains.length===0&&visibleLosses.length===0?(0,L.jsx)('p',{className:'rounded-3xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground',children:'No trending changes match the selected filters.'}):(0,L.jsxs)('div',{className:'space-y-4',children:[
              (0,L.jsxs)('div',{className:'grid grid-cols-1 md:grid-cols-2 gap-3',children:[
                (0,L.jsx)('div',{className:'space-y-2.5',children:visibleGains.map((item,idx)=>renderTrendPill(item,idx,false))}),
                (0,L.jsx)('div',{className:'space-y-2.5',children:visibleLosses.map((item,idx)=>renderTrendPill(item,idx,true))})
              ]}),
              (gains.length>limit||losses.length>limit||showAllTrends)&&(0,L.jsx)('div',{className:'flex justify-center pt-1',children:(0,L.jsx)('button',{type:'button',onClick:()=>setShowAllTrends(!showAllTrends),className:'rounded-full border border-white/25 bg-black/35 px-6 py-2 text-xs font-bold text-white hover:border-primary hover:text-primary transition-colors',children:showAllTrends?'Show less':'Show more trends ('+Math.max(gains.length,losses.length)+')'})})
            ]})
          )
        ]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}`;

js = js.slice(0, updStart) + newValueUpdatesPage + js.slice(updEnd);
console.log('✓ Replaced UpdatesPage with full live Value Updates page');

// 7. Append Value Updates pill & badge styles to public/assets/index-Co7c7QBo.css (preserving all existing glowing styles!)
const vuCssMarker = '/* AMGV VALUE UPDATES STYLES */';
if (!css.includes(vuCssMarker)) {
  css += `
${vuCssMarker}
.amgv-vu-latest-pill {
  background: linear-gradient(90deg, #fffdf5 0%, #f7f1e1 100%);
  border: 1px solid rgba(255, 255, 255, 0.85);
}
.amgv-vu-trend-pill {
  background: linear-gradient(90deg, rgba(12, 12, 14, 0.94) 0%, rgba(74, 62, 48, 0.82) 72%, rgba(132, 113, 92, 0.85) 100%);
  border: 1px solid rgba(255, 245, 230, 0.38);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
}
.amgv-vu-trend-pill:hover {
  border-color: rgba(255, 255, 255, 0.72);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.42);
}
.amgv-vu-badge-neon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 12px; height: 12px; border-radius: 9999px;
  background: linear-gradient(135deg, #22c55e, #10b981);
  color: #fff; font-size: 7.5px; font-weight: 900; line-height: 1;
}
.amgv-vu-badge-mega {
  display: inline-flex; align-items: center; justify-content: center;
  width: 12px; height: 12px; border-radius: 9999px;
  background: linear-gradient(135deg, #a855f7, #ec4899);
  color: #fff; font-size: 7.5px; font-weight: 900; line-height: 1;
}
.amgv-vu-badge-fly {
  display: inline-flex; align-items: center; justify-content: center;
  width: 12px; height: 12px; border-radius: 9999px;
  background: #38bdf8; color: #fff; font-size: 7.5px; font-weight: 900; line-height: 1;
}
.amgv-vu-badge-ride {
  display: inline-flex; align-items: center; justify-content: center;
  width: 12px; height: 12px; border-radius: 9999px;
  background: #ec4899; color: #fff; font-size: 7.5px; font-weight: 900; line-height: 1;
}
`;
  fs.writeFileSync(cssPath, css, 'utf8');
  console.log('✓ Appended Value Updates CSS styles');
}

fs.writeFileSync(bundlePath, js, 'utf8');
console.log('✅ Successfully patched', bundlePath, 'new size:', js.length);
