// ---------- more lessons ----------
const lines=(set,key,head,intro,talk)=>()=>{title(head,intro);speed();const s=h('select',{'aria-label':head},...Object.keys(D[set]).map(k=>h('option',{},k))),out=h('div');
  const draw=()=>{const l=D[set][s.value],me=h('button',{class:'chip','aria-pressed':'false'},'Role play: hide every second line');
    const list=h('div',{},...l.map((r,i)=>h('button',{class:'card gap '+(talk&&i%2?'mine':''),onclick:e=>{e.currentTarget.classList.remove('veil');say(r[0],e.currentTarget)}},span('bn',r[0]),r.length>2?small(r[1]):null,small(r.at(-1)))));
    me.onclick=()=>{const on=me.getAttribute('aria-pressed')!=='true';me.setAttribute('aria-pressed',on);[...list.children].forEach((c,i)=>c.classList.toggle('veil',on&&i%2===1))};
    out.replaceChildren(btn('Play all',()=>playAll(l.map(r=>r[0]))),btn('Stop',()=>{queue++;player.pause()},'alt'),talk?me:'',list)};
  s.onchange=draw;main.append(' ',s,out);draw()};
function grammar(){title('Grammar (ব্যাকরণ)','Short rules with examples you can hear.');speed();for(const[k,[tip,ex]]of Object.entries(D.grammar)){h2(k);main.append(h('p',{},tip),grid(ex.map(([b,e])=>card(b,span('bn',b),small(e)))))}}
const UNITS=[['Vowels','learn-vowels','l2s'],['Consonants','learn-consonants','s2l'],['Vowel signs','learn-signs','signs'],['Joined letters','learn-joined','joined'],['Close sounds','learn-sounds','pairs'],['Numbers','learn-numbers','digits'],['Greetings and family','learn-greetings','w2m'],['Food and daily life','learn-food','p2w'],['Sentences','learn-sentences','order'],['Grammar','learn-grammar','verbs'],['Conversations','learn-talk','s2e'],['Stories','learn-stories','fill'],['Dialects','dialects-compare','dialect']];
function course(){title('Your course','13 units in order. Study, then score 80% or more in the unit game to earn the star.');
  const stars=store.get('stars',{});main.append(h('p',{},typeof T==='function'?T(`${UNITS.length}টির মধ্যে ${UNITS.filter(u=>stars[u[2]]).length}টি তারকা`,`${UNITS.filter(u=>stars[u[2]]).length} of ${UNITS.length} stars`):''),h('progress',{max:UNITS.length,value:UNITS.filter(u=>stars[u[2]]).length}));
  main.append(...UNITS.map(([n,l,g],i)=>h('div',{class:'row'},h('span',{class:'num'},stars[g]?'★':String(i+1)),h('b',{},n),h('a',{class:'btn alt',href:'#'+l},'Study'),h('a',{class:'btn',href:'#practice-'+g},'Practise'))))}

// ---------- practice games ----------
const pickN=(a,n)=>shuffle(a).slice(0,n);
const PICS=()=>['Animals','Body','Fruits and vegetables','House','School','Nature','Clothes','Travel and places'].flatMap(g=>D.words[g]).filter(r=>D.pics[r[0]]).map(r=>[r[0],D.pics[r[0]]]);
const allWords=()=>Object.values(D.words).flat();
const letters=()=>[...D.vowels,...D.consonants].filter(r=>!'ঈঊণষযৎ'.includes(r[0]));
const sentences=()=>[...D.phrases.map(r=>[r[0],r[2]]),...Object.values(D.situations).flat().map(r=>[r[0],r[2]]),...Object.values(D.dialogues).flat(),...Object.values(D.stories).flat()];
function reward(n){const today=new Date().toDateString(),last=store.get('day','');if(last!==today){const y=new Date(Date.now()-864e5).toDateString();store.set('streak',last===y?store.get('streak',0)+1:1);store.set('day',today)}store.set('xp',store.get('xp',0)+n)}
// each question: {ask, big, sound, options:[...], answer}
function mcq(id,head,intro,make){return()=>{title(head,intro);const box=h('div');main.append(box);
  const start=async()=>{const qs=await make();if(!qs.length){box.replaceChildren(h('p',{},'Not enough items yet.'));return}let i=0,score=0;
    const ask=()=>{if(!box.isConnected)return;if(i===qs.length){const s=store.get('stars',{});if(score>=qs.length*.8){s[id]=1;store.set('stars',s)}store.set('best-'+id,Math.max(score,store.get('best-'+id,0)));
        box.replaceChildren(h('h2',{},`Score: ${score}/${qs.length}${score>=qs.length*.8?' ★':''}`),small(`Best: ${store.get('best-'+id,0)} · XP ${store.get('xp',0)}`),btn('Play again',start),h('a',{class:'btn alt',href:'#practice-hub'},'Other games'));return}
      const q=qs[i];let done=false;const next=btn('Next',()=>{i++;ask()});next.hidden=true;
      const cards=q.options.map(o=>h('button',{class:'card',...(window.ART?.[o]?{'aria-label':'Picture '+(q.options.indexOf(o)+1)}:{}),onclick:e=>{if(done)return;done=true;if(o===q.answer){score++;reward(10);e.currentTarget.classList.add('ok')}else{e.currentTarget.classList.add('no');cards[q.options.indexOf(q.answer)].classList.add('ok')}next.hidden=false}},span('bn',o)));
      box.replaceChildren(h('progress',{max:qs.length,value:i}),h('p',{},q.ask),q.big?span('big',q.big):'',q.sound?btn('Play sound',()=>say(q.sound)):'',grid(cards),next);if(q.sound)say(q.sound)};
    ask()};start()}}
