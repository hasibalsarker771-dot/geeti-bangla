// ---------- library: listening room, directory of Bangla resources, people and places ----------
const mediaUrl=m=>{const f=encodeURIComponent(m[3]);return[`https://upload.wikimedia.org/wikipedia/commons/transcoded/${m[4]}/${f}/${f}.mp3`,`https://upload.wikimedia.org/wikipedia/commons/${m[4]}/${f}`,`https://commons.wikimedia.org/wiki/File:${f}`]};
const SECT={voice:[['রবীন্দ্রনাথের নিজের কণ্ঠ','Tagore in his own voice'],['১৯৪১ সালের আগে ধারণ করা গান ও আবৃত্তি।','Songs and recitations recorded before 1941.']],story:[['গল্পগুচ্ছ: শোনার বই','Tagore’s short stories, read aloud'],['পুরো গল্প, মানুষের কণ্ঠে।','Complete stories in a human voice.']],sukumar:[['সুকুমার রায়ের ছড়া ও গল্প','Sukumar Ray'],['ছোটদের জন্য, বড়দেরও।','For children, and everyone else.']],poem:[['কবিতা আবৃত্তি','Poems'],['','']],piano:[['রবীন্দ্রসংগীত: পিয়ানো','Rabindra Sangeet on piano'],['','']],guitar:[['রবীন্দ্রসংগীত: গিটার','Rabindra Sangeet on guitar'],['','']],anthem:[['জাতীয় সংগীত','National anthem of Bangladesh'],['','']]};
const deck=h('div',{id:'deck',hidden:''}),deckAudio=h('audio',{controls:'',preload:'none'}),deckName=h('div',{class:'dn'});let deckList=[],deckAt=0,deckTry=0;
deck.append(deckName,deckAudio,h('button',{class:'dx','aria-label':'Close',onclick:()=>{deckAudio.pause();deck.hidden=true;document.body.classList.remove('hasdeck')}},ico('x')));document.body.append(deck);
function playMedia(list,i){deckList=list;deckAt=i;deckTry=0;const m=list[i];player.pause();deck.hidden=false;document.body.classList.add('hasdeck');deckName.replaceChildren(h('b',{},m[1]),small(m[2]));deckAudio.src=mediaUrl(m)[0];deckAudio.play().catch(()=>{});track('book',m[1]);document.querySelectorAll('.track').forEach(e=>e.classList.toggle('on',e.dataset.f===m[3]))}
deckAudio.onerror=()=>{const m=deckList[deckAt];if(!m)return;if(++deckTry===1){deckAudio.src=mediaUrl(m)[1];deckAudio.play().catch(()=>{});return}deckName.replaceChildren(h('b',{},m[1]),h('a',{href:mediaUrl(m)[2],target:'_blank',rel:'noopener'},T('এখানে বাজছে না। Wikimedia Commons-এ শুনুন','Cannot play here. Listen on Wikimedia Commons')))};
deckAudio.onended=()=>deckAt+1<deckList.length&&playMedia(deckList,deckAt+1);
const tracks=keys=>keys.flatMap(k=>{const l=MEDIA.filter(m=>m[0]===k),[[bn,en],[b2,e2]]=SECT[k];return[h('h2',{},T(bn,en)),b2?h('p',{},T(b2,e2)):'',h('div',{class:'list'},...l.map((m,i)=>h('button',{class:'track','data-f':m[3],onclick:()=>playMedia(l,i)},h('span',{},m[1]),h('small',{},T('শুনুন','Listen')))))]});
const credit=()=>h('p',{class:'fine'},T('রেকর্ডিং Wikimedia Commons থেকে বাজে, ইন্টারনেট লাগে। রবীন্দ্রনাথের কণ্ঠ ও জাতীয় সংগীত পাবলিক ডোমেইন। গল্পপাঠ: Tisha Mukherjee ও Paramanu Sarkar, CC BY-SA 4.0। যন্ত্রসংগীত: Paramanu Sarkar, CC BY 4.0। সুকুমার রায়: Bodhisattwa, CC BY-SA 4.0। কবিতা: LibriVox, Titodutta।','Recordings stream from Wikimedia Commons and need internet. Tagore’s voice and the anthem are public domain. Stories read by Tisha Mukherjee, recorded by Paramanu Sarkar, CC BY-SA 4.0. Instrumentals by Paramanu Sarkar, CC BY 4.0. Sukumar Ray read by Bodhisattwa, CC BY-SA 4.0. Poems: LibriVox and Titodutta.'));
const listenPage=(bn,en,p1,p2,keys)=>()=>{title(T(bn,en),T(p1,p2));main.append(...tracks(keys),credit())};

