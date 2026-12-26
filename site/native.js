// ---------- for native and heritage speakers ----------
const R=t=>t.trim().split('\n').map(l=>l.split('|'));
const NAT={
prov:R(`অতি লোভে তাঁতি নষ্ট|অতিরিক্ত লোভ সর্বনাশ আনে|Too much greed ruins you
অল্প বিদ্যা ভয়ংকরী|কম জানা বিপজ্জনক|A little learning is dangerous
যেমন কর্ম তেমন ফল|কাজ অনুযায়ী ফল মেলে|You reap what you sow
চোরে চোরে মাসতুতো ভাই|মন্দ লোকেরা পরস্পরের সহায়|Rogues stick together
নাচতে না জানলে উঠান বাঁকা|নিজের দোষ অন্যের ঘাড়ে চাপানো|A bad workman blames his tools
দশের লাঠি একের বোঝা|মিলেমিশে করলে কাজ সহজ|Many hands make light work
গাছে কাঁঠাল গোঁফে তেল|আগেভাগে অতিরিক্ত আশা|Counting chickens before they hatch
অতি চালাকের গলায় দড়ি|বেশি চালাকি বিপদ ডাকে|Too clever for your own good
ঝোপ বুঝে কোপ মারা|সুযোগ বুঝে কাজ করা|Strike when the moment is right
তেলা মাথায় তেল দেওয়া|যার আছে তাকেই আরও দেওয়া|Giving to those who already have
চকচক করলেই সোনা হয় না|বাইরের রূপে সত্য বোঝা যায় না|All that glitters is not gold
সবুরে মেওয়া ফলে|ধৈর্য ধরলে সুফল মেলে|Patience bears fruit
কষ্ট না করলে কেষ্ট মেলে না|পরিশ্রম ছাড়া সাফল্য নেই|No pain, no gain
পাগলে কী না বলে ছাগলে কী না খায়|বোকার কথায় কান দিতে নেই|Ignore foolish talk
ধরি মাছ না ছুঁই পানি|দায় না নিয়ে লাভ চাওয়া|Wanting the gain without the risk
বিনা মেঘে বজ্রপাত|হঠাৎ বিপদ|A bolt from the blue
যত গর্জে তত বর্ষে না|হাঁকডাক বেশি, কাজ কম|Barking dogs seldom bite
ঘরপোড়া গরু সিঁদুরে মেঘ দেখলে ডরায়|একবার ঠকলে সহজেই ভয় হয়|Once bitten, twice shy`),
idiom:R(`অক্কা পাওয়া|মারা যাওয়া|to die (informal)
অগাধ জলের মাছ|খুব চতুর লোক|a very cunning person
অরণ্যে রোদন|নিষ্ফল আবেদন|crying in the wilderness
আকাশ কুসুম|অসম্ভব কল্পনা|a castle in the air
আকাশ থেকে পড়া|খুব অবাক হওয়া|to be astonished
আদায় কাঁচকলায়|শত্রুতার সম্পর্ক|at daggers drawn
আষাঢ়ে গল্প|আজগুবি গল্প|a tall tale
ইঁচড়ে পাকা|অকালপক্ব|precocious
উত্তম মধ্যম|প্রহার|a beating
কলুর বলদ|একটানা খেটে যাওয়া লোক|a drudge
কাঠের পুতুল|নির্জীব, অন্যের কথায় চলা লোক|a puppet
গোবর গণেশ|বোকা, অকর্মণ্য|a dull person
চোখের বালি|অপ্রিয় ব্যক্তি|an eyesore
চোখে সরষে ফুল দেখা|বিপদে দিশেহারা হওয়া|to be dazed by trouble
ডুমুরের ফুল|যাকে সহজে দেখা যায় না|a rare sight
তাসের ঘর|ক্ষণস্থায়ী জিনিস|a house of cards
দুধের মাছি|সুসময়ের বন্ধু|a fair-weather friend
পুকুর চুরি|বড় রকমের চুরি|large-scale theft
বইয়ের পোকা|খুব পড়ুয়া লোক|a bookworm
বাঁ হাতের ব্যাপার|ঘুষ|a bribe
ভিজে বিড়াল|ভালোমানুষ সাজা কপট লোক|a hypocrite who looks harmless
মাটির মানুষ|নিরীহ লোক|a gentle, humble person
সোনায় সোহাগা|চমৎকার মিল|a perfect match`),
opp:R(`আলো|অন্ধকার|light / dark
দিন|রাত|day / night
সুখ|দুঃখ|joy / sorrow
জয়|পরাজয়|victory / defeat
ধনী|গরিব|rich / poor
উঁচু|নিচু|high / low
আগে|পরে|before / after
সত্য|মিথ্যা|truth / lie
বন্ধু|শত্রু|friend / enemy
শুরু|শেষ|start / end
জন্ম|মৃত্যু|birth / death
লাভ|ক্ষতি|profit / loss
কঠিন|সহজ|hard / easy
ভারী|হালকা|heavy / light
স্বাধীন|পরাধীন|free / subject
আয়|ব্যয়|income / expense
আকাশ|পাতাল|sky / underworld
সাহসী|ভীরু|brave / timid
উপকার|অপকার|help / harm
অনুকূল|প্রতিকূল|favourable / adverse`),
syn:R(`সূর্য|রবি, ভানু, দিবাকর, তপন|sun
চাঁদ|চন্দ্র, শশী, সুধাকর|moon
জল|পানি, নীর, সলিল, বারি|water
পৃথিবী|ধরণী, ধরা, বসুধা, মেদিনী|earth
আকাশ|গগন, অম্বর, নভ, আসমান|sky
নদী|তটিনী, তরঙ্গিণী, স্রোতস্বিনী|river
পাখি|বিহঙ্গ, খগ, পক্ষী|bird
ফুল|পুষ্প, কুসুম, প্রসূন|flower
বাতাস|বায়ু, পবন, সমীরণ, হাওয়া|wind
আগুন|অগ্নি, অনল, বহ্নি, পাবক|fire
সাগর|সমুদ্র, সিন্ধু, পারাবার, জলধি|sea
পাহাড়|পর্বত, গিরি, অচল, শৈল|mountain
বন|অরণ্য, কানন, জঙ্গল, বিপিন|forest
রাত|রজনী, নিশি, যামিনী, রাত্রি|night
চোখ|নয়ন, নেত্র, লোচন, আঁখি|eye
মা|জননী, মাতা, গর্ভধারিণী|mother`),
one:R(`যা বলা হয়নি|অনুক্ত|unsaid
যার তুলনা নেই|অতুলনীয়|incomparable
যা সহজে পাওয়া যায় না|দুর্লভ|rare
যার শত্রু জন্মায়নি|অজাতশত্রু|one without enemies
যা আগে ছিল এখন নেই|ভূতপূর্ব|former
উপকারীর উপকার স্বীকার করে যে|কৃতজ্ঞ|grateful
উপকারীর উপকার স্বীকার করে না যে|অকৃতজ্ঞ|ungrateful
যে উপকারীর অপকার করে|কৃতঘ্ন|treacherous
যা জলে ও স্থলে চলে|উভচর|amphibious
আকাশে চরে যে|খেচর|sky-going
যা দমন করা যায় না|অদম্য|irrepressible
যা চিন্তা করা যায় না|অচিন্তনীয়|unthinkable
জানার ইচ্ছা|জিজ্ঞাসা|desire to know
একই মায়ের সন্তান|সহোদর|sibling
যা কষ্টে জয় করা যায়|দুর্জয়|hard to conquer`),
spelling:R(`ভুল|ভূল|mistake
মুহূর্ত|মুহুর্ত|moment
শ্রদ্ধাঞ্জলি|শ্রদ্ধাঞ্জলী|tribute
উজ্জ্বল|উজ্বল|bright
সান্ত্বনা|সান্তনা|comfort
কৌতূহল|কৌতুহল|curiosity
দূষণ|দুষণ|pollution
নিরীহ|নিরিহ|innocent
পিপীলিকা|পিপিলিকা|ant
মনীষী|মনিষী|great thinker
স্বায়ত্তশাসন|স্বায়ত্বশাসন|self-rule
ব্যাকরণ|ব্যকরণ|grammar
ভৌগোলিক|ভৌগলিক|geographical
শারীরিক|শারিরীক|physical
পরিষ্কার|পরিস্কার|clean
পুরস্কার|পুরষ্কার|prize
অপরাহ্ণ|অপরাহ্ন|afternoon
আকাঙ্ক্ষা|আকাঙ্খা|desire
উচ্ছ্বাস|উচ্ছাস|exuberance`),
sadhu:R(`তাহারা যাইতেছে|তারা যাচ্ছে|They are going
আমি ভাত খাইয়াছি|আমি ভাত খেয়েছি|I have eaten rice
তিনি বলিলেন|তিনি বললেন|He said
তাহাকে দেখিয়া আসিলাম|তাকে দেখে এলাম|I came back after seeing him
বালকটি পড়িতেছিল|বালকটি পড়ছিল|The boy was reading
যাহা চাহিবে তাহাই পাইবে|যা চাইবে তা-ই পাবে|You will get what you ask for`)};
const natList=(key,head,intro,l1,l2)=>()=>{title(head,intro);const q=h('input',{type:'search',placeholder:'Search','aria-label':'Search'}),out=h('div');
  const draw=()=>out.replaceChildren(...NAT[key].filter(r=>r.join(' ').toLowerCase().includes(q.value.trim().toLowerCase())).map(r=>h('button',{class:'card gap',onclick:e=>say(r[0],e.currentTarget)},span('bn',(l1||'')+r[0]),h('span',{class:'bn2'},(l2||'')+r[1]),small(r[2]))));q.oninput=draw;main.append(q,out);draw()};
