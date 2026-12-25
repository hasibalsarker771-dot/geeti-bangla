// ---------- ছোটদের গীতি: a whole little world for children, with bigger letters and fewer choices ----------
const KSAY=(t,el)=>{try{if(navigator.vibrate&&el)navigator.vibrate(12)}catch{}return say(t,el)};
const KCOL=['#d3152f','#f4a81d','#1f5fa8','#00614a','#e2487f','#ee7623','#5b3a8c','#3f9b57','#7cc5d6','#b9562f','#1b2a33','#fff6e6'];
const kstars=()=>store.get('kstar',0),kstar=n=>{store.set('kstar',kstars()+n);reward(n);document.querySelectorAll('.kstar b').forEach(e=>e.textContent=num(kstars()));cheer()};
const cheer=()=>{const d=h('div',{class:'cheer','aria-hidden':'true'});for(let i=0;i<14;i++){const s=h('i',{style:`left:${Math.random()*100}%;background:${KCOL[i%KCOL.length]};animation-delay:${(Math.random()*.3).toFixed(2)}s`});d.append(s)}document.body.append(d);setTimeout(()=>d.remove(),1400)};
const kwords=()=>Object.keys(OBJ).filter(k=>humans(k).length);
const bigObj=(k,cls='')=>{const b=h('button',{class:'kob '+cls,'aria-label':k,onclick:e=>KSAY(k,e.currentTarget)});b.innerHTML=objSvg(k);return b};
// the guide: a drawn magpie robin who says what to do
const guide=(bn,en)=>{const d=h('div',{class:'guide'});d.innerHTML=objSvg('দোয়েল');return h('div',{class:'guideline'},d,h('p',{},T(bn,en)))};
const kidHead=(bn,en,gb,ge)=>{title(T(bn,en),'');main.append(guide(gb,ge))};

// 1. letters, one at a time, as big as a hand
function kAlpha(){kidHead('বর্ণ','Letters','একটা অক্ষরে চাপো, শোনো। তারপর ছবিটা চাপো।','Tap a letter and listen. Then tap the picture.');
  const L=[...D.vowels,...D.consonants].filter(r=>r[0].length===1);let i=store.get('kl',0)%L.length;
  const card=h('div',{class:'kcard'}),row=h('div',{class:'krow'}),tools=h('div',{class:'ktools'});main.append(card,tools,row);
  const draw=()=>{const[l,r,hint,ex,m]=L[i];store.set('kl',i);card.style.setProperty('--c',KCOL[i%KCOL.length]);
    card.replaceChildren(h('button',{class:'kletter',onclick:e=>KSAY(l,e.currentTarget)},l),h('div',{class:'kex'},bigObj(OBJ[ex]?ex:'আম'),h('b',{},ex),small(m)));
    if(!OBJ[ex]){card.querySelector('.kob').replaceWith((()=>{const b=h('button',{class:'kob',onclick:e=>KSAY(ex,e.currentTarget)});const p=pic(ex,'pic');b.append(p||span('bn',ex));return b})())}
    [...row.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));row.children[i]?.scrollIntoView({block:'nearest',inline:'center'});KSAY(l)};
  L.forEach((x,j)=>row.append(h('button',{class:'kchip',onclick:()=>{i=j;draw()}},x[0])));
  tools.append(h('button',{class:'kbtn',onclick:()=>{i=(i+L.length-1)%L.length;draw()}},T('আগের','Back')),h('button',{class:'kbtn big',onclick:()=>{i=(i+1)%L.length;draw()}},T('পরেরটা','Next')));draw()}

