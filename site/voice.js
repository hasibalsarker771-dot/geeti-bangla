// ---------- voices: words by native speakers, sentences in one natural voice ----------
const SPEAKERS={bd:['শব্দ: বাংলাদেশের মানুষ','Words: people from Bangladesh'],wb:['শব্দ: পশ্চিমবঙ্গের মানুষ','Words: people from West Bengal']},READERS={l:['বাক্য: লাবণ্য','Sentences: Labonno'],w:['বাক্য: নারী কণ্ঠ','Sentences: a second woman'],m:['বাক্য: পুরুষ কণ্ঠ','Sentences: a man']};
const WHO={H:['তাহমিদ, বাংলাদেশ','Tahmid, Bangladesh'],Y:['ইয়াহিয়া, বাংলাদেশ','Yahya, Bangladesh'],P:['সিমুম সাইফুল্লাহ প্রিয়','Symoum Syfullah Priyo'],K:['শাকিল হোসেন','Shakil Hosen'],G:['গল্পদত্ত','Galpadattya'],A:['ঐশিক রেহমান','Aishik Rehman'],T:['টিটো দত্ত, কলকাতা','Titodutta, Kolkata'],S:['সুমিতা রায় দত্ত','Sumita Roy Dutta']};
const nfc=t=>t.normalize('NFC');
window.CLIPS={};const clipWait={};
const CHUNK=60;
const haveV=()=>(window.HAVEV&&window.HAVEV.length?window.HAVEV:['l']);
const myLine=()=>{const v=store.get('reader','l');return haveV().includes(v)?v:haveV()[0]};
function clip(v,t){if(!(t in LINES))return Promise.reject();const i=LINES[t];const k=v+'-'+(i/CHUNK|0);
  return(clipWait[k]=clipWait[k]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=`voice/${k}.js`;s.onload=ok;s.onerror=()=>{delete clipWait[k];no()};document.head.append(s)})).then(()=>'data:audio/mpeg;base64,'+CLIPS[k][i%CHUNK])}
const humans=t=>{const s=HUMAN[nfc(t)]||'',r=[];for(let i=0;i<s.length;i+=3)r.push([s[i],s.slice(i+1,i+3)]);return r};
function humanUrl(t,[k,f]){const n=`LL-Q9610_(ben)-${SPK[k]}-${nfc(t)}.wav`.replace(/ /g,'_'),e=encodeURIComponent(n);
  return window.HAVE&&HAVE[k+f+nfc(t)]?'human/'+HAVE[k+f+nfc(t)]:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${f[0]}/${f}/${e}/${e}.mp3`}
const myVoice=()=>SPEAKERS[store.get('speaker','bd')]?store.get('speaker','bd'):'bd';
// Labonno reads everything she has. Words she has not read fall to the native speakers,
// women first, so one voice carries as far as it can.
const FEM='S';
function voicesFor(t){const v=myVoice(),h=humans(t),west=h.filter(x=>x[0]==='T'),bd=h.filter(x=>x[0]!=='T'),out=[];
  const one=nfc(t).replace(/[^\u0980-\u09ff]/g,'').length<2;// a letter on its own is best from a person
  if(!one&&t in LINES)for(const x of[myLine(),...['l','w','m'].filter(v=>v!==myLine())])out.push(()=>clip(x,t));
  if(v==='bd'||v==='wb'){const l=v==='bd'?[...bd,...west]:[...west,...bd];
    const she=l.filter(x=>x[0]===FEM),he=l.filter(x=>x[0]!==FEM);
    [...she,...he].slice(0,2).forEach(x=>out.push(()=>Promise.resolve(humanUrl(t,x))))}
  if(one&&t in LINES)for(const x of[myLine(),...['l','w','m'].filter(v=>v!==myLine())])out.push(()=>clip(x,t));
  return out}
let sayId=0;
function playUrl(u,el,id){return new Promise((ok,no)=>{if(id!==sayId)return ok();player.pause();let late;
  const end=()=>{clearTimeout(late);el?.classList.remove('playing');ok()},bad=()=>{clearTimeout(late);player.onended=player.onerror=player.onplaying=null;no()};
  player.onended=end;player.onerror=bad;player.onplaying=()=>clearTimeout(late);player.src=u;player.preservesPitch=true;player.playbackRate=rate;if(/^https?:/.test(u))late=setTimeout(bad,3500);
  player.play().catch(e=>{if(e.name==='NotAllowedError'||e.name==='AbortError')end();else bad()})})}
const quiet=el=>{document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));el?.classList.add('playing')};
// play one exact address (used by the pronunciation page)
function playOne(u,el){const id=++sayId;window.speechSynthesis?.cancel();quiet(el);return playUrl(u,el,id).catch(()=>el?.classList.remove('playing'))}
// one word: a recording in the site, else one found on Commons this minute
const live={};async function wordUrl(w){const l=humans(w);if(l.length){const v=myVoice(),p=v==='wb'?[...l.filter(x=>x[0]==='T'),...l]:[...l.filter(x=>x[0]!=='T'),...l];const q=[...p.filter(x=>x[0]===FEM),...p];return humanUrl(w,q[0])}if(!(w in live))live[w]=findHumans(w).then(r=>r[0]?.url||null).catch(()=>{delete live[w];return null});return live[w]}
say=async function(t,el){const id=++sayId;player.pause();quiet(el);const off=()=>el?.classList.remove('playing');
  if(t in AUDIO||mine[t]){heard.add(t);store.set('heard',[...heard])}
  const own=mine[t]||(window.VOICES||{})[t];
  for(const get of[...(own?[()=>Promise.resolve(own)]:[]),...voicesFor(t)]){if(id!==sayId)return;try{const u=await get();if(id!==sayId)return;await playUrl(u,el,id);return}catch{}}
  // nothing recorded for the whole line: join the recorded words, spoken by people
  const ws=nfc(t).match(/[\u0980-\u09ff\u200c\u200d]+/g)||[],us=await Promise.all(ws.slice(0,14).map(w=>w in LINES?clip(myLine(),w).catch(()=>wordUrl(w)):wordUrl(w)));
  for(const u of us){if(id!==sayId)return;if(u)try{el?.classList.add('playing');await playUrl(u,el,id)}catch{}}off()};
speed=()=>{const s=h('select',{'aria-label':'Audio speed'},...[[0.7,T('ধীরে','Slow')],[0.85,T('একটু ধীরে','Relaxed')],[1,T('স্বাভাবিক','Normal')]].map(([v,n])=>h('option',{value:v},T('গতি: ','Speed: ')+n)));s.value=rate;s.onchange=()=>{rate=+s.value;store.set('rate',rate)};main.append(h('div',{class:'tools'},voicePick(),s))};
function voicePick(){const pick=(O,k,d,name,test)=>{const s=h('select',{'aria-label':name},...Object.entries(O).map(([k,n])=>h('option',{value:k},T(...n))));s.value=store.get(k,d);if(!s.value)s.value=d;s.onchange=()=>{store.set(k,s.value);say(test)};return s};const RD=Object.fromEntries(Object.entries(READERS).filter(([k])=>haveV().includes(k)));return h('span',{class:'pick2'},pick(SPEAKERS,'speaker','bd',T('শব্দের কণ্ঠ','Voice for words'),'নদী'),Object.keys(RD).length>1?pick(RD,'reader',haveV()[0],T('বাক্যের কণ্ঠ','Voice for sentences'),'আপনি কেমন আছেন?'):'')}
