import fs from 'node:fs';

const FILE = 'public/assets/index-62U8YsPh.js';
let js = fs.readFileSync(FILE, 'utf8');

function replaceExact(label, target, replacement) {
  const idx = js.indexOf(target);
  if (idx === -1) throw new Error(`[MISSING] ${label}`);
  js = js.slice(0, idx) + replacement + js.slice(idx + target.length);
  console.log(`[OK] ${label}`);
}

// 1. Replace music tracks with 6 iconic, zero-voice, loudness-normalized tracks & LOOP current track
replaceExact(
  'music playlist + track key + loop=true',
  "var kq='amgv_music_volume_v2',Aq='amgv_music_track',jq='amgv_music_on',Mq=null,\nNq=[\n  {id:'typhoon',name:'Rain Off the Neon Signs',description:'Moody late-night neon instrumental · No copyright (CC0)',url:'/audio/neon-rain.mp3'},\n  {id:'aurora',name:'Glow on the Overpass',description:'Warm golden-hour chillhop beats · No copyright (CC0)',url:'/audio/glow-overpass.mp3'},\n  {id:'moonlight',name:'Elevator To the Moon',description:'Dreamy aesthetic night loop · No copyright (CC0)',url:'/audio/elevator-moon.mp3'},\n  {id:'cloud',name:'Drifting Through Fog',description:'Calm atmospheric cloud drift · No copyright (CC0)',url:'/audio/drifting-fog.mp3'},\n  {id:'rainfall',name:'After School Rain',description:'Cozy rainy lo-fi keys · No copyright (CC0)',url:'/audio/after-school-rain.mp3'},\n  {id:'starlight',name:'Cassette Pastel Nights',description:'Pastel chill synth aesthetic · No copyright (CC0)',url:'/audio/cassette-pastel.mp3'}\n],\nPq=()=>{let raw=localStorage.getItem(kq);if(raw===null)return 0.22;let e=Number(raw);return Number.isFinite(e)&&e>=0?Math.max(0,Math.min(1,e)):0.22},\nFq=()=>localStorage.getItem(Aq)||'typhoon',\nIq=()=>{try{return localStorage.getItem(jq)!=='0'}catch{return true}},\nLq=new Set,Rq=e=>(Lq.add(e),()=>Lq.delete(e)),\nzq=()=>{let e=Bq();Lq.forEach(t=>t(e))},\nBq=()=>({playing:!!Mq?.playing,trackId:Mq?.trackId||Fq(),volume:Mq?.volume??Pq()});\nfunction Vq(){\n  let audio=new Audio();\n  audio.preload='none';\n  audio.loop=false;audio.addEventListener('ended',()=>{cycleTrack(1);});",
  "var kq='amgv_music_volume_v2',Aq='amgv_music_track_v2',jq='amgv_music_on',Mq=null,\nNq=[\n  {id:'elevator',name:'Local Forecast (Elevator)',description:'Iconic chill bossa/elevator vibe · Instrumental (CC BY)',url:'/audio/local-forecast-elevator.mp3'},\n  {id:'monkeys',name:'Monkeys Spinning Monkeys',description:'Famous viral upbeat background track · Instrumental (CC BY)',url:'/audio/monkeys-spinning-monkeys.mp3'},\n  {id:'sneaky',name:'Sneaky Snitch',description:'Classic stealth pizzicato favorite · Instrumental (CC BY)',url:'/audio/sneaky-snitch.mp3'},\n  {id:'duck',name:'Fluffing a Duck',description:'Iconic Roblox & YouTube classic · Instrumental (CC BY)',url:'/audio/fluffing-a-duck.mp3'},\n  {id:'carefree',name:'Carefree',description:'Bright, feel-good chill acoustic loop · Instrumental (CC BY)',url:'/audio/carefree.mp3'},\n  {id:'weasel',name:'Scheming Weasel',description:'Famous playful sneaky classic · Instrumental (CC BY)',url:'/audio/scheming-weasel.mp3'}\n],\nPq=()=>{let raw=localStorage.getItem(kq);if(raw===null)return 0.22;let e=Number(raw);return Number.isFinite(e)&&e>=0?Math.max(0,Math.min(1,e)):0.22},\nFq=()=>localStorage.getItem(Aq)||'elevator',\nIq=()=>{try{return localStorage.getItem(jq)!=='0'}catch{return true}},\nLq=new Set,Rq=e=>(Lq.add(e),()=>Lq.delete(e)),\nzq=()=>{let e=Bq();Lq.forEach(t=>t(e))},\nBq=()=>({playing:!!Mq?.playing,trackId:Mq?.trackId||Fq(),volume:Mq?.volume??Pq()});\nfunction Vq(){\n  let audio=new Audio();\n  audio.preload='none';\n  audio.loop=true;"
);

// 2. Fix Discord & YouTube URL normalization in CreditsPage (handles discord.gg/swirls without https://)
replaceExact(
  'CreditsPage safeHref for ytUrl & discUrl',
  "let ytUrl=site.youtube_channel_url&&String(site.youtube_channel_url).trim();",
  "let safeHref=u=>{let s=String(u||'').trim();if(!s)return'';if(/^https?:\\/\\//i.test(s))return s;if(s.startsWith('//'))return'https:'+s;return'https://'+s.replace(/^\\/+/, '');};\n  let ytUrl=safeHref(site.youtube_channel_url);"
);
replaceExact(
  'CreditsPage safeHref for discUrl',
  "let discUrl=site.discord_url&&String(site.discord_url).trim();",
  "let discUrl=safeHref(site.discord_url);"
);

// 3. Give bigger, cleaner spacing between pinned cards & after pinned credits section + music attribution
replaceExact(
  'CreditsPage bigger spacing after pinned credits',
  "pinnedCards.length>0&&(0,L.jsx)('div',{className:'mt-8 space-y-5',children:pinnedCards.map(c=>c.el)}),\n      restFull.length>0&&(0,L.jsx)('div',{className:'mt-6 space-y-5',children:restFull.map(c=>c.el)}),\n      restGrid.length>0&&(0,L.jsx)('div',{className:'mt-6 grid gap-5 md:grid-cols-2',children:restGrid.map(c=>c.el)})",
  "pinnedCards.length>0&&(0,L.jsx)('div',{className:'mt-10 space-y-10',children:pinnedCards.map(c=>c.el)}),\n      restFull.length>0&&(0,L.jsx)('div',{className:(pinnedCards.length>0?'mt-16 pt-10 border-t border-border/50':'mt-8')+' space-y-8',children:restFull.map(c=>c.el)}),\n      restGrid.length>0&&(0,L.jsx)('div',{className:(pinnedCards.length>0&&restFull.length===0?'mt-16 pt-10 border-t border-border/50':'mt-10')+' grid gap-6 md:grid-cols-2',children:restGrid.map(c=>c.el)}),\n      (0,L.jsx)('p',{className:'mt-10 text-center text-[11px] text-muted-foreground',children:'Background music by Kevin MacLeod (incompetech.com) · Licensed under Creative Commons: By Attribution 4.0.'})"
);

fs.writeFileSync(FILE, js, 'utf8');
console.log('MUSIC & CREDITS FIXES APPLIED SUCCESSFULLY!');
