// ---------- about: why গীতি exists. tools/pages.mjs builds about.html from the same words ----------
// [Bangla heading, English heading, Bangla paragraphs, English paragraphs]
const ABOUT_HEAD=['বাংলা বাঁচে বাঙালির মুখে','Bangla lives when Bangalis speak it','গীতি কেন, আর কেন আপনাকে ছাড়া হবে না।','Why গীতি exists, and why it cannot work without you.'];
const ABOUT=[
 ['আমরা বাঙালি','We are Bangali',
  ['যে ভাষায় আমরা প্রথম মাকে ডেকেছি, তার নাম বাংলা। এই ভাষায় ঘুমপাড়ানি গান শুনেছি, বকা খেয়েছি, অভিমান করেছি, ভালোবেসেছি।',
   'কারও বাড়ি ঢাকায়, কারও কলকাতায়। কারও সিলেটে, শিলচরে, আগরতলায়, কারও আবার লন্ডন বা নিউ ইয়র্কের এক ভাড়া ঘরে। দেশ আলাদা, ধর্ম আলাদা, রান্নায় ঝালের মাপও আলাদা। তবু অচেনা শহরে পেছন থেকে কেউ বাংলায় কথা বলে উঠলে আমরা ফিরে তাকাই। ওই ফিরে তাকানোটাই বাঙালি।'],
  ['The language in which we first called our mothers is Bangla. In it we were sung to sleep, scolded and forgiven. In it we learned to love.',
   'Some of us come from Dhaka, some from Kolkata. Some are from Sylhet, Silchar or Agartala, and some live in a rented room in London or New York. We have different countries and different faiths, and we will never agree on how much chilli belongs in the pot. Yet when a stranger speaks Bangla behind us in a foreign city, we turn around. That turning around is what it means to be Bangali.']],
 ['এ ভাষা আমরা এমনি পাইনি','This language was paid for',
  ['১৯৫২ সালের একুশে ফেব্রুয়ারি ঢাকায়, আর ১৯৬১ সালের উনিশে মে শিলচরে, বাংলার মর্যাদা চাইতে গিয়ে মানুষ গুলিতে প্রাণ দিয়েছেন। তাঁরা ভাষাটা আমাদের হাতে রেখে গেছেন। পরের জনের হাতে তুলে দেওয়ার ভার এখন আমাদের।'],
  ['In Dhaka on 21 February 1952, and in Silchar on 19 May 1961, people were shot dead for asking that Bangla be given its rightful place. They left the language in our hands. Passing it on is now our work.']],
 ['ভাষা হারায় নিঃশব্দে','A language goes quietly',
  ['আজ আর কেউ আমাদের মুখ চেপে ধরে না। তবু শব্দ হারাচ্ছে, একটা একটা করে। এক বাক্যে তিন ভাষা মেশে, আর সবার আগে বাদ পড়ে বাংলা শব্দটাই। অন্য ভাষা থেকে শব্দ নিতে দোষ নেই, বাংলা চিরকাল নিয়েছে। ভয় সেদিন, যেদিন নিজের শব্দটা আর মনে পড়ে না।',
   'আরও দ্রুত হারাচ্ছে আমাদের আঞ্চলিক ভাষাগুলো। চাটগাঁইয়া, সিলেটি, রংপুরি, বরিশাইল্যা, নোয়াখাইল্যা, পুরুলিয়ার মানভূঁইয়া। গ্রামের কথা শহরে এসে লজ্জা পায়। দাদি যে নামে একটা পাখিকে চিনতেন, নাতি সেই নাম কোনোদিন শোনেনি। অথচ এর একটিও ভুল বাংলা নয়। প্রতিটির ভেতরে একটি অঞ্চলের নদী, রান্না, ঠাট্টা আর শোক জমা আছে। একটি উপভাষা হারালে সেই মানুষগুলোর পৃথিবীটাও হারায়।'],
  ['Nobody covers our mouths today. Still the words are leaving, one at a time. Three languages mix in a single sentence, and the Bangla word is the first to drop out. There is no harm in borrowing; Bangla has always borrowed. The harm begins on the day we can no longer remember our own word.',
   'Our regional tongues are going faster still: Chatgaiya, Sylheti, Rangpuri, Barishailla, Noakhailla, the Manbhum speech of Purulia. The speech of the village learns to be ashamed in the city. A grandmother knew a bird by a name her grandson has never heard. None of this is incorrect Bangla. Each one holds the rivers, the cooking, the jokes and the grief of a place. When a dialect is lost, the world of the people who spoke it goes too.']],
 ['তাই গীতি','So we began গীতি',
  ['গীতি বাংলা ভাষা আর তার সব আঞ্চলিক রূপকে বাঁচিয়ে রাখার আন্দোলন। এখানে বাংলা শেখা যায়, পড়া যায়, শোনা যায়, লেখা যায়। শিখতে পয়সা লাগে না।',
   'আমরা চাই, একশো বছর পরে কোনো শিশু যদি জানতে চায় তার গ্রামের মানুষ কীভাবে কথা বলত, সে যেন উত্তরটা নিজের কানে শুনতে পায়।'],
  ['গীতি is a movement to keep the Bangla language, and every regional form of it, alive. Here you can learn Bangla, read it, hear it and write it. Learning costs nothing.',
   'A hundred years from now a child may ask how the people of their village used to talk. We want that child to be able to hear the answer.']],
 ['সত্যি বলতে, এখনো কিছুই করিনি','Honestly, we have done almost nothing yet',
  ['যা দেখছেন, তা ছোট একটা শুরু। উপভাষার পাতার অনেক বাক্য এখনো আনুমানিক, ওই এলাকার মানুষের মুখ থেকে আসেনি। আসা দরকার।',
   'কয়েকজন মিলে একটা ভাষা বাঁচানো যায় না। ভাষা বাঁচে তার মানুষ এগিয়ে এলে। আপনি এলে গীতি সফল হবে, না এলে এটি আর দশটা ওয়েবসাইটের মতোই পড়ে থাকবে।'],
  ['What you see is a small beginning. Many lines on our dialect pages are still approximate. They have not yet come from the mouths of the people who live there, and they need to.',
   'A handful of people cannot keep a language alive. A language lives when its own people step forward. If you come, গীতি will succeed. If you do not, it will be one more website that nobody remembers.']],
 ['আপনার ভাষাটুকু দিন','Give us your Bangla',
  ['আপনার এলাকায় কথাটা কীভাবে বলে, একবার বলে রাখুন। নানির মুখের একটা প্রবাদ লিখে দিন। আমাদের একটা ভুল ধরিয়ে দিন। পাশে বসে মায়ের গলায় একটা গল্প রেকর্ড করুন, তাঁর অনুমতি নিয়ে।',
   'পণ্ডিত হতে হবে না। আপনি বাংলায় কথা বলেন, এটুকুই যথেষ্ট। যা দেবেন তার স্বত্ব আপনারই থাকবে, আর নাম দিলে নামটাও থাকবে। আপনাদের দেওয়া শব্দ, আঞ্চলিক কথা আর কণ্ঠ কেউ আটকে রাখতে পারবে না, গীতিও না। ওগুলো সবার জন্য খোলা থাকবে।'],
  ['Tell us how it is said where you come from. Write down a proverb your grandmother used. Show us a mistake we have made. Sit beside your mother and, with her permission, record her telling a story.',
   'You do not have to be a scholar. You speak Bangla, and that is enough. What you give stays yours, and if you leave your name, it stays with your gift. The words, regional speech and voices people give will not be locked away by anyone, গীতি included. They stay open to all.']]];