// 2. colouring: our own drawings, empty, waiting for a child
function kColour(){kidHead('রং করো','Colour it in','একটা রং বেছে নাও, তারপর ছবির ভেতরে চাপো।','Pick a colour, then tap inside the picture.');
  const names=kwords();let at=store.get('kc',0)%names.length,col=KCOL[0];
  const pad=h('div',{class:'pad'}),pots=h('div',{class:'pots'}),tools=h('div',{class:'ktools'});main.append(pots,pad,tools);
  KCOL.forEach(c=>{const b=h('button',{class:'pot',style:'--c:'+c,'aria-label':c,onclick:()=>{col=c;[...pots.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}});pots.append(b)});pots.firstChild.setAttribute('aria-pressed','true');
  const draw=()=>{const k=names[at];store.set('kc',at);pad.innerHTML=objSvg(k);const s=pad.firstChild;s.removeAttribute('aria-hidden');s.setAttribute('role','img');s.setAttribute('aria-label',k);
    s.querySelectorAll('*').forEach(e=>{if(!e.getAttribute)return;const f=e.getAttribute('fill');if(e.tagName==='image'){e.remove();return}if(f&&f!=='none'){e.dataset.f=f;e.setAttribute('fill','#fff')}if(e.getAttribute('stroke'))e.setAttribute('stroke','#1b2a33')});
    s.querySelectorAll('[data-f]').forEach(e=>{e.style.cursor='pointer';e.addEventListener('click',ev=>{ev.stopPropagation();e.setAttribute('fill',col);if(!pad.dataset.done&&[...s.querySelectorAll('[data-f]')].every(x=>x.getAttribute('fill')!=='#fff')){pad.dataset.done=1;kstar(5)}})});
    pad.dataset.done='';word.replaceChildren(h('b',{},k),small(OBJ[k][0]));KSAY(k)};
  const word=h('div',{class:'kword'});tools.append(word,h('button',{class:'kbtn',onclick:draw},T('আবার সাদা','Start again')),h('button',{class:'kbtn',onclick:()=>{const s=pad.firstChild;s.querySelectorAll('[data-f]').forEach(e=>e.setAttribute('fill',e.dataset.f));kstar(1)},title:'show'},T('আসল রং দেখাও','Show the real colours')),h('button',{class:'kbtn big',onclick:()=>{at=(at+1)%names.length;draw()}},T('নতুন ছবি','New picture')));draw()}

// 3. hear it, find it
function kFind(){kidHead('শুনে খুঁজে বের করো','Listen and find it','যেটার নাম শুনবে, সেটাতে চাপো।','Tap the one you hear.');
  const all=kwords(),box=h('div');main.append(box);let right=0,n=0;
  const ask=()=>{const four=shuffle(all).slice(0,4),k=four[Math.random()*4|0];n++;
    box.replaceChildren(h('div',{class:'ktools'},h('button',{class:'kbtn big',onclick:()=>KSAY(k)},T('আবার শোনো','Hear it again')),h('span',{class:'kstar'},ico('star'),h('b',{},num(kstars())))),
      h('div',{class:'kgrid'},...four.map(x=>{const b=bigObj(x);b.onclick=e=>{if(x===k){e.currentTarget.classList.add('yes');right++;kstar(2);setTimeout(ask,1100)}else{e.currentTarget.classList.add('no');KSAY(x,e.currentTarget);setTimeout(()=>e.currentTarget.classList.remove('no'),600)}};return b})));
    setTimeout(()=>KSAY(k),250)};ask()}

// 4. rhymes and stories read by people
function kRhyme(){kidHead('ছড়া ও গল্প','Rhymes and stories','চাপলেই কেউ একজন পড়ে শোনাবে।','Tap one and somebody will read it to you.');
  const l=MEDIA.filter(m=>m[0]==='sukumar'||m[0]==='poem');
  main.append(h('div',{class:'ktiles'},...l.map((m,i)=>{const b=h('button',{class:'ktile','data-f':m[3],onclick:()=>playMedia(l,i)});b.innerHTML=objSvg(['প্যাঁচা','ঘুড়ি','বই','হাতি','চাঁদ','দোয়েল','লাটিম','মুখোশ','বাঘ','প্রদীপ','আম'][i%11]);b.append(h('b',{},m[1]),small(m[2]));return b})));
  h2(T('ছোটদের বই','Books for children'));const kb=BOOKLIST.filter(b=>b[3]==='Children');
  main.append(h('div',{class:'shelf'},...kb.map(b=>cover(b,()=>location.hash='kids-rhyme'))),h('p',{class:'fine'},T('বইয়ের ভেতরে যেকোনো শব্দে চাপলে কেউ একজন সেটি বলে দেবে।','Inside a book, tap any word and somebody will say it.')))}

// 5. counting, with things you can see
function kCount(){kidHead('গুনে দেখো','Let us count','কয়টা আছে? সংখ্যাটায় চাপো।','How many are there? Tap the number.');
  const box=h('div');main.append(box);const digits=D.numbers.slice(0,11);
  const ask=()=>{const k=shuffle(kwords())[0],n=1+Math.floor(Math.random()*9),row=h('div',{class:'kcount'});
    for(let i=0;i<n;i++){const s=h('span');s.innerHTML=objSvg(k);row.append(s)}
    const opts=shuffle([...new Set([n,...shuffle([1,2,3,4,5,6,7,8,9].filter(x=>x!==n)).slice(0,2)])]);
    box.replaceChildren(h('div',{class:'ktools'},h('button',{class:'kbtn',onclick:()=>KSAY(k)},k),h('span',{class:'kstar'},ico('star'),h('b',{},num(kstars())))),row,
      h('div',{class:'kgrid wide'},...opts.map(x=>h('button',{class:'knum',onclick:e=>{if(x===n){e.currentTarget.classList.add('yes');KSAY(digits[x][1]);kstar(2);setTimeout(ask,1200)}else{e.currentTarget.classList.add('no');setTimeout(()=>e.currentTarget.classList.remove('no'),600)}}},h('b',{},digits[x][0]),small(digits[x][1])))))};ask()}

// 6. the scene, for children
function kScene(){kidHead('ছবির ভেতরে','Inside the picture','আঙুল দিয়ে টেনে পুরো ছবিটা দেখো। যা দেখবে, তাতেই চাপো।','Drag to see it all. Tap anything you see.');sceneBox(main)}

// 7. sing along: children's songs that people recorded
function kSong(){kidHead('গান','Songs','জাতীয় সংগীত আর পুরোনো দিনের গান।','The national anthem and songs from long ago.');
  const l=MEDIA.filter(m=>m[0]==='anthem'||m[0]==='piano'||m[0]==='guitar');
  main.append(h('div',{class:'ktiles'},...l.map((m,i)=>{const b=h('button',{class:'ktile','data-f':m[3],onclick:()=>playMedia(l,i)});b.innerHTML=objSvg(['একতারা','তবলা','ঢোল','গিটার','রেডিও','শাপলা'][i%6]);b.append(h('b',{},m[1]),small(m[2]));return b})))}

function kParents(){kidHead('বাবা-মায়ের জন্য','For parents','এই পাতাটা বড়দের জন্য।','This page is for grown-ups.');
  const L=[['বিজ্ঞাপন নেই, লগইন নেই','No ads, no sign-in','শিশুকে ফোন দিলে কোনো বিজ্ঞাপন, কোনো বাইরের লিংক বা কোনো চ্যাট সামনে আসবে না। নাম-ঠিকানাও চাওয়া হয় না।','Hand a child the phone and no advertisement, outside link or chat appears. Nothing asks for a name or an address.'],
  ['শব্দগুলো মানুষের কণ্ঠে','Real voices','প্রতিটি শব্দ সত্যিকারের মানুষের গলায় রেকর্ড করা, যন্ত্রের নয়। শিশু শুরু থেকেই আসল উচ্চারণ শোনে।','Every word is a recording of a real person, not a machine, so a child hears true pronunciation from the first day.'],
  ['ইন্টারনেট ছাড়াও চলে','Works without internet','একবার খুললে অ্যাপটি ফোনে থেকে যায়; গাড়িতে বা গ্রামে নেট না থাকলেও অক্ষর, রং আর খেলা চলে।','Once opened it stays on the phone: letters, colouring and games keep working in the car or in a village with no signal.'],
  ['পড়তে না জানলেও চলে','No reading needed','সব কিছুতে চাপলেই কথা বলে, তাই তিন-চার বছরের শিশুও একা ঘুরতে পারে।','Everything speaks when tapped, so a child of three or four can wander through it alone.'],
  ['দিনে পনেরো মিনিট','Fifteen minutes a day','একটি অক্ষর, একটি রঙের ছবি, একটি ছড়া — এটুকুই যথেষ্ট। তারা জমে, কিন্তু কোনো তাড়া নেই।','One letter, one picture to colour, one rhyme. Stars add up, but nothing hurries the child.'],
  ['যা পড়ে, সব পুরোনো বই','Only classics','ছড়া-গল্প সুকুমার রায়, উপেন্দ্রকিশোর, বিদ্যাসাগর, অবনীন্দ্রনাথের — কপিরাইটমুক্ত, যাচাই করা লেখা।','The rhymes and tales come from Sukumar Ray, Upendrakishore, Vidyasagar and Abanindranath: out of copyright, and checked.']];
  main.append(h('div',{class:'cards2'},...L.map(([b,e,db,de])=>h('div',{class:'card'},h('b',{},T(b,e)),h('p',{},T(db,de))))));
  h2(T('ফোনে বসিয়ে নিন','Put it on the phone'));main.append(h('p',{},T('ব্রাউজারের মেনু থেকে “হোম স্ক্রিনে যোগ করুন” চাপলেই অ্যাপের মতো খুলবে। অ্যান্ড্রয়েডের জন্য আলাদা অ্যাপও আছে — উপরে “Android অ্যাপ নামান”।','In the browser menu, choose “Add to Home Screen” and it opens like an app. There is a separate Android app too: “Get the Android app” above.')));
  h2(T('একসঙ্গে বসে','Sitting together'));main.append(h('p',{},T('সবচেয়ে ভালো কাজ করে যখন বড় কেউ পাশে বসে শিশুর সঙ্গে শব্দটা বলেন। শিশু শোনে, তারপর নিজে বলে — গীতি কেবল শোনায়, বলাটা আপনাদের।','It works best when somebody sits beside the child and says the word with them. গীতি can only play the sound; the saying out loud is yours.')))}
function kHome(){main.replaceChildren();document.body.dataset.page='kids';
  main.append(h('section',{class:'khero'},h('div',{class:'kart'},...['দোয়েল','ঘুড়ি','হাতি','শাপলা'].map(k=>bigObj(k))),h('div',{},h('h1',{},T('ছোটদের গীতি','গীতি for children')),h('p',{},T('অক্ষর, ছবি, ছড়া আর খেলা। পড়তে না জানলেও চলবে — সব কিছু কথা বলে।','Letters, pictures, rhymes and games. You do not need to read yet: everything speaks.')),h('span',{class:'kstar'},ico('star'),h('b',{},num(kstars())),T('তারা','stars')))));
  const go=(id,bn,en,ob,c)=>{const a=h('a',{class:'kway',href:'#kids-'+id,style:'--c:'+c});a.innerHTML=objSvg(ob);a.append(h('b',{},T(bn,en)));return a};
  main.append(h('div',{class:'kways'},go('alpha','বর্ণ','Letters','বই','#d3152f'),go('find','শুনে খুঁজি','Listen and find','দোয়েল','#1f5fa8'),go('colour','রং করো','Colour','পাখা','#e2487f'),go('count','গুনে দেখো','Count','আম','#00614a'),go('scene','ছবির দেশ','Picture world','নৌকা','#ee7623'),go('rhyme','ছড়া ও গল্প','Rhymes','প্যাঁচা','#5b3a8c'),go('song','গান','Songs','একতারা','#b9562f'),go('tour','কীভাবে চলে','How it works','প্রদীপ','#1b2a33'),go('parents','বাবা-মায়ের জন্য','For parents','চিঠি','#7a3419')));
  main.append(h('p',{class:'fine'},T('বড়দের জন্য পুরো গীতি রয়ে গেছে — উপরের “বড়দের গীতি” চাপুন।','The whole of গীতি is still there for grown-ups: tap “Grown-ups” above.')))}
TABS.kids=[T('ছোটদের','Children'),[sub('home',T('শুরু','Start'),kHome),sub('alpha',T('বর্ণ','Letters'),kAlpha),sub('find',T('শুনে খুঁজি','Listen and find'),kFind),sub('colour',T('রং করো','Colour'),kColour),sub('count',T('গুনে দেখো','Count'),kCount),sub('scene',T('ছবির দেশ','Picture world'),kScene),sub('rhyme',T('ছড়া ও গল্প','Rhymes and stories'),kRhyme),sub('song',T('গান','Songs'),kSong),sub('tour',T('কীভাবে চলে','How it works'),()=>tourPage(1)),sub('parents',T('বাবা-মায়ের জন্য','For parents'),kParents)]];
