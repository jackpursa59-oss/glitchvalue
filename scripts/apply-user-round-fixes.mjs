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

// 1. Remove Verified Owner - Ocean badge from header Og
js = replaceExact(
  js,
  `h_(me)&&(0,L.jsx)('div',{className:'hidden xl:block shrink-0',children:(0,L.jsx)(g_,{compact:true})})`,
  `null`,
  'Header Og (remove Verified Owner - Ocean badge)'
);

// 2. Replace Admin lock screen Cq with realistic 404 screen unlocked by pressing Enter key
const cqStart = js.indexOf('function Cq({onUnlock:e})');
const cqEnd = js.indexOf('function wq()');
if (cqStart === -1 || cqEnd === -1) throw new Error('Could not locate Cq..wq');

const newCq = `function Cq({onUnlock:e}){
  let[pwOpen,setPwOpen]=(0,_.useState)(false);
  let[t,n]=(0,_.useState)(''),[r,i]=(0,_.useState)('');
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
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsx)('main',{className:'flex-1 flex items-center justify-center px-4 py-20',children:
      (0,L.jsxs)('div',{className:'text-center max-w-md space-y-4',children:[
        (0,L.jsx)('div',{className:'text-7xl sm:text-8xl font-black tracking-tighter text-muted-foreground/40 select-none',children:'404'}),
        (0,L.jsx)('h1',{className:'text-2xl font-black tracking-tight text-foreground',children:'Page Not Found'}),
        (0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:'Sorry, the page you are looking for does not exist or has been moved.'}),
        (0,L.jsx)('div',{className:'pt-2',children:(0,L.jsx)(jt,{to:'/',className:'inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity',children:'Back to Home'})})
      ]})
    }),
    pwOpen&&(0,L.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-md p-4',onClick:()=>{setPwOpen(false);n('');i('');},children:
      (0,L.jsxs)('div',{className:'w-full max-w-sm rounded-3xl border border-border bg-card p-7 shadow-2xl',onClick:ev=>ev.stopPropagation(),children:[
        (0,L.jsx)('h2',{className:'text-center text-lg font-black tracking-tight text-foreground',children:'Enter Password'}),
        (0,L.jsx)('p',{className:'mt-1 text-center text-xs text-muted-foreground',children:'Restricted access.'}),
        (0,L.jsxs)('form',{onSubmit:ev=>{ev.preventDefault();if(t===bq){e(true);}else{i('Incorrect password.');}},className:'mt-5 space-y-3',children:[
          (0,L.jsx)('input',{type:'password',autoFocus:true,value:t,onChange:ev=>{n(ev.target.value);i('');},placeholder:'Password',className:'w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary'}),
          r&&(0,L.jsx)('p',{className:'text-xs font-semibold text-destructive',children:r}),
          (0,L.jsxs)('div',{className:'flex gap-2',children:[
            (0,L.jsx)('button',{type:'button',onClick:()=>{setPwOpen(false);n('');i('');},className:'flex-1 rounded-full border border-border bg-secondary px-4 py-2.5 text-xs font-bold text-foreground hover:opacity-90',children:'Cancel'}),
            (0,L.jsx)('button',{type:'submit',className:'flex-1 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90',children:'Unlock'})
          ]})
        ]})
      ]})
    }),
    (0,L.jsx)(kg,{})
  ]});
}`;
js = js.slice(0, cqStart) + newCq + js.slice(cqEnd);
console.log('✓ Patched Admin Cq to 404 screen + Enter-key password unlock');

// 3. Rewrite music engine Vq() to be warm, smooth, gentle, zero static/clicks/distortion
const vqStart = js.indexOf('function Vq()');
const gqStart = js.indexOf('function Gq()');
if (vqStart === -1 || gqStart === -1) throw new Error('Could not locate Vq..Gq');

