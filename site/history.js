// ---------- বাংলার ইতিহাস ----------
const TIMELINE=[
 ['c. 3rd century BCE','An inscription found at Mahasthangarh (Pundranagara) records an early city of North Bengal.'],
 ['c. 600–637','Shashanka rules Gauda, an early independent kingdom of Bengal.'],
 ['c. 750','Gopala founds the Pala dynasty, which rules for about four centuries and supports Buddhist learning.'],
 ['c. 781 onwards','The great monastery at Paharpur (Somapura Mahavihara) flourishes under King Dharmapala.'],
 ['12th century','The Sena dynasty rules Bengal.'],
 ['c. 1204','Bakhtiyar Khalji takes Nadia, beginning Turkic rule.'],
 ['1352','Shamsuddin Ilyas Shah unites Bengal as an independent sultanate.'],
 ['1494–1519','Alauddin Husain Shah’s reign, a high period for Bangla literature.'],
 ['1576','The Mughals defeat the last Karrani sultan and take Bengal.'],
 ['1610','Dhaka becomes the Mughal capital of Bengal.'],
 ['1757','Battle of Plassey: the East India Company defeats Nawab Siraj-ud-Daulah.'],
 ['1770','A great famine kills a very large part of the population.'],
 ['1793','The Permanent Settlement creates a class of zamindar landlords.'],
 ['1831','Titumir’s bamboo fort at Narkelbaria falls to British forces.'],
 ['1857','Revolt against Company rule; the British Crown takes over in 1858.'],
 ['1905','Bengal is partitioned; the Swadeshi movement rises.'],
 ['1911','The partition of Bengal is reversed.'],
 ['1913','Rabindranath Tagore wins the Nobel Prize in Literature.'],
 ['1943','The Bengal famine kills millions.'],
 ['1947','British rule ends; Bengal is divided and the east joins Pakistan.'],
 ['21 February 1952','Police fire on Language Movement protesters in Dhaka.'],
 ['1966','Sheikh Mujibur Rahman presents the Six-Point demand for autonomy.'],
 ['1969','A mass uprising forces President Ayub Khan from power.'],
 ['1970','The Awami League wins a majority in Pakistan’s general election.'],
 ['7 March 1971','Sheikh Mujib’s speech at the Racecourse calls the people to prepare for struggle.'],
 ['25–26 March 1971','The Pakistan army attacks in Dhaka; independence is declared.'],
 ['16 December 1971','Pakistani forces surrender in Dhaka. Victory Day.'],
 ['1972','Bangladesh adopts its constitution.'],
 ['August 1975','Sheikh Mujibur Rahman and most of his family are killed in a military coup.'],
 ['1977–1981','Ziaur Rahman is president until his assassination.'],
 ['1982–1990','General H. M. Ershad rules until a mass movement removes him.'],
 ['1991','Elections restore parliamentary government; Khaleda Zia becomes the first woman prime minister.'],
 ['1996–2001','Sheikh Hasina’s first term as prime minister.'],
 ['1999','UNESCO declares 21 February International Mother Language Day.'],
 ['2001–2006','Khaleda Zia’s government returns.'],
 ['2007–2008','A military-backed caretaker government holds power.'],
 ['2009–2024','Sheikh Hasina’s long second period in office.'],
 ['July–August 2024','A student-led mass uprising, met with deadly force, ends Hasina’s government on 5 August.'],
 ['August 2024','An interim government led by Muhammad Yunus takes office.'],
 ['February 2026','The BNP wins the general election on 12 February; Tarique Rahman becomes prime minister on 17 February.']];
const ERAS={
 'প্রাচীন বাংলা · Ancient':['বাংলার প্রাচীন জনপদগুলোর নাম ছিল পুণ্ড্র, বঙ্গ, গৌড়, সমতট, হরিকেল ও রাঢ়।','Early Bengal was a set of regions such as Pundra, Vanga, Gauda, Samatata, Harikela and Radha, not one state. Mahasthangarh and Wari-Bateshwar show early urban life and trade. Shashanka, and later the Palas and Senas, built larger kingdoms. The Charyapada songs come from this world.'],
 'সুলতানি ও মুঘল · Sultanate and Mughal':['সুলতানি আমলে বাংলা ভাষা রাজদরবারের পৃষ্ঠপোষকতা পায়।','Independent sultans supported Bangla writing, including retellings of the epics. Sufi and Vaishnava movements shaped popular faith and song. Under the Mughals, Bengal became one of the richest provinces, famous for muslin, silk and rice.'],
 'ঔপনিবেশিক যুগ · Colonial':['পলাশীর যুদ্ধের পর বাংলায় কোম্পানির শাসন শুরু হয়।','Company and then Crown rule changed land, trade and schooling. Famines were severe. The 19th century saw reformers such as Rammohan Roy, Vidyasagar and Begum Rokeya (early 20th century), a modern prose literature, and growing nationalist politics.'],
 'ভাষা আন্দোলন · Language Movement':['১৯৫২ সালের ২১শে ফেব্রুয়ারি রাষ্ট্রভাষা বাংলার দাবিতে ছাত্ররা প্রাণ দেন।','After 1947 the Pakistani government pushed Urdu as the only state language, although most Pakistanis spoke Bangla. On 21 February 1952 police fired on protesters; Salam, Barkat, Rafiq and Jabbar are among those remembered. Bangla became a state language in the 1956 constitution. The Shaheed Minar honours them.'],
 'মুক্তিযুদ্ধ · 1971':['১৯৭১ সালে নয় মাসের যুদ্ধে বাংলাদেশ স্বাধীন হয়।','After the army crackdown of 25 March, Bengalis fought a nine-month war, with a government formed at Mujibnagar and India joining in December. The toll is disputed: Bangladesh’s official figure is three million dead, while some researchers estimate far fewer. Around ten million refugees fled to India, and very many women suffered violence. Intellectuals were targeted in December.'],
 'স্বাধীন বাংলাদেশ · Since 1971':['স্বাধীনতার পর দেশ নানা রাজনৈতিক পরিবর্তনের মধ্য দিয়ে গেছে।','The country has moved between parliamentary government, military rule and caretaker or interim administrations. It has also grown a large garment industry and made big gains in schooling and health. Political events since 2024 are recent, and accounts of them are still debated.']};
