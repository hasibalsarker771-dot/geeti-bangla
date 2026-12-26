// ---------- গীতি AI keyboard ----------
let kbLoading;const needKB=()=>GKB.ready()?Promise.resolve():(kbLoading=kbLoading||new Promise(ok=>{const s=document.createElement('script');s.src='kb-model.js';s.onload=()=>{GKB.load(window.KBM);ok()};s.onerror=()=>{kbLoading=null;ok()};document.head.append(s)}));
const LAT=/[A-Za-z][A-Za-z`^:]*$/,BNW=/[\u0980-\u09e3]+$/;
// which layout the writer is using: 'sound' is the phonetic one, the rest are fixed
const LAYOUTS=()=>window.KBLAYOUTS||{};
let kbMode=store.get('kbmode','sound');
const kbSetMode=m=>{kbMode=m;store.set('kbmode',m);kbWatch.forEach(f=>f())};
const kbWatch=[];
const fixed=()=>kbMode!=='sound'&&LAYOUTS()[kbMode]?LAYOUTS()[kbMode]:null;
// a physical key, whatever letters are printed on the writer's own keyboard
const CODE={};
'qwertyuiop[]\\'.split('').forEach((c,i)=>CODE[['KeyQ','KeyW','KeyE','KeyR','KeyT','KeyY','KeyU','KeyI','KeyO','KeyP','BracketLeft','BracketRight','Backslash'][i]]=c);
'asdfghjkl;\''.split('').forEach((c,i)=>CODE[['KeyA','KeyS','KeyD','KeyF','KeyG','KeyH','KeyJ','KeyK','KeyL','Semicolon','Quote'][i]]=c);
'zxcvbnm,./'.split('').forEach((c,i)=>CODE[['KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM','Comma','Period','Slash'][i]]=c);
'1234567890-='.split('').forEach((c,i)=>CODE[['Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Minus','Equal'][i]]=c);
const KEYROWS=['1234567890-=','qwertyuiop[]\\','asdfghjkl;\'','zxcvbnm,./'].map(r=>r.split(''));
const level=e=>e.getModifierState&&e.getModifierState('AltGraph')?2:e.shiftKey?1:0;
const fromLayout=(L,key,lv)=>{const e=L.map[key];return e?(e[lv]||e[0]||''):''};

// turns any text box into a Bangla one: by sound, or on a fixed layout
function banglaBox(box,strip,o={}){let on=true,undo=null;const caret=()=>box.selectionStart;
  const rep=(from,to,txt)=>{box.setRangeText(txt,from,to,'end');o.change?.()};
  const state=()=>{const c=caret(),b=box.value.slice(0,c),L=fixed(),m=!L&&on&&b.match(LAT);const before=(m?b.slice(0,-m[0].length):b).trimEnd().match(BNW);
    return{c,typed:m?m[0]:'',word:L?(b.match(BNW)||[''])[0]:'',prev:before?nfc(before[0]):'',end:/\s$|^$/.test(b)}};
  const choose=(w,s=state())=>{const cut=s.typed?s.typed.length:s.word.length;rep(s.c-cut,s.c,w+' ');undo=cut?{typed:s.typed||s.word,word:w}:null;GKB.learn(w);box.focus();draw();bump('typed')};
  const draw=()=>{const s=state(),L=fixed();let l=[];
    if(L&&on){l=s.word?GKB.bnSuggest(s.word,s.prev,6):(s.prev?GKB.next(s.prev,6):[])}
    else if(s.typed)l=GKB.suggest(s.typed,s.prev,6);
    else if(on&&s.end&&s.prev)l=GKB.next(s.prev,6);
    strip.replaceChildren(...l.map((w,i)=>h('button',{type:'button',class:'chip bn'+(s.typed&&i===0?' first':''),onmousedown:e=>e.preventDefault(),onclick:()=>choose(w)},w)))};
  box.addEventListener('input',e=>{if(!on||fixed())return;const c=caret(),b=box.value.slice(0,c),m=b.match(/([A-Za-z][A-Za-z`^:]*)([\s.,!?;)\u0964]|\n)$/);
    if(m){const t=m[1],st=c-m[0].length,pv=b.slice(0,st).trimEnd().match(BNW),w=GKB.suggest(t,pv?nfc(pv[0]):'',1)[0]||t,p=m[2]==='.'?'।':m[2];rep(st,c,w+p);undo={typed:t,word:w};GKB.learn(w);bump('typed')}
    else if(/\d$/.test(b)&&e.inputType==='insertText')rep(c-1,c,'০১২৩৪৫৬৭৮৯'[b.at(-1)]);draw()});
  box.addEventListener('keydown',e=>{if(!on||e.isComposing)return;const L=fixed(),s=state();
    if(L&&!e.ctrlKey&&!e.metaKey&&CODE[e.code]){const t=fromLayout(L,CODE[e.code],level(e));
      if(t){e.preventDefault();rep(s.c,box.selectionEnd,t);const w=state().word;if(w)GKB.learn(w);draw();bump('typed');return}}
    if(e.key==='Backspace'&&undo&&box.value.slice(0,s.c).endsWith(undo.word+' ')){e.preventDefault();const u=undo;undo=null;rep(s.c-u.word.length-1,s.c,u.typed);draw()}
    else if(!L&&s.typed&&/^[2-6]$/.test(e.key)&&strip.children[+e.key-1]){e.preventDefault();strip.children[+e.key-1].click()}
    else if((s.typed||s.word)&&e.key==='Tab'&&strip.children[1]){e.preventDefault();strip.children[1].click()}
    else if(L&&e.key===' '){const w=s.word;if(w)GKB.learn(w);setTimeout(draw,0)}});
  box.addEventListener('click',draw);box.addEventListener('keyup',e=>{if(fixed()&&(e.key==='Backspace'||e.key===' '))draw()});
  kbWatch.push(draw);needKB().then(draw);
  return{set(v){on=v;draw()},insert(t){const s=state();if(!fixed()&&s.typed&&/[\u0980-\u09ff]/.test(t)){choose(GKB.suggest(s.typed,s.prev,1)[0])}rep(caret(),box.selectionEnd,t);box.focus();draw()},back(){const c=caret();if(box.selectionEnd>c)rep(c,box.selectionEnd,'');else if(c)rep(c-1,c,'');box.focus();draw()},draw}}

