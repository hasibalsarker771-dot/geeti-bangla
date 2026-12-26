// ---------- the flow of history: what led to what, who did what, and what to read ----------
// NOTES[chapter] = {w: people, b: books, s: sources}. One per line.
// people:  name|name|role|role|writer id (only if the writer has a page here)
// books:   title|title|author|author|what it gives|what it gives
// sources: label|label|address
const NOTES={
voc:{w:`ইয়ান পিটারসোন কুন|Jan Pieterszoon Coen|ভিওসির গভর্নর, বান্দায় গণহত্যা চালান, এশিয়ার ভেতরের বাণিজ্যের ছক তাঁর|VOC governor behind the Banda massacre; planned its trade within Asia
শায়েস্তা খান|Shaista Khan|সুবাদার, ইউরোপীয় কুঠির শুল্ক নিয়ে দর কষাকষি তাঁর আমলে|Mughal governor who bargained with the European posts over customs
রবার্ট ক্লাইভ|Robert Clive|১৭৫৯ সালে ওলন্দাজদের শেষ চেষ্টা ঠেকান|Stopped the last Dutch attempt in 1759`,
b:`দ্য ডাচ ইস্ট ইন্ডিয়া কোম্পানি অ্যান্ড দ্য ইকোনমি অব বেঙ্গল, ১৬৩০–১৭২০|The Dutch East India Company and the Economy of Bengal, 1630–1720|ওম প্রকাশ|Om Prakash|ভিওসির খাতা ঘেঁটে লেখা, এই বিষয়ের মূল বই|The standard work, built on the VOC’s own ledgers`,
s:`বাংলাপিডিয়া: ওলন্দাজ|Banglapedia: The Dutch|https://en.banglapedia.org/index.php/Dutch,_The
ওম প্রকাশের গবেষণাপত্র, লন্ডন স্কুল অব ইকোনমিকস|Om Prakash, London School of Economics|https://www.lse.ac.uk/Economic-History/Assets/Documents/Research/GEHN/GEHNConferences/conf8/PUNEPrakash.pdf
উইকিপিডিয়া: চুঁচুড়ার যুদ্ধ|Wikipedia: Battle of Chinsurah|https://en.wikipedia.org/wiki/Battle_of_Chinsurah`},
slaves:{w:`আলাওল|Alaol|জলদস্যুর হাতে পড়ে আরাকানে, সেখানে লেখেন 'পদ্মাবতী'|Taken to Arakan after a pirate attack; wrote Padmavati there
শিহাবুদ্দিন তালিশ|Shihabuddin Talish|বন্দিদের অবস্থা লিখে রাখেন|Wrote down how the captives were treated
শায়েস্তা খান|Shaista Khan|১৬৬৬ সালে চট্টগ্রাম জিতে হামলা থামান|Took Chittagong in 1666 and curbed the raids`,
b:`পদ্মাবতী|Padmavati|আলাওল|Alaol|আরাকানের রাজসভায় লেখা কাব্য|A long poem from the court of Arakan`,
s:`ডেইলি স্টার: বাংলার ভুলে যাওয়া দাস ব্যবসা|The Daily Star: Bengal’s forgotten slave trade|https://www.thedailystar.net/slow-reads/focus/news/bengals-forgotten-slave-trade-portuguese-arakanese-and-dutch-trafficking-networks-4233136`},
beurs:{w:`ইয়োহান ফান ওল্ডেনবার্নেফেল্ট|Johan van Oldenbarnevelt|ছোট ছোট কোম্পানি মিলিয়ে ভিওসি গড়েন|Merged rival companies into the VOC
আইজাক ল্য মের|Isaac Le Maire|হাতে শেয়ার না রেখে বেচে দাম ফেলার প্রথম দলের নেতা|Led the first ring to sell shares it did not own
ইয়োসেফ দে লা ভেগা|Joseph de la Vega|শেয়ারবাজার নিয়ে প্রথম বই লেখেন, ১৬৮৮|Wrote the first book on a stock market, 1688`,
b:`দ্য ওয়ার্ল্ডস ফার্স্ট স্টক এক্সচেঞ্জ|The World’s First Stock Exchange|লোডেভাইক পেট্রাম|Lodewijk Petram|আমস্টারডামের বাজার কীভাবে শুরু হলো|How the Amsterdam market began
বিভ্রান্তির বিভ্রান্তি|Confusion of Confusions|ইয়োসেফ দে লা ভেগা|Joseph de la Vega|তিন বন্ধুর কথায় বাজারের কলকাঠি|The tricks of the market, told as a conversation`,
s:`লোডেভাইক পেট্রামের প্রবন্ধ|Petram, The Low Countries|https://the-low-countries.com/wp-content/uploads/2024/08/TLC_21_LodewijkPetram.pdf
ইউরোনিউজ: দুনিয়ার প্রথম শেয়ারবাজার|Euronews: the world’s first stock exchange|https://www.euronews.com/business/2025/04/13/how-a-dutch-trading-company-started-the-worlds-first-stock-exchange`},
london:{w:`টমাস গ্রেশাম|Thomas Gresham|আন্টওয়ার্প দেখে রয়্যাল এক্সচেঞ্জ গড়েন|Built the Royal Exchange after Antwerp’s
তৃতীয় উইলিয়াম|William III|ওলন্দাজ শাসক, ইংল্যান্ডের রাজা হয়ে আর্থিক কৌশল সঙ্গে আনেন|Dutch ruler who became king of England; Dutch finance came with him
জন কাস্টেইং|John Castaing|১৬৯৮ সালে দামের তালিকা ছাপেন|Published the price list of 1698`,
b:`দ্য করপোরেশন দ্যাট চেঞ্জড দ্য ওয়ার্ল্ড|The Corporation That Changed the World|নিক রবিন্স|Nick Robins|শেয়ারহোল্ডারের চোখ দিয়ে ইস্ট ইন্ডিয়া কোম্পানি|The East India Company as a share-owned company`,
s:`উইকিপিডিয়া: লন্ডন স্টক এক্সচেঞ্জ|Wikipedia: London Stock Exchange|https://en.wikipedia.org/wiki/London_Stock_Exchange
উইকিপিডিয়া: আর্থিক বিপ্লব|Wikipedia: Financial Revolution|https://en.wikipedia.org/wiki/Financial_Revolution
লন্ডন ও আমস্টারডামের বাজার নিয়ে গবেষণাপত্র|Research paper on the London and Amsterdam markets|https://core.ac.uk/download/42150406.pdf`},
bubble:{w:`রবার্ট ক্লাইভ|Robert Clive|কোষাগার থেকে ১ লাখ ৬০ হাজার পাউন্ড নেন, দেওয়ানিও আনেন|Took 160,000 pounds from the treasury, and won the diwani
মুহম্মদ রেজা খান|Muhammad Reza Khan|নায়েব দেওয়ান, খরার খবর জানান, তাঁর পরামর্শেই আবার খাজনা বাড়ে|Deputy diwan who reported the drought, yet advised the revenue rise
ওয়ারেন হেস্টিংস|Warren Hastings|১৭৭২ সালে লেখেন, এক-তৃতীয়াংশ মানুষ মারা গেছে|Reported in 1772 that a third of the people had died`,
b:`আনন্দমঠ|Anandamath|বঙ্কিমচন্দ্র চট্টোপাধ্যায়|Bankim Chandra Chattopadhyay|ছিয়াত্তরের মন্বন্তরে শুরু হওয়া উপন্যাস|A novel that opens in the famine of 1770
দ্য অ্যানার্কি|The Anarchy|উইলিয়াম ডালরিম্পল|William Dalrymple|কোম্পানি কীভাবে দেশ দখল করল|How a company took over a country`,
s:`উইকিপিডিয়া: ১৭৬৯ সালের বেঙ্গল বাবল|Wikipedia: Bengal Bubble of 1769|https://en.wikipedia.org/wiki/Bengal_Bubble_of_1769
নিউ ইয়র্ক ফেডারেল রিজার্ভ: ১৭৭২ সালের সংকট|New York Fed: the first global credit crisis|https://libertystreeteconomics.newyorkfed.org/2022/06/the-first-global-credit-crisis
উইকিপিডিয়া: চা আইন|Wikipedia: Tea Act|https://en.wikipedia.org/wiki/Tea_Act`},
weavers:{w:`উইলিয়াম বোল্টস|William Bolts|কোম্পানির সাবেক কর্মচারী, ১৭৭২ সালে জুলুমের কথা ফাঁস করেন|Former Company man who exposed the abuses in 1772
জেমস টেলর|James Taylor|ঢাকার চিকিৎসক, ১৮৪০ সালে মসলিনের শেষ দিনগুলো লিখে রাখেন|Dhaka surgeon who recorded the last days of muslin in 1840`,
b:`কনসিডারেশনস অন ইন্ডিয়া অ্যাফেয়ার্স|Considerations on India Affairs|উইলিয়াম বোল্টস|William Bolts|ভেতরের লোকের সাক্ষ্য, ১৭৭২|An insider’s testimony, 1772
বেঙ্গল ইন্ডাস্ট্রিজ অ্যান্ড দ্য ব্রিটিশ ইন্ডাস্ট্রিয়াল রেভল্যুশন|Bengal Industries and the British Industrial Revolution|ইন্দ্রজিৎ রায়|Indrajit Ray|কোন শিল্প কখন ভাঙল, তার হিসাব|Which industry fell, and when`,
s:`ওম প্রকাশের গবেষণাপত্র, লন্ডন স্কুল অব ইকোনমিকস|Om Prakash, London School of Economics|https://www.lse.ac.uk/Economic-History/Assets/Documents/Research/GEHN/GEHNConferences/conf8/PUNEPrakash.pdf
উইকিপিডিয়া: বাংলার মসলিন বাণিজ্য|Wikipedia: Muslin trade in Bengal|https://en.wikipedia.org/wiki/Muslin_trade_in_Bengal`},
drain:{w:`দাদাভাই নওরোজি|Dadabhai Naoroji|সম্পদ পাচারের তত্ত্ব দাঁড় করান, ব্রিটিশ পার্লামেন্টেও যান|Built the drain theory and sat in the British Parliament
রমেশচন্দ্র দত্ত|Romesh Chunder Dutt|আমলা, লেখক, ভারতের অর্থনীতির ইতিহাস লেখেন|Civil servant and novelist who wrote India’s economic history
সখারাম গণেশ দেউস্কর|Sakharam Ganesh Deuskar|মারাঠি পরিবারের ছেলে, বাংলায় লেখেন 'দেশের কথা'|Born to a Maratha family, he made the case in Bangla`,
b:`দেশের কথা|Desher Katha|সখারাম গণেশ দেউস্কর|Sakharam Ganesh Deuskar|বাংলায় লেখা, পরে নিষিদ্ধ|Written in Bangla, later banned
দ্য ইকোনমিক হিস্ট্রি অব ইন্ডিয়া|The Economic History of India|রমেশচন্দ্র দত্ত|Romesh Chunder Dutt|দুই খণ্ড, ১৯০২ ও ১৯০৪|Two volumes, 1902 and 1904`,
s:`পিলার নোগেস-মার্কোর গবেষণাপত্র|Nogues-Marco: Measuring Colonial Extraction|https://muse.jhu.edu/article/781336
তীর্থঙ্কর রায়ের জবাব|Tirthankar Roy: Did the British loot India?|https://historyreclaimed.co.uk/did-the-british-loot-india/
আল জাজিরা: ৪৫ লাখ কোটি ডলারের হিসাব|Al Jazeera: $45 trillion|https://aljazeera.com/opinions/2018/12/19/how-britain-stole-45-trillion-from-india`},
newyork:{w:`রামদুলাল দে|Ramdulal Dey|কলকাতায় আমেরিকান জাহাজের প্রধান বেনিয়ান|Chief agent in Calcutta for the American ships
প্যাট্রিক ট্রেসি জ্যাকসন|Patrick Tracy Jackson|কলকাতার কাপড়ের লাভ খাটান আমেরিকার কাপড়কলে|Put profits from Calcutta cloth into an American mill`,
b:`ইয়াঙ্কি ইন্ডিয়া|Yankee India|সুসান বিন|Susan Bean|সেলেমের নাবিক আর কলকাতার বেনিয়ানদের কথা|The sailors of Salem and the banians of Calcutta`,
s:`বাংলাপিডিয়া: আমেরিকান বণিক|Banglapedia: The Americans|https://en.banglapedia.org/index.php/Americans,_The
উইকিপিডিয়া: রামদুলাল সরকার|Wikipedia: Ramdulal Sarkar|https://en.wikipedia.org/wiki/Ramdulal_Sarkar
জেমস ফিখটারের গবেষণাপত্র, লন্ডন স্কুল অব ইকোনমিকস|James Fichter, London School of Economics|https://www.lse.ac.uk/Economic-History/Assets/Documents/Research/GEHN/Padua/PADUAFichter.pdf
উইকিপিডিয়া: নিউ ইয়র্ক স্টক এক্সচেঞ্জ|Wikipedia: New York Stock Exchange|https://en.wikipedia.org/wiki/New_York_Stock_Exchange`},
opium:{w:`ওয়ারেন হেস্টিংস|Warren Hastings|আফিমের একচেটিয়া কারবার বসান|Set up the opium monopoly
দ্বারকানাথ ঠাকুর|Dwarkanath Tagore|নীল, আফিম, জাহাজ, কয়লা ও ব্যাংকের মালিক, রবীন্দ্রনাথের দাদা|Owner in indigo, opium, ships, coal and banking; Rabindranath’s grandfather
দীনবন্ধু মিত্র|Dinabandhu Mitra|'নীলদর্পণ' লিখে নীলকরের মুখোশ খোলেন|Exposed the indigo planters in Nil Darpan`,
b:`নীলদর্পণ|Nil Darpan|দীনবন্ধু মিত্র|Dinabandhu Mitra|নীলচাষির নাটক, ১৮৬০|A play about indigo farmers, 1860
সি অব পপিজ|Sea of Poppies|অমিতাভ ঘোষ|Amitav Ghosh|আফিমের কারখানা ও জাহাজ নিয়ে উপন্যাস|A novel of the opium factory and the ships`,
s:`এঙ্গেলসবার্গ আইডিয়াস: বাংলার আফিম|Engelsberg Ideas: Bengal Opium|https://engelsbergideas.com/essays/bengal-opium-a-study-in-continuity/
উইকিপিডিয়া: নীল বিদ্রোহ|Wikipedia: Indigo revolt|https://en.wikipedia.org/wiki/Indigo_revolt`},
jute:{w:`শেখ মুজিবুর রহমান|Sheikh Mujibur Rahman|পাটের আয়ের হিসাব ছয় দফায় তোলেন|Brought the jute account into the Six Points
শহীদুল্লা কায়সার|Shahidullah Kaiser|নাবিক ও শ্রমজীবীর জীবন লেখেন 'সারেং বৌ'-এ|Wrote of seamen and working people in Sareng Bou|shahidullah`,
b:`পদ্মা মেঘনা যমুনা|Padma Meghna Jamuna|আবু জাফর শামসুদ্দীন|Abu Jafar Shamsuddin|পূর্ব বাংলার সমাজের কয়েক দশক|Decades of East Bengal’s society
আ লোকাল হিস্ট্রি অব গ্লোবাল ক্যাপিটাল|A Local History of Global Capital|তারিক ওমর আলী|Tariq Omar Ali|পাটচাষি আর বিশ্ববাজার|Jute farmers and the world market`,
s:`উইকিপিডিয়া: পাটের বাণিজ্য|Wikipedia: Jute trade|https://en.wikipedia.org/wiki/Jute_trade
উইকিপিডিয়া: আদমজী জুট মিলস|Wikipedia: Adamjee Jute Mills|https://en.wikipedia.org/wiki/Adamjee_Jute_Mills
উইকিপিডিয়া: কলকাতা স্টক এক্সচেঞ্জ|Wikipedia: Calcutta Stock Exchange|https://en.wikipedia.org/wiki/Calcutta_Stock_Exchange
উইকিপিডিয়া: ঢাকা স্টক এক্সচেঞ্জ|Wikipedia: Dhaka Stock Exchange|https://en.wikipedia.org/wiki/Dhaka_Stock_Exchange`},
land:{w:`শশাঙ্ক|Shashanka|গৌড়ে প্রথম পরিচিত স্বাধীন রাজা|First well-known independent king of Gauda
নীহাররঞ্জন রায়|Niharranjan Ray|রাজার বদলে মানুষের ইতিহাস লেখেন|Wrote the history of the people, not the kings`,
b:`বাঙ্গালীর ইতিহাস: আদি পর্ব|Bangalir Itihas: Adi Parba|নীহাররঞ্জন রায়|Niharranjan Ray|প্রাচীন বাংলার মানুষ, খাবার, পোশাক, জমি|The people, food, dress and land of early Bengal`,s:``},
pala:{w:`গোপাল|Gopala|সামন্তদের বেছে নেওয়া রাজা|The king chosen by the chiefs
অতীশ দীপঙ্কর|Atisha Dipankara|বিক্রমপুর থেকে তিব্বতে, সেখানে বৌদ্ধধর্মে নতুন প্রাণ আনেন|From Bikrampur to Tibet, where he renewed Buddhism
কাহ্নপা|Kanhapa|চর্যাপদে সবচেয়ে বেশি গান তাঁর|Has the most songs in the Charyapada
দিব্য|Divya|কৈবর্ত বিদ্রোহের নেতা|Leader of the Kaivarta revolt
হরপ্রসাদ শাস্ত্রী|Haraprasad Shastri|নেপালে চর্যাপদের পুঁথি খুঁজে পান|Found the Charyapada manuscript in Nepal`,
b:`চর্যাপদ|Charyapada|কাহ্নপা, লুইপা ও অন্যরা|Kanhapa, Luipa and others|বাংলার প্রাচীনতম গান|The oldest songs in Bangla
কৈবর্ত খণ্ড|Kaibarta Khanda|মহাশ্বেতা দেবী|Mahasweta Devi|কৈবর্ত বিদ্রোহ নিয়ে উপন্যাস|A novel of the Kaivarta revolt`,s:``},
sena:{w:`জয়দেব|Jayadeva|'গীতগোবিন্দ'-এর কবি|Poet of the Gita Govinda
বখতিয়ার খলজি|Bakhtiyar Khalji|নদিয়া দখল করেন|Took Nadia
শওকত আলী|Shawkat Ali|সাধারণ মানুষের চোখে এই সময় লেখেন|Wrote this age through common people’s eyes|shawkatali`,
b:`প্রদোষে প্রাকৃতজন|Prodoshe Prakritojon|শওকত আলী|Shawkat Ali|সেন আমলের শেষ দিনের উপন্যাস|A novel of the last days of the Senas`,s:``},
sultans:{w:`শামসুদ্দীন ইলিয়াস শাহ|Shamsuddin Ilyas Shah|তিন অঞ্চল জুড়ে 'বাঙ্গালাহ' গড়েন|Joined three regions into Bangalah
কৃত্তিবাস|Krittibas|রামায়ণ বাংলায় আনেন|Brought the Ramayana into Bangla
শাহ মুহম্মদ সগীর|Shah Muhammad Sagir|লেখেন 'ইউসুফ-জুলেখা'|Wrote Yusuf-Zulekha
শ্রীচৈতন্য|Sri Chaitanya|জাত ভুলে কীর্তনের ডাক দেন|Called all castes to sing together`,
b:`দ্য রাইজ অব ইসলাম অ্যান্ড দ্য বেঙ্গল ফ্রন্টিয়ার|The Rise of Islam and the Bengal Frontier|রিচার্ড ইটন|Richard Eaton|জঙ্গল কেটে ধান, তার সঙ্গে ইসলাম|How rice, forest clearing and Islam spread together`,s:``},
bhuiyan:{w:`ঈসা খাঁ|Isa Khan|বারো ভূঁইয়ার নেতা, নদীতে মুঘলদের হারান|Leader of the Bhuiyans who beat the Mughals on the rivers
মুসা খান|Musa Khan|শেষ পর্যন্ত লড়েন|Fought to the last
ইসলাম খান|Islam Khan|ঢাকায় রাজধানী আনেন|Brought the capital to Dhaka`,
b:`বাহারিস্তান-ই-গায়েবি|Baharistan-i-Ghaybi|মির্জা নাথান|Mirza Nathan|সেই যুদ্ধে থাকা এক মুঘল সেনাপতির স্মৃতিকথা|The memoir of a Mughal officer who was there`,s:``},
mughal:{w:`মুর্শিদকুলি খান|Murshid Quli Khan|প্রায় স্বাধীন নবাব, রাজধানী মুর্শিদাবাদ|Nearly independent nawab at Murshidabad
জগৎ শেঠ|Jagat Seth|নবাবের ব্যাংকার, টাকশাল তাঁর হাতে|The nawabs’ banker, who controlled the mint
ভারতচন্দ্র রায়|Bharatchandra Ray|লেখেন, 'আমার সন্তান যেন থাকে দুধে ভাতে'|Wrote the prayer that my children may have milk and rice`,
b:`অন্নদামঙ্গল|Annadamangal|ভারতচন্দ্র রায়|Bharatchandra Ray|নবাবি আমলের কাব্য|A long poem of the nawabi age`,
s:`উইকিপিডিয়া: জগৎ শেঠ|Wikipedia: Jagat Seth|https://en.wikipedia.org/wiki/Jagat_Seth`},
plassey:{w:`সিরাজউদ্দৌলা|Siraj-ud-Daulah|তরুণ নবাব, হার ও মৃত্যু|The young nawab who lost and was killed
মীর জাফর|Mir Jafar|সেনাপতি, ক্লাইভের সঙ্গে গোপন চুক্তি করেন|Commander who made a secret pact with Clive
মোহনলাল ও মীর মদন|Mohanlal and Mir Madan|শেষ পর্যন্ত লড়েন|Fought to the end
ঘসেটি বেগম|Ghaseti Begum|সিরাজের খালা, ষড়যন্ত্রে ছিলেন|Siraj’s aunt, part of the plot`,
b:`সিরাজদ্দৌলা|Sirajuddaula|অক্ষয়কুমার মৈত্রেয়|Akshay Kumar Maitreya|ব্রিটিশদের বানানো গল্পের জবাব, ১৮৯৮|An answer to the British version, 1898
পলাশীর যুদ্ধ|Palashir Juddha|নবীনচন্দ্র সেন|Nabinchandra Sen|কাব্য, ১৮৭৫|A long poem, 1875`,
s:`উইকিপিডিয়া: রবার্ট ক্লাইভ|Wikipedia: Robert Clive|https://en.wikipedia.org/wiki/Robert_Clive`},
famine:{w:`জয়নুল আবেদিন|Zainul Abedin|১৯৪৩-এর মন্বন্তর আঁকেন|Drew the famine of 1943
অমর্ত্য সেন|Amartya Sen|দেখান, খাবার ছিল, কেনার সামর্থ্য ছিল না|Showed that food existed but people could not buy it
বিভূতিভূষণ বন্দ্যোপাধ্যায়|Bibhutibhushan Bandyopadhyay|লেখেন 'অশনি সংকেত'|Wrote Ashani Sanket|bibhuti
সুকান্ত ভট্টাচার্য|Sukanta Bhattacharya|'পূর্ণিমা-চাঁদ যেন ঝলসানো রুটি'|Saw the full moon as a scorched piece of bread|sukanta`,
b:`অশনি সংকেত|Ashani Sanket|বিভূতিভূষণ বন্দ্যোপাধ্যায়|Bibhutibhushan Bandyopadhyay|গ্রামে দুর্ভিক্ষ আসার গল্প|How famine reaches a village
পভার্টি অ্যান্ড ফেমিনস|Poverty and Famines|অমর্ত্য সেন|Amartya Sen|১৯৪৩ নিয়ে সবচেয়ে আলোচিত ব্যাখ্যা|The most discussed explanation of 1943
চার্চিলস সিক্রেট ওয়ার|Churchill’s Secret War|মধুশ্রী মুখোপাধ্যায়|Madhusree Mukerjee|লন্ডনের সিদ্ধান্ত নিয়ে|On the decisions made in London`,
s:`উইকিপিডিয়া: ১৭৭০ সালের মন্বন্তর|Wikipedia: Great Bengal famine of 1770|https://en.wikipedia.org/wiki/Great_Bengal_famine_of_1770`},
rebels:{w:`মজনু শাহ|Majnu Shah|ফকির বিদ্রোহের নেতা|Leader of the Fakir rebellion
তিতুমীর|Titumir|বাঁশের কেল্লা|Built the bamboo fort
সিধু ও কানহু মুর্মু|Sidhu and Kanhu Murmu|সাঁওতাল হুলের ডাক দেন|Called the Santal hul
ইলা মিত্র|Ila Mitra|নাচোলের কৃষকদের নেত্রী|Led the farmers of Nachole
আখতারুজ্জামান ইলিয়াস|Akhtaruzzaman Elias|ফকির বিদ্রোহ ও তেভাগার স্মৃতি জোড়েন এক উপন্যাসে|Joined the Fakirs and Tebhaga in one novel|ilias`,
b:`খোয়াবনামা|Khoabnama|আখতারুজ্জামান ইলিয়াস|Akhtaruzzaman Elias|তেভাগা, দেশভাগ আর ফকিরের ভূত|Tebhaga, Partition and a Fakir’s ghost
হারানের নাতজামাই|Haraner Natjamai|মানিক বন্দ্যোপাধ্যায়|Manik Bandyopadhyay|তেভাগার বিখ্যাত ছোটগল্প|A famous short story of Tebhaga
অরণ্যের অধিকার|Aranyer Adhikar|মহাশ্বেতা দেবী|Mahasweta Devi|বিরসা মুন্ডার বিদ্রোহ|The rising of Birsa Munda`,s:``},
renaissance:{w:`রামমোহন রায়|Rammohan Roy|সতীদাহ বন্ধের লড়াই|Fought to end the burning of widows
ঈশ্বরচন্দ্র বিদ্যাসাগর|Ishwar Chandra Vidyasagar|বিধবাবিবাহ, মেয়েদের স্কুল, আধুনিক গদ্য|Widow remarriage, girls’ schools, modern prose
মাইকেল মধুসূদন দত্ত|Michael Madhusudan Dutt|রাবণের পক্ষে মহাকাব্য|An epic on Ravana’s side
লালন শাহ|Lalon Shah|জাতের বিরুদ্ধে গান|Sang against caste
মীর মশাররফ হোসেন|Mir Mosharraf Hossain|লেখেন 'বিষাদ-সিন্ধু' ও 'জমিদার দর্পণ'|Wrote Bishad Sindhu and Zamindar Darpan|mir`,
b:`হুতোম প্যাঁচার নকশা|Hutom Pyanchar Naksha|কালীপ্রসন্ন সিংহ|Kaliprasanna Singha|বাবু কলকাতার ব্যঙ্গচিত্র|A satire of babu Calcutta
রামতনু লাহিড়ী ও তৎকালীন বঙ্গসমাজ|Ramtanu Lahiri o Tatkalin Bangasamaj|শিবনাথ শাস্ত্রী|Shibnath Shastri|সেই সময়ের মানুষের মুখে সেই সময়|The age as told by a man who lived in it
সেই সময়|Sei Samay|সুনীল গঙ্গোপাধ্যায়|Sunil Gangopadhyay|উনিশ শতকের কলকাতা নিয়ে উপন্যাস|A novel of 19th-century Calcutta`,s:``},
p1905:{w:`রবীন্দ্রনাথ ঠাকুর|Rabindranath Tagore|রাখি বাঁধেন, লেখেন 'আমার সোনার বাংলা'|Tied rakhis and wrote Amar Sonar Bangla
নবাব সলিমুল্লাহ|Nawab Salimullah|পূর্ব বাংলার প্রদেশের পক্ষে দাঁড়ান|Stood for the eastern province
সূর্য সেন|Surya Sen|চট্টগ্রাম অস্ত্রাগার দখল করেন|Led the Chittagong armoury raid
প্রীতিলতা ওয়াদ্দেদার|Pritilata Waddedar|ইউরোপিয়ান ক্লাবে হামলার নেতৃত্ব দেন|Led the attack on the European Club
শরৎচন্দ্র চট্টোপাধ্যায়|Sarat Chandra Chattopadhyay|'পথের দাবী' লিখে ব্রিটিশের রোষে পড়েন|Angered the British with Pather Dabi|sarat`,
b:`ঘরে বাইরে|Ghare Baire|রবীন্দ্রনাথ ঠাকুর|Rabindranath Tagore|স্বদেশির ভেতরের ফাটল|The cracks inside Swadeshi
পথের দাবী|Pather Dabi|শরৎচন্দ্র চট্টোপাধ্যায়|Sarat Chandra Chattopadhyay|বিপ্লবীদের উপন্যাস, নিষিদ্ধ হয়েছিল|A novel of revolutionaries, once banned
দ্য স্বদেশি মুভমেন্ট ইন বেঙ্গল|The Swadeshi Movement in Bengal|সুমিত সরকার|Sumit Sarkar|এই আন্দোলনের মূল ইতিহাস|The standard history`,s:``},
p1947:{w:`এ কে ফজলুল হক|A. K. Fazlul Huq|ঋণ সালিশি বোর্ড, লাহোর প্রস্তাব|Debt boards and the Lahore Resolution
হোসেন শহীদ সোহরাওয়ার্দী|H. S. Suhrawardy|শেষ প্রধানমন্ত্রী, অখণ্ড বাংলার চেষ্টা|Last prime minister; tried for a united Bengal
আবুল হাশিম|Abul Hashim|অখণ্ড বাংলার প্রস্তাবক|Proposed a united Bengal
সুভাষচন্দ্র বসু|Subhas Chandra Bose|আজাদ হিন্দ ফৌজের নেতা|Led the Indian National Army
হাসান আজিজুল হক|Hasan Azizul Huq|দেশভাগের ঘা সারা জীবন লিখেছেন|Wrote all his life of Partition’s wound|hasanaziz`,
b:`আগুনপাখি|Agunpakhi|হাসান আজিজুল হক|Hasan Azizul Huq|রাঢ়ের এক মায়ের মুখে দেশভাগ|Partition in the voice of a mother
কালো বরফ|Kalo Borof|মাহমুদুল হক|Mahmudul Haque|দেশ হারানো এক শৈশব|A childhood that lost its country
আমার দেখা রাজনীতির পঞ্চাশ বছর|Amar Dekha Rajnitir Panchash Bachhar|আবুল মনসুর আহমদ|Abul Mansur Ahmad|ভেতরের লোকের চোখে পাঁচ দশক|Five decades seen from inside
বেঙ্গল ডিভাইডেড|Bengal Divided|জয়া চ্যাটার্জি|Joya Chatterji|বাংলার ভাগ কারা চেয়েছিল|Who wanted Bengal divided`,s:``},
pakistan:{w:`মওলানা ভাসানী|Maulana Bhashani|কৃষকের নেতা, ঊনসত্তরের ঘেরাও|Leader of farmers; the sieges of 1969
শেখ মুজিবুর রহমান|Sheikh Mujibur Rahman|ছয় দফা, সত্তরের জয়|The Six Points and the victory of 1970
রফিক, সালাম, বরকত, জব্বার|Rafiq, Salam, Barkat, Jabbar|ভাষাশহীদ|Martyrs of the language
মুনীর চৌধুরী|Munier Chowdhury|জেলে বসে লেখেন 'কবর'|Wrote Kabar in jail|munier
জহির রায়হান|Zahir Raihan|একুশের উপন্যাস আর 'জীবন থেকে নেয়া'|The novel of Ekushey, and Jibon Theke Neya|zahir`,
b:`আরেক ফাল্গুন|Arek Phalgun|জহির রায়হান|Zahir Raihan|একুশ নিয়ে প্রথম দিকের উপন্যাস|An early novel of Ekushey
চিলেকোঠার সেপাই|Chilekothar Sepai|আখতারুজ্জামান ইলিয়াস|Akhtaruzzaman Elias|ঊনসত্তরের ঢাকা|Dhaka in 1969
অসমাপ্ত আত্মজীবনী|Asamapta Atmajibani|শেখ মুজিবুর রহমান|Sheikh Mujibur Rahman|জেলে লেখা স্মৃতি|Memoirs written in jail
পূর্ব বাঙলার ভাষা আন্দোলন ও তৎকালীন রাজনীতি|Purba Banglar Bhasha Andolan|বদরুদ্দীন উমর|Badruddin Umar|ভাষা আন্দোলনের বিস্তারিত ইতিহাস|The full history of the Language Movement`,s:``},
genocide:{w:`তাজউদ্দীন আহমদ|Tajuddin Ahmad|প্রবাসী সরকার চালান|Ran the government in exile
জিয়াউর রহমান|Ziaur Rahman|বেতারে স্বাধীনতার ঘোষণা পড়েন, সেক্টর কমান্ডার|Read the declaration on radio; sector commander
তারামন বিবি|Taramon Bibi|বীর প্রতীক মুক্তিযোদ্ধা|Freedom fighter, Bir Protik
জাহানারা ইমাম|Jahanara Imam|ছেলে হারিয়ে দিনলিপি লেখেন, পরে বিচারের আন্দোলন গড়েন|Kept a diary, lost her son, later led the call for trials|jahanara
আহমদ ছফা|Ahmed Sofa|কলকাতার উদ্বাস্তু জীবন লেখেন|Wrote of refugee life in Calcutta|sofa`,
b:`একাত্তরের দিনগুলি|Ekattorer Dinguli|জাহানারা ইমাম|Jahanara Imam|যুদ্ধের দিনলিপি|A diary of the war
অলাতচক্র|Alatchakra|আহমদ ছফা|Ahmed Sofa|একাত্তরের কলকাতা|Calcutta in 1971
হাঙর নদী গ্রেনেড|Hangor Nodi Grenade|সেলিনা হোসেন|Selina Hossain|মায়ের সিদ্ধান্ত|A mother’s choice
মূলধারা ’৭১|Muldhara ’71|মঈদুল হাসান|Moyeedul Hasan|যুদ্ধের রাজনীতি|The politics of the war`,s:``},
since:{w:`খালেদা জিয়া|Khaleda Zia|প্রথম নারী প্রধানমন্ত্রী|First woman prime minister
শেখ হাসিনা|Sheikh Hasina|সবচেয়ে দীর্ঘ সময়ের প্রধানমন্ত্রী, ২০২৪ সালে পতন|Longest-serving prime minister; fell in 2024
নূর হোসেন|Noor Hossain|গণতন্ত্রের জন্য প্রাণ দেন|Died for democracy
আবু সাঈদ|Abu Sayed|চব্বিশের জুলাইয়ের প্রথম দিকের শহীদ|Among the first killed in July 2024
শহীদুল জহির|Shahidul Zahir|স্বাধীনতার পরের নীরবতা লেখেন|Wrote of the silence after independence|zahirs`,
b:`জীবন ও রাজনৈতিক বাস্তবতা|Jibon O Rajnoitik Bastobota|শহীদুল জহির|Shahidul Zahir|রাজাকার ফিরে আসা পাড়ার গল্প|A neighbourhood where the collaborator returns
গাভী বিত্তান্ত|Gabhi Brittanta|আহমদ ছফা|Ahmed Sofa|বিশ্ববিদ্যালয় আর ক্ষমতার ব্যঙ্গ|A satire of university and power`,s:``},
women:{w:`রাসসুন্দরী দেবী|Rassundari Devi|লুকিয়ে পড়া শিখে আত্মজীবনী লেখেন|Learned to read in secret and wrote her life
বেগম রোকেয়া|Begum Rokeya|স্কুল গড়েন, লেখেন 'সুলতানার স্বপ্ন'|Built a school and wrote Sultana’s Dream|rokeya
কাদম্বিনী গঙ্গোপাধ্যায়|Kadambini Ganguly|প্রথম দিকের নারী চিকিৎসক|One of the first women doctors
সুফিয়া কামাল|Sufia Kamal|কবি, নারী আন্দোলনের নেত্রী|Poet and leader of the women’s movement|sufia`,
b:`আমার জীবন|Amar Jiban|রাসসুন্দরী দেবী|Rassundari Devi|বাংলার প্রথম পূর্ণ আত্মজীবনী|The first full autobiography in Bangla
অবরোধবাসিনী|Abarodhbasini|বেগম রোকেয়া|Begum Rokeya|পর্দার নামে কী হতো|What was done in the name of seclusion
প্রথম প্রতিশ্রুতি|Pratham Pratishruti|আশাপূর্ণা দেবী|Ashapurna Devi|তিন প্রজন্মের প্রথমটি|The first of three generations`,s:``},
peoples:{w:`মানবেন্দ্র নারায়ণ লারমা|Manabendra Narayan Larma|সংসদে পাহাড়ের পরিচয়ের কথা তোলেন|Spoke for the hill peoples in parliament
রাসমণি হাজং|Rasmani Hajong|টংক আন্দোলনের শহীদ|Martyr of the Tanka movement
মহাশ্বেতা দেবী|Mahasweta Devi|আদিবাসীদের কথা লেখেন, পাশেও দাঁড়ান|Wrote of Adivasi lives and stood with them|mahasweta`,
b:`কর্ণফুলী|Karnaphuli|আলাউদ্দিন আল আজাদ|Alauddin Al Azad|পাহাড় ও চাকমা জীবন|The hills and Chakma life`,s:``},
barak:{w:`কমলা ভট্টাচার্য|Kamala Bhattacharya|ভাষার জন্য প্রাণ দেওয়া প্রথম নারী|First woman to die for the language`,b:``,s:``},
rivers:{w:`মওলানা ভাসানী|Maulana Bhashani|ফারাক্কা লংমার্চের নেতা|Led the Farakka long march
মানিক বন্দ্যোপাধ্যায়|Manik Bandyopadhyay|পদ্মার জেলেদের কথা লেখেন|Wrote of the fishers of the Padma|manik
অদ্বৈত মল্লবর্মণ|Adwaita Mallabarman|নিজে মালো ছেলে, লেখেন তিতাস|Himself of the Malo fishers, he wrote Titas|adwaita`,
b:`পদ্মানদীর মাঝি|Padma Nadir Majhi|মানিক বন্দ্যোপাধ্যায়|Manik Bandyopadhyay|নদী আর গরিব মাঝি|The river and its poor boatmen
তিতাস একটি নদীর নাম|Titash Ekti Nadir Naam|অদ্বৈত মল্লবর্মণ|Adwaita Mallabarman|নদী মরে গেলে মানুষও ভাঙে|When the river dies, its people break
নদী ও নারী|Nadi O Nari|হুমায়ুন কবির|Humayun Kabir|পদ্মার চরের জীবন|Life on the Padma’s sandbanks`,s:``},
portuguese:{w:`মানোয়েল দা আসুম্পসাও|Manoel da Assumpção|বাংলার প্রথম ছাপা ব্যাকরণ লেখেন|Wrote the first printed grammar of Bangla
দোম আন্তোনিও|Dom Antonio|ভূষণার রাজপুত্র, বাংলায় গদ্য লেখেন|A prince of Bhushana who wrote early Bangla prose`,
b:`হিস্ট্রি অব দ্য পর্তুগিজ ইন বেঙ্গল|History of the Portuguese in Bengal|জে জে এ ক্যাম্পোস|J. J. A. Campos|১৯১৯ সালের বই, এখনো কাজে লাগে|From 1919 and still in use`,
s:`বাংলাপিডিয়া: পর্তুগিজ|Banglapedia: The Portuguese|https://en.banglapedia.org/index.php/Portuguese,_The`},
armenian:{w:`খোজা ওয়াজিদ|Khwaja Wajid|সোরা ও লবণের বড় ব্যবসায়ী|Great merchant in saltpetre and salt
নিকোলাস পোগোজ|Nicholas Pogose|ঢাকায় স্কুল গড়েন|Founded a school in Dhaka
জোসেফ দ্যুপ্লে|Joseph Dupleix|চন্দননগরকে বড় বন্দর বানান|Made Chandannagar a busy port`,b:``,
s:`বাংলাপিডিয়া: আর্মেনীয়|Banglapedia: The Armenians|https://en.banglapedia.org/index.php/Armenians,_The
উইকিপিডিয়া: ফরাসি ভারত|Wikipedia: French India|https://en.wikipedia.org/wiki/French_India`},
settlement:{w:`লর্ড কর্নওয়ালিস|Lord Cornwallis|চিরস্থায়ী বন্দোবস্ত চাপান|Imposed the Permanent Settlement
এ কে ফজলুল হক|A. K. Fazlul Huq|ঋণ সালিশি বোর্ড গড়েন|Set up the debt boards
তারাশঙ্কর বন্দ্যোপাধ্যায়|Tarashankar Bandyopadhyay|ভাঙতে থাকা জমিদারি লেখেন|Wrote of the crumbling estates|tarashankar`,
b:`গণদেবতা|Ganadevata|তারাশঙ্কর বন্দ্যোপাধ্যায়|Tarashankar Bandyopadhyay|গ্রামের পুরোনো নিয়ম ভাঙার গল্প|The old order of a village breaks
জমিদার দর্পণ|Zamindar Darpan|মীর মশাররফ হোসেন|Mir Mosharraf Hossain|জমিদারের অত্যাচারের নাটক|A play on a landlord’s cruelty
আ রুল অব প্রপার্টি ফর বেঙ্গল|A Rule of Property for Bengal|রণজিৎ গুহ|Ranajit Guha|এই বন্দোবস্তের ভাবনা কোথা থেকে এল|Where the idea came from`,
s:`উইকিপিডিয়া: চিরস্থায়ী বন্দোবস্ত|Wikipedia: Permanent Settlement|https://en.wikipedia.org/wiki/Permanent_Settlement`},
lascar:{w:`আইয়ুব আলী মাস্টার|Ayub Ali Master|লন্ডনে নতুন নাবিকদের ভরসা|The man new seamen in London turned to`,
b:`অ্যাক্রস সেভেন সিজ অ্যান্ড থার্টিন রিভার্স|Across Seven Seas and Thirteen Rivers|ক্যারোলাইন অ্যাডামস|Caroline Adams|সিলেটি নাবিকদের নিজের মুখের কথা|Sylheti seamen in their own words
বেঙ্গলি হারলেম|Bengali Harlem|বিবেক বল্ড|Vivek Bald|আমেরিকায় হারিয়ে যাওয়া বাঙালিদের খোঁজ|In search of America’s lost Bengalis
সারেং বৌ|Sareng Bou|শহীদুল্লা কায়সার|Shahidullah Kaiser|নাবিকের ঘরে যে অপেক্ষা করে|The one who waits in the seaman’s house`,
s:`উইকিপিডিয়া: লস্কর|Wikipedia: Lascar|https://en.wikipedia.org/wiki/Lascar
কেমব্রিজ: সিলেটি নাবিকদের জগৎ|Cambridge: World of the Sylheti seamen|https://cambridge.org/core/journals/journal-of-global-history/article/world-of-the-sylheti-seamen-in-the-age-of-empire-from-the-late-eighteenth-century-to-1947/961C8BCA36DD04AE2CC386509BF2C48B`},
science:{w:`জগদীশচন্দ্র বসু|Jagadish Chandra Bose|বেতার তরঙ্গ ও গাছের সাড়া|Radio waves and the response of plants
সত্যেন্দ্রনাথ বসু|Satyendra Nath Bose|ঢাকায় বসে বোসন কণার সূত্র|Found the law of bosons while in Dhaka
প্রফুল্লচন্দ্র রায়|Prafulla Chandra Ray|রসায়ন ও দেশি শিল্প|Chemistry and home industry
মেঘনাদ সাহা|Meghnad Saha|তারার তাপের সূত্র|The equation of the stars’ heat`,
b:`অব্যক্ত|Abyakta|জগদীশচন্দ্র বসু|Jagadish Chandra Bose|বাংলায় বিজ্ঞান ও গল্প|Science and stories in Bangla
লাইফ অ্যান্ড এক্সপেরিয়েন্সেস অব আ বেঙ্গলি কেমিস্ট|Life and Experiences of a Bengali Chemist|প্রফুল্লচন্দ্র রায়|Prafulla Chandra Ray|আত্মজীবনী|His autobiography`,
s:`উইকিপিডিয়া: জগদীশচন্দ্র বসু|Wikipedia: J. C. Bose|https://en.wikipedia.org/wiki/Jagadish_Chandra_Bose
উইকিপিডিয়া: সত্যেন্দ্রনাথ বসু|Wikipedia: S. N. Bose|https://en.wikipedia.org/wiki/Satyendra_Nath_Bose`},
art:{w:`জয়নুল আবেদিন|Zainul Abedin|দুর্ভিক্ষের ছবি, ঢাকার চারুকলা|The famine drawings and Dhaka’s art school
যামিনী রায়|Jamini Roy|পটের কাছে ফেরা|Went back to the scroll painters
এস এম সুলতান|S. M. Sultan|পেশিবহুল কৃষক|Painted the mighty farmer
নভেরা আহমেদ|Novera Ahmed|ভাস্কর, শহীদ মিনারের নকশায় কাজ করেন|Sculptor who worked on the Shaheed Minar
আহমদ ছফা|Ahmed Sofa|সুলতানকে নতুন করে চেনান|Made people look at Sultan again|sofa`,
b:`নভেরা|Novera|হাসনাত আবদুল হাই|Hasnat Abdul Hye|নভেরার জীবন নিয়ে উপন্যাস|A novel of her life`,
s:`উইকিপিডিয়া: কালীঘাটের পট|Wikipedia: Kalighat painting|https://en.wikipedia.org/wiki/Kalighat_painting
উইকিপিডিয়া: জয়নুল আবেদিন|Wikipedia: Zainul Abedin|https://en.wikipedia.org/wiki/Zainul_Abedin`}};
const noteRows=t=>t?t.trim().split('\n').map(l=>l.split('|')):[];
// the map itself: chapter, lane (0 land and power, 1 the money, 2 people and language), what carried us here from the step before
const LANES=[['দেশ ও ক্ষমতা','Land and power','var(--green)'],['টাকার পথ','The money','#c98a00'],['মানুষ, ভাষা ও লড়াই','People, language, struggle','var(--alta)']];
const FLOW=[
['land',0,'নদীর পলি থেকে ধান, ধান থেকে নগর, নগর থেকে জনপদ।','River silt gave rice, rice gave towns, and towns gave the janapadas.'],
['pala',0,'শশাঙ্কের মৃত্যুর পরে একশো বছরের অরাজকতা। ক্লান্ত সামন্তেরা একজনকে রাজা বেছে নেন।','A century of disorder followed Shashanka. The weary chiefs chose a king.'],
['sena',0,'কৈবর্ত বিদ্রোহে পাল রাজ্য দুর্বল হয়, সেই ফাঁকে সেনরা ওঠে।','The Kaivarta revolt weakened the Palas, and the Senas rose in the gap.'],
['sultans',0,'তুর্কি বিজয়ের দেড়শো বছর পরে দিল্লির হাত ছেড়ে বাংলা নিজের নাম পায়।','A century and a half after the Turkish conquest Bengal broke from Delhi and got its own name.'],
['portuguese',1,'স্বাধীন সুলতানির ধনী বন্দরের খবর শুনে সাগরপথে প্রথম ইউরোপীয়রা আসে।','News of the rich ports of the sultanate brought the first Europeans by sea.'],
['bhuiyan',0,'সুলতানি পড়ে গেলে নদী অঞ্চলের জমিদারেরা মুঘলদের ঠেকান।','When the sultanate fell, the landholders of the river country held off the Mughals.'],
['voc',1,'মসলা কিনতে কাপড় চাই। সেই কাপড়ের খোঁজে ওলন্দাজরা হুগলিতে।','To buy spice they needed cloth. The search for cloth brought the Dutch to Hughli.'],
['slaves',2,'বণিকের জাহাজে পণ্যের সঙ্গে মানুষও উঠতে থাকে।','People, too, began to be loaded onto the merchants’ ships.'],
['beurs',1,'জাহাজের লাভের আশায় আমস্টারডামে শেয়ার কেনাবেচা।','Hope of profit from those ships set shares trading in Amsterdam.'],
['mughal',0,'রুপা ঢোকে, মসলিন বেরোয়। ধনী বাংলা প্রায় স্বাধীন নবাবের হাতে আসে।','Silver came in and muslin went out. A rich Bengal passed to nearly independent nawabs.'],
['london',1,'ওলন্দাজ রাজার সঙ্গে শেয়ারবাজারের কৌশল লন্ডনে যায়।','With a Dutch king the arts of the share market moved to London.'],
['plassey',0,'কোম্পানির লোভ, দরবারের ষড়যন্ত্র আর ব্যাংকারের টাকা এক আমবাগানে মেলে।','The Company’s greed, a court plot and a banker’s money met in one mango grove.'],
['weavers',2,'ক্রেতা এখন একজনই। দাম ঠিক করে সে, তাঁতি নয়।','Now there was one buyer. It set the price, not the weaver.'],
['bubble',1,'দেওয়ানির খবরে লন্ডনে শেয়ার চড়ে, মন্বন্তরে পড়ে, আর ঢেউ যায় বোস্টনে।','The diwani sent shares up in London, famine brought them down, and the wave reached Boston.'],
['newyork',1,'স্বাধীন আমেরিকা সোজা কলকাতায় জাহাজ পাঠায়, আর ওয়াল স্ট্রিটে নিজের বাজার গড়ে।','Free America sent ships straight to Calcutta, and built its own market in Wall Street.'],
['settlement',0,'মন্বন্তরের পরে নিশ্চিত খাজনা চাই। জমি তুলে দেওয়া হয় জমিদারের হাতে।','After the famine the Company wanted certain revenue, and handed the land to zamindars.'],
['rebels',2,'খাজনা, দাদন আর উচ্ছেদ। একের পর এক কৃষক বিদ্রোহ।','Rent, forced advances and eviction: one peasant rising after another.'],
['opium',1,'চীনের চায়ের দাম দিতে বাংলার খেতে আফিম, ইউরোপের কাপড় রাঙাতে নীল।','Opium from these fields paid for China’s tea, and indigo dyed Europe’s cloth.'],
['renaissance',2,'জমিদারির টাকায় কলকাতা, ছাপাখানা আর স্কুল। প্রশ্ন করতে শেখে এক দল মানুষ।','Rent built Calcutta, its presses and schools. Some people learned to ask questions.'],
['women',2,'সেই আলো অন্দরমহলের দরজায় পৌঁছায়। মেয়েরা নিজেরাই দরজা খোলেন।','That light reached the inner rooms, and women opened the door themselves.'],
['drain',1,'শিক্ষিত বাঙালি এবার হিসাব কষেন, টাকাটা গেল কোথায়।','Educated Bengalis now did the sum: where had the money gone?'],
['p1905',0,'হিসাব থেকে রাগ, রাগ থেকে স্বদেশি। কার্জন বাংলা ভাগ করলে আগুন জ্বলে।','The sum turned to anger and anger to Swadeshi. Curzon’s partition lit the fire.'],
['science',2,'স্বদেশির জেদ যায় গবেষণাগারে আর কারখানায়।','The will of Swadeshi went into laboratories and factories.'],
['lascar',2,'জমি নেই, কাজ নেই। সিলেট ও নোয়াখালীর মানুষ জাহাজে ওঠেন।','No land and no work: men of Sylhet and Noakhali took to the ships.'],
['famine',2,'যুদ্ধ, মজুতদারি আর সরকারের সিদ্ধান্তে ১৯৪৩-এ আবার মন্বন্তর।','War, hoarding and official decisions brought famine again in 1943.'],
['p1947',0,'ক্ষুধা, দাঙ্গা আর দর-কষাকষির শেষে একটা রেখা।','After hunger, riots and bargaining came a line on a map.'],
['jute',1,'পাটের খেত এক দেশে, কল আরেক দেশে। ডলার যায় পশ্চিমে।','The jute fields were in one country and the mills in another. The dollars went west.'],
['pakistan',2,'নতুন দেশ প্রথমেই চাইল ভাষাটা কেড়ে নিতে।','The new country began by trying to take away the language.'],
['barak',2,'সীমান্তের ওপারেও একই দাবি, একই গুলি।','Across the border, the same demand and the same bullets.'],
['genocide',0,'ভোটের জয় মানা হলো না, এল ২৫ মার্চ।','The vote was not honoured, and then came 25 March.'],
['peoples',2,'স্বাধীন দেশে প্রশ্ন ওঠে, এ দেশ কি শুধু বাঙালির?','In the free country a question arose: is it only for Bengalis?'],
['rivers',0,'উজানে বাঁধ, ভাটিতে ঝড় ও লবণ। নদীর লড়াই চলছেই।','Dams upstream, storms and salt downstream. The struggle over the rivers goes on.'],
['since',0,'সেনাশাসন, গণতন্ত্র, আবার একক ক্ষমতা, আবার অভ্যুত্থান।','Army rule, democracy, one-person power again, and another uprising.']];
const goChapter=id=>chapterPage(CHAPTERS.findIndex(c=>c[0]===id));
// a person: links to the writer's own page when there is one
function personLine(r){const name=T(r[0],r[1]);
  return h('li',{},r[4]?h('a',{href:'#library-writers',onclick:e=>{e.preventDefault();writerPage(r[4])}},name):h('b',{},name),h('span',{},T(r[2],r[3])))}
