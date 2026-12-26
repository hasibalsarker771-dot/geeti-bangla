// ---------- the writers: a register of lives, and what each of them wrote ----------
const ERA=[['early','ঊনবিংশ শতক ও শতকের গোড়া','The nineteenth century and after'],
 ['mid','বিশ শতকের মাঝামাঝি','The middle of the twentieth century'],
 ['late','দেশভাগ ও একাত্তরের পরে','After Partition and 1971']];
const yr=y=>T(bn(String(y)),String(y)),wYears=w=>yr(w[3])+'–'+(w[4]?yr(w[4]):T('বর্তমান','present'));
const bookHere=t=>BOOKLIST.find(b=>b[1].normalize('NFC')===t.normalize('NFC'));
function writerRow(w){
  return h('a',{class:'wrow',href:'#library-writers',onclick:e=>{e.preventDefault();writerPage(w[0])}},
    h('b',{},T(w[1],w[2])),h('span',{class:'wyr'},wYears(w)),h('small',{},T(w[5],w[11])));
}
function writersPage(){
  title(T('লেখক','Writers'),T('বাংলা সাহিত্যের মানুষগুলো, জীবন, আর কে কী লিখেছেন। যাঁদের বই স্বত্বমুক্ত, তাঁদের বই এখানেই পুরোটা পড়া যায়।','The people of Bangla literature, their lives and their work. Where a writer\u2019s books are out of copyright, the whole book is here to read.'));
  const q=h('input',{type:'search',placeholder:T('নাম বা বইয়ের নাম','A name, or the name of a book'),'aria-label':T('লেখক খুঁজুন','Search writers')});
  const out=h('div',{});
  let few=false;const tick=h('button',{class:'btn alt','aria-pressed':'false',onclick:()=>{few=!few;tick.setAttribute('aria-pressed',String(few));tick.textContent=few?T('সব লেখক দেখুন','Show every writer'):T('যাঁদের কথা কম বলা হয়','Seldom spoken of');show()}},T('যাঁদের কথা কম বলা হয়','Seldom spoken of'));
  const show=()=>{const f=q.value.trim().normalize('NFC').toLowerCase();
    out.replaceChildren(...ERA.flatMap(([k,bnm,en])=>{
      const l=WRITERS.filter(w=>w[6]===k&&(!few||w[12])&&(!f||(w[1]+' '+w[2]+' '+w[9].map(x=>x[0]+' '+x[2]).join(' ')).normalize('NFC').toLowerCase().includes(f)));
      return l.length?[h('div',{class:'eraband'},h('b',{},T(bnm,en)),h('i',{})),h('div',{class:'wlist'},...l.map(writerRow))]:[]}));
    if(!out.children.length)out.append(h('p',{},T('কাউকে পাওয়া গেল না।','No one by that name.')))};
  q.oninput=show;main.append(h('div',{class:'seekbox'},q),h('p',{},tick));show();main.append(out);
  main.append(h('p',{class:'fine'},T('যাঁদের লেখা এখনো স্বত্বাধীন, তাঁদের বইয়ের নাম ও সাল এখানে আছে, লেখা নেই, বইটি প্রকাশক বা গ্রন্থাগার থেকে নিতে হবে।','For writers still in copyright, the titles and years are listed but not the text: those books come from their publisher or a library.')));
}
function writerPage(id){
  const w=WRITERS.find(x=>x[0]===id);if(!w)return writersPage();
  main.replaceChildren();document.body.classList.add('reading');
  main.append(btn(T('সব লেখক','All writers'),()=>{document.body.classList.remove('reading');writersPage();scrollTo(0,0)},'alt'));
  main.append(h('header',{class:'whead'},h('h1',{},T(w[1],w[2])),h('p',{class:'wmeta'},wYears(w)+' · '+T(w[5],w[11]))));
  main.append(h('article',{class:'wlife'},...T(w[7],w[8]).split('\n').map(p=>h('p',{},p))));
  const rows=w[9].map(([t,y,ten,nb,ne])=>{const b=bookHere(t),name=T(t,ten||t);
    return h('div',{class:'wwork'},h('span',{class:'wy'},y?yr(y):''),
      b?h('a',{href:'#library-books',onclick:async e=>{e.preventDefault();document.body.classList.remove('reading');reader(b[0],b[1],await loadBook(b[0]),()=>writerPage(id))}},name)
       :h('span',{},name,nb?h('small',{class:'wn'},T(nb,ne)):''),
      b?h('small',{},T('এখানে পড়ুন','Read here')):'')});
  main.append(h('h2',{},T('যা লিখেছেন','The work')),h('div',{class:'wworks'},...rows));
  const mine=BOOKLIST.filter(b=>b[2].normalize('NFC')===w[1].normalize('NFC'));
  if(mine.length){main.append(h('h2',{},T('গ্রন্থাগারে তাঁর বই','In the library here')),h('div',{class:'shelf'},...mine.map(b=>cover(b,()=>writerPage(id)))))}
  main.append(h('div',{class:'wgo'},
    h('a',{href:'#find',onclick:e=>{e.preventDefault();document.body.classList.remove('reading');location.hash='find';setTimeout(()=>{const i=document.querySelector('#world input[type=search]');if(i){i.value=w[1];i.dispatchEvent(new Event('input'))}},80)}},T('গীতির ভেতরে খুঁজুন','Search inside গীতি')),
    h('a',{href:'#library-room',onclick:e=>{e.preventDefault();readWiki(w[1],()=>writerPage(id))}},T('পাঠঘরে দেখুন','Look in the reading room')),
    w[10]?'':h('small',{},T('এই লেখকের লেখা এখনো স্বত্বাধীন, তাই এখানে রাখা হয়নি।','This writer is still in copyright, so the text is not kept here.'))));
  scrollTo(0,0);
}
TABS.library[1].push(sub('writers',T('লেখক','Writers'),writersPage));