const newVq = `function Vq(){
  let e=new(window.AudioContext||window.webkitAudioContext);
  let t=e.createGain();
  t.gain.value=Math.min(0.28,Pq()*0.28);
  let comp=e.createDynamicsCompressor();
  comp.threshold.value=-24;
  comp.knee.value=20;
  comp.ratio.value=6;
  comp.attack.value=0.02;
  comp.release.value=0.25;
  let n=e.createBiquadFilter();
  n.type='lowpass';
  n.frequency.value=520;
  n.Q.value=0.4;
  let r=e.createDelay(1.2);
  r.delayTime.value=0.42;
  let i=e.createGain();
  i.gain.value=0.14;
  let echoLp=e.createBiquadFilter();
  echoLp.type='lowpass';
  echoLp.frequency.value=480;
  n.connect(comp);
  n.connect(r);
  r.connect(echoLp);
  echoLp.connect(i);
  i.connect(comp);
  comp.connect(t);
  t.connect(e.destination);
  let a=new Set,o=null,s=null,c=Fq(),l=null,u=new Set;
  let d=node=>{u.add(node);try{node.onended=()=>u.delete(node);}catch{}};
  let f=(ms,fn)=>{let id=setInterval(fn,ms);a.add(id);fn();};
  // Soft filtered brown noise for gentle warm rain (NO sharp crackle clicks or white noise spikes)
  let getSoftNoise=()=>{
    if(o)return o;
    let len=3*e.sampleRate;
    o=e.createBuffer(1,len,e.sampleRate);
    let ch=o.getChannelData(0);
    let last=0;
    for(let x=0;x<len;x++){
      let w=(Math.random()*2-1)*0.02;
      last=(last+0.02*w)/1.02;
      ch[x]=last*3.0;
    }
    return o;
  };
  let m=(freqs,cfg)=>{
    let now=e.currentTime+0.02;
    let perGain=cfg.padGain/Math.max(1,freqs.length*0.65);
    freqs.forEach((hz,idx)=>{
      let osc=e.createOscillator();
      osc.type=cfg.osc;
      osc.frequency.value=hz;
      osc.detune.value=(idx%2===0?-2:2);
      let g=e.createGain();
      g.gain.setValueAtTime(0.0001,now);
      g.gain.linearRampToValueAtTime(perGain,now+cfg.padAttack);
      g.gain.setValueAtTime(perGain*0.85,now+Math.max(cfg.padAttack+0.2,cfg.padRelease-2.2));
      g.gain.exponentialRampToValueAtTime(0.0001,now+cfg.padRelease);
      d(osc);osc.connect(g).connect(n);
      osc.start(now);osc.stop(now+cfg.padRelease+0.15);
      if(idx===0&&cfg.bassGain){
        let bOsc=e.createOscillator();
        bOsc.type='sine';
        bOsc.frequency.value=hz/2;
        let bG=e.createGain();
        bG.gain.setValueAtTime(0.0001,now);
        bG.gain.linearRampToValueAtTime(cfg.bassGain,now+1.2);
        bG.gain.exponentialRampToValueAtTime(0.0001,now+cfg.padRelease);
        d(bOsc);bOsc.connect(bG).connect(n);
        bOsc.start(now);bOsc.stop(now+cfg.padRelease+0.15);
      }
    });
  };
  let h=cfg=>{
    if(Math.random()>cfg.melodyChance)return;
    let now=e.currentTime+0.04;
    let osc=e.createOscillator();
    osc.type='sine';
    osc.frequency.value=cfg.scale[Math.floor(Math.random()*cfg.scale.length)];
    let g=e.createGain();
    g.gain.setValueAtTime(0.0001,now);
    g.gain.linearRampToValueAtTime(cfg.melodyGain,now+0.09);
    g.gain.exponentialRampToValueAtTime(0.0001,now+cfg.melodyDecay);
    d(osc);osc.connect(g).connect(n);
    osc.start(now);osc.stop(now+cfg.melodyDecay+0.15);
  };
  let tracks={
    typhoon:{filter:500,echoGain:0.14,rain:true,bassGain:0.08,chords:[[146.83,220,261.63,329.63],[130.81,196,246.94,293.66],[116.54,174.61,220,261.63],[110,164.81,196,246.94]],chordEvery:7200,osc:'sine',padGain:0.09,padAttack:2.4,padRelease:7.8,melodyEvery:2400,melodyChance:0.5,melodyGain:0.04,melodyDecay:2.2,scale:[293.66,349.23,440,523.25]},
    aurora:{filter:480,echoGain:0.12,rain:false,bassGain:0.07,chords:[[130.81,196,246.94,293.66],[110,164.81,196,246.94],[146.83,220,261.63,329.63],[98,146.83,196,246.94]],chordEvery:8000,osc:'sine',padGain:0.095,padAttack:2.8,padRelease:8.8,melodyEvery:2800,melodyChance:0.45,melodyGain:0.038,melodyDecay:2.4,scale:[261.63,293.66,329.63,392,440]},
    moonlight:{filter:460,echoGain:0.14,rain:false,bassGain:0.07,chords:[[174.61,220,261.63,329.63],[164.81,196,246.94,293.66],[146.83,220,261.63,329.63],[130.81,196,246.94,329.63]],chordEvery:7600,osc:'sine',padGain:0.085,padAttack:2.6,padRelease:8.4,melodyEvery:2500,melodyChance:0.48,melodyGain:0.036,melodyDecay:2.2,scale:[261.63,329.63,392,440]},
    cloud:{filter:440,echoGain:0.16,rain:false,bassGain:0.06,chords:[[155.56,196,233.08,293.66],[130.81,155.56,196,233.08],[174.61,207.65,261.63,311.13],[116.54,146.83,174.61,233.08]],chordEvery:9000,osc:'sine',padGain:0.09,padAttack:3.2,padRelease:9.8,melodyEvery:3200,melodyChance:0.4,melodyGain:0.034,melodyDecay:2.6,scale:[311.13,349.23,392,466.16]},
    rainfall:{filter:470,echoGain:0.12,rain:true,bassGain:0.065,chords:[[207.65,261.63,311.13],[196,233.08,293.66],[174.61,207.65,261.63],[155.56,196,233.08]],chordEvery:8200,osc:'sine',padGain:0.09,padAttack:2.8,padRelease:8.8,melodyEvery:2900,melodyChance:0.42,melodyGain:0.035,melodyDecay:2.4,scale:[261.63,311.13,349.23,392]},
    starlight:{filter:520,echoGain:0.15,rain:false,bassGain:0.07,chords:[[164.81,196,246.94,329.63],[146.83,174.61,220,261.63],[130.81,164.81,196,246.94],[110,146.83,196,220]],chordEvery:7400,osc:'sine',padGain:0.085,padAttack:2.3,padRelease:7.9,melodyEvery:2300,melodyChance:0.46,melodyGain:0.038,melodyDecay:2.1,scale:[261.63,329.63,392,440,523.25]}
  };
  let y=()=>{
    a.forEach(id=>clearInterval(id));a.clear();
    if(l){clearTimeout(l);l=null;}
    u.forEach(node=>{try{node.stop();}catch{}try{node.disconnect();}catch{}});
    u.clear();
    s=null;
  };
  return{
    get playing(){return!!s;},
    get trackId(){return c;},
    get volume(){return Pq();},
    setVolume:v=>{
      let safe=Math.max(0,Math.min(1,Number(v)||0));
      let now=e.currentTime;
      t.gain.cancelScheduledValues(now);
      t.gain.setTargetAtTime(safe*0.28,now,0.06);
    },
    start:trackId=>{
      y();
      c=trackId&&tracks[trackId]?trackId:'typhoon';
      if(e.state==='suspended'){try{e.resume().catch(()=>{});}catch{}}
      let cfg=tracks[c];
      let now=e.currentTime;
      n.frequency.setTargetAtTime(cfg.filter,now,0.2);
      i.gain.setTargetAtTime(cfg.echoGain,now,0.2);
      t.gain.setTargetAtTime(Pq()*0.28,now,0.25);
      l=setTimeout(()=>{
        let nodes=[];
        if(cfg.rain){
          let bs=e.createBufferSource();
          bs.buffer=getSoftNoise();
          bs.loop=true;
          let lp=e.createBiquadFilter();
          lp.type='lowpass';
          lp.frequency.value=420;
          let g=e.createGain();
          g.gain.value=0.06;
          d(bs);bs.connect(lp).connect(g).connect(comp);
          bs.start();nodes.push(bs);
        }
        let step=0;
        f(cfg.chordEvery,()=>m(cfg.chords[step++%cfg.chords.length],cfg));
        f(cfg.melodyEvery,()=>h(cfg));
        s={trackId:c,nodes};
      },120);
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
`;
js = js.slice(0, vqStart) + newVq + js.slice(gqStart);
console.log('✓ Rewrote music engine Vq() — smooth, warm, zero crackles/static/clipping');