// build ten questions from [prompt,answer,sound] rows
const Q=(rows,ask,{hide,sound}={})=>pickN(rows,10).map(r=>{const others=[...new Set(shuffle(rows).map(x=>x[1]))].filter(x=>x!==r[1]).slice(0,3);return{ask,big:hide?'':r[0],sound:sound?r[2]||r[0]:'',answer:r[1],options:shuffle([r[1],...others])}});
const GAMES=[
 ['l2s','Letter → sound','🔡',()=>Q(letters().map(r=>[r[0],r[1]]),'How is this letter read?')],
 ['s2l','Hear → letter','👂',()=>Q(letters().map(r=>[r[0],r[0]]),'Which letter did you hear?',{hide:1,sound:1})],
 ['signs','Vowel signs','✳️',()=>Q(D.signs.map(r=>[r[3],r[2],r[3]]),'Which sound is this?',{sound:1})],
 ['joined','Joined letters','🔗',()=>Q(D.conjuncts.map(r=>[r[0],r[1]]),'Which letters are joined here?')],
 ['pairs','Close sounds','🎧',()=>pickN(D.pairs,10).map(p=>{const a=Math.random()<.5?p[0]:p[3];return{ask:'Listen carefully. Which one?',sound:a,answer:a,options:[p[0],p[3]]}})],
 ['hw','Hear → word','🔊',()=>Q(allWords().map(r=>[r[0],r[0]]),'Which word did you hear?',{hide:1,sound:1})],
 ['hm','Hear → meaning','💡',()=>Q(allWords().map(r=>[r[0],r[2]]),'What does it mean?',{hide:1,sound:1})],
 ['w2m','Word → meaning','📘',()=>Q(allWords().map(r=>[r[0],r[2]]),'What does this word mean?')],
 ['m2w','Meaning → word','📗',()=>Q(allWords().map(r=>[r[2],r[0]]),'Which Bangla word?')],
 ['p2w','Picture → word','🖼️',()=>Q(PICS().map(([w,e])=>[e,w]),'What is in the picture?')],
 ['w2p','Word → picture','🎯',()=>Q(PICS(),'Pick the picture.')],
 ['digits','Numbers','🔢',()=>Q(D.numbers.map(r=>[r[0],r[1]]),'Say this number in Bangla.')],
 ['sums','Bangla sums','➕',()=>Array.from({length:10},()=>{const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]),a=1+Math.random()*30|0,b=1+Math.random()*30|0,s=a+b;return{ask:'Add them up.',big:`${bn(a)} + ${bn(b)}`,answer:bn(s),options:shuffle([s,s+1,s-2,s+10].map(bn))}})],
 ['verbs','Verb forms','🔁',()=>Array.from({length:10},()=>{const v=pickN(D.verbs,1)[0],s=Math.random()*4|0,t=Math.random()*3|0,a=v.forms[s][t];return{ask:`${D.subs[s][0]} (${D.subs[s][2]}) · ${v.en} · ${['present','past','future'][t]}`,big:`${D.subs[s][0]} ___`,answer:a,options:shuffle([...new Set([a,...shuffle(v.forms.flat()).filter(x=>x!==a)])].slice(0,4))}})],
 ['s2e','Sentence → English','🇧🇩',()=>Q(sentences().map(r=>[r[0],r.at(-1),r[0]]),'What does it say?',{sound:1})],
 ['e2s','English → Bangla','🗣️',()=>Q(sentences().map(r=>[r.at(-1),r[0]]),'Choose the Bangla sentence.')],
 ['fill','Missing word','🧩',()=>{const l=sentences().filter(r=>r[0].split(' ').length>2);return pickN(l,10).map(r=>{const w=r[0].replace(/[।?!,]/g,'').split(' '),a=pickN(w,1)[0],o=[...new Set(shuffle(l).flatMap(x=>x[0].replace(/[।?!,]/g,'').split(' ')))].filter(x=>!w.includes(x)).slice(0,3);return{ask:r.at(-1),big:r[0].replace(a,'____'),answer:a,options:shuffle([a,...o])}})}],
 ['first','First letter','🅰️',()=>Q(allWords().filter(r=>/^[অ-হ]/.test(r[0])).map(r=>[r[0],r[0][0]]),'Which letter does it start with?')],
 ['dialect','Dialect detective','🕵️',()=>Array.from({length:10},()=>{const p=pickN(D.dialect,1)[0],ks=pickN(D.dialectNames.slice(1).filter(d=>p.t[d[0]]!==p.t.std),8),k=ks[0],txt=p.t[k[0]],o=ks.slice(1).filter(d=>p.t[d[0]]!==txt).slice(0,3);return{ask:`“${p.en}” Where would you hear it this way?`,big:txt,answer:k[1],options:shuffle([k,...o].map(d=>d[1]))}})],
 ['mine','My words','⭐',async()=>Q((await allItems('word').catch(()=>[])).map(x=>[x.name,x.meaning]),'What does your word mean?')],
 ['history','History quiz','🏛️',()=>Q(TIMELINE.map(r=>[r[1],r[0]]),'When was this?')]];