function chapterNotes(id){
  const n=NOTES[id];if(!n)return'';const w=noteRows(n.w),b=noteRows(n.b),s=noteRows(n.s);
  return h('section',{class:'cnotes'},
    w.length?h('h2',{},T('কার কী ভূমিকা','Who did what')):'',w.length?h('ul',{class:'hwho'},...w.map(personLine)):'',
    b.length?h('h2',{},T('পড়ে দেখুন','Read more')):'',b.length?h('ul',{class:'hwho books'},...b.map(r=>h('li',{},h('cite',{},T(r[0],r[1])),h('span',{},T(r[2],r[3])+': '+T(r[4],r[5]))))):'',
    s.length?h('h2',{},T('সূত্র','Sources')):'',s.length?h('ul',{class:'srcs'},...s.map(r=>h('li',{},h('a',{href:r[2],target:'_blank',rel:'noopener'},T(r[0],r[1]))))):'')}
// the whole road at a glance: one dot a step, one line for each stream
function flowMap(only,go){
  const X=i=>34+i*46,Y=l=>34+l*52,W=X(FLOW.length-1)+40,pt=([,l],i)=>[X(i),Y(l)];
  const years=c=>T(c[2],c[3]).split(/ – | and | ও /)[0];
  let line='';FLOW.forEach((f,i)=>{if(!i)return;const[x0,y0]=pt(FLOW[i-1],i-1),[x1,y1]=pt(f,i),m=(x0+x1)/2;line+=`<path d="M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}"/>`});
  const e=h('div',{class:'fmap',tabindex:'0',role:'group','aria-label':T('পুরো পথ এক নজরে','The whole road at a glance')});
  e.innerHTML=`<svg viewBox="0 0 ${W} 186" width="${W}" height="186"><g class="fl">${line}</g>${FLOW.map((f,i)=>{const c=CHAPTERS.find(x=>x[0]===f[0]),[x,y]=pt(f,i);
    return `<g class="fd" data-i="${i}" role="button" tabindex="0" aria-label="${T(c[4],c[5])}" style="--c:${LANES[f[1]][2]};opacity:${only<0||only===f[1]?1:.2}"><title>${T(c[4],c[5])}</title><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle cx="${x}" cy="${y}" r="8"/>${i%3?'':`<text x="${x}" y="176" text-anchor="middle">${years(c)}</text>`}</g>`}).join('')}</svg>`;
  const hit=ev=>{const g=ev.target.closest('.fd');if(g&&(ev.type==='click'||ev.key==='Enter'||ev.key===' ')){ev.preventDefault();go(+g.dataset.i)}};
  e.addEventListener('click',hit);e.addEventListener('keydown',hit);return e}