// the letter grid, for when no layout is chosen
const KROWS=['অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ','া ি ী ু ূ ৃ ে ৈ ো ৌ ্','ক খ গ ঘ ঙ চ ছ জ ঝ ঞ','ট ঠ ড ঢ ণ ত থ দ ধ ন','প ফ ব ভ ম য র ল শ ষ','স হ ড় ঢ় য় ৎ ং ঃ ঁ ।','০ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯'].map(r=>r.split(' '));
const lbl=k=>/^[\u09be-\u09cd\u0981-\u0983\u09bc]/.test(k)?'◌'+k:k;

// an on-screen keyboard drawn from the chosen layout
function layoutKeys(kb,getL){
  const wrap=h('div',{class:'keys lay'});let sh=0;
  const build=()=>{const L=getL();wrap.replaceChildren();
    if(!L){wrap.append(...KROWS.map(r=>h('div',{},...r.map(k=>h('button',{type:'button','aria-label':k,onmousedown:e=>e.preventDefault(),onclick:()=>kb.insert(k)},lbl(k))))));}
    else wrap.append(...KEYROWS.map((r,ri)=>h('div',{},...r.map(k=>{const t=fromLayout(L,k,sh);
      return h('button',{type:'button',class:t?'':'dim','aria-label':t||k,onmousedown:e=>e.preventDefault(),onclick:()=>{kb.insert(t||'');if(sh===1){sh=0;build()}}},
        h('span',{class:'cap bn'},t?lbl(t):''),h('i',{},k.toUpperCase()))})))),
      wrap.append(h('div',{},
        h('button',{type:'button',class:'wide'+(sh===1?' hot':''),onmousedown:e=>e.preventDefault(),onclick:()=>{sh=sh===1?0:1;build()}},T('শিফট','Shift')),
        h('button',{type:'button',class:'wide'+(sh===2?' hot':''),onmousedown:e=>e.preventDefault(),onclick:()=>{sh=sh===2?0:2;build()}},T('আরও','More')),
        h('button',{type:'button',class:'wide',onmousedown:e=>e.preventDefault(),onclick:()=>kb.insert(' ')},T('ফাঁকা','space')),
        h('button',{type:'button',class:'wide',onmousedown:e=>e.preventDefault(),onclick:()=>kb.back()},T('মুছুন','delete'))));
    if(!L)wrap.append(h('div',{},h('button',{type:'button',class:'wide',onmousedown:e=>e.preventDefault(),onclick:()=>kb.insert(' ')},T('ফাঁকা','space')),h('button',{type:'button',class:'wide',onmousedown:e=>e.preventDefault(),onclick:()=>kb.back()},T('মুছুন','delete'))));
  };
  build();kbWatch.push(()=>{sh=0;build()});return wrap}

