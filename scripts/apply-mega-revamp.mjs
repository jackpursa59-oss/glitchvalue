import fs from 'node:fs';

const FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(FILE, 'utf8');

function replaceExact(label, target, replacement) {
  const idx = js.indexOf(target);
  if (idx === -1) {
    throw new Error(`[MISSING] ${label}`);
  }
  if (js.indexOf(target, idx + 1) !== -1) {
    console.warn(`[WARN] Multiple matches for ${label}, replacing first at ${idx}`);
  }
  js = js.slice(0, idx) + replacement + js.slice(idx + target.length);
  console.log(`[OK] ${label}`);
}

function replaceAllExact(label, target, replacement) {
  if (!js.includes(target)) throw new Error(`[MISSING ALL] ${label}`);
  const count = js.split(target).length - 1;
  js = js.split(target).join(replacement);
  console.log(`[OK] ${label} (${count}x)`);
}

function replaceBetween(label, startMarker, endMarker, replacement, searchFrom = 0) {
  const s = js.indexOf(startMarker, searchFrom);
  if (s === -1) throw new Error(`[MISSING START] ${label}`);
  const e = js.indexOf(endMarker, s + startMarker.length);
  if (e === -1) throw new Error(`[MISSING END] ${label}`);
  js = js.slice(0, s) + replacement + js.slice(e);
  console.log(`[OK] ${label} (${s}..${e})`);
}

// 1. ALL EFFECTS AUTO-ENABLED AT FULL INTENSITY (1.0)
replaceExact(
  'effects storage key + defaults',
  "var hJ='amgv_effects_v2',\n_J=new Set,\nvJ=e=>(_J.add(e),()=>_J.delete(e)),\ndefaultEffects={typhoon:true,glitch:true,scanlines:true,cyberRain:false,aurora:false,sparkles:false,intensity:0.85};",
  "var hJ='amgv_effects_v3',\n_J=new Set,\nvJ=e=>(_J.add(e),()=>_J.delete(e)),\ndefaultEffects={typhoon:true,glitch:true,scanlines:true,cyberRain:true,aurora:true,sparkles:true,intensity:1};"
);
replaceAllExact('intensity ?? 0.85 -> 1', 'intensity??0.85', 'intensity??1');