// 4. Update Value Updates page: Elvebredd ONLY + disclaimer + 100% theme-synced
const vuStart = js.indexOf('function UpdatesPage()');
const vuEnd = js.indexOf('function CreditsPage()');
if (vuStart === -1 || vuEnd === -1) throw new Error('Could not locate UpdatesPage..CreditsPage');

const newUpdatesPage = `function UpdatesPage(){
  let units=useAmgvUnits();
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
      return new Date(iso).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    }catch{return iso||'';}
  };
  let formatDateShort=iso=>{
    try{
      return new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
    }catch{return iso||'';}
  };
  let formatElve=raw=>{
    if(raw==null||!Number.isFinite(Number(raw)))return'Unavailable';
    return formatScaledVal(Number(raw),'elve',units);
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
  let localElveChanges=(feedRes?.localChanges||[]).filter(c=>c.source==='elve');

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
          (0,L.jsx)('div',{className:'truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors',children:item.name}),
          (0,L.jsx)('div',{className:'text-[10px] font-semibold text-muted-foreground tabular-nums',children:formatElve(item.baselineValue)+' → '+formatElve(item.currentValue)})
        ]})
      ]}),
      (0,L.jsx)('span',{className:\`shrink-0 text-sm font-black tabular-nums \${isLoss?'text-rose-400':'text-primary'}\`,children:formatSignedPct(item.percent)})
    ]
  },item.variantId||item.name+idx);

  let activePet=petDetailRes?.pet||null;
  let activeVariantKey=petTier+'_'+petPot;
  let elveVariantHist=petDetailRes?.histories?.[activeVariantKey]||null;
  let elveCur=activePet?.elvebredd_variants?.[activeVariantKey]??elveVariantHist?.currentValue??(activeVariantKey==='normal_fr'?activePet?.elvebredd_value:null);
  let histList=(elveVariantHist?.history||[]).slice().sort((a,b)=>new Date(b.effectiveAt||0)-new Date(a.effectiveAt||0));
  let localPetHist=(petDetailRes?.localHistory||[]).filter(h=>h.source==='elve'&&h.variant_key===activeVariantKey);
  let comp7=elveVariantHist?.comparisons?.['7d'];
  let comp30=elveVariantHist?.comparisons?.['30d'];
  let comp365=elveVariantHist?.comparisons?.['365d'];

  let tierChoices=[['normal','Regular'],['neon','Neon (N)'],['mega','Mega (M)']];
  let potChoices=[['none','NP'],['r','R'],['f','F'],['fr','FR']];

  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10 space-y-6',children:[
      (0,L.jsxs)('div',{className:'space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsxs)('h1',{className:'text-3xl sm:text-4xl font-black tracking-tight glitch-text','data-text':'VALUE UPDATES',children:['VALUE ',(0,L.jsx)('span',{className:'text-primary',children:'UPDATES'})]}),
            (0,L.jsx)('p',{className:'mt-1 text-xs text-muted-foreground',children:'Live Elvebredd price changes, 7-day rising & falling trends, and full day-over-day pet history.'})
          ]}),
          (0,L.jsx)('button',{type:'button',onClick:()=>refetchFeed(),className:'rounded-full border border-border bg-card px-4 py-1.5 text-[11px] font-bold text-muted-foreground hover:border-primary hover:text-primary transition-colors',children:'Refresh'})
        ]}),

        (0,L.jsxs)('div',{className:'rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs font-semibold text-foreground flex flex-wrap items-center gap-2',children:[
          (0,L.jsx)('span',{className:'rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-primary',children:'Notice'}),
          (0,L.jsx)('span',{children:'AMVGG does not support value updates. Value Updates displays live Elvebredd data only.'})
        ]}),

        (0,L.jsxs)('form',{onSubmit:handleSearchSubmit,className:'relative',children:[
          (0,L.jsxs)('div',{className:'amgv-vu-search-bar flex items-center rounded-full border border-border bg-card/85 px-5 py-3 shadow-lg backdrop-blur-md focus-within:border-primary transition-colors',children:[
            (0,L.jsx)('input',{
              type:'text',
              value:searchInput,
              onFocus:()=>setShowDropdown(true),
              onBlur:()=>setTimeout(()=>setShowDropdown(false),180),
              onChange:ev=>{setSearchInput(ev.target.value);setShowDropdown(true);if(!ev.target.value.trim())setSelectedPet('');},
              placeholder:'Search for pets or items (e.g. Dog, Shadow Dragon, Bat Dragon...)',
              className:'flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground outline-none'
            }),
            searchInput&&(0,L.jsx)('button',{type:'button',onClick:()=>{setSearchInput('');setSelectedPet('');setShowDropdown(false);},className:'mr-2 rounded-full p-1 text-muted-foreground hover:text-foreground','aria-label':'Clear search',children:(0,L.jsx)(Zi,{className:'h-4 w-4'})}),
            (0,L.jsx)('button',{type:'submit',className:'text-muted-foreground hover:text-primary transition-colors','aria-label':'Search',children:(0,L.jsx)(Li,{className:'h-5 w-5'})})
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
                (0,L.jsx)('div',{className:'text-right text-[11px] font-bold tabular-nums text-primary shrink-0',children:'Elve '+formatElve(item.elvebredd_value)})
              ]
            },item.id||item.name))
          })
        ]}),

        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border bg-card/70 p-3 backdrop-blur-sm',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-2',children:[
            (0,L.jsx)('span',{className:'rounded-full bg-primary/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-primary',children:'Elvebredd Only'}),
            (0,L.jsx)(AmgvUnitBar,{compact:true,scale:'elve'})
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
                (0,L.jsx)('div',{className:'h-20 w-20 rounded-2xl border border-border bg-secondary/70 p-2 flex items-center justify-center shrink-0',children:activePet?(0,L.jsx)(xg,{item:activePet,className:'h-full w-full object-contain'}):(0,L.jsx)('span',{className:'text-xs font-bold text-foreground',children:selectedPet.slice(0,2).toUpperCase()})}),
                (0,L.jsxs)('div',{children:[
                  (0,L.jsx)('h2',{className:'text-2xl font-black tracking-tight text-foreground',children:activePet?.name||selectedPet}),
                  (0,L.jsxs)('div',{className:'mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground',children:[
                    activePet?.rarity&&(0,L.jsx)('span',{className:'rounded-full border border-border bg-secondary px-2.5 py-0.5 font-bold capitalize text-foreground',children:activePet.rarity}),
                    activePet?.category&&(0,L.jsx)('span',{className:'capitalize',children:activePet.category}),
                    activePet?.demand&&(0,L.jsx)('span',{className:\`font-bold \${activePet.demand===3?'text-primary':activePet.demand===2?'text-foreground':'text-muted-foreground'}\`,children:'Demand: '+(activePet.demand===3?'High':activePet.demand===2?'Medium':'Low')})
                  ]})
                ]})
              ]}),
              (0,L.jsxs)('div',{className:'rounded-2xl border border-primary/50 bg-primary/10 px-5 py-3 min-w-[160px]',children:[
                (0,L.jsx)('div',{className:'text-[10px] font-black uppercase tracking-wider text-primary',children:'Elvebredd Value'}),
                (0,L.jsx)('div',{className:'text-2xl font-black tabular-nums text-foreground',children:formatElve(elveCur)})
              ]})
            ]}),

            (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-3 pt-3 border-t border-border/60',children:[
              (0,L.jsx)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-secondary/60 p-1',children:tierChoices.map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPetTier(k),className:\`rounded-full px-3 py-1 text-xs font-bold transition-colors \${petTier===k?'bg-primary text-primary-foreground':'text-muted-foreground hover:text-foreground'}\`,children:lbl},k))}),
              (0,L.jsx)('div',{className:'flex items-center gap-1 rounded-full border border-border bg-secondary/60 p-1',children:potChoices.map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPetPot(k),className:\`rounded-full px-3 py-1 text-xs font-bold transition-colors \${petPot===k?'bg-primary text-primary-foreground':'text-muted-foreground hover:text-foreground'}\`,children:lbl},k))}),
              activePet&&(0,L.jsx)(jt,{to:'/pet/'+encodeURIComponent(activePet.name),className:'ml-auto text-xs font-bold text-primary hover:underline',children:'Full Pet Page →'})
            ]}),

            (comp7||comp30||comp365)&&(0,L.jsx)('div',{className:'grid grid-cols-3 gap-2.5',children:[['7 Days',comp7],['30 Days',comp30],['1 Year',comp365]].map(([lbl,c])=>{
              let pct=c?.percent??0;
              return(0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-center',children:[
                (0,L.jsx)('div',{className:'text-[10px] font-bold uppercase tracking-wider text-muted-foreground',children:lbl}),
                (0,L.jsx)('div',{className:\`mt-1 text-lg font-black tabular-nums \${pct>0?'text-primary':pct<0?'text-rose-400':'text-foreground'}\`,children:formatSignedPct(pct)}),
                c?.value!=null&&(0,L.jsx)('div',{className:'text-[10px] text-muted-foreground tabular-nums',children:'was '+formatElve(Number(c.value))})
              ]},lbl);
            })})
          ]}),

          (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-4',children:[
            (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
              (0,L.jsx)('h3',{className:'text-base font-black text-foreground',children:'Elvebredd Value History ('+(petTier==='normal'?'Regular':petTier==='neon'?'Neon':'Mega')+' · '+petPot.replace('none','NP').toUpperCase()+')'}),
              (0,L.jsx)('span',{className:'text-[11px] font-semibold text-muted-foreground',children:(histList.length+localPetHist.length)+' recorded updates'})
            ]}),
            localPetHist.length>0&&(0,L.jsx)('div',{className:'space-y-2',children:localPetHist.map(h=>(0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 text-xs',children:[
              (0,L.jsxs)('div',{children:[
                (0,L.jsx)('span',{className:'font-bold text-foreground',children:formatDateShort(h.effectiveAt)}),
                (0,L.jsx)('span',{className:'ml-2 text-[10px] uppercase font-bold text-primary',children:'Elve · '+h.variant_key.replace('_',' ')})
              ]}),
              (0,L.jsxs)('div',{className:'flex items-center gap-3 font-bold tabular-nums',children:[
                (0,L.jsx)('span',{className:'text-muted-foreground',children:formatElve(h.old_value)+' →'}),
                (0,L.jsx)('span',{className:'text-foreground',children:formatElve(h.new_value)}),
                h.percent!=null&&(0,L.jsx)('span',{className:h.percent>0?'text-primary':h.percent<0?'text-rose-400':'text-muted-foreground',children:formatSignedPct(h.percent)})
              ]})
            ]},h.id))}),
            histList.length===0&&localPetHist.length===0?(0,L.jsx)('p',{className:'rounded-2xl border border-border bg-secondary/30 px-4 py-6 text-center text-xs text-muted-foreground',children:'No historical value changes recorded yet for this variant.'}):(0,L.jsx)('div',{className:'space-y-2',children:histList.map((entry,idx)=>{
              let pct=entry.percent;
              let diff=entry.change;
              return(0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/35 px-4 py-3 text-xs hover:border-primary/40 transition-colors',children:[
                (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
                  (0,L.jsx)('span',{className:\`inline-block h-2.5 w-2.5 rounded-full \${diff>0?'bg-primary':diff<0?'bg-rose-400':'bg-muted-foreground'}\`}),
                  (0,L.jsxs)('div',{children:[
                    (0,L.jsx)('div',{className:'font-bold text-foreground',children:formatDateLong(entry.effectiveAt)}),
                    (0,L.jsx)('div',{className:'text-[10px] text-muted-foreground',children:entry.previousValue==null?'Initial value added':'Elvebredd Update #'+(entry.batchId||'')})
                  ]})
                ]}),
                (0,L.jsxs)('div',{className:'flex items-center gap-3 font-bold tabular-nums',children:[
                  entry.previousValue!=null&&(0,L.jsx)('span',{className:'text-muted-foreground',children:formatElve(entry.previousValue)+' →'}),
                  (0,L.jsx)('span',{className:'text-sm text-foreground',children:formatElve(entry.newValue)}),
                  pct!=null&&(0,L.jsx)('span',{className:\`rounded-full px-2.5 py-0.5 text-[11px] font-black \${pct>0?'bg-primary/15 text-primary':pct<0?'bg-rose-500/15 text-rose-400':'bg-secondary text-muted-foreground'}\`,children:formatSignedPct(pct)})
                ]})
              ]},entry.id||idx);
            })})
          ]}),

          activePet&&(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-3',children:[
            (0,L.jsx)('h3',{className:'text-sm font-black uppercase tracking-wider text-muted-foreground',children:'All Elvebredd Variants (Click any cell to view its history)'}),
            (0,L.jsx)('div',{className:'overflow-x-auto',children:(0,L.jsxs)('table',{className:'w-full text-xs text-left border-collapse',children:[
              (0,L.jsx)('thead',{children:(0,L.jsxs)('tr',{className:'border-b border-border text-[11px] uppercase text-muted-foreground',children:[
                (0,L.jsx)('th',{className:'py-2 pr-3',children:'Form'}),
                potChoices.map(([pk,pl])=>(0,L.jsx)('th',{className:'py-2 px-2 text-right',children:pl},pk))
              ]})}),
              (0,L.jsx)('tbody',{className:'divide-y divide-border/50',children:tierChoices.map(([tk,tl])=>(0,L.jsxs)('tr',{children:[
                (0,L.jsx)('td',{className:'py-2.5 pr-3 font-black text-foreground',children:tl}),
                potChoices.map(([pk])=>{
                  let vk=tk+'_'+pk;
                  let rawV=activePet.elvebredd_variants?.[vk];
                  let isSel=petTier===tk&&petPot===pk;
                  return(0,L.jsx)('td',{className:'py-1.5 px-1 text-right',children:(0,L.jsx)('button',{type:'button',onClick:()=>{setPetTier(tk);setPetPot(pk);},className:\`w-full rounded-xl px-2.5 py-2 text-right font-bold tabular-nums transition-colors \${isSel?'bg-primary text-primary-foreground':'bg-secondary/40 text-foreground hover:bg-secondary'}\`,children:formatElve(rawV)})},vk);
                })
              ]},tk))})
            ]})})
          ]})
        ]})
      ]}):(0,L.jsxs)('div',{className:'space-y-8',children:[
        (0,L.jsxs)('section',{className:'space-y-3',children:[
          (0,L.jsx)('h2',{className:'text-xl font-bold tracking-tight text-foreground',children:'Latest'}),
          feedLoading?(0,L.jsx)('div',{className:'h-14 animate-pulse rounded-full bg-card border border-border'}):latestBatch?(0,L.jsxs)('div',{className:'space-y-2',children:[
            (0,L.jsxs)('button',{
              type:'button',
              onClick:()=>setExpandedBatch(expandedBatch===latestBatch.id?null:latestBatch.id),
              className:'amgv-vu-latest-pill w-full flex items-center justify-between rounded-full px-6 py-3.5 text-left shadow-lg transition-transform hover:scale-[1.005]',
              children:[
                (0,L.jsx)('span',{className:'text-sm sm:text-base font-bold text-primary-foreground',children:formatDateLong(latestBatch.effectiveAt)}),
                (0,L.jsxs)('span',{className:'flex items-center gap-2 text-sm font-semibold text-primary-foreground/85 tabular-nums',children:[latestBatch.changeCount+' changes',(0,L.jsx)(ri,{className:\`h-4 w-4 transition-transform \${expandedBatch===latestBatch.id?'rotate-90':''}\`})]})
              ]
            }),
            expandedBatch===latestBatch.id&&(0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card/90 p-5 space-y-3 backdrop-blur-md',children:[
              (0,L.jsx)('div',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Recent Elvebredd Update Batches'}),
              (0,L.jsx)('div',{className:'grid gap-2 sm:grid-cols-2 md:grid-cols-3',children:batches.slice(0,9).map(b=>(0,L.jsxs)('div',{className:'flex items-center justify-between rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-xs',children:[
                (0,L.jsx)('span',{className:'font-semibold text-foreground',children:formatDateShort(b.effectiveAt)}),
                (0,L.jsx)('span',{className:'font-bold text-primary tabular-nums',children:b.changeCount+' changes'})
              ]},b.id))}),
              localElveChanges.length>0&&(0,L.jsxs)('div',{className:'pt-2 border-t border-border/60 space-y-1.5',children:[
                (0,L.jsx)('div',{className:'text-[11px] font-bold uppercase tracking-wider text-primary',children:'Local Sync Changes'}),
                localElveChanges.slice(0,8).map(c=>(0,L.jsxs)('button',{type:'button',onClick:()=>handleSelectPet(c.name),className:'flex w-full items-center justify-between rounded-xl bg-secondary/30 px-3 py-2 text-xs hover:bg-secondary',children:[
                  (0,L.jsx)('span',{className:'font-bold text-foreground',children:c.name}),
                  (0,L.jsxs)('span',{className:'tabular-nums font-bold',children:[formatElve(c.old_value)+' → '+formatElve(c.new_value),' ',c.percent!=null&&(0,L.jsx)('span',{className:c.percent>0?'text-primary':'text-rose-400',children:formatSignedPct(c.percent)})]})
                ]},c.id))
              ]})
            ]})
          ]}):(0,L.jsx)('div',{className:'rounded-full border border-border bg-card px-6 py-3.5 text-sm text-muted-foreground',children:'Live update feed temporarily unavailable — try Refresh or search any pet above.'})
        ]}),

        (0,L.jsxs)('section',{className:'space-y-4',children:[
          (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-3',children:[
            (0,L.jsx)('h2',{className:'text-xl font-bold tracking-tight text-foreground',children:'Trends last 7 days'}),
            (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-1.5 text-[11px]',children:[
              [['all','All'],['normal','Regular'],['neon','Neon'],['mega','Mega']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setTier(k),className:\`rounded-full px-2.5 py-1 font-bold transition-colors \${tier===k?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:lbl},k)),
              [['all','All Pots'],['none','NP'],['r','R'],['f','F'],['fr','FR']].map(([k,lbl])=>(0,L.jsx)('button',{type:'button',onClick:()=>setPot(k),className:\`rounded-full px-2.5 py-1 font-bold transition-colors \${pot===k?'bg-primary/20 text-primary ring-1 ring-primary/40':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:lbl},k))
            ]})
          ]}),

          feedLoading?(0,L.jsx)('div',{className:'grid grid-cols-1 md:grid-cols-2 gap-3',children:[1,2,3,4,5,6,7,8].map(i=>(0,L.jsx)('div',{className:'h-16 animate-pulse rounded-full bg-card border border-border'},i))}):(
            visibleGains.length===0&&visibleLosses.length===0?(0,L.jsx)('p',{className:'rounded-3xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground',children:'No trending changes match the selected filters.'}):(0,L.jsxs)('div',{className:'space-y-4',children:[
              (0,L.jsxs)('div',{className:'grid grid-cols-1 md:grid-cols-2 gap-3',children:[
                (0,L.jsx)('div',{className:'space-y-2.5',children:visibleGains.map((item,idx)=>renderTrendPill(item,idx,false))}),
                (0,L.jsx)('div',{className:'space-y-2.5',children:visibleLosses.map((item,idx)=>renderTrendPill(item,idx,true))})
              ]}),
              (gains.length>limit||losses.length>limit||showAllTrends)&&(0,L.jsx)('div',{className:'flex justify-center pt-1',children:(0,L.jsx)('button',{type:'button',onClick:()=>setShowAllTrends(!showAllTrends),className:'rounded-full border border-border bg-card px-6 py-2 text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors',children:showAllTrends?'Show less':'Show more trends ('+Math.max(gains.length,losses.length)+')'})})
            ]})
          )
        ]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}`;

