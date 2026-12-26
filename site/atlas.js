// ---------- the atlas: the same land under six different centuries ----------
let MAPD=null;
const needMap=()=>MAPD?Promise.resolve(MAPD):fetch('map.json').then(r=>r.json()).then(d=>MAPD=d);
const BDIV=['BD:Rangpur','BD:Rajshahi','BD:Khulna','BD:Dhaka','BD:Barisal','BD:Sylhet','BD:Chittagong'];
const DIVBN={'BD:Rangpur':['রংপুর','Rangpur'],'BD:Rajshahi':['রাজশাহী','Rajshahi'],'BD:Khulna':['খুলনা','Khulna'],
 'BD:Dhaka':['ঢাকা','Dhaka'],'BD:Barisal':['বরিশাল','Barisal'],'BD:Sylhet':['সিলেট','Sylhet'],'BD:Chittagong':['চট্টগ্রাম','Chittagong'],
 'IN:West Bengal':['পশ্চিমবঙ্গ','West Bengal'],'IN:Tripura':['ত্রিপুরা','Tripura'],'IN:Assam':['অসম','Assam'],
 'IN:Meghalaya':['মেঘালয়','Meghalaya'],'IN:Bihar':['বিহার','Bihar'],'IN:Jharkhand':['ঝাড়খণ্ড','Jharkhand'],
 'IN:Odisha':['ওড়িশা','Odisha'],'IN:Mizoram':['মিজোরাম','Mizoram'],'IN:Manipur':['মণিপুর','Manipur'],
 'IN:Sikkim':['সিকিম','Sikkim'],Myanmar:['মিয়ানমার','Myanmar'],Nepal:['নেপাল','Nepal'],Bhutan:['ভুটান','Bhutan']};
const RIVBN={Ganges:['গঙ্গা–পদ্মা','Ganges–Padma'],Brahmaputra:['ব্রহ্মপুত্র–যমুনা','Brahmaputra–Jamuna'],
 Tista:['তিস্তা','Tista'],Kaladan:['কর্ণফুলী–কলাদান','Karnaphuli–Kaladan'],Balak:['বরাক–মেঘনা','Barak–Meghna'],
 'Mahäna Nadï':['মহানন্দা','Mahananda']};
// each plate: id, name, what it shades, a line to read
const PLATE=[
 ['now','আজ','Today','আট বিভাগ, পশ্চিমবঙ্গ, আর যে নদীগুলো সব ঠিক করে দেয়।','The divisions, West Bengal, and the rivers that decide everything.'],
 ['jana','প্রাচীন জনপদ','The old janapadas','বরেন্দ্র, বঙ্গ, সমতট, হরিকেল, রাঢ়, সীমানা আনুমানিক, আজকের বিভাগ দিয়ে দেখানো।','Varendra, Banga, Samatata, Harikela, Rarh, the bounds are approximate, shown by today\u2019s divisions.'],
 ['p1905','১৯০৫ বঙ্গভঙ্গ','The 1905 partition','পূর্ববঙ্গ ও আসাম আলাদা প্রদেশ হলো; ছয় বছর পরে আবার জোড়া লাগল।','East Bengal and Assam became a province of their own; six years later it was undone.'],
 ['p1947','১৯৪৭ দেশভাগ','The 1947 partition','র‍্যাডক্লিফের টানা দাগ, আজও এটাই সীমানা।','Radcliffe\u2019s line, still the border today.'],
 ['w1971','একাত্তর','1971','এগারোটি সেক্টর, আর যেদিন যে শহর মুক্ত হলো।','The eleven sectors, and the day each city was freed.'],
 ['riv','নদী','The rivers','তিনটি নদী মিলে পৃথিবীর বৃহত্তম বদ্বীপ।','Three rivers make the largest delta on earth.']];