// 2. UPGRADED MODERN THEMES (Haetae Typhoon kept #1 & default)
const newThemesBlock = `TJ=[
  {name:'Haetae Typhoon',description:'Electric storm navy with glowing cyan typhoon aura (Default)',builtin:true,colors:{background:'225 58% 6%',foreground:'205 55% 98%',card:'224 48% 10%','card-foreground':'205 55% 98%',popover:'224 48% 10%','popover-foreground':'205 55% 98%',primary:'194 98% 56%','primary-foreground':'225 60% 7%',secondary:'224 40% 15%','secondary-foreground':'205 55% 98%',muted:'224 36% 15%','muted-foreground':'214 28% 70%',accent:'232 88% 68%','accent-foreground':'0 0% 100%',border:'218 38% 23%',input:'224 40% 14%',ring:'194 98% 56%'}},
  {name:'Midnight Gold',description:'Luxury obsidian slate with brushed 24k gold highlights',builtin:true,colors:{background:'228 32% 6%',foreground:'45 35% 97%',card:'228 28% 10%','card-foreground':'45 35% 97%',popover:'228 28% 10%','popover-foreground':'45 35% 97%',primary:'43 96% 56%','primary-foreground':'228 40% 7%',secondary:'228 22% 16%','secondary-foreground':'45 35% 97%',muted:'228 20% 16%','muted-foreground':'40 16% 68%',accent:'28 92% 58%','accent-foreground':'228 40% 7%',border:'40 22% 22%',input:'228 22% 15%',ring:'43 96% 56%'}},
  {name:'Sakura Neon',description:'Velvet plum night with electric cherry blossom magenta',builtin:true,colors:{background:'324 38% 6%',foreground:'332 45% 98%',card:'324 32% 10%','card-foreground':'332 45% 98%',popover:'324 32% 10%','popover-foreground':'332 45% 98%',primary:'334 96% 66%','primary-foreground':'324 55% 8%',secondary:'324 26% 16%','secondary-foreground':'332 45% 98%',muted:'324 24% 16%','muted-foreground':'328 20% 70%',accent:'192 94% 58%','accent-foreground':'225 60% 8%',border:'326 28% 23%',input:'324 26% 15%',ring:'334 96% 66%'}},
  {name:'Violet Abyss',description:'Deep cosmic indigo with sharp ultraviolet plasma glow',builtin:true,colors:{background:'258 46% 6%',foreground:'262 40% 98%',card:'258 38% 10%','card-foreground':'262 40% 98%',popover:'258 38% 10%','popover-foreground':'262 40% 98%',primary:'272 92% 68%','primary-foreground':'258 55% 8%',secondary:'258 30% 16%','secondary-foreground':'262 40% 98%',muted:'258 26% 16%','muted-foreground':'260 20% 70%',accent:'314 88% 64%','accent-foreground':'0 0% 100%',border:'260 30% 24%',input:'258 30% 15%',ring:'272 92% 68%'}},
  {name:'Cyber Emerald',description:'Carbon matte black with luminous jade & teal circuitry',builtin:true,colors:{background:'162 42% 5%',foreground:'154 40% 97%',card:'162 34% 9%','card-foreground':'154 40% 97%',popover:'162 34% 9%','popover-foreground':'154 40% 97%',primary:'154 94% 50%','primary-foreground':'162 55% 6%',secondary:'162 28% 14%','secondary-foreground':'154 40% 97%',muted:'162 24% 14%','muted-foreground':'158 20% 66%',accent:'178 90% 52%','accent-foreground':'162 55% 6%',border:'160 28% 21%',input:'162 28% 14%',ring:'154 94% 50%'}},
  {name:'Crimson Eclipse',description:'Smoked onyx shadows lit by blazing ruby-red embers',builtin:true,colors:{background:'354 42% 5%',foreground:'0 25% 98%',card:'354 36% 10%','card-foreground':'0 25% 98%',popover:'354 36% 10%','popover-foreground':'0 25% 98%',primary:'352 94% 60%','primary-foreground':'0 0% 100%',secondary:'354 28% 16%','secondary-foreground':'0 25% 98%',muted:'354 24% 16%','muted-foreground':'354 20% 69%',accent:'24 94% 58%','accent-foreground':'0 0% 100%',border:'354 28% 22%',input:'354 28% 15%',ring:'352 94% 60%'}},
  {name:'Arctic Glacier',description:'Ultra-clean frosted daylight glass with sapphire highlights',builtin:true,colors:{background:'212 48% 97%',foreground:'222 40% 11%',card:'0 0% 100%','card-foreground':'222 40% 11%',popover:'0 0% 100%','popover-foreground':'222 40% 11%',primary:'202 92% 40%','primary-foreground':'0 0% 100%',secondary:'212 36% 91%','secondary-foreground':'222 40% 11%',muted:'212 32% 92%','muted-foreground':'218 18% 42%',accent:'228 84% 56%','accent-foreground':'0 0% 100%',border:'212 26% 84%',input:'212 34% 91%',ring:'202 92% 40%'}},
  {name:'Sunset Vaporwave',description:'Twilight violet dusk with hot coral & electric peach glow',builtin:true,colors:{background:'272 40% 7%',foreground:'28 50% 97%',card:'272 34% 11%','card-foreground':'28 50% 97%',popover:'272 34% 11%','popover-foreground':'28 50% 97%',primary:'14 96% 62%','primary-foreground':'272 55% 8%',secondary:'272 28% 17%','secondary-foreground':'28 50% 97%',muted:'272 24% 17%','muted-foreground':'282 18% 70%',accent:'328 92% 62%','accent-foreground':'0 0% 100%',border:'282 28% 24%',input:'272 28% 16%',ring:'14 96% 62%'}},
  {name:'Obsidian Pearl',description:'Pure stealth graphite with crisp silver-ice contrast',builtin:true,colors:{background:'220 14% 5%',foreground:'210 20% 98%',card:'220 12% 10%','card-foreground':'210 20% 98%',popover:'220 12% 10%','popover-foreground':'210 20% 98%',primary:'210 30% 92%','primary-foreground':'220 20% 8%',secondary:'220 10% 16%','secondary-foreground':'210 20% 98%',muted:'220 10% 16%','muted-foreground':'215 12% 66%',accent:'196 80% 60%','accent-foreground':'220 20% 8%',border:'220 10% 22%',input:'220 10% 15%',ring:'210 30% 92%'}},
  {name:'Rainbow Prism',description:'Live animated chromatic spectrum with crisp dark glass',builtin:true,animation:'rainbow',colors:{background:'234 38% 6%',foreground:'0 0% 99%',card:'234 32% 10%','card-foreground':'0 0% 99%',popover:'234 32% 10%','popover-foreground':'0 0% 99%',primary:'195 96% 56%','primary-foreground':'234 45% 8%',secondary:'234 26% 16%','secondary-foreground':'0 0% 99%',muted:'234 24% 16%','muted-foreground':'234 16% 70%',accent:'302 88% 64%','accent-foreground':'0 0% 100%',border:'234 26% 23%',input:'234 26% 15%',ring:'195 96% 56%'}}
],`;

replaceBetween('upgrade themes array TJ', 'TJ=[', "EJ='amgv_theme'", newThemesBlock);

// 3. REMOVE "App settings" CARD FROM SETTINGS (jJ)
const jStart = js.indexOf('function jJ(');
const appCardStart = js.indexOf(',\n        o.length>0&&(0,L.jsxs)', jStart);
if (appCardStart !== -1) {
  const appCardEnd = js.indexOf('\n      ]})', appCardStart);
  if (appCardEnd === -1) throw new Error('Could not find end of App settings card');
  js = js.slice(0, appCardStart) + js.slice(appCardEnd);
  console.log('[OK] Removed App settings card (multiline)');
} else {
  const c2 = js.indexOf('o.length>0&&(0,L.jsxs)(\'div\',{className:\'glitch-panel rounded-3xl border border-border bg-card p-6\',children:[', jStart);
  if (c2 === -1) throw new Error('[MISSING] App settings card in jJ');
  const commaBefore = js.lastIndexOf(',', c2);
  const endTag = "},s.id))})        ]})";
  const cEnd = js.indexOf(endTag, c2);
  if (cEnd === -1) throw new Error('[MISSING END] App settings card in jJ');
  js = js.slice(0, commaBefore) + js.slice(cEnd + endTag.length);
  console.log('[OK] Removed App settings card');
}

