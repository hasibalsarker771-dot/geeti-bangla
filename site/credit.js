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
  const nums=[C.people.length,C.total,C.accepted].map(n=>h('b',{},bn(String(n))));
  main.append(h('div',{class:'tally'},
    ...[T('জন','people'),T('দান','gifts'),T('সাইটে নেওয়া হয়েছে','taken into the site')]
      .map((l,i)=>h('div',{},nums[i],h('span',{},l)))));
  const rollH=h('h2',{class:C.people.length?'':'gone'},T('নামের তালিকা','The roll'));
  const roll=h('p',{class:'roll'});
  const setRoll=p=>{rollH.className=p.length?'':'gone';
    roll.replaceChildren(...p.flatMap((x,i)=>[
      h('a',{href:'https://github.com/'+x[0],target:'_blank',rel:'noopener'},x[1]||('@'+x[0])),
      x[2]>1?h('sup',{},bn(String(x[2]))):'',i<p.length-1?', ':'।']))};
  setRoll(C.people);
  main.append(rollH,roll);
  const retally=l=>{const by={};let took=0;
    for(const it of l){const u=(it.user||{}).login;if(!u)continue;by[u]=(by[u]||0)+1;
      if((it.labels||[]).some(x=>x.name==='accepted')||it.state==='closed')took++}
    const p=Object.keys(by).sort((a,b)=>by[b]-by[a]).map(u=>[u,'@'+u,by[u]]);
    [p.length,l.length,took].forEach((n,i)=>nums[i].textContent=bn(String(n)));
    setRoll(p)};
  main.append(h('h2',{},T('সবশেষ যা এসেছে','What has come in')));
  const list=h('div',{class:'gifts'},h('p',{},T('খাতা খুলছে…','Opening the ledger…')));main.append(list);
  GH('issues',{labels:'contribution',state:'all',per_page:'30',sort:'created',direction:'desc'})
    .then(a=>{const l=a.filter(x=>!x.pull_request);
      list.replaceChildren(...(l.length?l.map(giftRow):[h('p',{},T('এখনো কিছু আসেনি। প্রথমটা আপনারই হোক।','Nothing yet. Let the first one be yours.'))]));
      if(l.length)retally(l)})
    .catch(()=>{const r=(window.CREDIT||{}).rows||[];list.replaceChildren(...(r.length?r.map(giftRow):[h('p',{},T('খাতাটা এখন আনা গেল না। একটু পরে দেখুন।','Could not fetch the ledger just now. Try again shortly.'))]));
      if(r.length&&!C.people.length)retally(r)});
  main.append(h('div',{class:'wgo'},
    h('a',{href:'#me-share'},T('আপনিও কিছু দিন','Give something too')),
    h('a',{href:`https://github.com/${GREPO}/issues?q=label%3Acontribution`,target:'_blank',rel:'noopener'},T('পুরো খাতা GitHub-এ','The whole ledger on GitHub'))));
  main.append(h('p',{class:'fine'},T('দান জমা পড়ে একটি খোলা ইস্যুতে, আপনার নিজের GitHub অ্যাকাউন্ট থেকে — তাই কে কী দিয়েছেন সবাই দেখতে পান, আর কৃতিত্বও থাকে আপনারই নামে।','A gift lands as an open issue from your own GitHub account, so everyone can see who gave what, and the credit stays yours.')));
}
TABS.library[1].push(sub('gave',T('যাঁরা দিয়েছেন','Who gave'),creditPage));