const natGames=[['nprov','প্রবাদের অর্থ',()=>Q(NAT.prov,'প্রবাদটির অর্থ কী?')],['nidiom','বাগধারার অর্থ',()=>Q(NAT.idiom,'বাগধারাটির অর্থ কী?')],['nopp','বিপরীত শব্দ',()=>Q(NAT.opp,'বিপরীত শব্দ কোনটি?')],['nsyn','সমার্থক শব্দ',()=>Q(NAT.syn.map(r=>[r[0],pickN(r[1].split(', '),1)[0]]),'সমার্থক শব্দ কোনটি?')],['none','এক কথায় প্রকাশ',()=>Q(NAT.one,'এক কথায় কী?')],
  ['nspell','শুদ্ধ বানান',()=>pickN(NAT.spelling,10).map(r=>({ask:`কোনটি শুদ্ধ? (${r[2]})`,answer:r[0],options:shuffle([r[0],r[1]])}))],['nsadhu','সাধু থেকে চলিত',()=>Q(NAT.sadhu,'চলিত রূপ কোনটি?')]];
TABS.native=['বাংলা চর্চা',[sub('prov','প্রবাদ',natList('prov','প্রবাদ-প্রবচন','Proverbs, their meaning in Bangla and English.')),sub('idiom','বাগধারা',natList('idiom','বাগধারা','Idioms every fluent speaker knows.')),sub('opp','বিপরীত শব্দ',natList('opp','বিপরীত শব্দ','Opposites.','','↔ ')),sub('syn','সমার্থক শব্দ',natList('syn','সমার্থক শব্দ','Synonyms, including literary ones.','','= ')),sub('one','এক কথায় প্রকাশ',natList('one','এক কথায় প্রকাশ','One word for a phrase.','','→ ')),
  sub('spelling','শুদ্ধ বানান',natList('spelling','শুদ্ধ বানান','Often misspelled words. The form marked is wrong.','','')),sub('sadhu','সাধু ও চলিত',natList('sadhu','সাধু ও চলিত ভাষা','Older formal prose beside modern usage: needed for the classics in the library.','সাধু: ','চলিত: ')),
  ...natGames.map(([id,n,f])=>sub(id,''+n,mcq(id,n,'দশটি প্রশ্ন',f)))]];