// 4. CREDITS PAGE WITH DISCORD SERVER (PFP + BANNER), YOUTUBE (PFP + BANNER) & PINNING
const newCreditsPage = `function CreditsPage(){
  let site=useGlobalSiteSettings();
  let pinned=Array.isArray(site.pinned_credits)?site.pinned_credits:['roblox'];
  let isPinned=id=>pinned.includes(id);
  let ytUrl=site.youtube_channel_url&&String(site.youtube_channel_url).trim();
  let ytName=site.youtube_channel_name||'Ocean';
  let ytNote=site.youtube_credits||'Official AMGV YouTube Credits — Follow & subscribe for Adopt Me updates & values!';
  let ytPfp=site.youtube_pfp&&String(site.youtube_pfp).trim();
  let ytBanner=site.youtube_banner&&String(site.youtube_banner).trim();
  let discUrl=site.discord_url&&String(site.discord_url).trim();
  let discName=(site.discord_server_name&&String(site.discord_server_name).trim())||'Glitch Values Discord';
  let discNote=(site.discord_description&&String(site.discord_description).trim())||'Join our official Discord community for live trade alerts, value updates, giveaways, and Adopt Me chat.';
  let discPfp=site.discord_pfp&&String(site.discord_pfp).trim();
  let discBanner=site.discord_banner&&String(site.discord_banner).trim();
  let discMembers=site.discord_members&&String(site.discord_members).trim();
  let showDiscord=Boolean(discUrl||site.discord_server_name||discPfp||discBanner);
  let pinBadge=id=>isPinned(id)?(0,L.jsx)('span',{className:'inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-amber-300',children:'📌 Pinned'}):null;
  let cards=[];
  cards.push({
    id:'roblox',
    full:true,
    el:(0,L.jsxs)('div',{className:'rounded-3xl border '+(isPinned('roblox')?'border-amber-400/50 ring-1 ring-amber-400/20':'border-primary/40')+' bg-gradient-to-br from-primary/12 via-card to-card p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5',children:[
      (0,L.jsxs)('div',{className:'space-y-2 text-center sm:text-left',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-center sm:justify-start gap-2',children:[
          (0,L.jsx)('span',{className:'inline-block rounded-full bg-primary/20 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary',children:'Owner Roblox Account'}),
          pinBadge('roblox')
        ]}),
        (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:'Glitch Values (AMGV) Creator'}),
        (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:'I built this values site for the Adopt Me trading community to check values, compare Elvebredd & AMVGG, and track Elvebredd value updates in one place.'})
      ]}),
      (0,L.jsx)('a',{href:'https://www.roblox.com/users/1636178562/profile',target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-primary px-6 py-3 text-xs font-black uppercase tracking-wider text-primary-foreground shadow-lg hover:opacity-90 transition-opacity',children:'View Roblox Profile'})
    ]},'roblox')
  });
  if(showDiscord){
    cards.push({
      id:'discord',
      full:true,
      el:(0,L.jsxs)('div',{className:'overflow-hidden rounded-3xl border '+(isPinned('discord')?'border-amber-400/50 ring-1 ring-amber-400/20':'border-indigo-500/45')+' bg-gradient-to-br from-indigo-500/15 via-card to-card shadow-xl',children:[
        discBanner&&(0,L.jsx)('div',{className:'relative h-32 sm:h-44 w-full overflow-hidden border-b border-border/60',children:[
          (0,L.jsx)('img',{src:discBanner,alt:discName+' banner',className:'h-full w-full object-cover'}),
          (0,L.jsx)('div',{className:'absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent'})
        ]}),
        (0,L.jsxs)('div',{className:'p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 '+(discBanner?'-mt-10 relative':''),children:[
          (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left',children:[
            discPfp?(0,L.jsx)('img',{src:discPfp,alt:discName,className:'h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl border-2 border-indigo-400/70 bg-secondary object-cover shadow-lg'}):(0,L.jsx)('div',{className:'flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-indigo-400/50 bg-indigo-500/25 text-2xl font-black text-indigo-300 shadow-lg',children:'D'}),
            (0,L.jsxs)('div',{className:'space-y-1.5',children:[
              (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-center sm:justify-start gap-2',children:[
                (0,L.jsx)('span',{className:'inline-block rounded-full bg-indigo-500/25 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-indigo-300',children:'Official Discord Server'}),
                discMembers&&(0,L.jsx)('span',{className:'inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-300',children:discMembers}),
                pinBadge('discord')
              ]}),
              (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:discName}),
              (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:discNote})
            ]})
          ]}),
          discUrl&&(0,L.jsx)('a',{href:discUrl,target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-indigo-500 px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-indigo-400 transition-colors',children:'Join Discord'})
        ]})
      ]},'discord')
    });
  }
  if(ytUrl||ytPfp||ytBanner){
    cards.push({
      id:'youtube',
      full:true,
      el:(0,L.jsxs)('div',{className:'overflow-hidden rounded-3xl border '+(isPinned('youtube')?'border-amber-400/50 ring-1 ring-amber-400/20':'border-red-500/40')+' bg-gradient-to-br from-red-500/12 via-card to-card shadow-xl',children:[
        ytBanner&&(0,L.jsx)('div',{className:'relative h-32 sm:h-40 w-full overflow-hidden border-b border-border/60',children:[
          (0,L.jsx)('img',{src:ytBanner,alt:ytName+' banner',className:'h-full w-full object-cover'}),
          (0,L.jsx)('div',{className:'absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent'})
        ]}),
        (0,L.jsxs)('div',{className:'p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 '+(ytBanner?'-mt-10 relative':''),children:[
          (0,L.jsxs)('div',{className:'flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left',children:[
            ytPfp&&(0,L.jsx)('img',{src:ytPfp,alt:ytName,className:'h-16 w-16 shrink-0 rounded-full border-2 border-red-400/70 bg-secondary object-cover shadow-lg'}),
            (0,L.jsxs)('div',{className:'space-y-1.5',children:[
              (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-center sm:justify-start gap-2',children:[
                (0,L.jsx)('span',{className:'inline-block rounded-full bg-red-500/20 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-400',children:'YouTube Credits'}),
                pinBadge('youtube')
              ]}),
              (0,L.jsx)('h2',{className:'text-xl font-black text-foreground',children:ytName}),
              (0,L.jsx)('p',{className:'text-sm text-muted-foreground max-w-xl',children:ytNote})
            ]})
          ]}),
          ytUrl&&(0,L.jsx)('a',{href:ytUrl,target:'_blank',rel:'noreferrer',className:'shrink-0 rounded-full bg-red-600 px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-red-500 transition-colors',children:'Visit YouTube'})
        ]})
      ]},'youtube')
    });
  }
  cards.push({
    id:'not_affiliated',
    full:false,
    el:(0,L.jsxs)('div',{className:'rounded-3xl border '+(isPinned('not_affiliated')?'border-amber-400/50 ring-1 ring-amber-400/20':'border-border')+' bg-card p-6 shadow-lg space-y-2',children:[
      (0,L.jsxs)('div',{className:'flex items-center justify-between gap-2',children:[
        (0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Not Affiliated'}),
        pinBadge('not_affiliated')
      ]}),
      (0,L.jsx)('p',{className:'text-sm leading-relaxed text-muted-foreground',children:'Glitch Values (AMGV) is an independent fan-made website and is not affiliated with, endorsed by, or sponsored by Roblox Corporation or Uplift Games LLC (creators of Adopt Me!). All trademarks belong to their respective owners.'})
    ]},'not_affiliated')
  });
  cards.push({
    id:'sources',
    full:false,
    el:(0,L.jsxs)('div',{className:'rounded-3xl border '+(isPinned('sources')?'border-amber-400/50 ring-1 ring-amber-400/20':'border-border')+' bg-card p-6 shadow-lg space-y-2',children:[
      (0,L.jsxs)('div',{className:'flex items-center justify-between gap-2',children:[
        (0,L.jsx)('h2',{className:'text-lg font-bold text-foreground',children:'Value Sources Notice'}),
        pinBadge('sources')
      ]}),
      (0,L.jsx)('p',{className:'text-sm leading-relaxed text-muted-foreground',children:'This site displays values referencing amvgg.com and elvebredd.com side by side and is not affiliated with either site. Note: AMVGG does not support value updates — the Value Updates page uses Elvebredd data only.'})
    ]},'sources')
  });
  cards.sort((a,b)=>(isPinned(b.id)?1:0)-(isPinned(a.id)?1:0));
  let pinnedCards=cards.filter(c=>isPinned(c.id));
  let restFull=cards.filter(c=>!isPinned(c.id)&&c.full);
  let restGrid=cards.filter(c=>!isPinned(c.id)&&!c.full);
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14',children:[
      (0,L.jsxs)('div',{className:'text-center',children:[
        (0,L.jsxs)('div',{className:'mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary',children:[(0,L.jsx)(Tg,{size:20}),'Credits']}),
        (0,L.jsxs)('h1',{className:'text-4xl font-black tracking-tight sm:text-5xl glitch-text','data-text':'CREDITS',children:['CREDITS & ',(0,L.jsx)('span',{className:'text-primary',children:'INFO'})]}),
        (0,L.jsx)('p',{className:'mx-auto mt-4 max-w-2xl text-base text-muted-foreground',children:'I made Glitch Values (AMGV) to give Adopt Me players a clean, fast, all-in-one value list, WFL calculator, and live value updates hub.'})
      ]}),
      pinnedCards.length>0&&(0,L.jsx)('div',{className:'mt-8 space-y-5',children:pinnedCards.map(c=>c.el)}),
      restFull.length>0&&(0,L.jsx)('div',{className:'mt-6 space-y-5',children:restFull.map(c=>c.el)}),
      restGrid.length>0&&(0,L.jsx)('div',{className:'mt-6 grid gap-5 md:grid-cols-2',children:restGrid.map(c=>c.el)})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}`;