const JANA={'BD:Rajshahi':['বরেন্দ্র / পুণ্ড্র','#c9a227'],'BD:Rangpur':['বরেন্দ্র / পুণ্ড্র','#c9a227'],
 'BD:Dhaka':['বঙ্গ','#2f7d5c'],'BD:Barisal':['বঙ্গ','#2f7d5c'],'BD:Khulna':['বঙ্গ','#2f7d5c'],
 'BD:Chittagong':['সমতট / হরিকেল','#b9562f'],'BD:Sylhet':['হরিকেল','#8a5a3b'],
 'IN:West Bengal':['রাঢ় / গৌড়','#5b3a8c'],'IN:Tripura':['সমতট','#b9562f']};
const S1905={east:[...BDIV,'IN:Assam','IN:Meghalaya','IN:Tripura','IN:Mizoram','IN:Manipur'],west:['IN:West Bengal','IN:Bihar','IN:Jharkhand','IN:Odisha']};
const SEC71=[[1,'চট্টগ্রাম ও পার্বত্য',92.0,22.4],[2,'নোয়াখালী, কুমিল্লা',91.1,23.1],[3,'হবিগঞ্জ, ব্রাহ্মণবাড়িয়া',91.4,24.2],
 [4,'সিলেটের পূর্ব',92.2,24.8],[5,'সিলেটের উত্তর',91.4,25.2],[6,'রংপুর, দিনাজপুর',89.0,25.9],[7,'রাজশাহী, পাবনা',88.8,24.6],
 [8,'কুষ্টিয়া, যশোর',89.0,23.4],[9,'বরিশাল, পটুয়াখালী',90.1,22.5],[10,'নৌ-কমান্ডো',90.6,21.9],[11,'ময়মনসিংহ, টাঙ্গাইল',90.2,24.9]];
const FREED=[['রাজশাহী',88.6,24.37,'১৮ ডিসেম্বর'],['ঢাকা',90.41,23.81,'১৬ ডিসেম্বর'],['যশোর',89.21,23.17,'৬ ডিসেম্বর'],
 ['সিলেট',91.87,24.9,'১৫ ডিসেম্বর'],['কুষ্টিয়া',89.12,23.9,'১১ ডিসেম্বর'],['চট্টগ্রাম',91.83,22.33,'১৭ ডিসেম্বর']];