js = js.slice(0, vuStart) + newUpdatesPage + js.slice(vuEnd);
console.log('✓ Updated Value Updates to Elvebredd-only with disclaimer & full theme syncing');

// 5. Update CreditsPage: Owner Roblox Account link, description, Not Affiliated (Roblox & Uplift Games), remove Verified Owner - Ocean & Fair Trading Pledge
const crStart = js.indexOf('function CreditsPage()');
const crEnd = js.indexOf('var GY=', crStart);
if (crStart === -1 || crEnd === -1) throw new Error('Could not locate CreditsPage..var GY=');

const newCreditsPage = `function CreditsPage(){
  let site=useGlobalSiteSettings();
  let ytUrl=site.youtube_channel_url&&String(site.youtube_channel_url).trim();
  let ytName=site.youtube_channel_name||'Ocean';
  let ytNote=site.youtube_credits||'Official AMGV YouTube Credits — Follow & subscribe for Adopt Me updates & values!';
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14',children:[
      (0,L.jsxs)('div',{className:'text-center',children:[
        (0,L.jsxs)('div',{className:'mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary',children:[(0,L.jsx)(Tg,{size:20}),'Credits']}),
        (0,L.jsxs)('h1',{className:'text-4xl font-black tracking-tight sm:text-5xl glitch-text','data-text':'CREDITS',children:['CREDITS & ',(0,L.jsx)('span',{className:'text-primary',children:'INFO'})]}),
        (0,L.jsx)('p',{className:'mx-auto mt-4 max-w-2xl text-base text-muted-foreground',children:'I made Glitch Values (AMGV) to give Adopt Me players a clean, fast, all-in-one value list, WFL calculator, and live value updates hub.'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5',children:[
        (0,L.jsxs)('div',{className:'space-y-2 text-center sm:text-left',children:[
          (0,L.jsx)('span',{className:'inline-block rounded-full bg-primary/20 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary',children:'Owner Roblox Account'}),
          (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:'Glitch Values (AMGV) Creator'}),
          (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:'I built this values site for the Adopt Me trading community to check values, compare Elvebredd & AMVGG, and track Elvebredd value updates in one place.'})
        ]}),
        (0,L.jsx)('a',{href:'https://www.roblox.com/users/1636178562/profile',target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-primary px-6 py-3 text-xs font-black uppercase tracking-wider text-primary-foreground shadow-lg hover:opacity-90 transition-opacity',children:'View Roblox Profile'})
      ]}),
      ytUrl&&(0,L.jsxs)('div',{className:'mt-6 rounded-3xl border border-red-500/40 bg-gradient-to-br from-red-500/10 via-card to-card p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5',children:[
        (0,L.jsxs)('div',{className:'space-y-2 text-center sm:text-left',children:[
          (0,L.jsx)('span',{className:'inline-block rounded-full bg-red-500/20 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-400',children:'YouTube Credits'}),
          (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:ytName}),
          (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:ytNote})
        ]}),
        (0,L.jsx)('a',{href:ytUrl,target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-red-600 px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-red-500 transition-colors',children:'Visit YouTube'})
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 grid gap-6 md:grid-cols-2',children:[
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[
          (0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Not Affiliated'}),
          (0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'Glitch Values (AMGV) is an independent fan-made website and is not affiliated with, endorsed by, or sponsored by Roblox Corporation or Uplift Games LLC (creators of Adopt Me!). All trademarks belong to their respective owners.'})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 shadow-lg',children:[
          (0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Value Sources Notice'}),
          (0,L.jsx)('p',{className:'mt-3 text-sm leading-relaxed text-muted-foreground',children:'This site displays values referencing amvgg.com and elvebredd.com side by side and is not affiliated with either site. Note: AMVGG does not support value updates — the Value Updates page uses Elvebredd data only.'})
        ]})
      ]})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}`;