replaceBetween('CreditsPage revamp with Discord PFP/Banner + pinning', 'function CreditsPage(){', 'var GY=()=>{', newCreditsPage);

// 5. ADMIN GATE: PASS onLock TO Tq
replaceExact(
  'wq passes onLock to Tq',
  "return t?(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsx)(Tq,{qc:e}),(0,L.jsx)(kg,{})]}):(0,L.jsx)(Cq,{onUnlock:n});",
  "return t?(0,L.jsxs)('div',{className:'min-h-screen bg-background',children:[(0,L.jsx)(Og,{}),(0,L.jsx)(Tq,{qc:e,onLock:()=>n(false)}),(0,L.jsx)(kg,{})]}):(0,L.jsx)(Cq,{onUnlock:n});"
);

// 6. REVAMP Tq SIGNATURE, siteForm STATE, AUTO-SYNC STATUS QUERY
replaceExact(
  'Tq signature accepts onLock',
  'function Tq({qc:e}){',
  'function Tq({qc:e,onLock}){'
);

replaceExact(
  'Tq siteForm adds Discord, YouTube PFP/Banner & pinned_credits',
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',announcement_enabled:true,announcement_repeats:8,announcement_speed:20,announcement_style:'marquee',announcement_color:'cyan',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});",
  "let[siteForm,setSiteForm]=(0,_.useState)({announcement:'',announcement_enabled:true,announcement_repeats:8,announcement_speed:20,announcement_style:'marquee',announcement_color:'cyan',site_title:'GLITCH VALUES',site_subtitle:'(AMGV)',discord_server_name:'',discord_url:'',discord_description:'',discord_pfp:'',discord_banner:'',discord_members:'',youtube_channel_name:'Ocean',youtube_channel_url:'',youtube_credits:'Official AMGV YouTube Credits',youtube_pfp:'',youtube_banner:'',pinned_credits:['roblox'],default_theme:'Haetae Typhoon',default_effect:'typhoon',music_autoplay:true,staff_hiring_active:true,chat_locked:false,custom_css:''});\n  let{data:autoSyncStatus,refetch:refetchAutoSync}=rc({queryKey:['admin-auto-sync-status'],queryFn:()=>fetch('/api/admin/auto-sync-status').then(r=>r.json()).catch(()=>null),refetchInterval:30000});\n  let nextSyncMins=autoSyncStatus?.next_sync_at?Math.max(0,Math.round((new Date(autoSyncStatus.next_sync_at).getTime()-Date.now())/60000)):null;\n  let togglePinCredit=id=>setSiteForm(prev=>{let cur=Array.isArray(prev.pinned_credits)?prev.pinned_credits:['roblox'];let next=cur.includes(id)?cur.filter(x=>x!==id):[...cur,id];return{...prev,pinned_credits:next};});"
);