const ABOUT_END=['আপনি যতদিন বলবেন, বাংলা ততদিন থাকবে।','As long as you speak it, Bangla will be here.'];
// end of the words
function aboutPage(){const i=ui==='bn'?0:1;title(ABOUT_HEAD[i],ABOUT_HEAD[2+i]);
  const s=h('div',{class:'about'},...ABOUT.map(a=>h('section',{},h('h2',{},a[i]),...a[2+i].map(p=>h('p',{},p)))));
  s.append(h('div',{class:'go'},h('a',{class:'btn',href:'#me-share'},T('আমার ভাষা দিতে চাই','I want to give my Bangla')),h('a',{class:'btn alt',href:'#dialects'},T('উপভাষাগুলো শুনুন','Hear the dialects'))),
    h('p',{class:'last'},ABOUT_END[i]),h('p',{class:'fine'},h('a',{href:T('licence.html','licence.html#en')},T('স্বত্ব ও লাইসেন্স','Rights and licence')),' · ',h('a',{href:'#library-gave'},T('কে কী দিয়েছেন','What people have given'))));
  main.append(s)}
TABS.about=['',[sub('x','',aboutPage)]];TABS.about[1][0].id='';
WORLDS.about=['#8e1b2c','মিনার শাপলা দোয়েল নৌকা একতারা চিঠি'];