function atlasPage(){
  title(T('মানচিত্রে ইতিহাস','History on the map'),T('একই মাটি, ছয় রকম সময়। পাতা বদলে দেখুন।','The same land under six different times. Turn the plate.'));
  let k=store.get('plate','now');
  const row=h('div',{class:'plates'}),fig=h('figure',{class:'atlas'}),cap=h('figcaption',{}),info=h('div',{class:'mapinfo','aria-live':'polite'});
  main.append(row,fig,cap,info);
  PLATE.forEach(([id,bnm,en])=>row.append(h('button',{class:'plate',onclick:()=>{k=id;store.set('plate',id);draw()}},T(bnm,en))));
  const draw=()=>{[...row.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(PLATE[i][0]===k)));
    const p=PLATE.find(x=>x[0]===k);cap.textContent=T(p[3],p[4]);
    fig.replaceChildren(h('p',{},T('মানচিত্র আঁকা হচ্ছে…','Drawing the map…')));
    needMap().then(d=>{if(store.get('plate','now')!==k&&false)return;fig.replaceChildren(plateSvg(d,k,info))}).catch(()=>fig.replaceChildren(h('p',{},T('মানচিত্রটা আনা গেল না।','Could not fetch the map.'))));
  };draw();
  main.append(h('p',{class:'fine'},T('ভূমি ও নদীর রেখা ন্যাচারাল আর্থ থেকে নেওয়া (উন্মুক্ত)। জনপদ ও সেক্টরের সীমা আনুমানিক, আজকের বিভাগ দিয়ে আঁকা।','Land and river lines from Natural Earth (public domain). Janapada and sector bounds are approximate, drawn with today\u2019s divisions.')));
}
function plateSvg(d,k,info){
  const W=1000,H=760,B=[87.6,20.6,93.2,27.2];
  if(k==='jana'||k==='p1905'||k==='p1947'){B[0]=85.4;B[2]=93.4;B[1]=20.4;B[3]=27.4}
  const latm=Math.cos((B[1]+B[3])/2*Math.PI/180);
  const sx=W/((B[2]-B[0])*latm),sy=H/(B[3]-B[1]),s=Math.min(sx,sy);
  const ox=(W-(B[2]-B[0])*latm*s)/2,oy=(H-(B[3]-B[1])*s)/2;
  const X=l=>(ox+(l-B[0])*latm*s),Y=l=>(oy+(B[3]-l)*s);
  const path=rs=>rs.map(r=>'M'+r.map(([a,b])=>X(a).toFixed(1)+' '+Y(b).toFixed(1)).join('L')+'Z').join('');
  const L=d.land,out=[];
  out.push(`<rect width="${W}" height="${H}" fill="#dceef2"/>`);
  const grey=Object.keys(L).filter(x=>!BDIV.includes(x)&&x!=='IN:West Bengal');
  out.push(`<path d="${path(grey.flatMap(x=>L[x]))}" fill="#e8e4da" stroke="#cfc8b8" stroke-width="1"/>`);
  let fillOf=()=>'#f3efe4';
  if(k==='jana')fillOf=x=>JANA[x]?JANA[x][1]+'55':'#f3efe4';
  if(k==='p1905')fillOf=x=>S1905.east.includes(x)?'#2f7d5c44':(S1905.west.includes(x)?'#b9562f44':'#f3efe4');
  if(k==='p1947')fillOf=x=>BDIV.includes(x)?'#2f7d5c44':(x==='IN:West Bengal'?'#b9562f44':'#f3efe4');
  for(const x of [...BDIV,'IN:West Bengal'])if(L[x])out.push(`<path d="${path(L[x])}" fill="${fillOf(x)}" stroke="#7c8b84" stroke-width="1.4"/>`);
  if(k==='p1905'||k==='p1947')for(const x of grey)if(L[x]&&fillOf(x)!=='#f3efe4')out.push(`<path d="${path(L[x])}" fill="${fillOf(x)}" stroke="#7c8b84" stroke-width="1"/>`);
  const rivw=k==='riv'?5:3;
  for(const [nm,lines] of Object.entries(d.rivers||{}))for(const pts of lines)
    out.push(`<path d="M${pts.map(([a,b])=>X(a).toFixed(1)+' '+Y(b).toFixed(1)).join('L')}" fill="none" stroke="#4aa3c0" stroke-width="${rivw}" stroke-linecap="round" opacity=".95"/>`);
  if(k==='riv')for(const [nm,lines] of Object.entries(d.rivers||{})){const p=lines[0];if(!p||!RIVBN[nm])continue;const m=p[Math.floor(p.length/2)];
    out.push(`<text class="rvl" x="${X(m[0]).toFixed(0)}" y="${Y(m[1]).toFixed(0)}">${T(...RIVBN[nm])}</text>`)}
  const mid=x=>{const pts=(L[x]||[[]])[0]||[];return pts.length?[pts.reduce((a,p)=>a+p[0],0)/pts.length,pts.reduce((a,p)=>a+p[1],0)/pts.length]:null};
  if(k==='now')for(const x of [...BDIV,'IN:West Bengal','IN:Tripura']){const c=mid(x);if(!c||!DIVBN[x])continue;
    out.push(`<text class="dvl" x="${X(c[0]).toFixed(0)}" y="${Y(c[1]).toFixed(0)}">${T(...DIVBN[x])}</text>`)}
  if(k==='jana'){const g={};
    for(const x of Object.keys(JANA)){const c=mid(x);if(!c)continue;(g[JANA[x][0]]=g[JANA[x][0]]||[]).push(c)}
    for(const [nm,cs] of Object.entries(g)){const cx=cs.reduce((a,p)=>a+p[0],0)/cs.length,cy=cs.reduce((a,p)=>a+p[1],0)/cs.length;
      out.push(`<text class="dvl jana" x="${X(cx).toFixed(0)}" y="${Y(cy).toFixed(0)}">${nameOf(nm)}</text>`)}}
  if(k==='w1971'){for(const [n,nm,lo,la] of SEC71)
    out.push(`<g class="sect"><circle cx="${X(lo).toFixed(0)}" cy="${Y(la).toFixed(0)}" r="17"/><text x="${X(lo).toFixed(0)}" y="${(Y(la)+6).toFixed(0)}">${num(n)}</text></g>`);
   for(const [nm,lo,la,day] of FREED)
    out.push(`<g class="freed"><circle cx="${X(lo).toFixed(0)}" cy="${Y(la).toFixed(0)}" r="5"/><text x="${X(lo).toFixed(0)}" y="${(Y(la)-11).toFixed(0)}">${nameOf(nm)} · ${nameOf(day)}</text></g>`)}
  if(k==='now'&&typeof SITES!=='undefined')SITES.forEach((st,i)=>{
    const o=(typeof OFF!=='undefined'&&OFF[st[0]])||[0,-13,'middle'];
    out.push(`<g class="site" data-i="${i}" role="button" tabindex="0" aria-label="${nameOf(st[0])}"><circle cx="${X(st[1]).toFixed(0)}" cy="${Y(st[2]).toFixed(0)}" r="8"/><text x="${(X(st[1])+o[0]).toFixed(0)}" y="${(Y(st[2])+o[1]).toFixed(0)}" text-anchor="${o[2]||'middle'}">${nameOf(st[0])}</text></g>`)});
  out.push(`<text class="sea" x="${X(91.1).toFixed(0)}" y="${Y(21.0).toFixed(0)}">${T('বঙ্গোপসাগর','Bay of Bengal')}</text>`);
  const box=h('div',{class:'mapbox'});
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('বাংলার মানচিত্র','Map of Bengal')}">${out.join('')}</svg>`;
  if(k==='w1971'){const list=h('div',{class:'sectlist'},...SEC71.map(([n,nm])=>h('span',{},h('b',{},num(n)),nameOf(nm))));
    const f=document.createDocumentFragment();f.append(box,list);return f}
  if(k==='now'&&typeof SITES!=='undefined'){
    const tell=i=>{const st=SITES[i];info.replaceChildren(h('b',{},nameOf(st[0])),h('span',{},T(st[3],st[4])));
      box.querySelectorAll('.site').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));say(st[0])};
    box.addEventListener('click',e=>{const g=e.target.closest('.site');if(g)tell(+g.dataset.i)});
    box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('.site');if(g){e.preventDefault();tell(+g.dataset.i)}}});
  }
  return box;
}
{const x=TABS.history[1].find(s=>s.id==='map');if(x)x.fn=atlasPage;}