// After runFullSync finishes, refresh autoSyncStatus too
replaceExact(
  'runFullSync refreshes auto-sync status',
  "e.invalidateQueries();\n    }catch(err){setSyncErr(err.message);}",
  "refetchAutoSync();e.invalidateQueries();\n    }catch(err){setSyncErr(err.message);}"
);

// 7. REVAMP Tq HEADER, KPI STRIP, TABS & ADD credits TAB
const tqStart = js.indexOf('function Tq(');
const newTabsAndHeader = `let tabs=[
    ['site','Site & Banner'],
    ['credits','Credits & Discord'],
    ['pets',\`Pets & Values (\${b?.total??'—'})\`],
    ['sync','Auto-Sync'],
    ['ai','AI Command'],
    ['updates',\`Updates (\${adminUpdates.length})\`],
    ['mailbox',\`Mailbox (\${apps.length})\`],
    ['moderation','Mod & Filter'],
    ['suggestions',\`Suggestions (\${sugs.length})\`],
    ['audit','Backup & Logs']
  ];
  let pinnedArr=Array.isArray(siteForm.pinned_credits)?siteForm.pinned_credits:['roblox'];
  let creditDefs=[
    {id:'roblox',label:'Owner Roblox Account',desc:'Creator profile link'},
    {id:'discord',label:'Discord Server',desc:'Invite card with PFP & banner'},
    {id:'youtube',label:'YouTube Channel',desc:'Channel card with PFP & banner'},
    {id:'not_affiliated',label:'Not Affiliated',desc:'Roblox & Uplift Games notice'},
    {id:'sources',label:'Value Sources Notice',desc:'Elvebredd & AMVGG disclaimer'}
  ];
  return(0,L.jsxs)('div',{className:'mx-auto max-w-6xl px-4 py-8 sm:px-6',children:[
    (0,L.jsxs)('div',{className:'rounded-3xl border border-primary/35 bg-gradient-to-br from-primary/12 via-card to-card p-6 sm:p-7 shadow-xl',children:[
      (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-4',children:[
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('span',{className:'inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-emerald-300',children:'Owner Console · Unlocked'}),
          (0,L.jsx)('h1',{className:'mt-2 text-2xl sm:text-3xl font-black tracking-tight glitch-text','data-text':'ADMIN COMMAND CENTER',children:'ADMIN COMMAND CENTER'}),
          (0,L.jsx)('p',{className:'text-xs text-muted-foreground mt-1',children:'Manage live hourly syncs, Discord & pinned credits, themes, announcements, catalog values, and smart AI commands.'})
        ]}),
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center gap-2',children:[
          (0,L.jsx)('button',{type:'button',disabled:syncBusy,onClick:runFullSync,className:'rounded-xl bg-primary px-4 py-2.5 text-xs font-black uppercase tracking-wider text-primary-foreground shadow-md hover:opacity-90 disabled:opacity-50',children:syncBusy?'Syncing…':'Sync Now'}),
          onLock&&(0,L.jsx)('button',{type:'button',onClick:onLock,className:'rounded-xl border border-border bg-secondary px-4 py-2.5 text-xs font-bold text-foreground hover:border-destructive hover:text-destructive transition-colors',children:'Lock Panel'})
        ]})
      ]}),
      (0,L.jsxs)('div',{className:'mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs',children:[
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border/80 bg-background/50 p-3.5',children:[
          (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Catalog Items'}),
          (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-foreground',children:autoSyncStatus?.total_items??b?.total??'—'}),
          (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:'AMVGG + Elvebredd live'})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border/80 bg-background/50 p-3.5',children:[
          (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Hourly Auto-Sync'}),
          (0,L.jsx)('p',{className:'mt-1 text-lg font-black '+(autoSyncStatus?.is_syncing?'text-amber-300':'text-emerald-400'),children:autoSyncStatus?.is_syncing?'Syncing Now':'Active · 60m'}),
          (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:autoSyncStatus?.last_synced?'Last: '+new Date(autoSyncStatus.last_synced).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'Waiting for first sync'})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border/80 bg-background/50 p-3.5',children:[
          (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Next Sync In'}),
          (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-primary',children:nextSyncMins!==null?nextSyncMins+' min':'—'}),
          (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:'Auto-updates catalog hourly'})
        ]}),
        (0,L.jsxs)('div',{className:'rounded-2xl border border-border/80 bg-background/50 p-3.5',children:[
          (0,L.jsx)('p',{className:'text-[10px] font-black uppercase tracking-widest text-muted-foreground',children:'Pinned Credits'}),
          (0,L.jsx)('p',{className:'mt-1 text-2xl font-black text-amber-300',children:pinnedArr.length}),
          (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground truncate',children:siteForm.discord_server_name?'Discord: '+siteForm.discord_server_name:'Set Discord in Credits tab'})
        ]})
      ]})
    ]}),
    adminStatus&&(0,L.jsx)('div',{className:'mt-4 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-3 text-xs font-bold text-primary',children:adminStatus}),
    (0,L.jsx)('div',{className:'mt-6 flex flex-wrap gap-2',children:tabs.map(([k,lbl])=>(0,L.jsx)('button',{
      onClick:()=>setAdminTab(k),
      className:\`rounded-xl px-3.5 py-2 text-xs font-bold transition-all \${adminTab===k?'bg-primary text-primary-foreground shadow-md':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,
      children:lbl
    },k))}),
    adminTab==='credits'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6 text-xs',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-amber-500/40 bg-card p-6 space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h2',{className:'text-lg font-black',children:'Pin Credits Cards'}),
            (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Pinned cards stay at the very top of the Credits page with a glowing Pinned badge.'})
          ]}),
          (0,L.jsx)('button',{type:'button',onClick:saveSiteSettings,className:'rounded-xl bg-primary px-5 py-2 text-xs font-bold text-primary-foreground',children:'Save Credits & Pins'})
        ]}),
        (0,L.jsx)('div',{className:'grid gap-3 sm:grid-cols-2 lg:grid-cols-3',children:creditDefs.map(c=>{
          let on=pinnedArr.includes(c.id);
          return(0,L.jsxs)('button',{type:'button',onClick:()=>togglePinCredit(c.id),className:'flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all '+(on?'border-amber-400/60 bg-amber-500/15':'border-border bg-secondary/50 hover:border-primary/40'),children:[
            (0,L.jsxs)('div',{children:[
              (0,L.jsx)('p',{className:'font-black text-foreground',children:c.label}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:c.desc})
            ]}),
            (0,L.jsx)('span',{className:'shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider '+(on?'bg-amber-400 text-black':'bg-background text-muted-foreground border border-border'),children:on?'Pinned':'Pin'})
          ]},c.id);
        })})
      ]}),
      (0,L.jsxs)('div',{className:'rounded-3xl border border-indigo-500/40 bg-card p-6 space-y-5',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('h2',{className:'text-lg font-black text-indigo-300',children:'Discord Server Card (PFP & Banner)'}),
            (0,L.jsx)('p',{className:'text-xs text-muted-foreground',children:'Upload images or paste direct URLs. Leave blank to hide the Discord card.'})
          ]}),
          (0,L.jsx)('button',{type:'button',onClick:()=>togglePinCredit('discord'),className:'rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-[11px] font-bold text-amber-300',children:pinnedArr.includes('discord')?'Unpin Discord':'Pin Discord'})
        ]}),
        (siteForm.discord_banner||siteForm.discord_pfp||siteForm.discord_server_name)&&(0,L.jsxs)('div',{className:'overflow-hidden rounded-2xl border border-indigo-500/40 bg-secondary/40',children:[
          siteForm.discord_banner&&(0,L.jsx)('img',{src:siteForm.discord_banner,alt:'Discord banner preview',className:'h-28 w-full object-cover'}),
          (0,L.jsxs)('div',{className:'flex items-center gap-3 p-4 '+(siteForm.discord_banner?'-mt-8 relative':''),children:[
            siteForm.discord_pfp?(0,L.jsx)('img',{src:siteForm.discord_pfp,alt:'Discord PFP preview',className:'h-14 w-14 rounded-xl border-2 border-indigo-400 object-cover bg-card shadow'}):(0,L.jsx)('div',{className:'flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/30 font-black text-indigo-200',children:'D'}),
            (0,L.jsxs)('div',{children:[
              (0,L.jsx)('p',{className:'text-sm font-black',children:siteForm.discord_server_name||'Discord Server Preview'}),
              (0,L.jsx)('p',{className:'text-[11px] text-muted-foreground',children:siteForm.discord_members||'Members badge optional'})
            ]})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'grid gap-4 sm:grid-cols-2',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Server Name'}),
            (0,L.jsx)('input',{value:siteForm.discord_server_name||'',onChange:ev=>setSiteForm({...siteForm,discord_server_name:ev.target.value}),placeholder:'e.g. Glitch Values Official',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Invite URL'}),
            (0,L.jsx)('input',{value:siteForm.discord_url||'',onChange:ev=>setSiteForm({...siteForm,discord_url:ev.target.value}),placeholder:'https://discord.gg/yourserver',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Member Tag (Optional)'}),
            (0,L.jsx)('input',{value:siteForm.discord_members||'',onChange:ev=>setSiteForm({...siteForm,discord_members:ev.target.value}),placeholder:'e.g. 2,500+ Members',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Short Description'}),
            (0,L.jsx)('input',{value:siteForm.discord_description||'',onChange:ev=>setSiteForm({...siteForm,discord_description:ev.target.value}),placeholder:'Live trade alerts, giveaways & updates!',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-3.5 space-y-2',children:[
            (0,L.jsx)('label',{className:'font-bold text-foreground',children:'Discord Server PFP'}),
            (0,L.jsx)('input',{value:siteForm.discord_pfp||'',onChange:ev=>setSiteForm({...siteForm,discord_pfp:ev.target.value}),placeholder:'Paste image URL or upload below...',className:'w-full rounded-xl border border-border bg-background px-3 py-2'}),
            (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
              (0,L.jsxs)('label',{className:'cursor-pointer rounded-lg border border-indigo-400/50 bg-indigo-500/20 px-3 py-1.5 font-bold text-indigo-200 hover:bg-indigo-500/30',children:[uploadingImg?'Uploading…':'Upload PFP',(0,L.jsx)('input',{type:'file',accept:'image/*',className:'hidden',onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setSiteForm(prev=>({...prev,discord_pfp:url})))})]}),
              siteForm.discord_pfp&&(0,L.jsx)('button',{type:'button',onClick:()=>setSiteForm({...siteForm,discord_pfp:''}),className:'rounded-lg border border-border px-2.5 py-1.5 text-muted-foreground hover:text-destructive',children:'Clear'})
            ]})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-3.5 space-y-2',children:[
            (0,L.jsx)('label',{className:'font-bold text-foreground',children:'Discord Server Banner'}),
            (0,L.jsx)('input',{value:siteForm.discord_banner||'',onChange:ev=>setSiteForm({...siteForm,discord_banner:ev.target.value}),placeholder:'Paste banner URL or upload below...',className:'w-full rounded-xl border border-border bg-background px-3 py-2'}),
            (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
              (0,L.jsxs)('label',{className:'cursor-pointer rounded-lg border border-indigo-400/50 bg-indigo-500/20 px-3 py-1.5 font-bold text-indigo-200 hover:bg-indigo-500/30',children:[uploadingImg?'Uploading…':'Upload Banner',(0,L.jsx)('input',{type:'file',accept:'image/*',className:'hidden',onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setSiteForm(prev=>({...prev,discord_banner:url})))})]}),
              siteForm.discord_banner&&(0,L.jsx)('button',{type:'button',onClick:()=>setSiteForm({...siteForm,discord_banner:''}),className:'rounded-lg border border-border px-2.5 py-1.5 text-muted-foreground hover:text-destructive',children:'Clear'})
            ]})
          ]})
        ]}),
        (0,L.jsx)('button',{type:'button',onClick:saveSiteSettings,className:'rounded-xl bg-indigo-500 px-6 py-2.5 text-xs font-black text-white hover:bg-indigo-400',children:'Save Discord & Credits'})
      ]}),
      (0,L.jsxs)('div',{className:'rounded-3xl border border-red-500/40 bg-card p-6 space-y-4',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2',children:[
          (0,L.jsx)('h2',{className:'text-lg font-black text-red-400',children:'YouTube Channel Card (PFP & Banner)'}),
          (0,L.jsx)('button',{type:'button',onClick:()=>togglePinCredit('youtube'),className:'rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-[11px] font-bold text-amber-300',children:pinnedArr.includes('youtube')?'Unpin YouTube':'Pin YouTube'})
        ]}),
        (0,L.jsxs)('div',{className:'grid gap-4 sm:grid-cols-2',children:[
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Channel Name'}),
            (0,L.jsx)('input',{value:siteForm.youtube_channel_name||'',onChange:ev=>setSiteForm({...siteForm,youtube_channel_name:ev.target.value}),placeholder:'e.g. Ocean',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'Channel URL'}),
            (0,L.jsx)('input',{value:siteForm.youtube_channel_url||'',onChange:ev=>setSiteForm({...siteForm,youtube_channel_url:ev.target.value}),placeholder:'https://youtube.com/@yourchannel',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{className:'sm:col-span-2',children:[
            (0,L.jsx)('label',{className:'font-bold text-muted-foreground',children:'YouTube Description'}),
            (0,L.jsx)('input',{value:siteForm.youtube_credits||'',onChange:ev=>setSiteForm({...siteForm,youtube_credits:ev.target.value}),placeholder:'Credits & shoutouts for your YouTube channel...',className:'mt-1 w-full rounded-xl border border-border bg-secondary px-3 py-2'})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-3.5 space-y-2',children:[
            (0,L.jsx)('label',{className:'font-bold text-foreground',children:'YouTube PFP'}),
            (0,L.jsx)('input',{value:siteForm.youtube_pfp||'',onChange:ev=>setSiteForm({...siteForm,youtube_pfp:ev.target.value}),placeholder:'Paste image URL or upload...',className:'w-full rounded-xl border border-border bg-background px-3 py-2'}),
            (0,L.jsxs)('label',{className:'inline-block cursor-pointer rounded-lg border border-red-400/50 bg-red-500/20 px-3 py-1.5 font-bold text-red-200',children:[uploadingImg?'Uploading…':'Upload PFP',(0,L.jsx)('input',{type:'file',accept:'image/*',className:'hidden',onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setSiteForm(prev=>({...prev,youtube_pfp:url})))})]})
          ]}),
          (0,L.jsxs)('div',{className:'rounded-2xl border border-border bg-secondary/40 p-3.5 space-y-2',children:[
            (0,L.jsx)('label',{className:'font-bold text-foreground',children:'YouTube Banner'}),
            (0,L.jsx)('input',{value:siteForm.youtube_banner||'',onChange:ev=>setSiteForm({...siteForm,youtube_banner:ev.target.value}),placeholder:'Paste banner URL or upload...',className:'w-full rounded-xl border border-border bg-background px-3 py-2'}),
            (0,L.jsxs)('label',{className:'inline-block cursor-pointer rounded-lg border border-red-400/50 bg-red-500/20 px-3 py-1.5 font-bold text-red-200',children:[uploadingImg?'Uploading…':'Upload Banner',(0,L.jsx)('input',{type:'file',accept:'image/*',className:'hidden',onChange:ev=>uploadScreenshot(ev.target.files?.[0],url=>setSiteForm(prev=>({...prev,youtube_banner:url})))})]})
          ]})
        ]}),
        (0,L.jsx)('button',{type:'button',onClick:saveSiteSettings,className:'rounded-xl bg-red-600 px-6 py-2.5 text-xs font-black text-white hover:bg-red-500',children:'Save YouTube & Credits'})
      ]})
    ]}),
    `;