// dictionary over everything in the app
function dictionary(){title('Dictionary (অভিধান)','Search Bangla, romanized Bangla or English.');const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const rows=[...allWords().map(r=>[r[0],r[2],r[1]]),...D.numbers.map(r=>[r[1],String(r[2]),r[0]]),...sentences().map(r=>[r[0],r.at(-1),'']),...NAT.prov.map(r=>[r[0],r[2],r[1]]),...NAT.idiom.map(r=>[r[0],r[2],r[1]]),...NAT.syn.map(r=>[r[0],r[2],r[1]])];
  const q=h('input',{type:'search',placeholder:'water, pani, পানি…','aria-label':'Search the dictionary'}),out=h('div');
  const draw=async()=>{const f=flat(q.value.trim()),own=(await allItems('word').catch(()=>[])).map(x=>[x.name,x.meaning,'My word']),all=[...own,...rows],m=f?all.filter(r=>flat(r.join(' ')).includes(f)):all;
    out.replaceChildren(small(`${m.length} entries`),grid(m.slice(0,60).map(r=>card(r[0],span('bn',r[0]),small(r[2]),small(r[1])))))};q.oninput=draw;main.append(q,out);draw()}
TABS.learn[1].splice(1,0,sub('dictionary','Dictionary',dictionary));
{const o={...TABS};for(const k of Object.keys(TABS))delete TABS[k];for(const k of['learn','practice','native','dialects','library','music','history','uploads','voice'])TABS[k]=o[k]}