function order(){title('Build the sentence','Tap the words in the right order.');const box=h('div');main.append(box);const pool=sentences().filter(r=>r[0].split(' ').length>2);let score=0,n=0;
  const next=()=>{if(n===10){const s=store.get('stars',{});if(score>=8){s.order=1;store.set('stars',s)}box.replaceChildren(h('h2',{},`Score: ${score}/10`),btn('Play again',()=>{score=n=0;next()}));return}
    const r=pickN(pool,1)[0],words=r[0].split(' '),got=[],line=h('div',{class:'line bn'}),bank=h('div',{class:'chips'}),msg=h('p',{},'');
    const go=btn('Next',()=>{n++;next()});go.hidden=true;
    shuffle(words).forEach(w=>bank.append(h('button',{class:'chip bn',onclick:e=>{e.currentTarget.disabled=true;got.push(w);line.textContent=got.join(' ');if(got.length===words.length){const ok=got.join(' ')===r[0];if(ok){score++;reward(15)}msg.textContent=ok?'Correct':'Correct order: '+r[0];go.hidden=false;say(r[0])}}},w)));
    box.replaceChildren(small(`Question ${n+1} of 10`),h('p',{},r.at(-1)),line,bank,msg,btn('Start over',()=>{got.length=0;line.textContent='';[...bank.children].forEach(b=>b.disabled=false)},'alt'),go)};next()}
const parts=w=>window.Intl?.Segmenter?[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(w)].map(x=>x.segment):w.match(/.[\u0981-\u0983\u09bc\u09be-\u09d7]*/gu);
function spell(){title('Spell the word','Build the word from its pieces.');const box=h('div');main.append(box);
  const next=()=>{const r=pickN(allWords().filter(r=>parts(r[0]).length>1),1)[0],p=parts(r[0]);let got=[];const line=h('div',{class:'line big'}),bank=h('div',{class:'chips'}),msg=h('p',{},'');
    shuffle(p).forEach(c=>bank.append(h('button',{class:'chip bn',onclick:e=>{e.currentTarget.disabled=true;got.push(c);line.textContent=got.join('');if(got.length===p.length){const ok=got.join('')===r[0];if(ok)reward(10);msg.textContent=ok?'Correct':'It is '+r[0];say(r[0])}}},c)));
    box.replaceChildren(D.pics[r[0]]?span('pic',D.pics[r[0]]):'',h('p',{},r[2]),btn('Hear it',()=>say(r[0])),line,bank,msg,btn('Clear',()=>{got=[];line.textContent='';[...bank.children].forEach(b=>b.disabled=false)},'alt'),btn('Next word',next))};next()}
function dictation(){title('Dictation','Listen and type the word in Bangla. Add a Bangla keyboard on your device first.');const box=h('div');main.append(box);
  const next=()=>{const r=pickN(allWords(),1)[0],i=h('input',{lang:'bn','aria-label':'Type what you hear',autocomplete:'off'}),msg=h('p',{},'');const check=()=>{const ok=i.value.trim().normalize('NFC')===r[0].normalize('NFC');if(ok)reward(20);msg.textContent=ok?`Correct: ${r[2]}`:`It is ${r[0]} (${r[2]})`};i.onkeydown=e=>{if(e.key==='Enter')check()};
    box.replaceChildren(btn('Hear',()=>say(r[0])),h('div',{},i),btn('Check',check),btn('Next word',next,'alt'),msg);say(r[0])};next()}