replaceBetween('Tq header, KPI bar, tabs & Credits/Discord tab', 'let tabs=[', "adminTab==='ai'&&(0,L.jsx)(j_,{}),", newTabsAndHeader, tqStart);

// 8. PASS autoSyncStatus INTO k_ (Auto-Sync tab)
replaceExact(
  'Pass autoStatus to k_',
  "adminTab==='sync'&&(0,L.jsx)(k_,{busy:syncBusy,progress:syncProg,report:lastSync?.items?.[0],error:syncErr,onSync:runFullSync}),",
  "adminTab==='sync'&&(0,L.jsx)(k_,{busy:syncBusy,progress:syncProg,report:lastSync?.items?.[0],autoStatus:autoSyncStatus,error:syncErr,onSync:runFullSync}),"
);

replaceExact(
  'k_ signature & auto-sync live status banner',
  "function k_({busy:e,progress:t,report:n,error:r,onSync:i}){return(0,L.jsxs)(`section`,{className:`glitch-panel mt-6 rounded-3xl border border-primary/30 bg-card p-6`,children:[(0,L.jsx)(`h2`,{className:`text-lg font-black`,children:`Verified full value sync`}),",
  "function k_({busy:e,progress:t,report:n,autoStatus:as,error:r,onSync:i}){let mins=as?.next_sync_at?Math.max(0,Math.round((new Date(as.next_sync_at).getTime()-Date.now())/60000)):null;return(0,L.jsxs)(`section`,{className:`glitch-panel mt-6 rounded-3xl border border-primary/30 bg-card p-6 space-y-4`,children:[(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,L.jsx)(`h2`,{className:`text-lg font-black`,children:`Hourly Auto-Sync & Verified Full Sync`}),(0,L.jsx)(`span`,{className:`rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-300`,children:as?.is_syncing?`Syncing Live…`:`Auto-Sync Active · Every 60m`})]}),(0,L.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-3 text-xs`,children:[(0,L.jsxs)(`div`,{className:`rounded-2xl border border-border bg-secondary/50 p-3.5`,children:[(0,L.jsx)(`p`,{className:`text-[10px] font-black uppercase text-muted-foreground`,children:`Catalog Items`}),(0,L.jsx)(`p`,{className:`mt-1 text-xl font-black`,children:as?.total_items??`—`})]}),(0,L.jsxs)(`div`,{className:`rounded-2xl border border-border bg-secondary/50 p-3.5`,children:[(0,L.jsx)(`p`,{className:`text-[10px] font-black uppercase text-muted-foreground`,children:`Last Hourly Sync`}),(0,L.jsx)(`p`,{className:`mt-1 text-sm font-black`,children:as?.last_synced?new Date(as.last_synced).toLocaleString():`Pending`})]}),(0,L.jsxs)(`div`,{className:`rounded-2xl border border-border bg-secondary/50 p-3.5`,children:[(0,L.jsx)(`p`,{className:`text-[10px] font-black uppercase text-muted-foreground`,children:`Next Auto-Sync`}),(0,L.jsx)(`p`,{className:`mt-1 text-xl font-black text-primary`,children:mins!==null?`in ~`+mins+` min`:`Soon`})]})]}),"
);