const CATS={All:['সব','All'],Novel:['উপন্যাস','Novels'],Stories:['গল্প','Stories'],Poetry:['কবিতা ও গান','Poetry and songs'],Children:['ছোটদের','Children'],Crime:['গোয়েন্দা কাহিনি','Detective stories'],Play:['নাটক','Plays'],Essays:['প্রবন্ধ','Essays'],'Memoir and travel':['স্মৃতি ও ভ্রমণ','Memoir and travel'],'History and lives':['ইতিহাস ও জীবনী','History and lives']};
books=function(){main.replaceChildren();title(T('বই','Books'),T(`${bn(BOOKLIST.length)}টি বই, এখানেই পড়ুন। সবই স্বত্বমুক্ত। কোনো বইয়ের পাতা বাকি থাকলে মলাটেই লেখা আছে।`,`${BOOKLIST.length} books to read right here, all out of copyright. If a book still has pages missing, its cover says so.`));
  const q=h('input',{type:'search',placeholder:T('বই বা লেখকের নাম','Search title or author'),'aria-label':'Search books'}),chips=h('div',{class:'chips'}),out=h('div',{class:'shelf'}),n=small('');let cat=store.get('cat','All');
  const show=()=>{const f=q.value.trim().normalize('NFC'),l=BOOKLIST.filter(b=>(cat==='All'||b[3]===cat)&&(b[1]+' '+b[2]).normalize('NFC').includes(f));chips.replaceChildren(...Object.entries(CATS).map(([k,v])=>h('button',{class:'chip','aria-pressed':k===cat,onclick:()=>{cat=k;store.set('cat',k);show()}},T(...v))));n.textContent=T(`${bn(l.length)}টি বই`,`${l.length} books`);out.replaceChildren(...l.map(b=>cover(b,books)))};
  q.oninput=show;main.append(q,chips,n,out);show();
  h2(T('আপনার নিজের বই','Your own books'));const mineBox=h('div');
  const draw=async()=>{const l=await allItems('book').catch(()=>[]);mineBox.replaceChildren(l.length?grid(l.map(it=>h('div',{class:'card'},span('bn',it.name),small(it.file),it.file.toLowerCase().endsWith('.pdf')?h('a',{class:'btn',href:urlOf(it.blob),target:'_blank',rel:'noopener'},'Open PDF'):btn('Read',async()=>{try{const c=await parseBook(it.blob,it.file);if(!c.length)throw 0;reader('u'+it.id,it.name,c,books)}catch{mineBox.prepend(h('div',{class:'note'},'Could not read the text in '+it.file))}}),removeBtn(it,draw)))):small('Nothing yet. Add a book and it appears here.'))};
  main.append(dropZone('Upload books','.txt,.epub,.pdf,.docx,.html,.htm,.md',async fs=>{for(const f of fs)await addItem({kind:'book',name:nice(f.name),file:f.name,blob:f});await draw()}),mineBox,h('p',{class:'fine'},T('বইয়ের পাঠ: bongboi সংগ্রহ (github.com/eedeidk/bongboi), CC BY-NC 4.0, এবং বাংলা উইকিসংকলন (bn.wikisource.org), CC BY-SA 4.0।','Texts: the bongboi collection (github.com/eedeidk/bongboi), CC BY-NC 4.0, and Bengali Wikisource (bn.wikisource.org), CC BY-SA 4.0.')));draw()};

