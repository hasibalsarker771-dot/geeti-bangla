// ---------- say any word: native recordings from Wikimedia Commons ----------
const CX=()=>encodeURIComponent;
async function findHumans(w){w=nfc(w.trim());const names=Object.entries(SPK),titles=names.flatMap(([k,n])=>[`File:LL-Q9610 (ben)-${n}-${w}.wav`]).concat([`File:LL-Q9610 (ben)-Bodhisattwa-${w}.wav`,`File:LL-Q9610 (ben)-Nettime Sujata-${w}.wav`]);
  const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',titles:titles.join('|'),prop:'videoinfo',viprop:'url|derivatives|extmetadata',viextmetadatafilter:'LicenseShortName'}),{signal:AbortSignal.timeout(9000)});
  return(await r.json()).query.pages.filter(p=>p.videoinfo).map(p=>{const i=p.videoinfo[0],mp3=(i.derivatives||[]).find(d=>/\.mp3/.test(d.src)),who=p.title.replace('File:LL-Q9610 (ben)-','').slice(0,-(w.length+5));return{who,url:mp3?mp3.src:i.url,page:'https://commons.wikimedia.org/wiki/'+encodeURIComponent(p.title.replace(/ /g,'_')),lic:i.extmetadata?.LicenseShortName?.value||''}})}
const whoName=n=>{const k=Object.keys(SPK).find(k=>SPK[k]===n);return k?T(...WHO[k]):n};
function speakPage(){title(T('যে কোনো শব্দের উচ্চারণ','Hear any word'),T('৬৮ হাজার রেকর্ডিং, মাতৃভাষীর কণ্ঠে। একটি শব্দ লিখুন, বাংলায় বা ইংরেজি হরফে।','68,000 recordings by native speakers. Type a word, in Bangla or in English letters.'));
  const q=h('input',{type:'search','aria-label':T('শব্দ','Word'),placeholder:'বিশ্ববিদ্যালয়, bondhu…',autocomplete:'off',autocapitalize:'off'}),strip=h('div',{class:'chips'}),out=h('div');main.append(q,strip,out);
  const show=async w=>{if(!w)return;out.replaceChildren(h('p',{class:'word'},w),h('p',{},GKB.roman(nfc(w)).replace(/\./g,'o').replace(/~/g,'̃')),small(T('খোঁজা হচ্ছে…','Looking…')));let l=[];
    try{l=await findHumans(w)}catch{l=humans(w).map(x=>({who:SPK[x[0]],url:humanUrl(w,x),page:'',lic:''}))}
    if(!out.isConnected||out.firstChild?.textContent!==w)return;out.lastChild.remove();bump('looked');
    out.append(...l.map(x=>h('div',{class:'row'},h('button',{class:'btn alt',onclick:e=>playOne(x.url,e.currentTarget)},T('শুনুন','Play')),h('b',{},whoName(x.who)),x.page?h('a',{href:x.page,target:'_blank',rel:'noopener'},x.lic||'Commons'):'')));
    if(!l.length)out.append(h('p',{},T('এই শব্দের রেকর্ডিং এখনো নেই।','No recording of this word yet.')));
    if(w in AUDIO||bnVoices().length)out.append(h('div',{class:'row'},h('button',{class:'btn alt',onclick:e=>w in AUDIO?clip('f1',w).then(u=>playOne(u,e.target)):say(w,e.currentTarget)},T('শুনুন','Play')),h('b',{},T('কম্পিউটার কণ্ঠ','Computer voice'))));
    if(canRec){let rec;const a=h('audio',{controls:'',hidden:''}),b=btn(T('এবার নিজে বলুন','Now you say it'),async()=>{if(rec?.state==='recording')return rec.stop();try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),c=[];rec=new MediaRecorder(s);rec.ondataavailable=e=>c.push(e.data);rec.onstop=()=>{s.getTracks().forEach(t=>t.stop());a.src=URL.createObjectURL(new Blob(c,{type:rec.mimeType}));a.hidden=false;b.textContent=T('আবার বলুন','Say it again')};rec.start();b.textContent=T('থামুন','Stop')}catch{b.replaceWith(small(T('মাইক্রোফোন পাওয়া যায়নি।','Microphone not available.')))}});out.append(h('div',{class:'row'},b,a))}
    if(l[0])playOne(l[0].url)};
  let tm;q.oninput=async()=>{const v=q.value.trim();clearTimeout(tm);if(/[a-z]/i.test(v)){await needKB();strip.replaceChildren(...GKB.suggest(v,'',6).map(w=>h('button',{class:'chip bn',onclick:()=>{q.value=w;strip.replaceChildren();show(w)}},w)))}else{strip.replaceChildren();if(v.length>1)tm=setTimeout(()=>show(v),500)}};
  q.onkeydown=e=>{if(e.key==='Enter'){const c=strip.firstChild;c?c.click():show(q.value.trim())}};
  h2(T('শুরু করুন এগুলো দিয়ে','Try these'));main.append(h('div',{class:'chips'},...['স্বাধীনতা','বিদ্যুৎ','কৃষ্ণচূড়া','আকাঙ্ক্ষা','জ্যোৎস্না','উচ্ছ্বাস','ব্রহ্মপুত্র','সন্ধ্যা'].map(w=>h('button',{class:'chip bn',onclick:()=>{q.value=w;strip.replaceChildren();show(w);scrollTo(0,0)}},w))))}