// 9. UPGRADE A_ (AI COMMAND CENTER QUICK PROMPTS)
replaceExact(
  'AI Command Center quick prompts & description',
  `let quickPrompts=[\n    {label:'✨ Change Value',prompt:'change value',auto:true},\n    {label:'⚡ Sync All Values',prompt:'sync all values',auto:true},\n    {label:'➕ Add New Pet',prompt:'add pet Celestial Storm Fox with value 95',auto:false},\n    {label:'📢 Set Announcement',prompt:'set announcement to Haetae Typhoon Update is LIVE!',auto:false},\n    {label:'🌪️ Enable Typhoon Effect',prompt:'update site default_effect to typhoon',auto:true}\n  ];`,
  `let quickPrompts=[
    {label:'Live Status',prompt:'status',auto:true},
    {label:'Sync All Values',prompt:'sync all values',auto:true},
    {label:'Pin Discord',prompt:'pin discord',auto:true},
    {label:'Set Discord Name',prompt:'set discord name to Glitch Values Community',auto:false},
    {label:'Midnight Gold Theme',prompt:'set theme to Midnight Gold',auto:true},
    {label:'Set Announcement',prompt:'set announcement to Haetae Typhoon Update is LIVE!',auto:false},
    {label:'Change Value',prompt:'change value',auto:true},
    {label:'Add New Pet',prompt:'add pet Celestial Storm Fox with value 95',auto:false}
  ];`
);

replaceExact(
  'AI Command Center empty placeholder',
  `'Try typing "change value" (AI will ask for the pet name and auto-sync to Elve & AMVGG), "set Shadow Dragon value to 700", "add pet Neon Cyber Dragon with value 120", or "set announcement to Double Luck Weekend!".'`,
  `'Try "status", "sync all values", "pin discord", "unpin youtube", "set discord name to Glitch Community", "set theme to Midnight Gold", "set Shadow Dragon value to 700", or "set announcement to New Value Update!".'`
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('ALL MEGA REVAMP PATCHES APPLIED SUCCESSFULLY!');