js = js.slice(0, crStart) + newCreditsPage + js.slice(crEnd);
console.log('✓ Updated CreditsPage (Roblox profile, description, Not Affiliated w/ Roblox & Uplift Games, removed Ocean & Fair Trading Pledge)');

// 6. Replace Value Updates CSS in index-Co7c7QBo.css with 100% theme-variable-synced styles
const vuCssMarker = '/* AMGV VALUE UPDATES STYLES */';
const cssIdx = css.indexOf(vuCssMarker);
const newVuCss = `${vuCssMarker}
.amgv-vu-latest-pill {
  background: linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.82) 100%);
  border: 1px solid hsl(var(--primary) / 0.7);
}
.amgv-vu-trend-pill {
  background: linear-gradient(90deg, hsl(var(--card)) 0%, hsl(var(--secondary) / 0.88) 100%);
  border: 1px solid hsl(var(--border));
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
}
.amgv-vu-trend-pill:hover {
  border-color: hsl(var(--primary) / 0.65);
  box-shadow: 0 8px 24px hsl(var(--primary) / 0.14);
}
.amgv-vu-trend-gain:hover {
  border-color: hsl(var(--primary) / 0.8);
}
.amgv-vu-trend-loss:hover {
  border-color: rgba(251, 113, 133, 0.7);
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
if (cssIdx !== -1) {
  css = css.slice(0, cssIdx) + newVuCss;
} else {
  css += '\n' + newVuCss;
}
console.log('✓ Synced Value Updates CSS to semantic theme variables');

fs.writeFileSync(bundlePath, js, 'utf8');
fs.writeFileSync(cssPath, css, 'utf8');
console.log('✅ All patches applied cleanly! New bundle size:', js.length);