function memory(){title('Memory match','Find each picture and its word.');const box=h('div');main.append(box);
  const start=()=>{const set=pickN(PICS().filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i),8),tiles=shuffle(set.flatMap(([w,e])=>[[w,w],[w,e]]));let open=[],found=0,moves=0;const info=small('Moves: 0');
    box.replaceChildren(info,h('div',{class:'mem'},...tiles.map(([k,face])=>h('button',{class:'card',onclick:e=>{const c=e.currentTarget;if(open.length>1||c.textContent!=='?')return;c.replaceChildren(span('',face));open.push([c,k]);if(open.length<2)return;info.textContent='Moves: '+ ++moves;
      if(open[0][1]===open[1][1]){open.forEach(o=>o[0].classList.add('ok'));say(k);open=[];reward(5);if(++found===8)info.textContent=`Done in ${moves} moves!`}else setTimeout(()=>{open.forEach(o=>o[0].textContent='?');open=[]},900)}},'?'))),btn('New game',start,'alt'))};start()}
function flash(){title('Flashcards','Say it before you flip. Cards you miss come back.');const s=h('select',{'aria-label':'Theme'},...Object.keys(D.words).map(k=>h('option',{},k))),box=h('div');main.append(s,box);
  const start=()=>{const deck=shuffle(D.words[s.value]);const show=()=>{if(!deck.length){box.replaceChildren(h('h2',{},'Deck finished 🎉'),btn('Again',start));return}const r=deck[0];let back=false;
      const c=h('button',{class:'card flash',onclick:()=>{back=!back;draw();if(back)say(r[0])}}),draw=()=>c.replaceChildren(...(back?[span('big',r[0]),small(r[1]),small(r[2])]:[D.pics[r[0]]?span('big',D.pics[r[0]]):'',h('b',{},r[2]),small('Tap to flip')]));draw();
      box.replaceChildren(small(`${deck.length} cards left`),c,btn('I knew it',()=>{deck.shift();reward(2);show()}),btn('Again later',()=>{deck.push(deck.shift());show()},'alt'))};show()};s.onchange=start;start()}
function speedRound(){title('60-second sprint','How many words can you match before time runs out?');const box=h('div');main.append(box);let timer;
  const start=()=>{clearInterval(timer);let left=60,score=0;const clock=h('h2',{}),q=h('div');box.replaceChildren(clock,q);
    const ask=()=>{const set=pickN(allWords(),4),a=set[0];q.replaceChildren(h('div',{class:'big'},a[0]),grid(shuffle(set).map(o=>h('button',{class:'card',onclick:()=>{if(o===a){score++;reward(3)}else left-=3;ask()}},o[2]))))};
    const tick=()=>{if(!box.isConnected)return clearInterval(timer);clock.textContent=`${Math.max(left,0)}s · ${score} right`;if(left--<=0){clearInterval(timer);store.set('sprint',Math.max(score,store.get('sprint',0)));q.replaceChildren(h('h2',{},`Finished: ${score} · best ${store.get('sprint',0)}`),btn('Again',start))}};ask();tick();timer=setInterval(tick,1000)};
  box.append(btn('Start',start))}
const EXTRA=[['order','Sentence builder','🧱',order],['spell','Spell it','🔤',spell],['dictation','Dictation','⌨️',dictation],['memory','Memory match','🧠',memory],['flash','Flashcards','🃏',flash],['sprint','60-second sprint','⏱️',speedRound],['writing','Trace letters','✏️',pages.write],['quiz','Listening quiz','🏆',pages.quiz]];
function hub(){title('Practice',`${GAMES.length+EXTRA.length} games. ${store.get('xp',0)} XP · day streak ${store.get('streak',0)}`);
  main.append(grid([...GAMES,...EXTRA].map(([id,n,e])=>h('a',{class:'card',href:'#practice-'+id},span('pic',e),h('b',{},n)))))}
function compare(){title('Compare all dialects','Choose a sentence and see every region side by side.');speed();const s=h('select',{'aria-label':'Sentence'},...D.dialect.map((p,i)=>h('option',{value:i},p.en))),out=h('div');
  const draw=()=>{const p=D.dialect[s.value];out.replaceChildren(grid(D.dialectNames.map(([k,n])=>card(p.t[k],small(n),span('bn',p.t[k])))))};s.onchange=draw;main.append(' ',s,out);draw();
  main.append(h('div',{class:'note'},'Learner approximations in a Standard Bangla voice. Please confirm with a native speaker.'))}