function timeline(){title('বাংলার ইতিহাস','From early cities to today. Dates before 1200 are approximate.');const q=h('input',{type:'search',placeholder:'Search a year or event','aria-label':'Search history'}),out=h('ol',{class:'time'});
  const draw=()=>out.replaceChildren(...TIMELINE.filter(r=>r.join(' ').toLowerCase().includes(q.value.toLowerCase())).map(([y,t])=>h('li',{},h('b',{},y),h('span',{},t))));q.oninput=draw;main.append(q,out);draw()}
function eras(){title('যুগে যুগে · Era by era',T('প্রতিটি যুগের সংক্ষিপ্ত কথা, সঙ্গে সেকালের একটি ছবি।','A short account of each age, with a picture of the time.'));
  for(const[k,[bn,en]]of Object.entries(ERAS)){
    const pic=window.eraArt?window.eraArt(k):null;
    const d=h('details',{class:'card gap era'},h('summary',{},k));
    if(pic)d.append(pic);
    d.append(h('p',{class:'bn'},bn),h('p',{},en));
    main.append(d)}
  main.append(small(T('ছবিগুলো গীতির নিজের আঁকা — কোনো ছবি ধার করা হয়নি।','The pictures are drawn by গীতি itself; none is borrowed.')))}

// ---------- wire up the tabs ----------
delete LIB.books;delete LIB.history;
const traditions=()=>{title('Traditions (ধারা)','The main kinds of Bengali music.');main.append(grid(LIB_MUSIC[2][0][1].map(([t,d])=>h('div',{class:'card'},h('b',{},t),small(d)))))};
const LIB_MUSIC=LIB.music;delete LIB.music;
const L1=TABS.learn[1],words=Object.keys(D.words);
TABS.learn[1]=[sub('course','Course path',course),...L1.slice(0,L1.findIndex(x=>x.id==='greetings')),...L1.filter(x=>x.name in D.words),...L1.filter(x=>x.id==='sentences'),
  sub('grammar','Grammar',grammar,Object.values(D.grammar).flatMap(v=>v[1].map(r=>r[0]))),
  sub('situations','Real situations',lines('situations','', 'Real situations','Phrases for the market, travel, health and more.'),Object.values(D.situations).flat().map(r=>r[0])),
  sub('talk','Conversations',lines('dialogues','','Conversations','Listen, then take a role.',true),Object.values(D.dialogues).flat().map(r=>r[0])),
  sub('stories','Short stories',lines('stories','','Short stories','Read and listen.'),Object.values(D.stories).flat().map(r=>r[0]))];
TABS.dialects[1].unshift(sub('compare','Compare all',compare));
TABS.practice[1]=[sub('hub','All games',hub),...GAMES.map(([id,n,e,make])=>sub(id,n,mcq(id,n,'Ten questions.',make))),...EXTRA.map(([id,n,e,fn])=>sub(id,n,fn))];
const order_=['learn','practice','dialects'],old={...TABS};for(const k of Object.keys(TABS))delete TABS[k];
for(const k of order_)TABS[k]=old[k];
TABS.library=['Library',[sub('books','Books',books),...old.library[1].filter(x=>x.id in LIB)]];
TABS.music=['Music',[sub('mine','My music',myMusic),sub('harmonium','Harmonium',harmonium),sub('taal','Taal & tanpura',taal),sub('traditions','Traditions',traditions)]];
TABS.history=['History',[sub('timeline','Timeline',timeline),sub('eras','Era by era',eras),sub('quiz','Quiz',mcq('history','History quiz','Ten questions.',GAMES.find(g=>g[0]==='history')[3])),sub('notes','My history notes',writings('hnote','My history notes','Family memories, local history, what your elders told you.'))]];
TABS.uploads=['My uploads',[sub('words','Words',myWords),sub('books','Books',books),sub('music','Music',myMusic),sub('recordings','Recordings',myRecs),sub('photos','Photos',myPhotos),sub('writing','Writing',writings('note','My writing','Your own stories and poems.'))]];
TABS.voice=old.voice;
addEventListener('hashchange',()=>{urls.splice(0).forEach(u=>URL.revokeObjectURL(u));stopLoop();document.onkeydown=null});
