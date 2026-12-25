const $=s=>document.querySelector(s), main=$('#main');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('shikhi-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('shikhi-'+k,JSON.stringify(v))}catch{}}};
let heard=new Set(store.get('heard',[])), rate=store.get('rate',1), player=new Audio(), queue=0;
let db,mine={};
const bnVoices=()=>window.speechSynthesis?speechSynthesis.getVoices().filter(v=>/^bn/i.test(v.lang)):[];
try{const r=indexedDB.open('giti',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>{db=r.result;const c=db.transaction('v').objectStore('v').openCursor();c.onsuccess=()=>{const x=c.result;if(x){mine[x.key]=x.value;x.continue()}}}}catch{}
function keep(t,blob){const r=new FileReader();r.onload=()=>{mine[t]=r.result;db?.transaction('v','readwrite').objectStore('v').put(r.result,t)};r.readAsDataURL(blob)}
function say(t,el){
  if(!AUDIO[t]&&!mine[t]){const v=bnVoices()[0];if(!v)return Promise.resolve();window.speechSynthesis.cancel();return new Promise(done=>{const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=rate*.9;u.onend=u.onerror=done;speechSynthesis.speak(u)})}
  window.speechSynthesis?.cancel();
  const dv=!mine[t]&&bnVoices().find(v=>v.voiceURI===store.get('voice',''));
  if(dv){player.pause();document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));el?.classList.add('playing');heard.add(t);store.set('heard',[...heard]);
    return new Promise(done=>{const u=new SpeechSynthesisUtterance(D.say[t]||t);u.voice=dv;u.lang=dv.lang;u.rate=rate*.9;u.onend=u.onerror=()=>{el?.classList.remove('playing');done()};speechSynthesis.speak(u)})}
  player.pause(); document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));
  player.src=mine[t]||(window.VOICES||{})[t]||'data:audio/mpeg;base64,'+AUDIO[t]; player.playbackRate=rate; el?.classList.add('playing');
  heard.add(t); store.set('heard',[...heard]);
  return new Promise(done=>{player.onended=player.onerror=()=>{el?.classList.remove('playing');done()};player.play().catch(done)});
}
async function playAll(list){const id=++queue;for(const t of list){if(id!==queue)return;await say(t);await new Promise(r=>setTimeout(r,350))}}
const h=(tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs))k.startsWith('on')?e[k]=v:e.setAttribute(k,v);e.append(...kids.filter(x=>x!=null));return e};
const span=(c,t)=>{const a=window.ART?.[t],e=h('span',{class:c},a?'':t);if(a)e.innerHTML=`<svg class="art" viewBox="0 0 32 32" aria-hidden="true">${a}</svg>`;return e},ico=n=>{const e=h('span',{class:'ico'});e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${window.ICO[n]}</svg>`;return e}, small=t=>h('small',{},t);
const card=(audio,...kids)=>h('button',{class:'card',onclick:e=>say(audio,e.currentTarget)},...kids);
const grid=items=>h('div',{class:'grid'},...items);
const title=(t,p)=>{if(typeof ui!=='undefined'&&ui==='bn'){const m=/\(([^)]*[\u0980-\u09ff][^)]*)\)$/.exec(t);if(m)t=m[1]}const w=$('#world .wt'),to=w&&document.body.dataset.page!=='home'&&!document.body.classList.contains('kid')?w:main;if(to===w)w.replaceChildren();to.append(h('h1',{},t),h('p',{},p))};
const h2=t=>main.append(h('h2',{},t));
const btn=(t,fn,c='')=>h('button',{class:'btn '+c,onclick:fn},t);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let speed=()=>{const s=h('select',{'aria-label':'Audio speed'},...[[0.7,'Slow'],[0.85,'Relaxed'],[1,'Normal']].map(([v,n])=>h('option',{value:v},'Speed: '+n)));s.value=rate;s.onchange=()=>{rate=+s.value;store.set('rate',rate)};main.append(s)};

const PIC={},put=(k,v)=>k.split(' ').forEach((w,i)=>PIC[w]=v.split(' ')[i]);
put('অজগর আম ইলিশ ঈগল উট ঊষা ঋতু একতারা ঐক্য ওল ঔষধ','🐍 🥭 🐟 🦅 🐪 🌅 🍂 🪕 🤝 🍠 💊');
put('কলা খরগোশ গরু ঘর ব্যাঙ চাঁদ ছাতা জল ঝড় মিঞা টমেটো ঠোঁট ডিম ঢোল হরিণ তারা থালা দই ধান নদী পাখি ফুল বই ভাত মাছ যন্ত্র রং লাল শাপলা ষাঁড় সাপ হাতি পাহাড় আষাঢ় ময়ূর হঠাৎ বাংলা দুঃখ হাঁস','🍌 🐇 🐄 🏠 🐸 🌙 ☂️ 💧 🌪️ 🧔 🍅 👄 🥚 🥁 🦌 ⭐ 🍽️ 🥛 🌾 🏞️ 🐦 🌸 📕 🍚 🐠 ⚙️ 🎨 🔴 🪷 🐂 🐍 🐘 ⛰️ 🌧️ 🦚 ⚡ 🔤 😢 🦆');
put('আসসালামু নমস্কার ধন্যবাদ দয়া দুঃখিত হ্যাঁ না শুভ আবার','🕌 🙏 💐 🤲 😔 ✅ ❌ 🌞 👋');PIC['শুভ রাত্রি']='🌙';PIC['ডাল']='🍲';
put('মা বাবা ভাই বোন দাদা দাদি নানা নানি ছেলে মেয়ে','👩 👨 👦 👧 👴 👵 👴 👵 👦 👧');
put('মাংস সবজি রুটি পানি দুধ চা মিষ্টি বাড়ি স্কুল বাজার হাসপাতাল রাস্তা টাকা সময় আজ গতকাল আগামীকাল','🍗 🥦 🫓 🚰 🥛 🍵 🍬 🏡 🏫 🛒 🏥 🛣️ 💵 ⏰ 📅 ⏪ ⏩');
put('নীল সবুজ সাদা কালো হলুদ শনিবার রবিবার সোমবার মঙ্গলবার বুধবার বৃহস্পতিবার শুক্রবার','🔵 🟢 ⚪ ⚫ 🟡 🗓️ 🗓️ 🗓️ 🗓️ 🗓️ 🗓️ 🗓️');
// our own drawing when there is one; no smileys or gesture symbols
const NOFACE=/[\u{1F600}-\u{1F64F}\u{1F910}-\u{1F92F}\u{1F970}-\u{1F97A}\u{1F440}-\u{1F44F}\u{1F91A}-\u{1F91F}\u{1F932}\u{1F338}\u{1F490}\u{1F31E}\u2705\u274C\u23EA\u23E9]|🗓/u;
const drawn=(w,c)=>{if(typeof OBJ==='undefined'||!OBJ[w])return null;const e=h('span',{class:c});e.innerHTML=objSvg(w);return e};
const pic=(w,c='pic')=>{const d=drawn(w,c);if(d)return d;const p=(D.pics||{})[w]||PIC[w]||PIC[w.split(' ')[0]];return p&&(!NOFACE.test(p)||p==='🌸'||p==='👄')?span(c,p):null};
const pages={
home(){title('Learn Bengali, from অ to conversation','Tap anything to hear it. Work through the steps in order.');
  const n=heard.size,total=Object.keys(AUDIO).length;
  main.append(h('p',{},`Progress: ${n} of ${total} sounds heard · Best quiz: ${store.get('best',0)}/10`),h('progress',{max:total,value:n,style:'width:100%'}));
  main.append(grid([['letters','1. Letters','Vowels, consonants, signs'],['sounds','2. Pronunciation','Hear close sounds apart'],['words','3. Words','Numbers and themes'],['sentences','4. Sentences','Build your own'],['dialects','5. Dialects','Compare regions'],['write','6. Writing','Trace the letters'],['quiz','7. Quiz','Test your ear']].map(([id,t,s])=>h('a',{class:'card',href:'#'+id,style:'text-decoration:none'},h('b',{},t),small(s)))));},
letters(){title('Letters','Each tile plays the letter. Tap the example word under it.');speed();
  for(const[k,t]of[['vowels','Vowels (স্বরবর্ণ)'],['consonants','Consonants (ব্যঞ্জনবর্ণ)']]){h2(t);main.append(btn('Play all',()=>playAll(D[k].map(r=>r[0]))),btn('Stop',()=>{queue++;player.pause()},'alt'),
    grid(D[k].map(([l,r,hint,ex,m])=>h('div',{class:'card'},card(l,span('big',l),small(r+' · '+hint)),card(ex,pic(ex),span('bn',ex),small(m))))));}
  h2('Vowel signs (কার) with ক');main.append(grid(D.signs.map(([s,v,r,c])=>card(c,span('big',c),small(`sign ${s} = ${v} (${r})`)))));
  h2('Common joined letters (যুক্তবর্ণ)');main.append(grid(D.conjuncts.map(([c,p,w,m])=>card(w,span('big',c),small(p),span('bn',w),small(m)))));},
sounds(){title('Pronunciation','Bengali separates sounds that English blends: puff vs no puff, and soft (dental) vs hard (curled tongue). Play each pair and repeat aloud.');speed();
  main.append(h('div',{class:'note'},'Hold your palm near your mouth: খ, থ, ফ, ভ push out more air than ক, ত, প, ব.'));
  D.pairs.forEach(([a,ar,am,b,br,bm])=>{main.append(h('h2',{},`${a} vs ${b}`),grid([card(a,span('big',a),small(ar+' · '+am)),card(b,span('big',b),small(br+' · '+bm))]),btn('Play both',()=>playAll([a,b]),'alt'))});
  if(window.self===window.top&&navigator.mediaDevices&&window.MediaRecorder){h2('Record yourself');let rec,url;const out=h('audio',{controls:''}),msg=small('Say a word, then compare it with the lesson audio.');
    const b=btn('Record',async()=>{if(rec?.state==='recording'){rec.stop();return}try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),chunks=[];rec=new MediaRecorder(s);rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{s.getTracks().forEach(t=>t.stop());URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));out.src=url;b.textContent='Record'};rec.start();b.textContent='Stop'}catch{msg.textContent='Microphone not available. Check browser permission.'}});main.append(b,out,msg)}},
words(){title('Words and numbers','Tap to hear.');speed();
  h2('Numbers');main.append(grid(D.numbers.map(([d,w,v])=>card(w,span('big',d),span('bn',w),small(v)))));
  for(const[g,l]of Object.entries(D.words)){h2(g);main.append(grid(l.map(([b,r,m])=>card(b,pic(b),span('bn',b),small(r),small(m)))))}},
sentences(){title('Sentence making','Bengali order is Subject → Object → Verb: "I rice eat". The verb changes with the subject and tense.');speed();
  const sel=(label,opts)=>h('select',{'aria-label':label},...opts.map((o,i)=>h('option',{value:i},o)));
  const s=sel('Subject',D.subs.map(x=>`${x[0]} (${x[2]})`)),v=sel('Verb',D.verbs.map(x=>x.en)),o=sel('Object',[]),t=sel('Tense',['Present','Past','Future']),out=h('div',{style:'margin:12px 0'});
  const objs=()=>{o.replaceChildren(...D.verbs[v.value].objs.map((x,i)=>h('option',{value:i},`${x[0]} (${x[1]})`)))};
  const draw=()=>{const sub=D.subs[s.value],vb=D.verbs[v.value],ob=vb.objs[o.value],text=`${sub[0]} ${ob[0]} ${vb.forms[s.value][t.value]}।`;
    const who=['I','You','You','He/She'][s.value],en=+t.value===1?`${who} ${vb.past}`:+t.value===2?`${who} will ${vb.en}`:`${who} ${+s.value===3?vb.en+(/(ch|sh)$/.test(vb.en)?'es':'s'):vb.en}`;
    out.replaceChildren(card(text,span('big',text),small(`${en} ${ob[1]}.`),small('Tap to hear')))};
  v.onchange=()=>{objs();draw()};s.onchange=o.onchange=t.onchange=draw;objs();main.append(s,' ',o,' ',v,' ',t,out);draw();
  h2('Questions and negatives');main.append(h('p',{},'Add কি for a yes/no question: তুমি কি ভাত খাও? Add না after a present or future verb to negate: আমি যাব না. In the past, use নি with the present form: আমি খাইনি.'));
  h2('Everyday phrases');main.append(grid(D.phrases.map(([b,r,m])=>card(b,span('bn',b),small(r),small(m)))));},
dialects(){title('Dialects','Pick a region and compare it with Standard Bangla.');speed();
  main.append(h('div',{class:'note'},'These are learner approximations read by a Standard Bangla voice. It does not reproduce local tone or accent. Check with a native speaker before relying on them.'));
  const s=h('select',{'aria-label':'Region'},...D.dialectNames.slice(1).map(([k,n])=>h('option',{value:k},n))),out=h('div');s.value=store.get('region','raj');
  const draw=()=>{const d=D.dialectNames.find(x=>x[0]===s.value);store.set('region',s.value);out.replaceChildren(h('p',{},d[2]),...D.dialect.flatMap(p=>[h('h2',{},p.en),grid([card(p.t.std,small('Standard'),span('bn',p.t.std)),card(p.t[d[0]],small(d[1]),span('bn',p.t[d[0]]))])]))};
  s.onchange=draw;main.append(' ',s,out);draw();},
write(){title('Writing practice','Trace the faded letter with your finger or mouse.');
  const all=[...D.vowels,...D.consonants],s=h('select',{'aria-label':'Letter'},...all.map((r,i)=>h('option',{value:i},`${r[0]}  ${r[1]}`)));
  const c=h('canvas',{width:320,height:320}),x=c.getContext('2d');let down=false;
  const draw=()=>{x.clearRect(0,0,320,320);x.globalAlpha=.18;x.fillStyle=getComputedStyle(document.body).color;x.font='200px "Noto Sans Bengali",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(all[s.value][0],160,170);x.globalAlpha=1};
  const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height]};
  c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...pos(e))};c.onpointerup=c.onpointercancel=()=>down=false;
  c.onpointermove=e=>{if(!down)return;x.lineTo(...pos(e));x.lineWidth=12;x.lineCap=x.lineJoin='round';x.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--brand');x.stroke()};
  s.onchange=draw;main.append(s,' ',btn('Hear',()=>say(all[s.value][0])),btn('Clear',draw,'alt'),btn('Next',()=>{s.value=(+s.value+1)%all.length;draw()},'alt'),h('div',{},c));draw();},
quiz(){title('Listening quiz','Listen, then pick what you heard. 10 questions.');
  const pools={Letters:[...D.vowels,...D.consonants].filter(r=>!'ঈঊণষযৎ'.includes(r[0])).map(r=>[r[0],r[1]]),Words:Object.values(D.words).flat().map(r=>[r[0],r[2]]),Numbers:D.numbers.map(r=>[r[1],String(r[2])])};
  const box=h('div');main.append(...Object.keys(pools).map(k=>btn(k,()=>start(pools[k]),'alt')),box);
  function start(pool){const qs=shuffle(pool).slice(0,10);let i=0,score=0;
    const ask=()=>{if(i===qs.length){store.set('best',Math.max(score,store.get('best',0)));box.replaceChildren(h('h2',{},`Score: ${score}/${qs.length}`),btn('Try again',()=>start(pool)));return}
      const q=qs[i],opts=shuffle([q,...shuffle(pool.filter(p=>p[0]!==q[0])).slice(0,3)]);let done=false;
      const next=btn('Next',()=>{i++;ask()});next.hidden=true;
      const cards=opts.map(o=>h('button',{class:'card',onclick:e=>{if(done)return;done=true;if(o===q){score++;e.currentTarget.classList.add('ok')}else{e.currentTarget.classList.add('no');cards[opts.indexOf(q)].classList.add('ok')}next.hidden=false}},span('big',o[0]),small(o[1])));
      box.replaceChildren(h('h2',{},`Question ${i+1} of ${qs.length}`),btn('Play sound',()=>say(q[0])),grid(cards),next);say(q[0])};
    ask()}}
,
voice(){title(T('কণ্ঠ','Voice'),T('শব্দ বলেন মাতৃভাষীরা। বাক্য শোনায় একটি স্বাভাবিক কণ্ঠ।','Words are spoken by native speakers. Sentences use one natural-sounding voice.'));h2(T('কার কণ্ঠে শুনবেন?','Whose voice would you like?'));main.append(voicePick(),h('div',{},btn(T('শব্দ শুনুন','Hear a word'),()=>say('স্বাধীনতা'),'alt'),btn(T('বাক্য শুনুন','Hear a sentence'),()=>say('আমার গ্রামের পাশে একটি নদী আছে।'),'alt')),h('p',{class:'fine'},T('“লাবণ্য” কণ্ঠটি রেডিও পদ্মার লাবণ্যর কণ্ঠ থেকে, তাঁর অনুমতি নিয়ে তৈরি। অন্য দুটি কণ্ঠ কোনো মানুষের নকল নয়, বর্ণনা থেকে তৈরি। প্রতিটি বাক্য আলাদা করে যাচাই করা। আপনার নিজের কণ্ঠ দিলে সেটাই আগে বাজবে।','The “Labonno” voice was made from the voice of Labonno of Radio Padma, with her permission. The other two copy no real person and were designed from a description. Every sentence was checked. If you record your own voice, yours plays first.')));
  h2(T('নিজের কণ্ঠ রেকর্ড করুন','Record your own voice'));main.append(h('p',{},T('একজন মাতৃভাষীকে দিয়ে শব্দগুলো পড়িয়ে নিন। এই যন্ত্রে তখন তাঁর কণ্ঠই বাজবে। সবার জন্য দিতে চাইলে “গীতিতে কিছু দিন” পাতায় পাঠান।','Ask a native speaker to read the words. On this device their voice then plays instead. To give it to everyone, send it from “Give something to গীতি”.')));
  const list=Object.keys(AUDIO),p=h('select',{'aria-label':'Item'},...list.map((t,i)=>h('option',{value:i},t))),st=small(''),cur=()=>list[p.value];
  const count=()=>st.textContent=T(`${list.length}টির মধ্যে ${Object.keys(mine).length}টি রেকর্ড করা`,`${Object.keys(mine).length} of ${list.length} recorded`);count();
  const saved=b=>{keep(cur(),b);setTimeout(count,400)};
  main.append(p,h('br'));
  if(window.self===window.top&&navigator.mediaDevices&&window.MediaRecorder){let rec;const b=btn('Record',async()=>{if(rec?.state==='recording'){rec.stop();return}try{const m=await navigator.mediaDevices.getUserMedia({audio:true}),c=[],t=cur();rec=new MediaRecorder(m);rec.ondataavailable=e=>c.push(e.data);rec.onstop=()=>{m.getTracks().forEach(x=>x.stop());keep(t,new Blob(c,{type:rec.mimeType}));setTimeout(count,400);b.textContent='Record'};rec.start();b.textContent='Stop'}catch{st.textContent='Microphone not available. Check permission.'}});main.append(b)}
  const f=h('input',{type:'file',accept:'audio/*','aria-label':'Upload audio'});f.onchange=()=>{if(f.files[0])saved(f.files[0]);f.value=''};
  main.append(btn('Play',()=>say(cur()),'alt'),btn('Next',()=>{p.value=(+p.value+1)%list.length},'alt'),h('div',{},'Or upload a recording: ',f),st);
  if(window.self===window.top)main.append(btn('Export voices.js',()=>{const a=h('a',{href:URL.createObjectURL(new Blob(['window.VOICES='+JSON.stringify({...window.VOICES,...mine})],{type:'text/javascript'})),download:'voices.js'});a.click()}));}
};

const tile=(l,r,hint,ex,m)=>h('div',{class:'card'},card(l,span('big',l),small(r+' · '+hint)),card(ex,pic(ex),span('bn',ex),small(m)));
const letterSet=(k,t)=>()=>{title(t,'Tap a letter, then the example word under it.');speed();main.append(btn('Play all',()=>playAll(D[k].map(r=>r[0]))),btn('Stop',()=>{queue++;player.pause()},'alt'),grid(D[k].map(r=>tile(...r))))};
const signs=()=>{title('Vowel signs (কার)','How each vowel looks when joined to ক.');speed();main.append(grid(D.signs.map(([s,v,r,c])=>card(c,span('big',c),small(`sign ${s} = ${v} (${r})`)))))};
const joined=()=>{title('Joined letters (যুক্তবর্ণ)','Common conjuncts with an example.');speed();main.append(grid(D.conjuncts.map(([c,p,w,m])=>card(w,span('big',c),small(p),span('bn',w),small(m)))))};
const numbers=()=>{title('Numbers (সংখ্যা)','Tap to hear.');speed();main.append(grid(D.numbers.map(([d,w,v])=>card(w,span('big',d),span('bn',w),small(v)))))};
const wordSet=g=>()=>{title(g,'Tap to hear.');speed();main.append(grid(D.words[g].map(([b,r,m])=>card(b,pic(b),span('bn',b),small(r),small(m)))))};
const wordsOf=g=>D.words[g].map(r=>r[0]);
const AREAS={north:['North Bangladesh','raj ran bog pab'],east:['East and Southeast','syl ctg noa cum bark'],central:['Central','dha mym far'],south:['South and Southwest','bar khu'],west:['West Bengal','wb mur mid man']};
const region=key=>()=>{const[name,list]=AREAS[key],ks=list.split(' ');title(name,'Pick a region and compare it with Standard Bangla.');speed();
  main.append(h('div',{class:'note'},'Learner approximations, read by a Standard Bangla voice without local tone or accent. Please confirm with a native speaker.'));
  const row=h('div',{class:'chips'}),out=h('div');
  const draw=k=>{const d=D.dialectNames.find(x=>x[0]===k);[...row.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
    out.replaceChildren(h('p',{},d[2]),...D.dialect.flatMap(p=>[h('h2',{},p.en),grid([card(p.t.std,small('Standard'),span('bn',p.t.std)),card(p.t[k],small(d[1]),span('bn',p.t[k]))])]))};
  ks.forEach(k=>row.append(h('button',{class:'chip','data-k':k,onclick:()=>draw(k)},D.dialectNames.find(x=>x[0]===k)[1])));main.append(row,out);draw(ks[0])};

// Library: links to archives and original short notes; no song or poem text is copied
const L=(t,d,u)=>[t,d,u];
const LIB={
music:['Music (সংগীত)','The main traditions, and where to read and listen.',[
 ['Traditions',[['Rabindra Sangeet','Songs by Rabindranath Tagore.'],['Nazrul Geeti','Songs by Kazi Nazrul Islam, national poet of Bangladesh.'],['Baul and Lalon','Mystic songs; Baul songs are on UNESCO\'s intangible heritage list.'],['Bhatiali','Boatmen\'s songs of the rivers.'],['Bhawaiya','Folk songs of North Bengal.'],['Gombhira','Song and drama from Chapainawabganj and Malda.'],['Jari and Sari','Narrative laments and boat-race songs.'],['Kirtan and Shyama Sangeet','Devotional music.'],['Adhunik and band music','Modern songs and Bangla rock.']]],
 ['Collections',[L('Gitabitan','Tagore song collection.','https://www.geetabitan.com'),L('Nazrul Institute','Government institute for Nazrul\'s work.','https://nazrulinstitute.gov.bd'),L('UNESCO: Bangladesh heritage','Baul songs and other listed traditions.','https://ich.unesco.org/en/state/bangladesh-BD')]]]],
books:['Books (বই)','Classics to look for, and free or official libraries.',[
 ['Classics',[['পথের পাঁচালী','Bibhutibhushan Bandyopadhyay'],['গোরা','Rabindranath Tagore'],['দেবদাস','Sarat Chandra Chattopadhyay'],['আনন্দমঠ','Bankim Chandra Chattopadhyay'],['পদ্মা নদীর মাঝি','Manik Bandyopadhyay'],['লালসালু','Syed Waliullah'],['চিলেকোঠার সেপাই','Akhteruzzaman Elias'],['সুলতানার স্বপ্ন','Begum Rokeya (Sultana\'s Dream, first written in English)'],['একাত্তরের দিনগুলি','Jahanara Imam'],['নন্দিত নরকে','Humayun Ahmed']]],
 ['Libraries',[L('Bengali Wikisource','Free texts in the public domain or openly licensed.','https://bn.wikisource.org'),L('Rabindra Rachanabali','Tagore\'s works online.','https://rabindra-rachanabali.nltr.org'),L('NLTR classics','Links to Nazrul, Sarat and Bankim collections.','https://nltr.org'),L('Internet Archive: Bengali','Scanned books; check each item\'s rights.','https://archive.org/details/booksbylanguage_bengali'),L('Bangla Academy','National language academy of Bangladesh.','https://banglaacademy.gov.bd')]]]],
poetry:['Poetry (কবিতা)','Poets from the earliest verse to the modern age.',[
 ['Early and medieval',[['Charyapada','Buddhist mystic verses, roughly 8th–12th century.'],['Boru Chandidas','Sri Krishna Kirtan.'],['Alaol','17th-century poet of Padmavati.'],['Lalon Shah','Mystic poet and songwriter.']]],
 ['Modern',[['Michael Madhusudan Dutt','Meghnad Badh Kavya.'],['Rabindranath Tagore','Gitanjali; Nobel Prize 1913.'],['Kazi Nazrul Islam','The Rebel Poet.'],['Jibanananda Das','Banalata Sen.'],['Jasimuddin','Nakshi Kanthar Math.'],['Sukanta Bhattacharya','Chharpatra.'],['Sufia Kamal','Poet and activist.'],['Shamsur Rahman','A leading voice of the Liberation era.'],['Al Mahmud','Sonali Kabin.']]],
 ['Read more',[L('Bengali Wikisource','Older poetry in full.','https://bn.wikisource.org'),L('Bichitra (Tagore)','Manuscripts and editions, Jadavpur University.','http://bichitra.jdvu.ac.in')]]]],
recordings:['Recordings (রেকর্ডিং)','Historical sound and print archives.',[
 ['Archives',[L('British Library EAP1611','Project to digitise Bengali 78 rpm records.','https://eap.bl.uk/node/4981'),L('British Library EAP261','Early Bengali drama and song books.','https://eap.bl.uk/project/EAP261'),L('Bangladesh Betar','National radio.','https://betar.gov.bd'),L('UNESCO sound and video','Collections including Baul songs.','https://www.unesco.org/archives/multimedia/place/bangladesh')]]]],
history:['History (ইতিহাস)','Key moments in the story of Bangla.',[
 ['Timeline',[['8th–12th century','Charyapada, the oldest known Bangla verse.'],['14th–18th century','Medieval poetry: Vaishnava lyrics and Mangal Kavya.'],['1800','Fort William College begins; Bangla prose printing grows.'],['1905','Partition of Bengal and a wave of patriotic song.'],['1913','Tagore receives the Nobel Prize in Literature.'],['21 February 1952','Language Movement: people die defending Bangla.'],['1971','Liberation War and the birth of Bangladesh.'],['1999','UNESCO declares 21 February International Mother Language Day.']]],
 ['Learn more',[L('Banglapedia','National encyclopedia of Bangladesh.','https://en.banglapedia.org'),L('Liberation War Museum','History of 1971.','https://www.liberationwarmuseumbd.org')]]]],
theatre:['Film and theatre','Landmarks to explore.',[
 ['Films',[['পথের পাঁচালী (1955)','Satyajit Ray'],['মেঘে ঢাকা তারা (1960)','Ritwik Ghatak'],['জীবন থেকে নেয়া (1970)','Zahir Raihan'],['তিতাস একটি নদীর নাম (1973)','Ritwik Ghatak'],['মাটির ময়না (2002)','Tareque Masud']]],
 ['Stage',[['Jatra','Travelling folk theatre.'],['নীলদর্পণ','Dinabandhu Mitra\'s play on indigo farmers.'],['রক্তকরবী','Play by Tagore.']]]]]};
const library=key=>()=>{const[name,intro,groups]=LIB[key];title(name,intro);
  const q=h('input',{type:'search',placeholder:'Search this shelf','aria-label':'Search this shelf'}),out=h('div');
  const draw=()=>{const f=q.value.trim().toLowerCase();out.replaceChildren(...groups.flatMap(([g,items])=>{const m=items.filter(i=>(i[0]+' '+i[1]).toLowerCase().includes(f));
    return m.length?[h('h2',{},g),grid(m.map(([t,d,u])=>u?h('a',{class:'card',href:u,target:'_blank',rel:'noopener'},h('b',{},t+' ↗'),small(d)):h('div',{class:'card'},span('bn',t),small(d))))]:[]}))};
  q.oninput=draw;main.append(q,out);draw()};

// Tabs and subtabs. Each subtab may list its audio items for the progress bar.
const sub=(id,name,fn,items=[])=>({id,name,fn,items});
const dial=k=>D.dialect.flatMap(p=>AREAS[k][1].split(' ').map(x=>p.t[x]));
const TABS={
 learn:['Learn',[sub('vowels','Vowels',letterSet('vowels','Vowels (স্বরবর্ণ)'),D.vowels.map(r=>r[0])),sub('consonants','Consonants',letterSet('consonants','Consonants (ব্যঞ্জনবর্ণ)'),D.consonants.map(r=>r[0])),sub('signs','Vowel signs',signs,D.signs.map(r=>r[3])),sub('joined','Joined letters',joined,D.conjuncts.map(r=>r[2])),sub('sounds','Pronunciation',pages.sounds,D.pairs.flatMap(r=>[r[0],r[3]])),sub('numbers','Numbers',numbers,D.numbers.map(r=>r[1])),
   ...Object.keys(D.words).map((g,i)=>sub(['greetings','family','food','daily','colours'][i]||'w'+i,g,wordSet(g),wordsOf(g))),sub('sentences','Sentence making',pages.sentences,D.phrases.map(r=>r[0]))]],
 dialects:['Dialects',Object.entries(AREAS).map(([k,v])=>sub(k,v[0],region(k),dial(k)))],
 practice:['Practice',[sub('writing','Writing',pages.write),sub('quiz','Listening quiz',pages.quiz)]],
 library:['Library',Object.entries(LIB).map(([k,v])=>sub(k,v[0].split(' (')[0],library(k)))],
 voice:['Voice',[sub('studio','Voice studio',pages.voice)]]};
const done=items=>items.length?Math.round(100*items.filter(t=>heard.has(t)).length/items.length):0;
const meter=items=>h('progress',{max:100,value:done(items),'aria-label':done(items)+'% heard'});
function home(){title('Learn Bengali, from অ to conversation','Choose a unit. Your progress fills as you listen.');
  main.append(h('p',{},`${heard.size} of ${Object.keys(AUDIO).length} sounds heard · Best quiz: ${store.get('best',0)}/10`));
  for(const[tab,[name,subs]]of Object.entries(TABS)){if(tab==='voice')continue;h2(name);main.append(grid(subs.map(s=>h('a',{class:'card',href:`#${tab}-${s.id}`},h('b',{},s.name),s.items.length?meter(s.items):small('Open')))))}}
function route(){let[t,s]=location.hash.slice(1).split('-');if(!TABS[t])t='home';queue++;player.pause();window.speechSynthesis?.cancel();
  const cur_=k=>k===t?{'aria-current':'page'}:{};$('#nav').replaceChildren(...Object.entries(TABS).filter(([k])=>!['uploads','voice','me','card','report','find','tour','native','history'].includes(k)).map(([k,v])=>h('a',{href:'#'+k,...cur_(k)},v[0])));
  $('#dock').replaceChildren(...[['home','house','Home'],['learn','book-open'],['kids','flame',T('ছোটদের','Children')],['library','library'],['me','user-round','Profile']].map(([k,i,n])=>h('a',{href:'#'+k,...cur_(k)},ico(i),n||TABS[k][0])));document.body.dataset.page=t;document.body.classList.toggle('kid',t==='kids');
  const side=$('#side');main.replaceChildren();side.replaceChildren();
  const subs=TABS[t]?.[1],cur=subs&&(subs.find(x=>x.id===s)||subs[0]);
  side.hidden=!subs||subs.length<2;$('#layout').classList.toggle('solo',side.hidden);
  if(subs)side.append(...subs.map(x=>h('a',{href:`#${t}-${x.id}`,...(x===cur?{'aria-current':'page'}:{})},x.name,x.items.length?meter(x.items):null)));
  cur?cur.fn():home();scrollTo(0,0);side.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}
addEventListener('hashchange',()=>route());

if(window.self===window.top){
  if('serviceWorker' in navigator&&!window.Capacitor&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
  const b=$('#install');let ev;const ios=/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.hidden=false});
  if(ios)b.hidden=false;
  b.onclick=()=>{if(ev){ev.prompt();ev=null;b.hidden=true}else b.textContent='Tap Share → Add to Home Screen'};
}