const RULES=[
['অ কখনো “ô”, কখনো “o”','The plain vowel is sometimes “ô”, sometimes “o”','পরে ই বা উ থাকলে অ হয়ে যায় ও-এর মতো।','Before a syllable with i or u, ô closes to o.',['ঘর','কলা','ঘড়ি','গরু','নদী','কঠিন']],
['শব্দের শেষে অ প্রায়ই চুপ','The last plain vowel is usually silent','কিন্তু যুক্তবর্ণের পরে শোনা যায়।','But you hear it after joined letters.',['হাত','কান','রক্ত','শব্দ','গল্প','কষ্ট']],
['এ কখনো “æ”','এ sometimes sounds like the a in “cat”','একই অক্ষর, দুটি ধ্বনি।','One letter, two sounds.',['এক','দেখা','কেন','ছেলে','মেঘ','মেয়ে']],
['বাতাসের ধাক্কা','A puff of air','মুখের সামনে হাত ধরে পার্থক্যটা টের পান।','Hold a hand to your mouth and feel the difference.',['কাল','খাল','তালা','থালা','চুরি','ছুরি','বার','ভার']],
['জিভের জায়গা: ত আর ট','Where the tongue goes: ত and ট','ত দাঁতে, ট তালুতে।','ত touches the teeth, ট the roof of the mouth.',['তিন','টাকা','দিন','ডিম','থালা','ঠোঁট']],
['র, ড় আর ঢ়','র, ড় and ঢ়','ড়-তে জিভ উল্টে এসে এক বার ঠোকা দেয়।','For ড় the tongue curls back and flaps once.',['পরা','পড়া','বারি','বাড়ি','আষাঢ়']],
['তিন শ, এক ধ্বনি','Three letters, one “sh”','শ, ষ, স সাধারণত একই রকম শোনায়।','শ, ষ and স usually sound the same.',['শাপলা','ষাঁড়','সাপ','সকাল']],
['নাকের সুর','Nasal vowels','চন্দ্রবিন্দু থাকলে বাতাস নাক দিয়েও যায়।','With ঁ some air goes through the nose.',['কাদা','কাঁদা','বাধা','বাঁধা','চাঁদ','হাঁস']],
['য-ফলা আর ব-ফলা দ্বিগুণ করে','Hidden doubling','মাঝখানে থাকলে আগের বর্ণ দুবার শোনা যায়।','Inside a word, they double the letter before them.',['সত্য','বাক্য','ধন্যবাদ','শূন্য','স্বাধীন','স্বপ্ন']],
['ক্ষ আর জ্ঞ','ক্ষ and জ্ঞ','লেখা এক, শোনা আরেক।','Written one way, said another.',['শিক্ষা','অক্ষর','ক্ষুধা','জ্ঞান']]];
function rulesPage(){title(T('উচ্চারণের নিয়ম','Rules of pronunciation'),T('দশটি নিয়মে বাংলার ধ্বনি। প্রতিটি শব্দ চাপুন, শুনুন, তারপর বলুন।','The sound of Bangla in ten rules. Tap each word, listen, then say it.'));speed();
  main.append(...RULES.flatMap(([a,b,c,d,w],i)=>[h('h2',{},`${i+1}. ${T(a,b)}`),h('p',{},T(c,d)),h('div',{class:'chips'},...w.map(x=>h('button',{class:'chip bn',onclick:e=>say(x,e.currentTarget)},x)),h('button',{class:'chip',onclick:()=>playAll(w)},T('সব শুনুন','Play all')))]))}
TABS.learn[1].splice(2,0,sub('speak',T('যে কোনো শব্দ শুনুন','Hear any word'),speakPage),sub('rules',T('উচ্চারণের নিয়ম','Pronunciation rules'),rulesPage,[...new Set(RULES.flatMap(r=>r[4]))]));