const DIR=[
[['অভিধান ও বিশ্বকোষ','Dictionaries and encyclopedias'],`Accessible Dictionary|বাংলা একাডেমির অভিধান, অনলাইনে|Bangla Academy dictionaries online|https://accessibledictionary.gov.bd/
Samsad Bengali–English Dictionary|শিকাগো বিশ্ববিদ্যালয়ের সংস্করণ|University of Chicago edition|https://dsal.uchicago.edu/dictionaries/biswas-bengali/
Samsad pronunciation dictionary|বাংলা উচ্চারণ অভিধান|How each word is said|https://dsal.uchicago.edu/dictionaries/bhattacharya/
Digital Dictionaries of South Asia|বাংলাসহ দক্ষিণ এশিয়ার অভিধান|Bangla and other dictionaries|https://dsal.uchicago.edu/dictionaries/
Wiktionary বাংলা|উইকিঅভিধান|Free community dictionary|https://bn.wiktionary.org/
বাংলা উইকিপিডিয়া|মুক্ত বিশ্বকোষ|Encyclopedia in Bangla|https://bn.wikipedia.org/
Banglapedia (English)|বাংলাদেশের জাতীয় জ্ঞানকোষ|National encyclopedia of Bangladesh|https://en.banglapedia.org/
বাংলাপিডিয়া|বাংলা সংস্করণ|Bangla edition|https://bn.banglapedia.org/
Bangla-Tangla|শিক্ষার্থীর অভিধান ও ক্রিয়ারূপ|Learner’s dictionary and verb tables|https://www.bangla-tangla.com/
Lexilogos: Bengali|অভিধানের তালিকা|A list of Bangla dictionaries|https://lexilogos.com/english/bengali_dictionary.htm`],
[['শেখার কোর্স ও বই','Courses and textbooks'],`Basic Bangla|মিশিগান স্টেট বিশ্ববিদ্যালয়ের মুক্ত পাঠ্যবই|Open textbook, Michigan State University|https://openbooks.lib.msu.edu/basicbangla/
UT Austin Bangla|লিপি, উচ্চারণ, ব্যাকরণ|Script, sound and grammar|https://bangla.la.utexas.edu/resources/
UChicago Bangla resources|শেখার উপকরণের তালিকা|Teaching materials list|https://home.uchicago.edu/cbs2/banglainstruction.html
University of Iowa list|বাংলা শেখার উৎস|Curated learning links|https://clcl.uiowa.edu/node/506
SWAYAM Basic Bengali|ভারতীয় অনলাইন কোর্স|Online course, India|https://classcentral.com/course/swayam-basic-course-in-bengali-412818
SOAS Bengali|লন্ডনে বাংলা কোর্স|Bengali courses in London|https://www.soas.ac.uk/study/find-course/bengali-beginners-course
Wikiversity: Bengali|মুক্ত পাঠ|Open lessons|https://en.wikiversity.org/wiki/Bengali
Bangla Basics|নতুনদের জন্য উৎস|Resources for beginners|https://banglabasics.github.io/resources
Omniglot: Bengali|লিপি পরিচিতি|The script explained|https://www.omniglot.com/writing/bengali.htm`],
[['ডিজিটাল গ্রন্থাগার','Digital libraries'],`বাংলা উইকিসংকলন|কপিরাইটমুক্ত বইয়ের ভান্ডার|Free library of Bangla texts|https://bn.wikisource.org/
রবীন্দ্র রচনাবলী|রবীন্দ্রনাথের সমগ্র রচনা|Tagore’s collected works|https://rabindra-rachanabali.nltr.org/
Bichitra|রবীন্দ্র পাণ্ডুলিপি ও পাঠান্তর|Tagore manuscripts and variants|http://bichitra.jdvu.ac.in/
bongboi|এই অ্যাপের বইয়ের উৎস|Source of the books in this app|https://github.com/eedeidk/bongboi
National Digital Library of India|বাংলা বই ও পত্রিকা|Includes Bangla books and journals|https://ndl.iitkgp.ac.in/
Internet Archive: Bengali|স্ক্যান করা বই|Scanned books|https://archive.org/details/booksbylanguage_bengali
EAP341|উনিশ-বিশ শতকের বই ও সাময়িকপত্র|Books and periodicals before 1950|https://eap.bl.uk/collection/EAP341-2
EAP127|বটতলার জনপ্রিয় বই|Popular market Bengali books|https://eap.bl.uk/project/EAP127
EAP261|পুরোনো নাটক ও গানের বই|Early drama and song books|https://eap.bl.uk/project/EAP261
eBanglaLibrary|অনলাইনে বাংলা বই|Read Bangla online|https://www.ebanglalibrary.com/
Open Library|বই খুঁজুন, ধার নিন|Find and borrow books|https://openlibrary.org/`],
[['ছোটদের জন্য','For children'],`Storybooks Bangladesh|৪০টি গল্প, শব্দসহ|40 stories with audio|https://global-asp.github.io/storybooks-bangladesh
StoryWeaver|ছবিসহ মুক্ত গল্প|Free illustrated stories|https://storyweaver.org.in/
Let’s Read|এশিয়া ফাউন্ডেশনের শিশু-গ্রন্থাগার|Children’s library, The Asia Foundation|https://www.letsreadasia.org/
Global Digital Library|বাংলা পড়ার বই|Early reading books|https://digitallibrary.io/`],
[['উপভাষা ও ধ্বনি','Dialects and sound'],`Speech Accent Archive|ঢাকা, সিলেট, নোয়াখালী, চট্টগ্রামের বক্তা|Speakers from Dhaka, Sylhet, Noakhali, Chittagong|https://accent.gmu.edu/places/bangladesh/
Linguistic Survey of India recordings|১৯১৩–২৯ সালের গ্রামোফোন রেকর্ড|Gramophone recordings, 1913–29|https://dsal.uchicago.edu/lsi/
UCLA Phonetics Archive|বাংলা শব্দতালিকার রেকর্ডিং|Recorded word lists|https://archive.phonetics.ucla.edu/Language/BEN/ben.html
RegSpeech12|বাংলার আঞ্চলিক কথার গবেষণা|Research corpus of regional speech|https://arxiv.org/abs/2510.24096
BD-Dialect dataset|পাঁচ উপভাষার সমান্তরাল বাক্য|Parallel sentences in five dialects|https://data.mendeley.com/datasets/k769s4vk5z/2
Languages of Bangladesh corpus|৪২টি ভাষার রেকর্ডিং নিয়ে গবেষণা|Paper on recordings of 42 languages|https://arxiv.org/abs/2603.05272
Forvo: Bengali|মানুষের কণ্ঠে উচ্চারণ|Words said by native speakers|https://forvo.com/languages/bn/`],
[['গান ও লোকসংগীত','Music and folk song'],`The Travelling Archive|বাংলার লোকগানের মাঠ-রেকর্ডিং|Field recordings of Bengali folk music|https://www.thetravellingarchive.org/
Arnold Bake 1931–56|বাংলার প্রাচীন মাঠ-রেকর্ডিং|Early field recordings and film|https://www.thetravellingarchive.org/?p=75
Baul manuscripts (EAP)|বাউল গানের হাতে লেখা খাতা|Handwritten Baul songbooks|https://eap.bl.uk/node/4231
78 rpm records (EAP1611)|নজরুল ও সমকালীন গানের রেকর্ড|Songs of Nazrul and his time|https://eap.bl.uk/node/4981
Gitabitan|রবীন্দ্রসংগীতের তথ্যভান্ডার|Tagore song reference|https://www.geetabitan.com/
নজরুল ইনস্টিটিউট|নজরুলের গান ও রচনা|Nazrul’s songs and works|https://nazrulinstitute.gov.bd/
ICCR: Bidhan Roy|রবীন্দ্রসংগীতের রেকর্ড|Rabindra Sangeet recording|https://archive.org/details/dni.ncaa.ICCR-1613-AC
UNESCO: Baul songs|বিশ্বের অধরা ঐতিহ্য|Intangible heritage listing|https://ich.unesco.org/en/RL/baul-songs-00107`],
[['ইতিহাস ও ঐতিহ্য','History and heritage'],`মুক্তিযুদ্ধ জাদুঘর|১৯৭১-এর দলিল ও স্মারক|Documents and objects of 1971|https://www.liberationwarmuseumbd.org/
International Mother Language Day|২১ ফেব্রুয়ারি, ইউনেস্কো|21 February at UNESCO|https://www.unesco.org/en/days/mother-language
Paharpur|সোমপুর মহাবিহার, বিশ্ব ঐতিহ্য|World Heritage: Somapura Mahavihara|https://whc.unesco.org/en/list/322
Bagerhat|মসজিদের শহর, বিশ্ব ঐতিহ্য|World Heritage: mosque city|https://whc.unesco.org/en/list/321
Sundarbans|বিশ্ব ঐতিহ্য|World Heritage forest|https://whc.unesco.org/en/list/798
Santiniketan|বিশ্ব ঐতিহ্য|World Heritage: Tagore’s school|https://whc.unesco.org/en/list/1375
Bangladesh on the Living Heritage lists|বাউল, জামদানি, শীতল পাটি|Baul, Jamdani, Shital Pati|https://ich.unesco.org/en/state/bangladesh-BD
Victoria Memorial Hall|কলকাতার জাদুঘর|Museum in Kolkata|https://victoriamemorial-cal.org/`],
[['প্রতিষ্ঠান','Institutions'],`বাংলা একাডেমি|ঢাকা|Dhaka|https://banglaacademy.gov.bd/
পশ্চিমবঙ্গ বাংলা আকাদেমি|কলকাতা|Kolkata|https://pbanglaakademi.org/
আন্তর্জাতিক মাতৃভাষা ইনস্টিটিউট|ঢাকা|Dhaka|https://imli.gov.bd/
বিশ্বভারতী|শান্তিনিকেতন|Santiniketan|https://visvabharati.ac.in/
Asiatic Society of Bangladesh|গবেষণা ও প্রকাশনা|Research and publishing|https://www.asiaticsociety.org.bd/
The Asiatic Society, Kolkata|১৭৮৪ সালে প্রতিষ্ঠিত|Founded 1784|https://www.asiaticsocietykolkata.org/`],
[['সংবাদ ও শোনার অভ্যাস','News for daily reading'],`প্রথম আলো|বাংলাদেশ|Bangladesh|https://www.prothomalo.com/
BBC বাংলা|আন্তর্জাতিক|International|https://www.bbc.com/bengali
DW বাংলা|আন্তর্জাতিক|International|https://www.dw.com/bn/
আনন্দবাজার পত্রিকা|পশ্চিমবঙ্গ|West Bengal|https://www.anandabazar.com/
দৈনিক ইত্তেফাক|বাংলাদেশ|Bangladesh|https://www.ittefaq.com.bd/
বাংলাদেশ বেতার|জাতীয় বেতার|National radio|https://betar.gov.bd/
All Bangladesh newspapers|সংবাদপত্রের তালিকা|A full list|https://w3newspapers.com/bangladesh
বাংলা উইকিসংবাদ|মুক্ত সংবাদ|Free news|https://bn.wikinews.org/`],
[['লেখার সরঞ্জাম ও ফন্ট','Typing tools and fonts'],`Avro Keyboard|ফোনেটিক বাংলা টাইপিং|Phonetic Bangla typing|https://www.omicronlab.com/avro-keyboard-download.html
OmicronLab fonts|কালপুরুষ, সিয়াম রুপালি|Free Bangla fonts|https://omicronlab.com/bangla-fonts.html
Ekushey|মুক্ত কিবোর্ড ও ফন্ট|Free keyboards and fonts|https://ekushey.org/
Free Bangla Fonts Project|আকাশ, আনি, মুক্তি|Open fonts|https://freebangfont.nongnu.org/downloads.html
Google Fonts: Bengali|ওয়েবের জন্য বাংলা ফন্ট|Bangla web fonts|https://fonts.google.com/?subset=bengali`],
[['গবেষণা ও মুক্ত তথ্য','Research and open data'],`Common Voice|বাংলা কণ্ঠ দান করুন|Donate your voice in Bangla|https://commonvoice.mozilla.org/bn
Bengali.AI|বাংলা ভাষাপ্রযুক্তি|Bangla language technology|https://bengali.ai/
Bengali Common Voice paper|৪০০ ঘণ্টার কণ্ঠ-তথ্য|400 hours of speech data|https://arxiv.org/abs/2206.14053
OpenSLR 53|বাংলা কণ্ঠের তথ্য|Bangla speech data|https://www.openslr.org/53/
Wikimedia Commons: Bengali audio|মুক্ত বাংলা শব্দ|Free Bangla audio|https://commons.wikimedia.org/wiki/Category:Audio_files_in_Bengali`]
].map(([n,t])=>[n,t.split('\n').map(l=>l.split('|'))]);
const linkCount=DIR.reduce((a,[,l])=>a+l.length,0);
function worldPage(){title(T('বিশ্বজুড়ে বাংলা','Bangla around the world'),T(`অভিধান, গ্রন্থাগার, কোর্স, গান, গবেষণা: ${linkCount}টি নির্বাচিত ঠিকানা।`,`Dictionaries, libraries, courses, music and research: ${linkCount} chosen places.`));
  const q=h('input',{type:'search',placeholder:T('যা খুঁজছেন লিখুন','What are you looking for?'),'aria-label':'Search links'}),out=h('div');
  const draw=()=>{const f=q.value.trim().toLowerCase();out.replaceChildren(...DIR.flatMap(([n,l])=>{const m=l.filter(x=>(x.join(' ')+n.join(' ')).toLowerCase().includes(f));return m.length?[h('h2',{},T(...n)),h('div',{class:'links'},...m.map(([t,bn,en,u])=>h('a',{href:u,target:'_blank',rel:'noopener'},h('b',{},t),h('span',{},T(bn,en)),small(new URL(u).hostname.replace(/^www\./,'')))))]:[]}))};q.oninput=draw;main.append(q,out);draw()}