// the picture of a layout, to learn it from
function layoutChart(L){
  const box=h('div',{class:'chart'});
  KEYROWS.forEach(r=>box.append(h('div',{},...r.map(k=>{const e=L.map[k]||['','',''];
    return h('div',{class:'ck'},h('b',{class:'bn'},e[0]?lbl(e[0]):''),h('u',{class:'bn'},e[1]?lbl(e[1]):''),h('i',{},k.toUpperCase()))}))));
  return box}

function kbPage(){title('গীতি AI',T('যেভাবে শোনেন সেভাবে লিখুন, কিংবা নিজের পছন্দের লেআউটে। সবই আপনার যন্ত্রেই।','Write the way it sounds, or on the layout you prefer. All of it on your own device.'));
  const box=h('textarea',{class:'write',rows:7,lang:'bn',spellcheck:'false',autocapitalize:'off',autocorrect:'off',autocomplete:'off','aria-label':T('এখানে লিখুন','Write here'),placeholder:'ami banglay likhi…'}),strip=h('div',{class:'chips strip','aria-live':'polite'}),msg=small('');
  box.value=store.get('draft','');const kb=banglaBox(box,strip,{change:()=>store.set('draft',box.value)});box.addEventListener('input',()=>store.set('draft',box.value));
  const keys=layoutKeys(kb,fixed);keys.hidden=true;
  // choosing a layout
  const opts=[['sound',T('উচ্চারণে','By sound'),T('ইংরেজি হরফে লিখুন, গীতি বাংলা করে দেবে।','Write in English letters; গীতি turns it into Bangla.')]].concat(Object.values(LAYOUTS()).map(L=>[L.id,L.bn==='গীতি সহজ'||L.bn==='গীতি দ্রুত'?L.bn:L.bn,T(L.note[0],L.note[1])]));
  const about=h('p',{class:'lede'});
  const pick=h('div',{class:'chips'},...opts.map(([id,name])=>h('button',{class:'chip',type:'button','aria-pressed':String(kbMode===id),onmousedown:e=>e.preventDefault()},name)));
  [...pick.children].forEach((c,i)=>c.onclick=()=>{kbSetMode(opts[i][0]);[...pick.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));about.textContent=opts[i][2];chart.replaceChildren(...(fixed()?[h('h3',{},T('লেআউটটি','The layout')),layoutChart(fixed()),small(T('নিচের ছোট অক্ষর আপনার কি-বোর্ডের গা়য়ে যা লেখা আছে। উপরের বড়টি সাধারণ চাপে, মাঝেরটি শিফট দিলে।','The small letter is what is printed on your own key. The big one comes on a plain press, the middle one with Shift.'))]:[]));if(!fixed())keys.hidden=true;show.setAttribute('aria-pressed',String(!keys.hidden))});
  about.textContent=(opts.find(o=>o[0]===kbMode)||opts[0])[2];
  const chart=h('div',{class:'chartwrap'});
  const show=h('button',{class:'chip','aria-pressed':'false',type:'button',onclick:()=>{keys.hidden=!keys.hidden;show.setAttribute('aria-pressed',String(!keys.hidden))}},T('পর্দার কি-বোর্ড','On-screen keys'));
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let sr;const mic=SR&&!window.Capacitor?h('button',{class:'chip','aria-pressed':'false',onclick:()=>{if(sr){sr.stop();return}sr=new SR();sr.lang='bn-BD';sr.continuous=true;sr.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)kb.insert(e.results[i][0].transcript.trim()+' ')};sr.onerror=e=>msg.textContent=e.error==='not-allowed'?T('মাইক্রোফোনের অনুমতি দিন।','Allow the microphone.'):T('শোনা যায়নি।','Could not hear that.');sr.onend=()=>{sr=null;mic.setAttribute('aria-pressed','false')};sr.start();mic.setAttribute('aria-pressed','true');msg.textContent=T('বলুন। কথাটি আপনার ব্রাউজারের নিজস্ব সেবায় লেখা হয়।','Speak. Your browser’s own speech service writes it down.')}},T('বলে লিখুন','Speak to write')):'';
  const res=h('div');
  main.append(pick,about,h('div',{class:'chips'},show,mic),box,strip,keys,chart,
    h('div',{},btn(T('কপি','Copy'),async()=>{try{await navigator.clipboard.writeText(box.value);msg.textContent=T('কপি হয়েছে।','Copied.')}catch{box.select();document.execCommand('copy');msg.textContent=T('কপি হয়েছে।','Copied.')}}),
      navigator.share?btn(T('পাঠান','Share'),()=>navigator.share({text:box.value}).catch(()=>{}),'alt'):'',
      btn(T('বানান দেখুন','Check spelling'),async()=>{await needKB();const l=GKB.check(box.value);res.replaceChildren(l.length?h('p',{},T('এই শব্দগুলো অভিধানে পাইনি। ঠিকটি চাপুন।','These words are not in the word list. Tap the right one.')):h('p',{},T('সব শব্দ চেনা।','Every word is known.')),...l.map(([w,s])=>{const r=h('div',{class:'row'},h('b',{class:'bn'},w),...s.map(x=>h('button',{class:'chip bn',onclick:()=>{box.value=nfc(box.value).split(w).join(x);store.set('draft',box.value);r.remove()}},x)),h('button',{class:'chip',onclick:()=>{GKB.learn(w);GKB.learn(w);r.remove()}},T('ঠিক আছে','It is right')));return r}))},'alt'),
      btn(T('ফাইল নামান','Save file'),()=>{const a=h('a',{href:URL.createObjectURL(new Blob([box.value],{type:'text/plain;charset=utf-8'})),download:'geeti.txt'});a.click()},'alt'),
      btn(T('খালি করুন','Clear'),()=>{box.value='';store.set('draft','');kb.draw();box.focus()},'quiet'),msg),res);
  if(fixed())chart.replaceChildren(h('h3',{},T('লেআউটটি','The layout')),layoutChart(fixed()),small(T('নিচের ছোট অক্ষর আপনার কি-বোর্ডের গায়ে যা লেখা আছে। উপরের বড়টি সাধারণ চাপে, মাঝেরটি শিফট দিলে।','The small letter is what is printed on your own key. The big one comes on a plain press, the middle one with Shift.')));
  h2(T('কীভাবে কাজ করে','How it works'));
  main.append(h('ul',{class:'plain'},...[
    [T('উচ্চারণে','By sound'),T('ইংরেজি হরফে লিখে স্পেস দিন। প্রথম শব্দটি বসে যায়, ব্যাকস্পেসে আগের লেখা ফিরে আসে। ২ থেকে ৬ চেপে অন্য শব্দ।','Type in English letters and press space. Backspace brings back what you typed. Press 2 to 6 for another word.')],
    [T('লেআউটে','On a layout'),T('একটি চাপে একটি অক্ষর, কোনো আন্দাজ নেই। লেখার সঙ্গে সঙ্গে গীতি বাকিটা আন্দাজ করে দেখায়, Tab চাপলে বসে যায়।','One key, one letter, no guessing. গীতি still offers the rest of the word as you go; Tab takes it.')],
    [T('পরের শব্দ','Next word'),T('আপনি লেখার আগেই গীতি পরের শব্দ দেখায়, আর আপনার পছন্দ শেখে।','It suggests the next word before you type, and learns your choices.')],
    [T('হুবহু বানান','Exact spelling'),T('উচ্চারণে লেখার সময় বড় হাতের অক্ষর: T ট, D ড, N ণ, Sh ষ, R ড়, ng ং, Ng ঙ, ^ চন্দ্রবিন্দু।','When writing by sound: T ট, D ড, N ণ, Sh ষ, R ড়, ng ং, Ng ঙ, ^ for ঁ.')]].map(([a,b])=>h('li',{},h('b',{},a),' ',b))),
    small(T('সব হিসাব আপনার যন্ত্রেই হয়। আপনি যা লেখেন তা কোথাও পাঠানো হয় না।','Everything runs on your device. What you type is not sent anywhere.')));
  h2(T('সব অ্যাপে গীতি AI (Android)','Use it in every app (Android)'));
  if(window.Capacitor?.isNativePlatform?.()&&Capacitor.Plugins?.GeetiKeyboard)main.append(h('p',{},T('১. চালু করুন। ২. বেছে নিন।','1. Turn it on. 2. Choose it.')),btn(T('১. চালু করুন','1. Turn on'),()=>Capacitor.Plugins.GeetiKeyboard.enable()),btn(T('২. বেছে নিন','2. Choose'),()=>Capacitor.Plugins.GeetiKeyboard.pick(),'alt'));
  else main.append(h('p',{},T('Android অ্যাপটি নামান। তারপর এই পাতা থেকে কি-বোর্ড চালু করলে Messenger, WhatsApp সহ সব জায়গায় গীতি AI দিয়ে লেখা যাবে।','Install the Android app, open this page in it and turn the keyboard on. It then works in Messenger, WhatsApp and everywhere else.')),window.GEETI_APK?h('a',{class:'btn',href:window.GEETI_APK},T('Android অ্যাপ নামান','Get the Android app')):'');
  box.focus({preventScroll:true})}