function flowPage(){
  title(T('ইতিহাসের প্রবাহ','The flow of history'),T('শুরু থেকে আজ পর্যন্ত, একটা ঘটনা কীভাবে আরেকটার দিকে নিয়ে গেছে। প্রতিটি ধাপে মানুষ আর লেখকের ভূমিকা।','From the beginning to today: how one thing led to the next, and what people and writers did at each step.'));
  let only=-1;const map=h('div'),list=h('ol',{class:'flow'}),keys=h('div',{class:'fkeys',role:'group','aria-label':T('কোন ধারা দেখবেন','Which stream to see')});
  const span=l=>{const at=FLOW.flatMap((f,i)=>f[1]===l?[i]:[]);return[at[0],at[at.length-1]]},S=LANES.map((_,l)=>span(l));
  const go=i=>{if(only>=0&&FLOW[i][1]!==only){only=-1;show()}document.getElementById('step-'+FLOW[i][0])?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
  const show=()=>{
    const x=map.firstChild?.scrollLeft||0;map.replaceChildren(flowMap(only,go));map.firstChild.scrollLeft=x;
    keys.replaceChildren(...[-1,0,1,2].map(l=>h('button',{class:'fkey',style:l<0?'--c:var(--ink)':'--c:'+LANES[l][2],'aria-pressed':String(only===l),onclick:()=>{only=l;show()}},l<0?T('সব','All'):T(LANES[l][0],LANES[l][1]))));
    list.replaceChildren(...FLOW.flatMap(([id,lane,bnw,enw],i)=>{
      if(only>=0&&lane!==only)return[];
      const c=CHAPTERS.find(x=>x[0]===id);if(!c)return[];
      const rails=LANES.map((L,l)=>{const[a,z]=S[l],on=only<0?(i>=a&&i<=z):l===only;return on?h('i',{class:'rail'+(i===a?' first':'')+(i===z?' last':''),style:`--l:${only<0?l:0};--c:${L[2]}`}):''});
      const w=noteRows(NOTES[id]?.w);
      return[h('li',{class:'fstep',id:'step-'+id,style:`--c:${LANES[lane][2]}`},h('div',{class:'rails','aria-hidden':'true'},...rails,h('i',{class:'dot',style:`--l:${only<0?lane:0}`})),
        h('div',{class:'fbody'},h('p',{class:'fwhy'},T(bnw,enw)),chPics(id)[0]?h('img',{class:'fpic',src:'img/history/'+chPics(id)[0][0]+'-s.webp',alt:'',loading:'lazy'}):'',h('small',{},T(c[2],c[3])),
          h('h2',{},h('a',{href:'#history-chapters',onclick:e=>{e.preventDefault();goChapter(id)}},T(c[4],c[5]))),
          w.length?h('ul',{class:'hwho'},...w.map(personLine)):''))]}));
  };
  show();main.append(map,keys,list);
}
TABS.history[1].unshift(sub('flow',T('প্রবাহ','The flow'),flowPage));
