// ---------- voices: everything in one voice, native speakers only for words she has not read ----------
const READERS={l:['কণ্ঠ: লাবণ্য','Voice: Labonno'],w:['কণ্ঠ: আরেক নারী','Voice: a second woman'],m:['কণ্ঠ: পুরুষ','Voice: a man']};
const WHO={H:['তাহমিদ, বাংলাদেশ','Tahmid, Bangladesh'],Y:['ইয়াহিয়া, বাংলাদেশ','Yahya, Bangladesh'],P:['সিমুম সাইফুল্লাহ প্রিয়','Symoum Syfullah Priyo'],K:['শাকিল হোসেন','Shakil Hosen'],G:['গল্পদত্ত','Galpadattya'],A:['ঐশিক রেহমান','Aishik Rehman'],T:['টিটো দত্ত, কলকাতা','Titodutta, Kolkata'],S:['সুমিতা রায় দত্ত','Sumita Roy Dutta']};
const nfc=t=>t.normalize('NFC');
window.CLIPS={};const clipWait={};
const CHUNK=60;
const haveV=()=>(window.HAVEV&&window.HAVEV.length?window.HAVEV:['l']);
const myLine=()=>{const v=store.get('reader','l');return haveV().includes(v)?v:haveV()[0]};
const clipPack=(v,n)=>{const k=v+'-'+n;return clipWait[k]=clipWait[k]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=`voice/${k}.js`;s.onload=ok;s.onerror=()=>{delete clipWait[k];s.remove();no()};document.head.append(s)})};
const clipUrl={};
async function clip(v,t){if(!(t in LINES))throw 0;const i=LINES[t],n=i/CHUNK|0;await clipPack(v,n);const c=CLIPS[v+'-'+n][i%CHUNK];if(!c)throw 0;
  return clipUrl[v+i]=clipUrl[v+i]||URL.createObjectURL(new Blob([Uint8Array.from(atob(c),x=>x.charCodeAt(0))],{type:'audio/mpeg'}))}
// fetch the sounds of whatever is on the page before anyone taps, so a tap is answered at once
let warmT;const warm=()=>{if(navigator.connection?.saveData)return;const need=new Set();
  for(const e of main.querySelectorAll('button,button .bn,button .big')){const i=LINES[e.textContent];if(i!==undefined)need.add(i/CHUNK|0)}
  (async()=>{for(const n of need)await clipPack(myLine(),n).catch(()=>{})})()};
new MutationObserver(()=>{clearTimeout(warmT);warmT=setTimeout(warm,80)}).observe(main,{childList:true,subtree:true});
const humans=t=>{const s=HUMAN[nfc(t)]||'',r=[];for(let i=0;i<s.length;i+=3)r.push([s[i],s.slice(i+1,i+3)]);return r};
function humanUrl(t,[k,f]){const n=`LL-Q9610_(ben)-${SPK[k]}-${nfc(t)}.wav`.replace(/ /g,'_'),e=encodeURIComponent(n);
  return window.HAVE&&HAVE[k+f+nfc(t)]?'human/'+HAVE[k+f+nfc(t)]:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${f[0]}/${f}/${e}/${e}.mp3`}
// Labonno reads everything in the lessons. Any other word falls to the native speakers, women first,
// Bangladesh before West Bengal.
const FEM='S',people=t=>{const l=humans(t),k=x=>x[0]===FEM?0:x[0]==='T'?2:1;return l.sort((a,b)=>k(a)-k(b))};
const voicesFor=t=>[...(t in LINES?[()=>clip(myLine(),t)]:[]),...people(t).slice(0,2).map(x=>async()=>humanUrl(t,x))];
let sayId=0;
function playUrl(u,el,id){return new Promise((ok,no)=>{if(id!==sayId)return ok();player.pause();let late;
  const end=()=>{clearTimeout(late);el?.classList.remove('playing');ok()},bad=()=>{clearTimeout(late);player.onended=player.onerror=player.onplaying=null;no()};
  player.onended=end;player.onerror=bad;player.onplaying=()=>clearTimeout(late);player.src=u;player.preservesPitch=true;player.playbackRate=rate;if(/^https?:/.test(u))late=setTimeout(bad,3500);
  player.play().catch(e=>{if(e.name==='NotAllowedError'||e.name==='AbortError')end();else bad()})})}
const quiet=el=>{document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));el?.classList.add('playing')};
// play one exact address (used by the pronunciation page)
function playOne(u,el){const id=++sayId;window.speechSynthesis?.cancel();quiet(el);return playUrl(u,el,id).catch(()=>el?.classList.remove('playing'))}
// one word: the site's own voice, else a recording by a person, else one found on Commons this minute
const live={};async function wordUrl(w){if(w in LINES)try{return await clip(myLine(),w)}catch{}const l=people(w);if(l.length)return humanUrl(w,l[0]);if(!(w in live))live[w]=findHumans(w).then(r=>r[0]?.url||null).catch(()=>{delete live[w];return null});return live[w]}
say=async function(t,el){const id=++sayId;player.pause();quiet(el);const off=()=>el?.classList.remove('playing');
  if(t in AUDIO||mine[t]){heard.add(t);store.set('heard',[...heard])}
  const own=mine[t]||(window.VOICES||{})[t];
  for(const get of[...(own?[()=>Promise.resolve(own)]:[]),...voicesFor(t)]){if(id!==sayId)return;try{const u=await get();if(id!==sayId)return;await playUrl(u,el,id);return}catch{}}
  // nothing recorded for the whole line: join the words
  const ws=nfc(t).match(/[\u0980-\u09ff\u200c\u200d]+/g)||[],us=await Promise.all(ws.slice(0,14).map(wordUrl));
  for(const u of us){if(id!==sayId)return;if(u)try{el?.classList.add('playing');await playUrl(u,el,id)}catch{}}off()};
speed=()=>{const s=h('select',{'aria-label':'Audio speed'},...[[0.7,T('ধীরে','Slow')],[0.85,T('একটু ধীরে','Relaxed')],[1,T('স্বাভাবিক','Normal')]].map(([v,n])=>h('option',{value:v},T('গতি: ','Speed: ')+n)));s.value=rate;s.onchange=()=>{rate=+s.value;store.set('rate',rate)};main.append(h('div',{class:'tools'},voicePick(),s))};
// shown only when the site carries more than one voice
function voicePick(){const RD=Object.entries(READERS).filter(([k])=>haveV().includes(k));if(RD.length<2)return'';const s=h('select',{'aria-label':T('কণ্ঠ','Voice')},...RD.map(([k,n])=>h('option',{value:k},T(...n))));s.value=myLine();s.onchange=()=>{store.set('reader',s.value);say('আপনি কেমন আছেন?')};return s}