// how the layouts were arranged, and how they compare
function kbWhy(){title(T('লেআউট কীভাবে সাজানো হলো','How the layout was arranged'),T('গীতির নিজের লেআউট দুটি অনুমানে নয়, হিসাবে দাঁড়িয়ে আছে।','গীতি’s own two layouts rest on counting, not on guesswork.'));
  main.append(h('p',{},T('গ্রন্থাগারের ২০১টি বইয়ের পুরো লেখা — প্রায় ২ কোটি ৫০ লাখ অক্ষর — গুনে দেখা হয়েছে কোন অক্ষর কতবার আসে, আর কোন অক্ষরের পরে কোনটি আসে। তারপর সেই হিসাব ধরে অক্ষরগুলোকে কি-বোর্ডে বসানো হয়েছে, যাতে হাত কম নড়ে, একই আঙুলে পরপর দুবার চাপ কম পড়ে, আর দুই হাত পালা করে কাজ করে।','The whole text of the 201 books in the library — about 25 million letters — was counted: how often each letter appears, and which letter follows which. The letters were then placed so that the hands move less, the same finger is used twice in a row less often, and the two hands take turns.')));
  const T2=[['',T('জাতীয়','Jatiyo'),T('প্রভাত','Probhat'),T('গীতি সহজ','Geeti Easy'),T('গীতি দ্রুত','Geeti Fast')],
   [T('একই আঙুলে পরপর দুবার','Same finger twice in a row'),'১০.৬%','৫.৪%','৬.৪%','১.৮%'],
   [T('দুই হাত পালা করে','Hands take turns'),'৩৪%','৩৭%','৩৩%','৫০%'],
   [T('হোম রো-তে','Struck on the home row'),'৩৯%','২৭%','২৮%','৪৯%'],
   [T('মোট পরিশ্রম','Work per letter'),'১০০','১০৪','৯৮','৭৮']];
  main.append(h('div',{class:'tw'},h('table',{},h('tbody',{},...T2.map((r,i)=>h('tr',{},...r.map((c,j)=>h(i===0||j===0?'th':'td',{},c))))))));
  main.append(small(T('শেষ সারিতে জাতীয় লেআউটকে ১০০ ধরা হয়েছে। কম মানে কম পরিশ্রম।','In the last row the national layout is taken as 100. Lower means less work.')));
  h2(T('কেন বিজয়ের নকল নয়','Why this is not a copy of Bijoy'));
  main.append(h('p',{},T('বিজয় লেআউটের কপিরাইট ও পেটেন্ট আনন্দ কম্পিউটার্সের, আর সেই অধিকার আদালতে ও কপিরাইট অফিসে কার্যকর করা হয়েছে — অভ্রের ইউনিবিজয় লেআউট নিয়েও অভিযোগ উঠেছিল। তাই গীতির কোনো লেআউটে বিজয়ের কি-ম্যাপ ব্যবহার করা হয়নি। গীতি সহজ ও গীতি দ্রুত সম্পূর্ণ নিজস্ব, আর জাতীয় ও প্রভাত মুক্ত লেআউট।','The Bijoy layout is held under copyright and patent by Ananda Computers, and those rights have been enforced through the courts and the copyright office — Avro’s UniBijoy layout drew a complaint of its own. So no গীতি layout uses Bijoy’s key map. গীতি সহজ and গীতি দ্রুত are our own, and জাতীয় and প্রভাত are the free layouts.')));
  main.append(h('p',{class:'wgo'},h('a',{href:'#keyboard-write'},T('লিখতে ফিরুন','Back to writing'))));
}
TABS.keyboard=['গীতি AI',[sub('write','গীতি AI',kbPage),sub('why',T('লেআউট কেন এমন','Why this layout'),kbWhy)]];