// ---------- interface language: English or Bangla ----------
const BN={"Texts from the bongboi public-domain collection (github.com/eedeidk/bongboi), shared under CC BY-NC 4.0: free, non-commercial use with credit.":"বইয়ের পাঠ: bongboi সংগ্রহ (github.com/eedeidk/bongboi), CC BY-NC 4.0 — কৃতজ্ঞতা স্বীকার করে অবাণিজ্যিক ব্যবহারে মুক্ত।","Where would you hear it this way?":"এভাবে কোথায় শুনবেন?","Alankar 1":"অলংকার ১","Alankar 2":"অলংকার ২","Alankar 3":"অলংকার ৩","Questions and negatives":"প্রশ্ন ও নেতিবাচক","Everyday phrases":"প্রতিদিনের কথা","Play sound":"শুনুন","Which sound is this?":"এটি কোন ধ্বনি?","Which letters are joined here?":"এখানে কোন কোন বর্ণ জোড়া?","Listen carefully. Which one?":"মন দিয়ে শুনুন। কোনটি?","Say this number in Bangla.":"সংখ্যাটি বাংলায় বলুন।","Add them up.":"যোগ করুন।","Which letter does it start with?":"কোন বর্ণ দিয়ে শুরু?","When was this?":"এটি কবে?","Not enough items yet.":"এখনো যথেষ্ট কিছু জমেনি।","New game":"নতুন খেলা","I knew it":"জানতাম","Again later":"পরে আবার","Start over":"আবার শুরু","Record tune":"সুর রেকর্ড করুন","Play my tune":"আমার সুর শুনুন","No tune saved yet":"এখনো কোনো সুর রাখা হয়নি","Aroh (up)":"আরোহ","Abaroh (down)":"অবরোহ","Start taal":"তাল শুরু","Stop taal":"তাল থামান","Tanpura drone":"তানপুরা","Play or stop the drone":"তানপুরা চালু বা বন্ধ","Practice patterns (সারগম)":"সারগম অনুশীলন","Picture (optional)":"ছবি (ইচ্ছে হলে)","Your voice (optional)":"আপনার কণ্ঠ (ইচ্ছে হলে)","Add card":"কার্ড যোগ করুন","Add many at once":"একসঙ্গে অনেকগুলো","Or upload text files":"অথবা লেখা ফাইল দিন","Upload my recordings":"আমার রেকর্ডিং দিন","Upload my photos":"আমার ছবি দিন","Upload my writing":"আমার লেখা দিন","Upload books":"বই দিন","Upload music":"গান দিন","Nothing yet.":"এখনো কিছু নেই।","Record your own voice":"নিজের কণ্ঠ রেকর্ড করুন","Role play: hide every second line":"অভিনয়: এক লাইন পরপর ঢেকে রাখুন","Pronouns":"সর্বনাম","Possessives":"সম্বন্ধ পদ","Postpositions":"অনুসর্গ","Counting things":"গণনা","Ongoing and completed":"চলমান ও সম্পন্ন","Requests and commands":"অনুরোধ ও আদেশ","Tap to hear":"শুনতে চাপুন","Tap to hear.":"শুনতে চাপুন।","Standard (Bangladesh)":"প্রমিত (বাংলাদেশ)","Standard":"প্রমিত","Films":"চলচ্চিত্র","Early and medieval":"প্রাচীন ও মধ্যযুগ","Modern":"আধুনিক","Traditions":"ধারা","Collections":"সংগ্রহ","Classics":"চিরায়ত","Libraries":"গ্রন্থাগার","Archives":"মহাফেজখানা","Read more":"আরও পড়ুন","Learn more":"আরও জানুন","Timeline":"কালপঞ্জি","entries":"টি শব্দ","Letters":"বর্ণ","Words":"শব্দ","Numbers":"সংখ্যা","Play both":"দুটোই শুনুন","Done!":"শেষ!","Export voices.js":"voices.js নামান","Test":"পরীক্ষা","Kitchen":"রান্নাঘর","Meals":"খাবারদাবার","Weather":"আবহাওয়া","Jobs":"পেশা","Health":"স্বাস্থ্য","Time":"সময়","Directions":"দিক","Farm":"কৃষি","Birds and fish":"পাখি ও মাছ","Festivals":"উৎসব","Phone and internet":"ফোন ও ইন্টারনেট","Actions":"কাজ","Opposites":"বিপরীত","More family":"আত্মীয়স্বজন","Language":"ভাষা","On the phone":"ফোনে","At a restaurant":"রেস্তোরাঁয়","Getting around":"চলাফেরা","Emergency":"জরুরি অবস্থা","Making friends":"বন্ধুত্ব","With grandparents":"দাদা-নানার সাথে","At school":"বিদ্যালয়ে","Renting a home":"বাসা ভাড়া",'Home':'প্রচ্ছদ','Learn':'শেখা','Practice':'অনুশীলন','Dialects':'উপভাষা','Library':'গ্রন্থাগার','Music':'সংগীত','My uploads':'আমার সংগ্রহ','Voice':'কণ্ঠ','Hear it, say it, write it':'শুনুন, বলুন, লিখুন',
'Course path':'পাঠক্রম','Your course':'আপনার পাঠক্রম','Dictionary':'অভিধান','Vowels':'স্বরবর্ণ','Consonants':'ব্যঞ্জনবর্ণ','Vowel signs':'কার চিহ্ন','Joined letters':'যুক্তবর্ণ','Pronunciation':'উচ্চারণ','Numbers':'সংখ্যা','Greetings':'সম্ভাষণ','Family':'পরিবার','Food':'খাবার','Daily life':'দৈনন্দিন জীবন','Colours & days':'রং ও দিন','Animals':'প্রাণী','Body':'শরীর','Fruits and vegetables':'ফল ও সবজি','House':'বাড়ি','School':'বিদ্যালয়','Nature':'প্রকৃতি','Verbs':'ক্রিয়া','Describing words':'বিশেষণ','Feelings':'অনুভূতি','Clothes':'পোশাক','Travel and places':'ভ্রমণ ও স্থান','Question words':'প্রশ্নবাচক শব্দ','Months and seasons':'মাস ও ঋতু','Sentence making':'বাক্য গঠন','Grammar':'ব্যাকরণ','Real situations':'বাস্তব পরিস্থিতি','Conversations':'কথোপকথন','Short stories':'ছোট গল্প',
'All games':'সব খেলা','Practice':'অনুশীলন','Letter → sound':'বর্ণ → ধ্বনি','Hear → letter':'শুনে → বর্ণ','Close sounds':'কাছাকাছি ধ্বনি','Hear → word':'শুনে → শব্দ','Hear → meaning':'শুনে → অর্থ','Word → meaning':'শব্দ → অর্থ','Meaning → word':'অর্থ → শব্দ','Picture → word':'ছবি → শব্দ','Word → picture':'শব্দ → ছবি','Bangla sums':'বাংলা যোগ','Verb forms':'ক্রিয়ার রূপ','Sentence → English':'বাক্য → ইংরেজি','English → Bangla':'ইংরেজি → বাংলা','Missing word':'শূন্যস্থান পূরণ','First letter':'প্রথম বর্ণ','Dialect detective':'উপভাষা চিনুন','My words':'আমার শব্দ','History quiz':'ইতিহাস কুইজ','Sentence builder':'বাক্য সাজান','Spell it':'বানান করুন','Dictation':'শ্রুতিলিখন','Memory match':'স্মৃতির খেলা','Flashcards':'শব্দ কার্ড','60-second sprint':'৬০ সেকেন্ডের দৌড়','Trace letters':'বর্ণ লেখা','Listening quiz':'শোনার কুইজ',
'Compare all':'সব তুলনা','North Bangladesh':'উত্তর বাংলাদেশ','East and Southeast':'পূর্ব ও দক্ষিণ-পূর্ব','Central':'মধ্যাঞ্চল','South and Southwest':'দক্ষিণ ও দক্ষিণ-পশ্চিম','West Bengal':'পশ্চিমবঙ্গ','Books':'বই','Poetry':'কবিতা','Recordings':'রেকর্ডিং','Film and theatre':'চলচ্চিত্র ও নাটক','My music':'আমার সংগীত','Harmonium':'হারমোনিয়াম','Taal & tanpura':'তাল ও তানপুরা','Traditions':'ধারা','Timeline':'কালপঞ্জি','History':'ইতিহাস','Title':'শিরোনাম','Family memories, local history, what your elders told you.':'পরিবারের স্মৃতি, এলাকার ইতিহাস, বড়দের মুখে শোনা কথা।','Era by era':'যুগে যুগে','Quiz':'কুইজ','My history notes':'আমার ইতিহাস লেখা','Words':'শব্দ','Music':'সংগীত','Photos':'ছবি','Writing':'লেখা','Voice studio':'কণ্ঠ স্টুডিও',
'Study':'পড়ুন','Practise':'অনুশীলন','Next':'পরের','Next word':'পরের শব্দ','Next':'পরের','Play again':'আবার খেলুন','Again':'আবার','Play all':'সব শুনুন','Play sound':'শুনুন','Hear it':'শুনুন','Hear':'শুনুন','Stop':'থামুন','Start':'শুরু','Check':'যাচাই','Clear':'মুছুন','Start over':'আবার শুরু','Remove':'সরান','Read':'পড়ুন','Save':'সংরক্ষণ','Open':'খুলুন','Upload books':'বই আপলোড করুন','Upload music':'সংগীত আপলোড করুন','Your books':'আপনার বই','Classic books in Bengali':'চিরায়ত বাংলা বই','Tap to choose, or drag files here':'ফাইল বাছতে চাপুন, বা এখানে টেনে আনুন','I knew it':'জানতাম','Again later':'পরে আবার','Tap to flip':'উল্টাতে চাপুন','Your course at a glance':'এক নজরে','Learn Bengali, from অ to conversation':'বাংলা শিখুন, অ থেকে কথোপকথন','Install app':'অ্যাপ নিন','All books':'সব বই','Previous':'আগের','Profile':'প্রোফাইল','Tap a letter, then the example word under it.':'অক্ষরে চাপুন, তারপর নিচের শব্দে।','Tap to hear.':'শুনতে চাপুন।','How each vowel looks when joined to ক.':'ক-এর সঙ্গে প্রতিটি কার দেখতে যেমন।','Common conjuncts with an example.':'প্রচলিত যুক্তবর্ণ, উদাহরণসহ।','Full books to read here, and your own uploads.':'এখানেই পড়ার মতো পুরো বই, আর আপনার আপলোড।','Nothing yet. Add a book and it appears here.':'এখনো কিছু নেই। বই যোগ করলে এখানে দেখা যাবে।','Speed: Slow':'গতি: ধীর','Speed: Relaxed':'গতি: মাঝারি','Speed: Normal':'গতি: স্বাভাবিক','Search title or author':'বই বা লেখকের নাম','Search':'খুঁজুন','Search a year or event':'সাল বা ঘটনা খুঁজুন','Search this shelf':'এই তাকে খুঁজুন','Ten questions.':'দশটি প্রশ্ন।','From early cities to today. Dates before 1200 are approximate.':'প্রাচীন নগর থেকে আজ। ১২০০ সালের আগের তারিখ আনুমানিক।','A short account of each age.':'প্রতিটি যুগের ছোট বিবরণ।','13 units in order. Study, then score 80% or more in the unit game to earn the star.':'পরপর ১৩টি ধাপ। পড়ুন, তারপর খেলায় ৮০% পেলে তারকা।','Search Bangla, romanized Bangla or English.':'বাংলা, রোমান হরফ বা ইংরেজিতে খুঁজুন।','Proverbs, their meaning in Bangla and English.':'প্রবাদ, বাংলা ও ইংরেজি অর্থসহ।','Idioms every fluent speaker knows.':'সাবলীল বক্তার জানা বাগধারা।','Opposites.':'বিপরীত অর্থের শব্দ।','Synonyms, including literary ones.':'সমার্থক শব্দ, সাহিত্যিক রূপসহ।','One word for a phrase.':'পুরো কথার বদলে এক শব্দ।','Often misspelled words. The second form is wrong.':'যেসব বানানে প্রায়ই ভুল হয়।','Older formal prose beside modern usage: needed for the classics in the library.':'পুরোনো সাধু রূপের পাশে চলিত রূপ।','Pick a region and compare it with Standard Bangla.':'অঞ্চল বেছে প্রমিত বাংলার সঙ্গে মেলান।','Choose a sentence and see every region side by side.':'একটি বাক্য বেছে সব অঞ্চলের রূপ দেখুন।','Learner approximations, read by a Standard Bangla voice without local tone or accent. Please confirm with a native speaker.':'আনুমানিক রূপ, প্রমিত কণ্ঠে পড়া। স্থানীয় বক্তার কাছে যাচাই করুন।','Learner approximations in a Standard Bangla voice. Please confirm with a native speaker.':'আনুমানিক রূপ, প্রমিত কণ্ঠে পড়া। স্থানীয় বক্তার কাছে যাচাই করুন।','Upload songs or recitations. They are listed here and play one after another.':'গান বা আবৃত্তি আপলোড করুন। এখানে তালিকায় থাকবে, একটির পর একটি বাজবে।','No music yet.':'এখনো কোনো গান নেই।','Play':'বাজান','Correct':'সঠিক','Record':'রেকর্ড','Listen, then take a role.':'শুনুন, তারপর একটি চরিত্র নিন।','Read and listen.':'পড়ুন ও শুনুন।','Phrases for the market, travel, health and more.':'বাজার, ভ্রমণ, স্বাস্থ্য ও আরও অনেক কিছুর বাক্য।','What does this word mean?':'এই শব্দের অর্থ কী?','Which Bangla word?':'কোন বাংলা শব্দ?','What is in the picture?':'ছবিতে কী আছে?','Pick the picture.':'ঠিক ছবিটি বাছুন।','Which word did you hear?':'কোন শব্দ শুনলেন?','Which letter did you hear?':'কোন অক্ষর শুনলেন?','How is this letter read?':'অক্ষরটি কীভাবে পড়ে?','What does it say?':'বাক্যটির অর্থ কী?','What does it mean?':'এর অর্থ কী?','Choose the Bangla sentence.':'বাংলা বাক্যটি বাছুন।','My recordings':'আমার রেকর্ডিং','My photos':'আমার ছবি','My writing':'আমার লেখা','Shadhu':'সাধু','Greetings and family':'সম্ভাষণ ও পরিবার','Food and daily life':'খাবার ও দৈনন্দিন জীবন','Sentences':'বাক্য','Stories':'গল্প','Kolkata (West Bengal)':'কলকাতা (পশ্চিমবঙ্গ)','Chittagong':'চট্টগ্রাম','Sylhet':'সিলেট','Noakhali':'নোয়াখালী','Barishal':'বরিশাল','Rajshahi (Varendri)':'রাজশাহী (বরেন্দ্রী)','Rangpur':'রংপুর','Mymensingh':'ময়মনসিংহ','Old Dhaka':'পুরান ঢাকা','Cumilla':'কুমিল্লা','Faridpur':'ফরিদপুর','Pabna':'পাবনা','Bogura':'বগুড়া','Khulna–Jashore':'খুলনা–যশোর','Murshidabad':'মুর্শিদাবাদ','Medinipur':'মেদিনীপুর','Manbhum (Purulia)':'মানভূম (পুরুলিয়া)','Barak Valley (Silchar)':'বরাক উপত্যকা (শিলচর)','Standard':'প্রমিত'};
let ui=store.get('ui',/^bn/i.test(navigator.language||'')?'bn':'en');
const BNP=[[/^[“"](.+)[”"] Where would you hear it this way\?$/,m=>`“${m[1]}” — এভাবে কোথায় শুনবেন?`],[/^Question (\d+) of (\d+)$/,m=>`প্রশ্ন ${bn(m[1])}/${bn(m[2])}`],[/^(\d+) cards left$/,m=>`আরও ${bn(m[1])}টি কার্ড`],[/^Moves: (\d+)$/,m=>`চাল: ${bn(m[1])}`],[/^Score: (\d+)\/(\d+)$/,m=>`ফল: ${bn(m[1])}/${bn(m[2])}`],[/^(\d+) of (\d+) recorded$/,m=>`${bn(m[2])}টির মধ্যে ${bn(m[1])}টি রেকর্ড করা`],[/^(\d+) entries$/,m=>`${bn(m[1])}টি শব্দ`],[/^Added (\d+)\.(.*)$/,m=>`${bn(m[1])}টি যোগ হয়েছে।`]];
const bn=s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const bnOf=t=>{if(BN[t])return BN[t];for(const[r,f]of BNP){const m=r.exec(t);if(m)return f(m)}};
const tr=n=>{if(ui!=='bn')return;const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const t=bnOf(x.data.trim());if(t&&x.data!==t&&!x.parentElement.closest('.reader'))x.data=t}n.querySelectorAll?.('[placeholder]').forEach(e=>{const t=bnOf(e.placeholder);if(t)e.placeholder=t});if(n.placeholder&&bnOf(n.placeholder))n.placeholder=bnOf(n.placeholder)};
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===3?tr(n.parentElement||document.body):tr(n)))).observe(document.body,{childList:true,subtree:true});
const lang=btn(ui==='bn'?'English':'বাংলা',()=>{store.set('ui',ui==='bn'?'en':'bn');location.reload()});lang.id='lang';$('#tools').append(lang);document.documentElement.lang=ui;tr(document.body);
