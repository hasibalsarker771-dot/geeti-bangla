// ---------- the gift register: who has given something to গীতি, and what came of it ----------
const GREPO=window.GEETI_REPO||'geeti-bangla/geeti-bangla.github.io';
const GH=(p,q={})=>fetch(`https://api.github.com/repos/${GREPO}/${p}?`+new URLSearchParams(q),
  {headers:{accept:'application/vnd.github+json'},signal:AbortSignal.timeout(12000)}).then(r=>r.ok?r.json():Promise.reject(r.status));
const GKIND={voice:['কণ্ঠ','A voice'],word:['শব্দ','A word'],dialect:['আঞ্চলিক কথা','Regional speech'],
  fix:['ভুল ধরা','A correction'],story:['গল্প বা গান','A story or song'],song:['গান','A song']};
const initials=s=>(s||'?').trim().replace(/^@/,'').slice(0,2);
const stamp=(ok)=>h('span',{class:'stamp '+(ok?'took':'read')},ok?T('নেওয়া হয়েছে','Taken in'):T('দেখা হচ্ছে','Being read'));
const mark=(login)=>{const c=h('span',{class:'initial'},initials(login));c.style.setProperty('--h',String([...String(login)].reduce((a,x)=>a+x.charCodeAt(0),0)%360));return c};
// what someone attached to their gift, so it can be heard or seen here and not only on GitHub
const SND=/https:\/\/[^\s)"']+\.(?:mp3|m4a|ogg|wav|webm|opus)/ig,IMG=/https:\/\/[^\s)"']+\.(?:png|jpe?g|webp|gif)/ig,ATT=/https:\/\/github\.com\/user-attachments\/assets\/[\w-]+/ig;
function attached(body){
  const t=String(body||''),out=[];
  for(const u of new Set(t.match(SND)||[]))out.push(h('audio',{controls:'',preload:'none',src:u}));
  for(const u of new Set(t.match(IMG)||[]))out.push(h('img',{src:u,alt:'',loading:'lazy',class:'gimg'}));
  if(!out.length)for(const u of new Set(t.match(ATT)||[]))out.push(h('a',{href:u,target:'_blank',rel:'noopener'},T('যা পাঠিয়েছেন, খুলুন','Open what they sent')));
  return out;
}
function giftRow(it){
  const kinds=(it.labels||[]).map(l=>l.name).filter(n=>GKIND[n]);
  const took=(it.labels||[]).some(l=>l.name==='accepted')||it.state==='closed';
  const when=new Date(it.created_at).toLocaleDateString(T('bn-BD','en-GB'),{day:'numeric',month:'short',year:'numeric'});
  const said=String(it.body||'').replace(/https?:\/\/\S+/g,'').replace(/[*_`#>]/g,'').split('\n').map(x=>x.trim()).filter(x=>x&&!/^(কণ্ঠ|শব্দ|গান|গল্প|ভুল|আঞ্চলিক|A voice|A word|A song|A story|A correction|Regional)/.test(x)).slice(0,2).join(' · ').slice(0,180);
  const med=attached(it.body);
  const row=h('div',{class:'gift'},
    mark(it.user?.login),
    h('span',{class:'gt'},h('b',{},it.title.replace(/^\[গীতি\]\s*/,'')),
      said?h('span',{class:'gsaid'},said):'',
      h('small',{},'@'+(it.user?.login||'')+(kinds.length?' · '+T(GKIND[kinds[0]][0],GKIND[kinds[0]][1]):'')),
      ...(med.length?[h('span',{class:'gmed'},...med)]:[])),
    h('span',{class:'gw'},when),stamp(took),
    h('a',{class:'glink',href:it.html_url,target:'_blank',rel:'noopener'},T('খুলুন','Open')));
  return row;
}
// a gift sent from inside গীতি; its recording is fetched only when someone wants to hear it
function dropRow(it){
  const k=GKIND[it.kind]||['একটি ভাবনা','An idea'],who=it.name||T('নাম জানাননি','Name not given');
  const hear=h('span',{class:'gmed'});
  if(it.audio){const b=btn(T('শুনুন','Listen'),async()=>{b.disabled=true;b.textContent=T('আনা হচ্ছে…','Fetching…');
    try{const d=await dropGet({a:'audio',id:it.id}),a=h('audio',{controls:'',src:URL.createObjectURL(new Blob([Uint8Array.from(atob(d.audio),c=>c.charCodeAt(0))],{type:d.type}))});hear.replaceChildren(a);a.play().catch(()=>{})}
    catch{b.disabled=false;b.textContent=T('আনা গেল না, আবার চাপুন','Could not fetch it, press again')}},'alt');hear.append(b)}
  return h('div',{class:'gift'},mark(who),
    h('span',{class:'gt'},h('b',{},(it.audio&&it.line)||it.text.slice(0,80)),
      it.text&&it.audio?h('span',{class:'gsaid'},it.text.slice(0,180)):'',
      h('small',{},[who,it.place,T(k[0],k[1])].filter(Boolean).join(' · ')),hear),
    h('span',{class:'gw'},new Date(it.at).toLocaleDateString(T('bn-BD','en-GB'),{day:'numeric',month:'short',year:'numeric'})),stamp(true));
}
async function serverGifts(){
  // when গীতি runs on its own server, the register comes from there, not from GitHub
  title(T('যাঁরা দিয়েছেন','The people who gave'),T('গীতি কারও একার নয়। যে যা দিয়েছেন, তার হিসাব।','গীতি belongs to no one person. Here is the account of what people have given.'));
  const box=h('div',{},h('p',{},T('আনা হচ্ছে…','Fetching…')));main.append(box);
  try{
    const {top}=await api('leaders');
    const out=document.createDocumentFragment();
    if(top&&top.length){out.append(h('h2',{},T('নামের তালিকা','The roll')));
      out.append(h('div',{class:'cwall'},...top.map(p=>h('span',{class:'cperson'},mark(p.name||p.n||'?'),h('b',{},p.name||p.n||''),h('small',{},bn(String(p.points||p.p||0))+T(' পয়েন্ট',' points'))))))}
    else out.append(h('p',{},T('এখনো কেউ কিছু দেননি — প্রথমজন আপনিই হোন।','Nobody has given anything yet — be the first.')));
    box.replaceChildren(out)}
  catch{box.replaceChildren(h('p',{},T('তালিকাটা এখন আনা গেল না।','Could not fetch the roll just now.')))}
  main.append(h('div',{class:'wgo'},h('a',{href:'#me-share'},T('আপনিও কিছু দিন','Give something too')),
    h('a',{href:'#library-community'},T('সবার সংগ্রহ দেখুন','See what people shared'))));
}
async function creditPage(){
  try{await Promise.race([window.READY,new Promise(r=>setTimeout(r,1500))])}catch{}
  if(server)return serverGifts();
  title(T('যাঁরা দিয়েছেন','The people who gave'),T('গীতি কারও একার নয়। যে যা দিয়েছেন — একটি কণ্ঠ, একটি শব্দ, একটি ভুল ধরা — সবই এখানে খোলা খাতায় লেখা থাকে।','গীতি belongs to no one person. Every gift — a voice, a word, a correction — is written in this open ledger.'));
  const C=window.CREDIT||{people:[],total:0,accepted:0};
  // two sources, one count: the open GitHub ledger, and what was given inside গীতি
  let gh={p:C.people,n:[C.people.length,C.total,C.accepted]},own={p:[],n:[0,0,0]};
  const nums=[0,1,2].map(()=>h('b',{}));
  main.append(h('div',{class:'tally'},
    ...[T('জন','people'),T('দান','gifts'),T('সাইটে নেওয়া হয়েছে','taken into the site')]
      .map((l,i)=>h('div',{},nums[i],h('span',{},l)))));
  const rollH=h('h2',{class:C.people.length?'':'gone'},T('নামের তালিকা','The roll'));
  const roll=h('p',{class:'roll'});
  const setRoll=p=>{rollH.className=p.length?'':'gone';
    roll.replaceChildren(...p.flatMap((x,i)=>[
      x[0]?h('a',{href:'https://github.com/'+x[0],target:'_blank',rel:'noopener'},x[1]||('@'+x[0])):x[1],
      x[2]>1?h('sup',{},bn(String(x[2]))):'',i<p.length-1?', ':'।']))};
  const paint=()=>{nums.forEach((b,i)=>b.textContent=bn(String(gh.n[i]+own.n[i])));setRoll([...gh.p,...own.p])};paint();
  main.append(rollH,roll);
  const retally=l=>{const by={};let took=0;
    for(const it of l){const u=(it.user||{}).login;if(!u)continue;by[u]=(by[u]||0)+1;
      if((it.labels||[]).some(x=>x.name==='accepted')||it.state==='closed')took++}
    const p=Object.keys(by).sort((a,b)=>by[b]-by[a]).map(u=>[u,'@'+u,by[u]]);
    gh={p,n:[p.length,l.length,took]};paint()};
  main.append(h('h2',{},T('সবশেষ যা এসেছে','What has come in')));
  const list=h('div',{class:'gifts'},h('p',{},T('খাতা খুলছে…','Opening the ledger…')));main.append(list);
  const mine=h('div',{class:'gifts',hidden:''});
  if(DROP){list.before(mine);dropGet({a:'list'}).then(d=>{if(!d.items.length)return;
    const by={};d.items.forEach(x=>x.name&&(by[x.name]=(by[x.name]||0)+1));const p=Object.keys(by).sort((a,b)=>by[b]-by[a]).map(n=>['',n,by[n]]);
    own={p,n:[p.length,d.total,d.total]};mine.replaceChildren(...d.items.map(dropRow));mine.hidden=false;list.querySelector('.none')?.remove();paint()}).catch(()=>{})}
  GH('issues',{labels:'contribution',state:'all',per_page:'30',sort:'created',direction:'desc'})
    .then(a=>{const l=a.filter(x=>!x.pull_request);
      list.replaceChildren(...(l.length?l.map(giftRow):!mine.hidden?[]:[h('p',{class:'none'},T('এখনো কিছু আসেনি। প্রথমটা আপনারই হোক।','Nothing yet. Let the first one be yours.'))]));
      if(l.length)retally(l)})
    .catch(()=>{const r=(window.CREDIT||{}).rows||[];list.replaceChildren(...(r.length?r.map(giftRow):[h('p',{},T('খাতাটা এখন আনা গেল না। একটু পরে দেখুন।','Could not fetch the ledger just now. Try again shortly.'))]));
      if(r.length&&!C.people.length)retally(r)});
  main.append(h('div',{class:'wgo'},
    h('a',{href:'#me-share'},T('আপনিও কিছু দিন','Give something too')),
    ...(DROP?[h('a',{href:'https://drive.google.com/drive/folders/1xWbQNN6oG372VEgAQ2e42LaElVkZsGNB',target:'_blank',rel:'noopener'},T('সব কণ্ঠ গুগল ড্রাইভে','All the voices on Google Drive'))]:[]),
    h('a',{href:`https://github.com/${GREPO}/issues?q=label%3Acontribution`,target:'_blank',rel:'noopener'},T('পুরো খাতা GitHub-এ','The whole ledger on GitHub'))));
  main.append(h('p',{class:'fine'},DROP?T('গীতির ভেতর থেকে যা আসে, আগে গোপনে জমা থাকে; যাচাইয়ের পর এখানে দেখা যায়। আগের কিছু দান এসেছে GitHub থেকে।','What is sent from inside গীতি is kept private first and appears here once it has been checked. Some earlier gifts came through GitHub.'):T('দান জমা পড়ে একটি খোলা ইস্যুতে, আপনার নিজের GitHub অ্যাকাউন্ট থেকে — তাই কে কী দিয়েছেন সবাই দেখতে পান, আর কৃতিত্বও থাকে আপনারই নামে।','A gift lands as an open issue from your own GitHub account, so everyone can see who gave what, and the credit stays yours.')));
}
TABS.library[1].push(sub('gave',T('যাঁরা দিয়েছেন','Who gave'),creditPage));