// ---------- how the language itself changed hands, century by century ----------
const TONGUE=[
 ['৯৫০–১২০০','চর্যাপদ','The Charyapada','বাংলার প্রথম লেখা। বৌদ্ধ সহজিয়া সাধকদের গান, সন্ধ্যাভাষায়, এক অর্থ উপরে, আরেক অর্থ নিচে। ১৯০৭ সালে হরপ্রসাদ শাস্ত্রী নেপালের রাজদরবারের গ্রন্থাগারে পুঁথিটি খুঁজে পান।',"The first writing in Bangla: songs of Buddhist adepts in a twilight language, one meaning above and another below. Haraprasad Shastri found the manuscript in the royal library of Nepal in 1907."],
 ['১২০১–১৩৫০','অন্ধকার পর্ব','The dark stretch','তুর্কি বিজয়ের পরে দেড়শো বছরের লেখা প্রায় কিছুই টেকেনি। ভাষা থেমে ছিল না, কিন্তু কাগজ টেকেনি।',"Almost nothing written in the century and a half after the Turkic conquest survives. The language did not stop, but the pages did not last."],
 ['১৩৫০–১৪৫০','শ্রীকৃষ্ণকীর্তন','Sri Krishna Kirtan','বড়ু চণ্ডীদাসের পালা, মধ্যযুগের প্রথম বড় কাব্য। রাধা এখানে দেবী নন, রাগ-অভিমানে ভরা একজন মানুষ।',"Boru Chandidas’s cycle, the first great poem of the medieval age. Radha here is no goddess but a person full of anger and hurt."],
 ['১৪৫০–১৫৫০','মঙ্গলকাব্য শুরু','The mangal poems','মনসা, চণ্ডী, ধর্মঠাকুর, দেবতার মাহাত্ম্য, কিন্তু ভেতরে গ্রামবাংলার সংসার, বাণিজ্য, নৌকা, সতীনের ঝগড়া।',"Manasa, Chandi, Dharma Thakur: the glory of the gods, and inside it village households, trade, boats and quarrels between co-wives."],
 ['১৫০০–১৬০০','বৈষ্ণব পদাবলি','Vaishnava padavali','চৈতন্যের পরে প্রেমের পদ, জ্ঞানদাস, গোবিন্দদাস। ব্রজবুলি নামে একটা মিশ্র ভাষা তৈরি হলো, শুধু গানের জন্য।',"Love lyrics after Chaitanya, by Jnanadas and Govindadas. A mixed language called Brajabuli grew up only for song."],
 ['১৬০০–১৭০০','আরাকানের দরবার','The Arakan court','আলাওলের পদ্মাবতী। রোসাঙ্গ রাজসভায় বসে বাংলা কাব্য, মুসলিম কবিদের হাতে ভাষার আরেক শাখা।',"Alaol’s Padmavati. Bangla poetry at the court of Arakan, another branch of the language in the hands of Muslim poets."],
 ['১৭৭৮','প্রথম ছাপা','The first printing','হ্যালহেডের ব্যাকরণের জন্য চার্লস উইলকিন্স ও পঞ্চানন কর্মকার বাংলা টাইপ কাটলেন। হাতের লেখা থেকে ছাপার অক্ষরে।',"Charles Wilkins and Panchanan Karmakar cut Bangla type for Halhed’s grammar. The script passed from the hand to the press."],
 ['১৮০০–১৮২০','ফোর্ট উইলিয়াম','Fort William College','সাহেবদের বাংলা শেখাতে গিয়ে গদ্য তৈরি হলো। রামরাম বসু, মৃত্যুঞ্জয় বিদ্যালঙ্কার, ভাষা তখনো কাঠখোট্টা, সংস্কৃতঘেঁষা।',"Prose was made in order to teach Bangla to the Company’s officers. Ramram Basu and Mrityunjay Vidyalankar wrote it, still stiff and close to Sanskrit."],
 ['১৮৪৭–১৮৯০','বিদ্যাসাগরের গদ্য','Vidyasagar\u2019s prose','তিনিই প্রথম বাংলা গদ্যে দাঁড়ি-কমা আর শ্বাস বসালেন। “বর্ণপরিচয়” দিয়ে আজও শিশুরা পড়া শুরু করে।',"He was the first to give Bangla prose its pauses and its breath. Children still begin to read with his Barnaparichay."],
 ['১৮৬৫–১৮৯৫','উপন্যাসের জন্ম','The novel arrives','বঙ্কিমের হাতে বাংলা উপন্যাস দাঁড়াল, আর সাধু ভাষা পেল তার সবচেয়ে শক্ত রূপ।',"In Bankim’s hands the Bangla novel stood up, and the formal sadhu style took its strongest shape."],
 ['১৯১৪–১৯৩০','চলিত ভাষার লড়াই','Chalit against sadhu','প্রমথ চৌধুরীর “সবুজ পত্র” মুখের ভাষায় লেখা শুরু করল। রবীন্দ্রনাথও পক্ষ নিলেন। কয়েক দশকে সাধু ভাষা সাহিত্য থেকে বিদায় নিল।',"Pramatha Chaudhuri’s magazine Sabuj Patra began to write as people speak. Tagore took his side, and within decades the formal style had left literature."],
 ['১৯৩৬','বাংলা বানানের নিয়ম','Spelling gets rules','কলকাতা বিশ্ববিদ্যালয়ের বানান সমিতি প্রথম নিয়মাবলি দিল, রবীন্দ্রনাথ ছিলেন এর পেছনে।',"The spelling committee of Calcutta University gave the first set of rules, with Tagore behind it."],
 ['১৯৪৭–১৯৫২','রাষ্ট্রভাষা','A state language','উর্দুকে একমাত্র রাষ্ট্রভাষা করার প্রস্তাবের বিরুদ্ধে ঢাকার ছাত্ররা দাঁড়াল। ২১ ফেব্রুয়ারি গুলি চলল।',"Students in Dhaka stood against the plan to make Urdu the only state language. On 21 February the police fired."],
 ['১৯৫৫','বাংলা একাডেমি','Bangla Academy','ভাষা আন্দোলনের সরাসরি ফল, ঠিকানা ঢাকার বর্ধমান হাউস।',"A direct result of the Language Movement, housed in Burdwan House in Dhaka."],
 ['১৯৬৭','রবীন্দ্রসংগীত নিষিদ্ধ','Tagore banned on radio','পাকিস্তান সরকার রেডিওতে রবীন্দ্রসংগীত বন্ধ করল। বুদ্ধিজীবীরা প্রতিবাদ করলেন; গান বন্ধ হলো না।',"The Pakistani government moved to stop Tagore’s songs on the radio. Intellectuals protested, and the songs did not stop."],
 ['১৯৭১','রক্তে কেনা','Bought with blood','ভাষার দাবি থেকে যে আন্দোলনের শুরু, তার পথ ধরেই একটা স্বাধীন দেশের জন্ম।',"A movement that began with a demand for a language led to the birth of a free country."],
 ['১৯৮৭','বাংলা প্রচলন আইন','Bangla in all offices','সরকারি কাজে বাংলা বাধ্যতামূলক করা হলো।',"The law made Bangla compulsory in government work."],
 ['১৯৯৯','আন্তর্জাতিক মাতৃভাষা দিবস','Mother Language Day','ইউনেস্কো ২১ ফেব্রুয়ারিকে সারা পৃথিবীর মাতৃভাষা দিবস ঘোষণা করল।',"UNESCO declared 21 February a day for the mother tongues of the whole world."],
 ['২০১০–','পর্দায় বাংলা','Bangla on the screen','অভ্র আর ইউনিকোড বাংলাকে কম্পিউটারে সহজ করল। আজ ইন্টারনেটে আগের যে কোনো সময়ের চেয়ে বেশি বাংলা লেখা হয়। এই সাইটটাও তারই একটা।',"Avro and Unicode made Bangla easy on a computer. More Bangla is written online today than ever before, and this site is part of it."]];
function tonguePage(){
  title(T('ভাষার নিজের গল্প','The story of the language itself'),T('চর্যাপদ থেকে ইউনিকোড, বাংলা কীভাবে আজকের বাংলা হলো।','From the Charyapada to Unicode, how Bangla became the Bangla of today.'));
  main.append(h('div',{class:'tongue'},...TONGUE.map(([yr,bnm,en,txt,ten])=>
    h('article',{},h('span',{class:'tyr'},T(yr,yr.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)))),h('div',{},h('b',{},T(bnm,en)),h('p',{},T(txt,ten)))))));
}
TABS.history[1].splice(1,0,sub('tongue',T('ভাষার গল্প','The language itself'),tonguePage));
