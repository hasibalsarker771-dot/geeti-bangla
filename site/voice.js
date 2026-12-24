// ---------- voices: native speakers first, then clear computer voices ----------
const SPEAKERS={bd:['মানুষের কণ্ঠ: বাংলাদেশ','Native speaker: Bangladesh'],wb:['মানুষের কণ্ঠ: পশ্চিমবঙ্গ','Native speaker: West Bengal'],f1:['কম্পিউটার কণ্ঠ: নারী','Computer voice: woman'],f2:['কম্পিউটার কণ্ঠ: নারী ২','Computer voice: woman 2'],m1:['কম্পিউটার কণ্ঠ: পুরুষ','Computer voice: man']};
const WHO={H:['তাহমিদ, বাংলাদেশ','Tahmid, Bangladesh'],Y:['ইয়াহিয়া, বাংলাদেশ','Yahya, Bangladesh'],P:['সিমুম সাইফুল্লাহ প্রিয়','Symoum Syfullah Priyo'],K:['শাকিল হোসেন','Shakil Hosen'],G:['গল্পদত্ত','Galpadattya'],A:['ঐশিক রেহমান','Aishik Rehman'],T:['টিটো দত্ত, কলকাতা','Titodutta, Kolkata'],S:['সুমিতা রায় দত্ত','Sumita Roy Dutta']};
const nfc=t=>t.normalize('NFC');
window.CLIPS={};const clipWait={};
const CHUNK=60;
function clip(v,t){if(!AUDIO[t])return Promise.reject();const i=AUDIO[t]-1;const k=v+'-'+(i/CHUNK|0);
  return(clipWait[k]=clipWait[k]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=`voice/${k}.js`;s.onload=ok;s.onerror=()=>{delete clipWait[k];no()};document.head.append(s)})).then(()=>'data:audio/mpeg;base64,'+CLIPS[k][i%CHUNK])}
const humans=t=>{const s=HUMAN[nfc(t)]||'',r=[];for(let i=0;i<s.length;i+=3)r.push([s[i],s.slice(i+1,i+3)]);return r};
function humanUrl(t,[k,f]){const n=`LL-Q9610_(ben)-${SPK[k]}-${nfc(t)}.wav`.replace(/ /g,'_'),e=encodeURIComponent(n);
  return window.HAVE&&HAVE[k+f+nfc(t)]?'human/'+HAVE[k+f+nfc(t)]:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${f[0]}/${f}/${e}/${e}.mp3`}
const myVoice=()=>SPEAKERS[store.get('speaker','bd')]?store.get('speaker','bd'):'bd';
function voicesFor(t){const v=myVoice(),h=humans(t),west=h.filter(x=>x[0]==='T'),bd=h.filter(x=>x[0]!=='T'),out=[];
  if(v==='bd'||v==='wb')(v==='bd'?[...bd,...west]:[...west,...bd]).slice(0,2).forEach(x=>out.push(()=>Promise.resolve(humanUrl(t,x))));
  const syn=v[1]&&/^[fm]\d/.test(v)?v:'f1';for(const x of[syn,'f1','m1','f2'])if(!out.includes(x))out.push(()=>clip(x,t));return out}
let sayId=0;
function playUrl(u,el,id){return new Promise((ok,no)=>{if(id!==sayId)return ok();player.pause();let late;
  const end=()=>{clearTimeout(late);el?.classList.remove('playing');ok()},bad=()=>{clearTimeout(late);player.onended=player.onerror=player.onplaying=null;no()};
  player.onended=end;player.onerror=bad;player.onplaying=()=>clearTimeout(late);player.src=u;player.preservesPitch=true;player.playbackRate=rate;if(/^https?:/.test(u))late=setTimeout(bad,3500);
  player.play().catch(e=>{if(e.name==='NotAllowedError'||e.name==='AbortError')end();else bad()})})}
const quiet=el=>{document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));el?.classList.add('playing')};
// play one exact address (used by the pronunciation page)
function playOne(u,el){const id=++sayId;window.speechSynthesis?.cancel();quiet(el);return playUrl(u,el,id).catch(()=>el?.classList.remove('playing'))}
say=async function(t,el){const id=++sayId;window.speechSynthesis?.cancel();player.pause();quiet(el);
  const dv=!mine[t]&&bnVoices().find(v=>v.voiceURI===store.get('voice',''));
  if(dv||(!(t in AUDIO)&&!mine[t]&&!humans(t).length)){const v=dv||bnVoices()[0];if(!v){el?.classList.remove('playing');return}
    return new Promise(done=>{const u=new SpeechSynthesisUtterance(D.say[t]||t);u.voice=v;u.lang=v.lang;u.rate=rate*.9;u.onend=u.onerror=()=>{el?.classList.remove('playing');done()};speechSynthesis.speak(u)})}
  if(t in AUDIO||mine[t]){heard.add(t);store.set('heard',[...heard])}
  const own=mine[t]||(window.VOICES||{})[t];
  for(const get of[...(own?[()=>Promise.resolve(own)]:[]),...voicesFor(t)]){if(id!==sayId)return;try{const u=await get();if(id!==sayId)return;await playUrl(u,el,id);return}catch{}}
  el?.classList.remove('playing')};
speed=()=>{const s=h('select',{'aria-label':'Audio speed'},...[[0.7,T('ধীরে','Slow')],[0.85,T('একটু ধীরে','Relaxed')],[1,T('স্বাভাবিক','Normal')]].map(([v,n])=>h('option',{value:v},T('গতি: ','Speed: ')+n)));s.value=rate;s.onchange=()=>{rate=+s.value;store.set('rate',rate)};main.append(h('div',{class:'tools'},voicePick(),s))};
function voicePick(){const s=h('select',{'aria-label':T('কণ্ঠ','Voice')},...Object.entries(SPEAKERS).map(([k,n])=>h('option',{value:k},T(...n))));s.value=myVoice();s.onchange=()=>{store.set('speaker',s.value);store.set('voice','');say('নদী')};return s}