// ---------- learning a layout: short drills, with the next key lit up ----------
const DRILL=[
 ['হোম রো','The home row','asdfghjkl;'],
 ['উপরের সারি','The top row','qwertyuiop'],
 ['নিচের সারি','The bottom row','zxcvbnm,./'],
 ['শিফট','With Shift','QWERTYASDFGHJKL'],
];
function keyOf(L,ch){for(const k in L.map){const e=L.map[k];for(let i=0;i<3;i++)if(e[i]===ch)return{k,lv:i}}return null}
function drillText(L,n){
  // the letters this lesson covers, strung into runs that are pleasant to type
  const set=[...DRILL[n][2]].map(c=>{const low=c.toLowerCase(),lv=c===low?0:1;const e=L.map[low];return e&&e[lv]?e[lv]:''}).filter(Boolean);
  if(!set.length)return'';
  const out=[];for(let i=0;i<14;i++){let w='';const len=2+Math.floor(Math.random()*3);
    for(let j=0;j<len;j++)w+=set[Math.floor(Math.random()*set.length)];out.push(w)}
  return out.join(' ')}
function realText(){const W=window.KBM&&window.KBM.w?window.KBM.w.split(' '):[];
  if(!W.length)return 'বাংলা আমার মায়ের ভাষা আমি বাংলায় কথা বলি';
  const out=[];for(let i=0;i<12;i++)out.push(W[Math.floor(Math.random()*Math.min(1200,W.length))]);return out.join(' ')}
