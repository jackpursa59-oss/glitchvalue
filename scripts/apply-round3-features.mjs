import fs from 'fs';

// 1. Add WFL Chat Top Bar & Updates CSS classes to public/assets/index-Co7c7QBo.css
const CSS_FILE = 'public/assets/index-Co7c7QBo.css';
let css = fs.readFileSync(CSS_FILE, 'utf8');
if (!css.includes('.amgv-wfl-topbar')) {
  const wflTopCss = `
.amgv-wfl-topbar {
  border-top: 1px solid hsl(var(--primary) / 0.25);
  background: hsl(var(--card) / 0.92);
  backdrop-filter: blur(10px);
}
.amgv-wfl-drawer {
  border-top: 1px solid hsl(var(--primary) / 0.38);
  background: hsl(var(--popover) / 0.98);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
}
.amgv-wfl-messages {
  max-height: 250px;
  overflow-y: auto;
}
/* AMGV-TYPHOON-CSS-END */`;
  css = css.replace('/* AMGV-TYPHOON-CSS-END */', wflTopCss);
  fs.writeFileSync(CSS_FILE, css, 'utf8');
  console.log('✓ Added WFL Top Bar CSS');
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

// 2a. Replace right-side ChatSidebar with WflChatTopBar & integrate into Og + add Updates to Eg
replaceRange(
  'var Eg=[',
  'function kg(){',
  `var Eg=[
  {label:'Home',path:'/',icon:mi},
  {label:'Calculator',path:'/calculator',icon:oi},
  {label:'Values',path:'/values',icon:yi},
  {label:'Updates',path:'/updates',icon:Ui},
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
function WflChatTopBar(){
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
  let latest=msgs[msgs.length-1];
  return(0,L.jsxs)('div',{className:'amgv-wfl-topbar',children:[
    (0,L.jsxs)('div',{className:'mx-auto flex max-w-7xl items-center gap-2 sm:gap-3 px-3 sm:px-6 py-1.5',children:[
      (0,L.jsxs)('button',{type:'button',onClick:()=>setOpen(prev=>!prev),className:'inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-primary/40 bg-primary/15 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-primary hover:bg-primary/25 transition-colors',children:[
        (0,L.jsx)(Ei,{className:'h-3.5 w-3.5'}),
        'WFL Chat',
        (0,L.jsx)('span',{className:'text-[10px] opacity-80',children:open?'▲':'▼'})
      ]}),
      (0,L.jsx)('button',{type:'button',onClick:()=>setOpen(true),className:'hidden sm:flex min-w-0 flex-1 items-center gap-1.5 text-left text-xs text-muted-foreground hover:text-foreground truncate',children:
        latest?(0,L.jsxs)(L.Fragment,{children:[
          (0,L.jsx)('span',{className:'font-black text-primary shrink-0',children:latest.author_name+':'}),
          (0,L.jsx)('span',{className:'truncate',children:latest.text||(latest.image_url?'[Shared a trade screenshot]':'')})
        ]}):'Live WFL top bar — ask for a trade check or share a screenshot'
      }),
      (0,L.jsxs)('div',{className:'flex flex-1 sm:flex-initial items-center gap-1.5 min-w-0 sm:w-80',children:[
        (0,L.jsx)('button',{type:'button',onClick:()=>fileRef.current?.click(),disabled:uploading,className:'flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:text-primary',title:'Upload trade screenshot',children:uploading?(0,L.jsx)(bi,{className:'h-3.5 w-3.5 animate-spin'}):(0,L.jsx)(gi,{className:'h-3.5 w-3.5'})}),
        (0,L.jsx)('input',{ref:fileRef,type:'file',accept:'image/*',hidden:true,onChange:async ev=>{let f=ev.target.files?.[0];if(f){setUploading(true);try{let up=await amgvUploadFile(f);await Y.entities.ChatMessage.create(buildMsg({text:txt.trim(),image_url:up.file_url}));setTxt('');setReplyTo(null);setOpen(true);refetch();}finally{setUploading(false);if(fileRef.current)fileRef.current.value='';}}}}),
        (0,L.jsx)('input',{value:txt,onChange:ev=>setTxt(ev.target.value),onKeyDown:ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();sendMsg();}},placeholder:'Quick WFL chat...',className:'h-7 min-w-0 flex-1 rounded-lg border border-border bg-secondary/70 px-2.5 text-xs outline-none focus:border-primary'}),
        (0,L.jsx)('button',{type:'button',onClick:sendMsg,disabled:sending||!txt.trim(),className:'flex h-7 px-2.5 flex-none items-center justify-center rounded-lg bg-primary text-[11px] font-bold text-primary-foreground disabled:opacity-40',children:'Send'})
      ]})
    ]}),
    open&&(0,L.jsx)('div',{className:'amgv-wfl-drawer',children:
      (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-3 sm:px-6 py-3',children:[
        (0,L.jsxs)('div',{className:'mb-2 flex items-center justify-between text-xs',children:[
          (0,L.jsxs)('div',{className:'flex items-center gap-2 font-black text-primary',children:[(0,L.jsx)(Ei,{className:'h-4 w-4'}),'Live WFL Top Bar Feed']}),
          (0,L.jsxs)('div',{className:'flex items-center gap-2',children:[
            (0,L.jsx)(jt,{to:'/chat',onClick:()=>setOpen(false),className:'text-[11px] font-bold text-primary hover:underline',children:'Full Chat Page'}),
            (0,L.jsx)('button',{type:'button',onClick:()=>setOpen(false),className:'rounded-md bg-secondary p-1 text-muted-foreground hover:text-foreground',children:(0,L.jsx)(Zi,{className:'h-3.5 w-3.5'})})
          ]})
        ]}),
        (0,L.jsxs)('div',{className:'amgv-wfl-messages amgv-scroll-box space-y-2 rounded-xl border border-border bg-background/60 p-3',children:[
          msgs.length===0?(0,L.jsx)('p',{className:'py-6 text-center text-xs text-muted-foreground',children:'No messages yet — post a WFL check above!'}):msgs.map(m=>{
            let mine=me?.id&&m.author_id===me.id;
            return(0,L.jsx)('div',{className:\`flex \${mine?'justify-end':'justify-start'}\`,children:(0,L.jsxs)('div',{className:\`group max-w-[85%] rounded-xl px-3 py-2 text-xs \${mine?'bg-primary/20 border border-primary/30':'bg-secondary'}\`,children:[
              (0,L.jsxs)('div',{className:'flex items-center gap-1.5',children:[
                (0,L.jsx)('img',{src:m.author_avatar||'/pfp.png',alt:'',className:'h-4 w-4 rounded-full object-cover'}),
                (0,L.jsx)('span',{className:'font-black text-primary',children:m.author_name}),(m.author_id===me?.id||m.author_name==='Ocean')&&h_(me)&&(0,L.jsx)(g_,{compact:true}),
                (0,L.jsx)('button',{type:'button',onClick:()=>setReplyTo(m),className:'ml-auto opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary',title:'Reply',children:(0,L.jsx)(Pi,{className:'h-3 w-3'})})
              ]}),
              m.reply_to_name&&(0,L.jsxs)('p',{className:'mt-1 rounded bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground truncate',children:['↩ ',m.reply_to_name,': ',m.reply_to_text]}),
              m.text&&(0,L.jsx)('p',{className:'mt-1 whitespace-pre-wrap break-words text-xs',children:m.text}),
              m.image_url&&(0,L.jsx)('img',{src:m.image_url,alt:'Screenshot',className:'mt-1.5 max-h-40 rounded-lg object-contain'})
            ]})},m.id);
          }),
          (0,L.jsx)('div',{ref:endRef})
        ]}),
        replyTo&&(0,L.jsxs)('div',{className:'mt-2 flex items-center justify-between rounded-lg bg-secondary px-2.5 py-1 text-[11px]',children:[
          (0,L.jsxs)('span',{className:'truncate',children:['Replying to ',(0,L.jsx)('b',{className:'text-primary',children:replyTo.author_name})]}),
          (0,L.jsx)('button',{type:'button',onClick:()=>setReplyTo(null),children:(0,L.jsx)(Zi,{className:'h-3.5 w-3.5'})})
        ]})
      ]})
    })
  ]});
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
  return(0,L.jsxs)('header',{className:'sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md',children:[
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
      (0,L.jsx)('nav',{className:'hidden items-center gap-1 lg:flex',children:Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,className:\`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors \${r?'bg-secondary text-primary':'text-muted-foreground hover:text-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-3.5 w-3.5'}),item.label]},item.path);
      })}),
      (0,L.jsxs)('div',{className:'flex items-center gap-2 shrink-0',children:[
        h_(me)&&(0,L.jsx)('div',{className:'hidden xl:block',children:(0,L.jsx)(g_,{compact:true})}),
        (0,L.jsx)('button',{className:'rounded-lg p-1.5 text-foreground lg:hidden',onClick:()=>t(prev=>!prev),'aria-label':'Toggle menu',children:e?(0,L.jsx)(Zi,{className:'h-5 w-5'}):(0,L.jsx)(Ti,{className:'h-5 w-5'})})
      ]})
    ]}),
    (0,L.jsx)(WflChatTopBar,{}),
    e&&(0,L.jsx)('nav',{className:'border-t border-border bg-background px-4 py-3 lg:hidden',children:
      Eg.map(item=>{
        let r=Dg(item,n);
        return(0,L.jsxs)(jt,{to:item.path,onClick:()=>t(false),className:\`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider \${r?'bg-secondary text-primary':'text-muted-foreground'}\`,children:[(0,L.jsx)(item.icon,{className:'h-4 w-4'}),item.label]},item.path);
      })
    })
  ]});
}
`,
  'Eg + WflChatTopBar + Og (WFL Chat as Top Bar + Updates link)'
);

// Disable old right-side ChatSidebar component so it never renders a sidebar
replaceRange(
  'function ChatSidebar(){',
  'function CommunityPage(){',
  'function ChatSidebar(){return null;}\n',
  'Disable right-side ChatSidebar (replaced by WflChatTopBar)'
);

// 2b. Add Copyright Protection & Updates link to Footer (kg)
replaceRange(
  'function kg(){',
  'var Ag=[',
  `function kg(){
  return(0,L.jsx)('footer',{className:'border-t border-border bg-card/80',children:
    (0,L.jsxs)('div',{className:'mx-auto max-w-7xl px-4 py-10 sm:px-6',children:[
      (0,L.jsxs)('div',{className:'grid gap-8 md:grid-cols-4 items-start',children:[
        (0,L.jsxs)('div',{className:'md:col-span-2',children:[
          (0,L.jsxs)('div',{className:'flex items-center gap-3',children:[
            (0,L.jsx)(jt,{to:'/admin',title:'Staff Admin Panel',className:'inline-flex rounded-xl p-1 ring-1 ring-primary/30 hover:ring-2 hover:ring-primary transition-all hover:scale-105',children:(0,L.jsx)(Tg,{size:44})}),
            (0,L.jsxs)('div',{className:'flex flex-col leading-none',children:[
              (0,L.jsxs)('span',{className:'text-base font-black tracking-tight',children:['GLITCH ',(0,L.jsx)('span',{className:'text-primary',children:'VALUES'})]}),
              (0,L.jsx)('span',{className:'text-[10px] font-extrabold tracking-widest text-muted-foreground mt-1',children:'(AMGV)'})
            ]})
          ]}),
          (0,L.jsx)('p',{className:'mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground',children:'Adopt Me value list and 18-slot WFL calculator. Auto-syncs AMVGG & Elvebredd every hour.'})
        ]}),
        (0,L.jsxs)('div',{children:[
          (0,L.jsx)('h4',{className:'text-xs font-bold uppercase tracking-wider text-muted-foreground',children:'Navigation'}),
          (0,L.jsxs)('ul',{className:'mt-3 space-y-2 text-xs font-medium',children:[
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/',className:'text-foreground/80 hover:text-primary',children:'Home'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/calculator',className:'text-foreground/80 hover:text-primary',children:'WFL Calculator'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/values',className:'text-foreground/80 hover:text-primary',children:'Value List'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/updates',className:'text-foreground/80 hover:text-primary',children:'Update Log'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/chat',className:'text-foreground/80 hover:text-primary',children:'Live Chat'})}),
            (0,L.jsx)('li',{children:(0,L.jsx)(jt,{to:'/credits',className:'text-foreground/80 hover:text-primary',children:'Credits & YouTube'})}),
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
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 flex flex-col gap-2 border-t border-border pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between',children:[
        (0,L.jsx)('p',{className:'font-semibold text-foreground/80',children:'© 2026 GLITCH VALUES (AMGV) — All Rights Reserved. Protected Original Content, Code & Design.'}),
        (0,L.jsx)('p',{children:'Adopt Me!® & Roblox® are trademarks of Uplift Games LLC & Roblox Corp.'})
      ]})
    ]})
  });
}
`,
  'kg Footer with Copyright Protection & Updates link'
);

// 2c. Add Updates Log card to Home page (jg)
replaceExact(
  "{title:'WFL Chat Sidebar',desc:'Live trading sidebar across the entire site with screenshot sharing and instant WFL checks.',icon:Ei,to:'/chat'},",
  "{title:'WFL Chat Top Bar',desc:'Live trading chat docked cleanly at the top of the entire site with screenshot sharing.',icon:Ei,to:'/chat'},{title:'Updates & Changelog',desc:'All value sync updates, new pet additions, and site feature releases in one live log.',icon:Ui,to:'/updates'},",
  'Home cards (WFL Chat Top Bar + Updates Log)'
);

// 2d. Update Live Sync UI (k_) to show 1-hour auto-sync schedule
replaceExact(
  "`Keep this page open while syncing. Source access uses a public reader; if it fails, the sync stops. Old entries absent from AMVGG are retained but excluded from the calculator.`",
  "`Background auto-sync runs automatically every 1 hour (60 minutes) and logs price/item updates into the Updates Log.`",
  'k_ hourly auto-sync note'
);

// 2e. Add Updates Log tab in Admin Panel (Tq)
replaceExact(
  "let[newPet,setNewPet]=(0,_.useState)({name:'',category:'pets',rarity:'Legendary',demand:2,elvebredd_value:'',amvgg_value:'',image_url:'',is_exotic:false});",
  "let[newPet,setNewPet]=(0,_.useState)({name:'',category:'pets',rarity:'Legendary',demand:2,elvebredd_value:'',amvgg_value:'',image_url:'',is_exotic:false});let[updForm,setUpdForm]=(0,_.useState)({version:'v2.6',category:'Features',title:'',summary:'',changes:''});",
  'updForm state in Tq'
);

replaceExact(
  "let{data:auditData,refetch:refetchAudit}=rc({queryKey:['admin-audit'],queryFn:()=>fetch('/api/admin/audit').then(r=>r.json()).catch(()=>({items:[]}))});",
  "let{data:auditData,refetch:refetchAudit}=rc({queryKey:['admin-audit'],queryFn:()=>fetch('/api/admin/audit').then(r=>r.json()).catch(()=>({items:[]}))});let{data:updatesData,refetch:refetchUpdates}=rc({queryKey:['app-updates'],queryFn:()=>fetch('/api/updates').then(r=>r.json()).catch(()=>({items:[]}))});let adminUpdates=updatesData?.items||[];",
  'updates query in Tq'
);

replaceExact(
  "['analytics','🧰 Audit & Backup']",
  "['updates',`📝 Updates (${adminUpdates.length})`],['analytics','🧰 Audit & Backup']",
  'Admin Updates tab button'
);

replaceExact(
  "adminTab==='analytics'&&",
  `adminTab==='updates'&&(0,L.jsxs)('div',{className:'mt-6 space-y-6',children:[
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-4',children:[
        (0,L.jsx)('h2',{className:'text-lg font-black',children:'Publish New Update Log Entry'}),
        (0,L.jsxs)('div',{className:'grid gap-3 sm:grid-cols-4 text-xs',children:[
          (0,L.jsx)('input',{value:updForm.version,onChange:ev=>setUpdForm({...updForm,version:ev.target.value}),placeholder:'Version (e.g. v2.7)',className:'rounded-xl border border-border bg-secondary px-3 py-2.5 outline-none focus:border-primary'}),
          (0,L.jsx)('select',{value:updForm.category,onChange:ev=>setUpdForm({...updForm,category:ev.target.value}),className:'rounded-xl border border-border bg-secondary px-3 py-2.5 outline-none focus:border-primary',children:['Value Sync','Catalog','Features','Site'].map(c=>(0,L.jsx)('option',{value:c,children:c},c))}),
          (0,L.jsx)('input',{value:updForm.title,onChange:ev=>setUpdForm({...updForm,title:ev.target.value}),placeholder:'Update title...',className:'sm:col-span-2 rounded-xl border border-border bg-secondary px-3 py-2.5 outline-none focus:border-primary'})
        ]}),
        (0,L.jsx)('input',{value:updForm.summary,onChange:ev=>setUpdForm({...updForm,summary:ev.target.value}),placeholder:'Short summary of what changed...',className:'w-full rounded-xl border border-border bg-secondary px-3 py-2.5 text-xs outline-none focus:border-primary'}),
        (0,L.jsx)('textarea',{rows:3,value:updForm.changes,onChange:ev=>setUpdForm({...updForm,changes:ev.target.value}),placeholder:'One change per line (e.g. Adjusted Bat Dragon value...)...',className:'w-full rounded-xl border border-border bg-secondary px-3 py-2.5 text-xs outline-none focus:border-primary'}),
        (0,L.jsx)('button',{onClick:async()=>{if(!updForm.title.trim())return;await fetch('/api/updates',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(updForm)});setUpdForm({version:'Live',category:'Features',title:'',summary:'',changes:''});refetchUpdates();setAdminStatus('Update log published!');},className:'rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground',children:'Publish Update Log'})
      ]}),
      (0,L.jsxs)('div',{className:'rounded-3xl border border-border bg-card p-6 space-y-3',children:[
        (0,L.jsx)('h3',{className:'text-sm font-black',children:'Published Update History'}),
        adminUpdates.map(u=>(0,L.jsxs)('div',{className:'flex items-start justify-between gap-3 rounded-2xl border border-border bg-secondary/40 p-4 text-xs',children:[
          (0,L.jsxs)('div',{className:'space-y-1',children:[
            (0,L.jsx)('p',{className:'text-[11px] font-bold text-primary',children:\`\${u.version||'Live'} · \${u.category||'Update'} · \${new Date(u.created_date).toLocaleString()}\`}),
            (0,L.jsx)('p',{className:'text-sm font-black text-foreground',children:u.title}),
            u.summary&&(0,L.jsx)('p',{className:'text-muted-foreground',children:u.summary})
          ]}),
          (0,L.jsx)('button',{onClick:async()=>{await fetch('/api/updates/'+u.id,{method:'DELETE'});refetchUpdates();},className:'rounded-lg p-1.5 text-destructive hover:bg-destructive/15',title:'Delete',children:(0,L.jsx)(Hi,{className:'h-4 w-4'})})
        ]},u.id))
      ]})
    ]}),
    adminTab==='analytics'&&`,
  'Admin Updates Log Tab UI'
);

// 2f. Add UpdatesPage + /updates route
replaceExact(
  'function CreditsPage(){',
  `function UpdatesPage(){
  let[cat,setCat]=(0,_.useState)('All');
  let[q,setQ]=(0,_.useState)('');
  let{data:updRes,isLoading}=rc({queryKey:['app-updates'],queryFn:()=>fetch('/api/updates').then(r=>r.json()).catch(()=>({items:[]})),staleTime:15000});
  let{data:syncStat}=rc({queryKey:['auto-sync-status'],queryFn:()=>fetch('/api/admin/auto-sync-status').then(r=>r.json()).catch(()=>null),staleTime:30000});
  let items=(updRes?.items||[]).filter(item=>{
    let matchCat=cat==='All'||item.category===cat;
    let needle=q.trim().toLowerCase();
    let matchQ=!needle||String(item.title||'').toLowerCase().includes(needle)||String(item.summary||'').toLowerCase().includes(needle)||(item.changes||[]).some(c=>String(c).toLowerCase().includes(needle));
    return matchCat&&matchQ;
  });
  return(0,L.jsxs)('div',{className:'min-h-screen bg-background flex flex-col',children:[
    (0,L.jsx)(Og,{}),
    (0,L.jsxs)('main',{className:'mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14',children:[
      (0,L.jsxs)('div',{className:'text-center',children:[
        (0,L.jsxs)('h1',{className:'text-4xl font-black tracking-tight sm:text-5xl glitch-text','data-text':'UPDATE LOG',children:['UPDATE ',(0,L.jsx)('span',{className:'text-primary',children:'LOG'})]}),
        (0,L.jsx)('p',{className:'mx-auto mt-3 max-w-2xl text-sm text-muted-foreground',children:'Every catalog price adjustment, hourly AMVGG & Elvebredd sync, and website feature change.'}),
        syncStat&&(0,L.jsx)('p',{className:'mt-2 text-xs font-bold text-primary',children:\`Auto-sync runs every \${syncStat.interval_minutes||60} minutes · \${syncStat.total_items||'—'} active items\`})
      ]}),
      (0,L.jsxs)('div',{className:'mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',children:[
        (0,L.jsx)('div',{className:'flex flex-wrap gap-2',children:['All','Value Sync','Catalog','Features','Site'].map(c=>(0,L.jsx)('button',{onClick:()=>setCat(c),className:\`rounded-full px-4 py-1.5 text-xs font-bold transition-colors \${cat===c?'bg-primary text-primary-foreground':'border border-border bg-card text-muted-foreground hover:text-foreground'}\`,children:c},c))}),
        (0,L.jsx)('input',{value:q,onChange:ev=>setQ(ev.target.value),placeholder:'Search changelog...',className:'rounded-full border border-border bg-card px-4 py-2 text-xs outline-none focus:border-primary sm:w-60'})
      ]}),
      isLoading?(0,L.jsx)('div',{className:'mt-8 space-y-4',children:[1,2,3].map(i=>(0,L.jsx)('div',{className:'h-36 animate-pulse rounded-3xl border border-border bg-card'},i))}):
      items.length===0?(0,L.jsx)('p',{className:'mt-12 text-center text-sm text-muted-foreground',children:'No update log entries match your filter.'}):
      (0,L.jsx)('div',{className:'mt-8 space-y-5',children:items.map(u=>(0,L.jsxs)('article',{className:'rounded-3xl border border-border bg-card p-6 shadow-sm space-y-3',children:[
        (0,L.jsxs)('div',{className:'flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground',children:[
          (0,L.jsx)('span',{className:'font-bold text-primary',children:\`\${u.version||'Live'} · \${u.category||'Update'} · \${u.author||'Ocean'}\`}),
          (0,L.jsx)('span',{className:'tabular-nums',children:new Date(u.created_date).toLocaleString()})
        ]}),
        (0,L.jsx)('h2',{className:'text-lg font-black text-foreground',children:u.title}),
        u.summary&&(0,L.jsx)('p',{className:'text-sm text-muted-foreground',children:u.summary}),
        Array.isArray(u.changes)&&u.changes.length>0&&(0,L.jsx)('ul',{className:'space-y-1.5 border-t border-border/60 pt-3 text-xs text-foreground/90',children:u.changes.map((c,idx)=>(0,L.jsxs)('li',{className:'flex items-start gap-2',children:[(0,L.jsx)('span',{className:'text-primary font-bold',children:'•'}),(0,L.jsx)('span',{children:c})]},idx))})
      ]},u.id))})
    ]}),
    (0,L.jsx)(kg,{})
  ]});
}
function CreditsPage(){`,
  'UpdatesPage component'
);

replaceExact(
  "(0,L.jsx)(mt,{path:'/credits',element:(0,L.jsx)(CreditsPage,{})}),",
  "(0,L.jsx)(mt,{path:'/updates',element:(0,L.jsx)(UpdatesPage,{})}),(0,L.jsx)(mt,{path:'/credits',element:(0,L.jsx)(CreditsPage,{})}),",
  '/updates route in GY'
);

fs.writeFileSync(JS_FILE, js, 'utf8');
console.log('Done! JS size:', js.length);
