// ---------- storage for the learner's own uploads (stays on this device) ----------
const DB=new Promise((ok,no)=>{try{const r=indexedDB.open('geeti-lib',1);r.onupgradeneeded=()=>r.result.createObjectStore('items',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=no}catch(e){no(e)}});
const tx=async(mode,fn)=>{const db=await DB;return new Promise((ok,no)=>{const t=db.transaction('items',mode),r=fn(t.objectStore('items'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const allItems=async k=>(await tx('readonly',s=>s.getAll())).filter(x=>x.kind===k);
const addItem=async o=>{const r=await tx('readwrite',s=>s.add({...o,at:Date.now()}));window.onAdd?.(o);return r};
const delItem=id=>tx('readwrite',s=>s.delete(id));
const urls=[],urlOf=b=>{const u=URL.createObjectURL(b);urls.push(u);return u};
const nice=n=>n.replace(/\.[^.]+$/,'').replace(/_/g,' ');
function dropZone(label,accept,onFiles){const f=h('input',{type:'file',accept,multiple:'',hidden:''}),msg=small('');
  const take=async list=>{if(!list.length)return;msg.textContent='Adding…';try{await onFiles([...list]);msg.textContent=`Added ${list.length}. Listed below.`}catch(e){msg.textContent='Could not save that file. The device may be out of space or blocking storage.'}f.value=''};
  f.onchange=()=>take(f.files);
  const z=h('div',{class:'drop',role:'button',tabindex:'0',onclick:()=>f.click()},ico('upload'),h('b',{},label),small('Tap to choose, or drag files here'));
  z.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}};
  z.ondragover=e=>{e.preventDefault();z.classList.add('over')};z.ondragleave=()=>z.classList.remove('over');z.ondrop=e=>{e.preventDefault();z.classList.remove('over');take(e.dataTransfer.files)};
  return h('div',{},z,f,msg)}
const removeBtn=(it,after)=>btn('Remove',e=>{const b=e.currentTarget;if(b.dataset.sure){delItem(it.id).then(after)}else{b.dataset.sure=1;b.textContent='Tap again to remove'}},'alt');

// ---------- reading uploaded files ----------
async function unzip(buf){const d=new DataView(buf),u=new Uint8Array(buf),td=new TextDecoder();let e=u.length-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;
  const n=d.getUint16(e+10,true);let p=d.getUint32(e+16,true);const files={};
  for(let i=0;i<n;i++){const method=d.getUint16(p+10,true),size=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),el=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),off=d.getUint32(p+42,true),name=td.decode(u.subarray(p+46,p+46+nl));
    const start=off+30+d.getUint16(off+26,true)+d.getUint16(off+28,true),data=u.subarray(start,start+size);
    files[name]=async()=>td.decode(method?await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer():data);p+=46+nl+el+cl}
  return files}
const paras=doc=>[...doc.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,pre,div')].filter(x=>!x.querySelector('p,div,li')).map(x=>x.textContent.trim()).filter(Boolean);
const chunk=(list,title)=>{const out=[];for(let i=0;i<list.length;i+=60)out.push([list.length>60?`Part ${out.length+1}`:title,list.slice(i,i+60)]);return out};
async function parseBook(blob,name){const ext=name.split('.').pop().toLowerCase(),P=new DOMParser();
  if(ext==='epub'){const z=await unzip(await blob.arrayBuffer()),opfName=Object.keys(z).find(n=>n.endsWith('.opf')),opf=P.parseFromString(await z[opfName](),'application/xml'),base=opfName.includes('/')?opfName.slice(0,opfName.lastIndexOf('/')+1):'';
    const items={};opf.querySelectorAll('manifest item').forEach(i=>items[i.getAttribute('id')]=i.getAttribute('href'));const out=[];
    for(const r of opf.querySelectorAll('spine itemref')){const f=z[base+decodeURIComponent(items[r.getAttribute('idref')]||'')];if(!f)continue;const doc=P.parseFromString(await f(),'text/html'),l=paras(doc);if(l.join('').length>40)out.push([doc.title||`Part ${out.length+1}`,l])}return out}
  if(ext==='docx'){const z=await unzip(await blob.arrayBuffer()),doc=P.parseFromString(await z['word/document.xml'](),'application/xml');return chunk([...doc.getElementsByTagName('w:p')].map(p=>[...p.getElementsByTagName('w:t')].map(t=>t.textContent).join('').trim()).filter(Boolean),nice(name))}
  const text=await blob.text();
  if(ext==='html'||ext==='htm')return chunk(paras(P.parseFromString(text,'text/html')),nice(name));
  return chunk(text.split(/\n+/).map(s=>s.trim()).filter(Boolean),nice(name))}

// ---------- reader ----------
function reader(key,name,chapters,back){main.replaceChildren();const out=h('article',{class:'reader'});let i=Math.min(store.get('pos-'+key,0),chapters.length-1),size=store.get('size',1.15);
  const sel=h('select',{'aria-label':'Chapter'},...chapters.map((c,n)=>h('option',{value:n},`${n+1}. ${c[0].slice(0,50)}`)));
  const show=()=>{sel.value=i;store.set('pos-'+key,i);queue++;window.speechSynthesis?.cancel();out.style.fontSize=size+'rem';
    out.replaceChildren(...chapters[i][1].map(t=>h('p',{onclick:e=>{const v=bnVoices()[0];if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=rate*.9;speechSynthesis.speak(u)}},t)));};
  const go=d=>{i=Math.max(0,Math.min(chapters.length-1,i+d));show();out.scrollIntoView()};
  sel.onchange=()=>{i=+sel.value;show()};
  main.append(btn('All books',back,'alt'),h('h1',{},name),sel,h('div',{},btn('A−',()=>{size=Math.max(.9,size-.15);store.set('size',size);show()},'alt'),btn('A+',()=>{size=Math.min(2,size+.15);store.set('size',size);show()},'alt')),
    small('Your place is saved. With a Bangla voice on your device, tap a paragraph to hear it.'),out,btn('Previous',()=>go(-1),'alt'),btn('Next',()=>go(1)));show();scrollTo(0,0)}
const loadBook=id=>new Promise((ok,no)=>{if(window.BOOKS?.[id])return ok(window.BOOKS[id]);const s=h('script',{src:`shelf/${id}.js`});s.onload=()=>ok(window.BOOKS[id]);s.onerror=no;document.head.append(s)});
const bookCard=([id,name,au,kind,ch],back)=>h('button',{class:'card book',onclick:async e=>{const c=e.currentTarget;c.classList.add('playing');try{reader(id,name,await loadBook(id),back)}catch{c.append(small('Could not load. Connect to the internet once to open it.'))}}},h('span',{class:'bn'},name),small(au),small(`${kind} · ${ch} parts`));
function books(){main.replaceChildren();title('Books (বই)','Full books to read here, and your own uploads.');
  h2('Your books');const mineBox=h('div');
  const draw=async()=>{const l=await allItems('book').catch(()=>[]);mineBox.replaceChildren(l.length?grid(l.map(it=>h('div',{class:'card'},h('span',{class:'bn'},it.name),small(it.file),
      it.file.toLowerCase().endsWith('.pdf')?h('a',{class:'btn',href:urlOf(it.blob),target:'_blank',rel:'noopener'},'Open PDF'):btn('Read',async()=>{try{const c=await parseBook(it.blob,it.file);if(!c.length)throw 0;reader('u'+it.id,it.name,c,books)}catch{mineBox.prepend(h('div',{class:'note'},'Could not read the text in '+it.file))}}),
      removeBtn(it,draw)))):small('Nothing yet. Add a book and it appears here.'))};
  main.append(dropZone('Upload books','.txt,.epub,.pdf,.docx,.html,.htm,.md',async fs=>{for(const f of fs)await addItem({kind:'book',name:nice(f.name),file:f.name,blob:f});await draw()}),mineBox);draw();
  h2('Classic books in Bengali');const q=h('input',{type:'search',placeholder:'Search title or author','aria-label':'Search books'}),out=h('div');
  const show=()=>{const f=q.value.trim();out.replaceChildren(h('div',{class:'shelf'},...BOOKLIST.filter(b=>b[3]!=='History'&&(b[1]+b[2]+b[3]).toLowerCase().includes(f.toLowerCase())).map(b=>cover(b,books))))};q.oninput=show;main.append(q,out);show();
  main.append(small('Texts from the bongboi public-domain collection (github.com/eedeidk/bongboi), shared under CC BY-NC 4.0: free, non-commercial use with credit.'))}

// ---------- music ----------
let AC;const ctx=()=>{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();return AC};
function tone(freq,dur=.9,type='sawtooth',vol=.16,when=0){const a=ctx(),t=a.currentTime+when,g=a.createGain(),lp=a.createBiquadFilter();lp.frequency.value=2200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  for(const d of[1,1.004]){const o=a.createOscillator();o.type=type;o.frequency.value=freq*d;o.connect(lp);o.start(t);o.stop(t+dur)}lp.connect(g).connect(a.destination)}
let loop=null;const stopLoop=()=>{clearInterval(loop);loop=null};
function myMusic(){main.replaceChildren();title('My music','Upload songs or recitations. They are listed here and play one after another.');
  const p=h('audio',{controls:'',style:'width:100%'}),now=small(''),box=h('div');let list=[],i=0;
  const play=n=>{i=n;p.src=urlOf(list[n].blob);p.play().catch(()=>{});now.textContent='Now playing: '+list[n].name};p.onended=()=>list.length&&play((i+1)%list.length);
  const draw=async()=>{list=await allItems('music').catch(()=>[]);box.replaceChildren(list.length?h('div',{},...list.map((it,n)=>h('div',{class:'row'},btn('Play',()=>play(n)),h('span',{},it.name),removeBtn(it,draw)))):small('No music yet.'))};
  main.append(dropZone('Upload music','audio/*,.mp3,.m4a,.ogg,.wav,.opus,.flac',async fs=>{for(const f of fs)await addItem({kind:'music',name:nice(f.name),blob:f});await draw()}),p,now,box);draw();}
function harmonium(){main.replaceChildren();title('Harmonium (হারমোনিয়াম)','Play it with your fingers, or keys A to K. Record a tune and play it back.');
  const N=[['সা',0],['রে॒',1],['রে',2],['গা॒',3],['গা',4],['মা',5],['মা॑',6],['পা',7],['ধা॒',8],['ধা',9],['নি॒',10],['নি',11],['সা’',12]];
  let base=261.63,rec=null,tune=store.get('tune',[]),t0=0;const keys={};
  const hit=s=>{tone(base*2**(s/12),1);keys[s].classList.add('playing');setTimeout(()=>keys[s].classList.remove('playing'),180);if(rec)rec.push([Date.now()-t0,s])};
  const row=h('div',{class:'keys'},...N.map(([n,s])=>keys[s]=h('button',{class:[1,3,6,8,10].includes(s)?'key komal':'key',onpointerdown:()=>hit(s),onclick:e=>{if(!e.detail)hit(s)}},n)));
  const pitch=h('select',{'aria-label':'Scale'},...[['C',261.63],['D',293.66],['F',349.23],['G (low)',196],['A (low)',220]].map(([n,f])=>h('option',{value:f},'Sa = '+n)));pitch.onchange=()=>base=+pitch.value;
  const st=small(tune.length?`Saved tune: ${tune.length} notes`:'No tune saved yet');
  const playSeq=seq=>seq.forEach(([t,s])=>setTimeout(()=>row.isConnected&&hit(s),t));
  const r=btn('Record tune',()=>{if(rec){tune=rec;rec=null;store.set('tune',tune);r.textContent='Record tune';st.textContent=`Saved tune: ${tune.length} notes`}else{rec=[];t0=Date.now();r.textContent='Stop'}});
  main.append(pitch,row,r,btn('Play my tune',()=>playSeq(tune),'alt'),st);
  h2('Practice patterns (সারগম)');const P={'Aroh (up)':[0,2,4,5,7,9,11,12],'Abaroh (down)':[12,11,9,7,5,4,2,0],'Alankar 1':[0,0,2,2,4,4,5,5,7,7,9,9,11,11,12,12],'Alankar 2':[0,2,4,2,4,5,4,5,7,5,7,9,7,9,11,9,11,12]};
  main.append(...Object.entries(P).map(([n,s])=>btn(''+n,()=>playSeq(s.map((x,i)=>[i*420,x])),'alt')));
  document.onkeydown=e=>{const i='awsedftgyhujk'.indexOf(e.key);if(i>=0&&row.isConnected&&!e.repeat)hit(N[i][1])}}
function taal(){main.replaceChildren();title('Taal and tanpura (তাল)','Keep a beat while you sing. The drum sounds are synthesized.');
  const T={'Dadra, 6 beats':'ধা ধি না না তি না','Kaharba, 8 beats':'ধা গে না তি না কে ধি না','Teental, 16 beats':'ধা ধিন ধিন ধা ধা ধিন ধিন ধা ধা তিন তিন তা তা ধিন ধিন ধা'};
  const s=h('select',{'aria-label':'Taal'},...Object.keys(T).map(k=>h('option',{},k))),bpm=h('input',{type:'range',min:60,max:220,value:120,'aria-label':'Tempo'}),lab=small('Tempo 120'),beats=h('div',{class:'chips'});let n=0;
  const bols=()=>T[s.value].split(' ');const draw=()=>beats.replaceChildren(...bols().map(b=>h('span',{class:'chip'},b)));
  const drum=b=>{if(/^ধ/.test(b))tone(75,.35,'sine',.6);if(!/^গে|^কে/.test(b))tone(/তি|তা/.test(b)?330:294,.14,'triangle',.28);else tone(110,.2,'sine',.4)};
  const start=()=>{stopLoop();n=0;loop=setInterval(()=>{if(!beats.isConnected)return stopLoop();const l=bols();[...beats.children].forEach((c,i)=>c.setAttribute('aria-pressed',i===n%l.length));drum(l[n%l.length]);n++},60000/bpm.value)};
  s.onchange=()=>{draw();if(loop)start()};bpm.oninput=()=>{lab.textContent='Tempo '+bpm.value;if(loop)start()};draw();
  main.append(s,' ',bpm,lab,beats,btn('Start taal',start),btn('Stop',stopLoop,'alt'));
  h2('Tanpura drone');let drone=null;main.append(btn('Play or stop the drone',()=>{if(drone){clearInterval(drone);drone=null;return}let k=0;const f=[196,261.63,261.63,130.81],b=()=>{if(!beats.isConnected){clearInterval(drone);drone=null;return}tone(f[k++%4],2.6,'sawtooth',.09)};b();drone=setInterval(b,850)},'alt'))}

// ---------- my uploads ----------
function myWords(){main.replaceChildren();title('My words','Add your own word cards, with a picture and your own voice. They join the practice games.');
  const w=h('input',{placeholder:'Bangla word','aria-label':'Bangla word'}),m=h('input',{placeholder:'Meaning','aria-label':'Meaning'}),img=h('input',{type:'file',accept:'image/*','aria-label':'Picture'}),au=h('input',{type:'file',accept:'audio/*','aria-label':'Voice recording'}),msg=small(''),box=h('div');
  const draw=async()=>{const l=await allItems('word').catch(()=>[]);box.replaceChildren(grid(l.map(it=>h('div',{class:'card'},h('button',{class:'card',onclick:()=>it.audio?new Audio(urlOf(it.audio)).play():say(it.name)},it.img?h('img',{src:urlOf(it.img),alt:it.meaning}):null,span('bn',it.name),small(it.meaning)),removeBtn(it,draw)))))};
  main.append(h('div',{class:'form'},w,m,h('label',{},'Picture (optional) ',img),h('label',{},'Your voice (optional) ',au),btn('Add card',async()=>{if(!w.value.trim()||!m.value.trim()){msg.textContent='Fill in both the word and its meaning.';return}await addItem({kind:'word',name:w.value.trim(),meaning:m.value.trim(),img:img.files[0]||null,audio:au.files[0]||null});w.value=m.value=img.value=au.value='';msg.textContent='Added.';draw()}),msg));
  h2('Add many at once');const ta=h('textarea',{rows:4,placeholder:'আকাশ = sky\nনদী = river','aria-label':'One word per line'});
  main.append(ta,btn('Add all',async()=>{const l=ta.value.split('\n').map(x=>x.split(/[=,\t]/).map(y=>y.trim())).filter(x=>x[0]&&x[1]);for(const[a,b]of l)await addItem({kind:'word',name:a,meaning:b});ta.value='';msg.textContent=`Added ${l.length}.`;draw()},'alt'),box);draw()}
const uploads=(kind,head,intro,accept,view)=>()=>{main.replaceChildren();title(head,intro);const box=h('div');
  const draw=async()=>{const l=await allItems(kind).catch(()=>[]);box.replaceChildren(l.length?grid(l.map(it=>h('div',{class:'card'},view(it),h('b',{},it.name),removeBtn(it,draw)))):small('Nothing yet.'))};
  main.append(dropZone('Upload '+head.toLowerCase(),accept,async fs=>{for(const f of fs)await addItem({kind,name:nice(f.name),blob:f});await draw()}),box);draw()};
const myRecs=uploads('rec','My recordings','Recitations, interviews with elders, dialect speech.','audio/*',it=>h('audio',{controls:'',src:urlOf(it.blob),style:'width:100%'}));
const myPhotos=uploads('photo','My photos','Signboards, old letters, places: practise reading what you see.','image/*',it=>h('img',{src:urlOf(it.blob),alt:it.name}));
function writings(kind,head,intro){return()=>{main.replaceChildren();title(head,intro);const t=h('input',{placeholder:'Title','aria-label':'Title'}),b=h('textarea',{rows:8,placeholder:'লিখুন… write here','aria-label':'Text'}),box=h('div'),msg=small('');
  const draw=async()=>{const l=(await allItems(kind).catch(()=>[])).reverse();box.replaceChildren(...l.map(it=>h('div',{class:'card gap'},h('b',{},it.name),h('p',{class:'bn'},it.text),removeBtn(it,draw))))};
  main.append(h('div',{class:'form'},t,b,btn('Save',async()=>{if(!b.value.trim()){msg.textContent='Write something first.';return}await addItem({kind,name:t.value.trim()||'Untitled',text:b.value.slice(0,200000)});t.value=b.value='';msg.textContent='Saved.';draw()}),msg),
    dropZone('Or upload text files','.txt,.md,.docx',async fs=>{for(const f of fs){const c=await parseBook(f,f.name);await addItem({kind,name:nice(f.name),text:c.flatMap(x=>x[1]).join('\n')})}await draw()}),box);draw()}}