function kbLearn(){
  const L=fixed();
  title(T('লেআউট শিখুন','Learn the layout'),T('ছোট ছোট পাঠ। পরের অক্ষরটি নিচের ছবিতে জ্বলে উঠবে।','Short lessons. The next key lights up on the chart below.'));
  if(!L){main.append(h('p',{},T('আগে একটি লেআউট বেছে নিন — গীতি সহজ, গীতি দ্রুত, জাতীয় বা প্রভাত।','Pick a layout first — গীতি সহজ, গীতি দ্রুত, জাতীয় or প্রভাত.')),h('p',{class:'wgo'},h('a',{href:'#keyboard-write'},T('লেখার পাতায় যান','Go to the writing page'))));return}
  main.append(h('p',{class:'lede'},L.bn+' — '+T(L.note[0],L.note[1])));
  const lessons=[...DRILL.map((d,i)=>[T(d[0],d[1]),()=>drillText(L,i)]),[T('আসল শব্দ','Real words'),realText]];
  let li=0,target='',pos=0,hits=0,miss=0,t0=0;
  const line=h('div',{class:'drill bn'}),stat=small(''),chart=h('div',{class:'chart'});
  const build=()=>{chart.replaceChildren();KEYROWS.forEach(r=>chart.append(h('div',{},...r.map(k=>{const e=L.map[k]||['','',''];
    return h('div',{class:'ck','data-k':k},h('b',{class:'bn'},e[0]?lbl(e[0]):''),h('u',{class:'bn'},e[1]?lbl(e[1]):''),h('i',{},k.toUpperCase()))}))))};
  const lightUp=()=>{chart.querySelectorAll('.ck').forEach(c=>c.classList.remove('lit','shift'));
    const ch=target[pos];if(!ch||ch===' ')return;const kk=keyOf(L,ch);if(!kk)return;
    const el=chart.querySelector(`.ck[data-k="${kk.k==='\\\\'?'\\\\\\\\':kk.k}"]`)||[...chart.querySelectorAll('.ck')].find(c=>c.dataset.k===kk.k);
    if(el){el.classList.add('lit');if(kk.lv)el.classList.add('shift')}};
  const paint=()=>{line.replaceChildren(h('span',{class:'done'},target.slice(0,pos)),h('span',{class:'now'},target[pos]===' '?'␣':(target[pos]||'')),h('span',{},target.slice(pos+1)));lightUp()};
  const start=()=>{target=lessons[li][1]();pos=0;hits=0;miss=0;t0=0;paint();stat.textContent=T('লিখতে শুরু করুন।','Start typing.')};
  const finish=()=>{const sec=(Date.now()-t0)/1000,cpm=Math.round(60*hits/Math.max(sec,1)),acc=Math.round(100*hits/Math.max(hits+miss,1));
    const best=store.get('kbbest',{}),key=L.id+'-'+li;if(!best[key]||best[key][0]<cpm){best[key]=[cpm,acc];store.set('kbbest',best)}
    stat.textContent=T(`শেষ। মিনিটে ${bn(String(cpm))} অক্ষর, ${bn(String(acc))}% ঠিক।`,`Done. ${cpm} letters a minute, ${acc}% right.`);
    bump('typed')};
  const hit=ch=>{if(!t0)t0=Date.now();
    if(ch===target[pos]){hits++;pos++;if(pos>=target.length){paint();finish();return}paint()}
    else{miss++;line.classList.add('bad');setTimeout(()=>line.classList.remove('bad'),140)}};
  const pad=h('input',{class:'write',style:'opacity:.01;position:absolute;left:-9999px','aria-hidden':'true'});
  const tap=h('div',{class:'tapme',tabindex:'0',role:'application','aria-label':T('এখানে চাপ দিয়ে লিখুন','Click here and type')},line);
  tap.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey)return;
    if(e.key===' '){e.preventDefault();hit(' ');return}
    if(e.key==='Backspace'){e.preventDefault();if(pos){pos--;paint()}return}
    const k=CODE[e.code];if(!k)return;const t=fromLayout(L,k,level(e));if(!t)return;e.preventDefault();
    for(const c of t)hit(c)});
  const pickL=h('div',{class:'chips'},...lessons.map(([n],i)=>h('button',{class:'chip',type:'button','aria-pressed':String(i===0),onclick:()=>{li=i;[...pickL.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));start();tap.focus()}},n)));
  main.append(pickL,tap,stat,h('div',{},btn(T('আবার','Again'),()=>{start();tap.focus()}),btn(T('নতুন লাইন','New line'),()=>{start();tap.focus()},'alt')),chart,pad);
  build();start();
  const best=store.get('kbbest',{});const mine=Object.entries(best).filter(([k])=>k.startsWith(L.id+'-'));
  if(mine.length){h2(T('আপনার সেরা','Your best'));main.append(h('ul',{class:'plain'},...mine.map(([k,[c,a]])=>h('li',{},lessons[+k.split('-')[1]]?.[0]||k,' — ',h('b',{},bn(String(c))),T(' অক্ষর/মিনিট, ',' letters a minute, '),bn(String(a)),'%'))))}
  setTimeout(()=>tap.focus(),60)}
TABS.keyboard[1].splice(1,0,sub('learn',T('লেআউট শিখুন','Learn the layout'),kbLearn));