const PEOPLE=`চণ্ডীদাস|মধ্যযুগ|Medieval|বৈষ্ণব পদাবলির কবি|Poet of Vaishnava lyrics
শ্রীচৈতন্য|১৪৮৬–১৫৩৪|1486–1534|ভক্তি আন্দোলনের পুরোধা|Leader of the bhakti movement
আলাওল|সপ্তদশ শতক|17th century|পদ্মাবতী কাব্যের কবি|Poet of Padmavati
লালন শাহ|মৃত্যু ১৮৯০|died 1890|বাউল সাধক ও গীতিকার|Baul mystic and songwriter
রামমোহন রায়|১৭৭২–১৮৩৩|1772–1833|সমাজসংস্কারক|Social reformer
ঈশ্বরচন্দ্র বিদ্যাসাগর|১৮২০–১৮৯১|1820–1891|গদ্যশিল্পী, শিক্ষাব্রতী, সংস্কারক|Prose stylist, educator, reformer
মাইকেল মধুসূদন দত্ত|১৮২৪–১৮৭৩|1824–1873|মেঘনাদবধ কাব্য, বাংলা সনেট|Epic poet; first Bangla sonnets
বঙ্কিমচন্দ্র চট্টোপাধ্যায়|১৮৩৮–১৮৯৪|1838–1894|বাংলা উপন্যাসের পথিকৃৎ|Pioneer of the Bangla novel
স্বর্ণকুমারী দেবী|১৮৫৫–১৯৩২|1855–1932|ঔপন্যাসিক ও সম্পাদক|Novelist and editor
জগদীশচন্দ্র বসু|১৮৫৮–১৯৩৭|1858–1937|বিজ্ঞানী ও লেখক|Scientist and writer
রবীন্দ্রনাথ ঠাকুর|১৮৬১–১৯৪১|1861–1941|সাহিত্যে নোবেল, ১৯১৩|Nobel Prize in Literature, 1913
শরৎচন্দ্র চট্টোপাধ্যায়|১৮৭৬–১৯৩৮|1876–1938|জনপ্রিয় কথাসাহিত্যিক|Much-loved novelist
রোকেয়া সাখাওয়াত হোসেন|১৮৮০–১৯৩২|1880–1932|নারীশিক্ষার অগ্রদূত|Pioneer of women’s education
মুহম্মদ শহীদুল্লাহ্‌|১৮৮৫–১৯৬৯|1885–1969|ভাষাবিদ, আঞ্চলিক ভাষার অভিধান|Linguist; dictionary of regional Bangla
সুকুমার রায়|১৮৮৭–১৯২৩|1887–1923|ননসেন্স ছড়ার রাজা|Master of nonsense verse
সুনীতিকুমার চট্টোপাধ্যায়|১৮৯০–১৯৭৭|1890–1977|বাংলা ভাষার ইতিহাসকার|Historian of the Bangla language
কাজী নজরুল ইসলাম|১৮৯৯–১৯৭৬|1899–1976|বিদ্রোহী কবি, বাংলাদেশের জাতীয় কবি|The Rebel Poet; national poet of Bangladesh
জীবনানন্দ দাশ|১৮৯৯–১৯৫৪|1899–1954|রূপসী বাংলার কবি|Poet of Beautiful Bengal
জসীমউদ্‌দীন|১৯০৩–১৯৭৬|1903–1976|পল্লিকবি|Poet of village life
মানিক বন্দ্যোপাধ্যায়|১৯০৮–১৯৫৬|1908–1956|পদ্মা নদীর মাঝি|Padma Nadir Majhi
সুফিয়া কামাল|১৯১১–১৯৯৯|1911–1999|কবি ও নারীনেত্রী|Poet and activist
জয়নুল আবেদিন|১৯১৪–১৯৭৬|1914–1976|শিল্পাচার্য|Founding figure of modern art in Bangladesh
সত্যজিৎ রায়|১৯২১–১৯৯২|1921–1992|চলচ্চিত্রকার ও লেখক|Film-maker and writer
শামসুর রাহমান|১৯২৯–২০০৬|1929–2006|নাগরিক কবি|Poet of the city and of freedom
জাহানারা ইমাম|১৯২৯–১৯৯৪|1929–1994|একাত্তরের দিনগুলি|Diarist of 1971
হুমায়ূন আহমেদ|১৯৪৮–২০১২|1948–2012|জনপ্রিয়তম আধুনিক লেখক|Best-loved modern writer`.split('\n').map(l=>l.split('|'));
const PLACES=`মহাস্থানগড়|বগুড়া|Bogura|প্রাচীন পুণ্ড্রনগরের ধ্বংসাবশেষ|Remains of ancient Pundranagara
পাহাড়পুর|নওগাঁ|Naogaon|অষ্টম শতকের বৌদ্ধ মহাবিহার, বিশ্ব ঐতিহ্য|8th-century Buddhist monastery, World Heritage
ময়নামতি|কুমিল্লা|Cumilla|প্রাচীন বৌদ্ধ বিহার|Early Buddhist monasteries
উয়ারী-বটেশ্বর|নরসিংদী|Narsingdi|প্রাচীন নগর ও বাণিজ্যকেন্দ্র|Ancient town and trading centre
গৌড়|মালদহ ও চাঁপাইনবাবগঞ্জ|Malda and Chapainawabganj|সুলতানি আমলের রাজধানী|Capital in the Sultanate age
ষাটগম্বুজ মসজিদ|বাগেরহাট|Bagerhat|পনেরো শতক, বিশ্ব ঐতিহ্য|15th century, World Heritage
বিষ্ণুপুর|বাঁকুড়া|Bankura|পোড়ামাটির মন্দির|Terracotta temples
লালবাগ কেল্লা|ঢাকা|Dhaka|মুঘল দুর্গ, সতেরো শতক|17th-century Mughal fort
শান্তিনিকেতন|বীরভূম|Birbhum|রবীন্দ্রনাথের বিদ্যালয়, বিশ্ব ঐতিহ্য|Tagore’s school, World Heritage
শিলাইদহ কুঠিবাড়ি|কুষ্টিয়া|Kushtia|রবীন্দ্রনাথের বাস ও রচনার স্থান|Tagore’s estate house
কেন্দ্রীয় শহীদ মিনার|ঢাকা|Dhaka|ভাষাশহীদদের স্মৃতিস্তম্ভ|Monument to the language martyrs
জাতীয় স্মৃতিসৌধ|সাভার|Savar|মুক্তিযুদ্ধের শহীদদের স্মরণে|Memorial to the dead of 1971`.split('\n').map(l=>l.split('|'));
const FEST=`পহেলা বৈশাখ|বাংলা নববর্ষ|Bangla New Year, mid-April
একুশে ফেব্রুয়ারি|ভাষাশহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস|Language Martyrs’ Day, 21 February
নবান্ন|নতুন ধানের উৎসব|Harvest festival of new rice
পৌষ সংক্রান্তি|পিঠা ও ঘুড়ির উৎসব|Rice cakes and kites, mid-January
দুর্গাপূজা|শরতের বড় উৎসব|Great autumn festival
ঈদ|ঈদুল ফিতর ও ঈদুল আজহা|Eid al-Fitr and Eid al-Adha
পহেলা ফাল্গুন|বসন্ত বরণ|First day of spring
অমর একুশে বইমেলা|ফেব্রুয়ারি মাসের বইমেলা, ঢাকা|Dhaka’s book fair, held in February`.split('\n').map(l=>l.split('|'));
function peoplePage(){title(T('বাংলার মানুষ','People of Bangla'),T('যাঁরা ভাষা, সাহিত্য ও সংস্কৃতি গড়েছেন।','Those who shaped the language, its writing and its culture.'));main.append(h('ol',{class:'time'},...PEOPLE.map(([n,b,e,bn,en])=>{const k=BOOKLIST.some(x=>x[2].normalize('NFC').replace(/\s/g,'')===n.normalize('NFC').replace(/[\s\u200c]/g,''));return h('li',{},h('b',{},nameOf(n)),h('span',{},T(bn,en),small(T(b,e)),k?h('a',{class:'more',href:'#library-books',onclick:()=>store.set('cat','All')},T('বই পড়ুন','Read their books')):''))})))}
function placesPage(){title(T('স্থান ও উৎসব','Places and festivals'),T('যেখানে ইতিহাস ছোঁয়া যায়।','Where the history can be touched.'));main.append(h('ol',{class:'time'},...PLACES.map(([n,b,e,bn,en])=>h('li',{},h('b',{},nameOf(n)),h('span',{},T(bn,en),small(T(b,e)))))));h2(T('উৎসব ও দিন','Festivals and days'));main.append(h('ol',{class:'time'},...FEST.map(([n,bn,en])=>h('li',{},h('b',{},nameOf(n)),h('span',{},T(bn,en))))))}

TABS.library=[TABS.library[0],[sub('books','Books',()=>books()),sub('listen',T('শুনুন','Listen'),listenPage('শুনুন','Listen','মানুষের কণ্ঠে বাংলা সাহিত্য।','Bangla literature in human voices.',['voice','story','sukumar','poem'])),sub('world',T('বিশ্বজুড়ে বাংলা','Bangla worldwide'),worldPage),...TABS.library[1].filter(x=>['poetry','theatre'].includes(x.id)),sub('community',T('সবার সংগ্রহ','Community'),community)]];
TABS.music[1]=[sub('songs',T('গান শুনুন','Songs'),listenPage('গান শুনুন','Songs','রবীন্দ্রসংগীত ও জাতীয় সংগীত।','Rabindra Sangeet and the national anthem.',['voice','piano','guitar','anthem'])),...TABS.music[1]];
TABS.history[1].splice(2,0,sub('people',T('মানুষ','People'),peoplePage),sub('places',T('স্থান ও উৎসব','Places and festivals'),placesPage));
