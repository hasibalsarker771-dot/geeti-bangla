// Makes a few plain pages that a search engine can actually read, out of the site's own data.
// The app itself lives behind # addresses, which search engines ignore.
import fs from 'node:fs';
const S='site/',R=process.env.REPO||'geeti-bangla/geeti-bangla.github.io',[RO,RN]=R.split('/'),
  BASE=RN.toLowerCase()===RO.toLowerCase()+'.github.io'?`https://${RN}/`:`https://${RO}.github.io/${RN}/`;
const w={};global.window=w;
const load=f=>{try{eval(fs.readFileSync(S+f,'utf8'))}catch(e){}};
['config.js','data.js','books.js','writers-data.js'].forEach(load);
const num=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]),bare=n=>n.replace(/ \([^)]*\)$/,'');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const page=(file,title,desc,hash,body)=>{
  const html=`<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — গীতি</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${file}">
<meta property="og:title" content="${esc(title)} — গীতি"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${file}"><meta property="og:image" content="${BASE}icon-512.png">
<link rel="icon" href="icon-192.png"><link rel="stylesheet" href="style.css">
</head>
<body class="plain">
<header><div class="bar"><a class="mark" href="./">গীতি</a></div></header>
<main><div class="wrap">
<h1>${esc(title)}</h1>
<p class="lede">${esc(desc)}</p>
${body}
<p class="wgo"><a href="./#${hash}">গীতিতে খুলুন — শুনে শুনে শিখুন</a></p>
</div></main>
<footer><p class="fine">গীতি — বিনামূল্যে বাংলা শেখা। <a href="./">পুরো সাইট</a> · <a href="privacy.html">গোপনীয়তা</a> · <a href="licence.html">স্বত্ব ও লাইসেন্স</a></p><p class="fine">© ২০২৬ আল হাসিব রিজন। সর্বস্বত্ব সংরক্ষিত।</p></footer>
</body></html>`;
  fs.writeFileSync(S+file,html);return file};
const out=[];
// 1. the letters
const D=w.D||{};
if(D.vowels&&D.consonants){
  const row=r=>`<tr><td lang="bn">${esc(r[0])}</td><td>${esc(r[1]||'')}</td><td>${esc(r[2]||'')}</td></tr>`;
  out.push(page('alphabet.html','বাংলা বর্ণমালা','বাংলা বর্ণমালার সব স্বরবর্ণ ও ব্যঞ্জনবর্ণ, উচ্চারণসহ — ১১টি স্বরবর্ণ আর ৩৯টি ব্যঞ্জনবর্ণ।','learn-vowels',
   `<h2>স্বরবর্ণ</h2><table><tbody>${D.vowels.map(row).join('')}</tbody></table>
    <h2>ব্যঞ্জনবর্ণ</h2><table><tbody>${D.consonants.map(row).join('')}</tbody></table>`))}
// 2. the dialects, with the same sentence said every way
if(D.dialect&&D.dialectNames){
  const N=D.dialectNames,rows=D.dialect.slice(0,14);
  const tbl='<h2>অঞ্চলগুলো</h2><ul class="plainlist">'+N.map(n=>`<li><b>${esc(n[1])}</b> — ${esc(n[2]||'')}</li>`).join('')+'</ul>'+
   rows.map(r=>`<h3>${esc(r.en)}</h3><ul class="plainlist">`+
    N.filter(n=>r.t[n[0]]).map(n=>`<li><b>${esc(n[1])}</b> <span lang="bn">${esc(r.t[n[0]])}</span></li>`).join('')+'</ul>').join('');
  out.push(page('dialects.html','বাংলার আঞ্চলিক ভাষা',`${N.length}টি অঞ্চলের কথ্য বাংলা পাশাপাশি — চট্টগ্রাম, সিলেট, রংপুর, বরিশাল, নোয়াখালী, ময়মনসিংহ, বগুড়া আর অন্যগুলো।`,'dialects',tbl))}
// 3. the books
if(w.BOOKLIST){
  const B=w.BOOKLIST;
  out.push(page('books.html','বাংলা ক্লাসিক বই, পুরোটা পড়ুন',`${num(B.length)}টি স্বত্বমুক্ত বাংলা বই — শরৎচন্দ্র, বিভূতিভূষণ, মানিক, রবীন্দ্রনাথ, সুকুমার রায় আর অন্যরা।`,'library-books',
   `<ul class="plainlist">${B.map(b=>`<li><b lang="bn">${esc(bare(b[1]))}</b> — ${esc(b[2])}</li>`).join('')}</ul>`))}
// 3b. the story of the Bangla book, straight from the page inside the app
{const g=fs.readFileSync(S+'granth.js','utf8'),cut=(a,z)=>g.slice(g.indexOf(a),g.indexOf(z,g.indexOf(a)));
 const [SRC,ERA]=new Function(cut('const W_BP','// [year in Bangla')+cut('const GBOOK','const srcLinks')+'return [GSRC,GBOOK]')();
 out.push(page('book-history.html','বাংলা বইয়ের ইতিহাস','শিলালিপি থেকে ফোনের পর্দা: বাংলা লিপি, পুঁথি, ছাপাখানা, সংবাদপত্র ও গ্রন্থাগারের ইতিহাস, সূত্রসহ।','library-story',
  ERA.map(([n,l])=>`<h2>${esc(n[0])}</h2>`+l.map(x=>`<h3>${esc(x[0])}: ${esc(x[2])}</h3><p>${esc(x[4])}</p><p class="fine">সূত্র: ${x[6].split(' ').map(k=>/^k\d+$/.test(SRC[k][2])?esc(SRC[k][0]):`<a href="${esc(SRC[k][2])}">${esc(SRC[k][0])}</a>`).join(' · ')}</p>`).join('')).join('')))}
// 3c. why গীতি exists, in both languages, from the page inside the app
{const a=fs.readFileSync(S+'about.js','utf8'),[H,A,E]=new Function(a.slice(0,a.indexOf('// end of the words'))+'return [ABOUT_HEAD,ABOUT,ABOUT_END]')();
 const words=i=>A.map(x=>`<h2>${esc(x[i])}</h2>`+x[2+i].map(p=>`<p>${esc(p)}</p>`).join('')).join('\n')+`<p class="last">${esc(E[i])}</p>`;
 out.push(page('about.html',H[0],H[2],'about',`<p><a href="#en">In English</a></p><div class="about">${words(0)}</div><hr><section id="en" lang="en" class="about"><h1>${esc(H[1])}</h1><p>${esc(H[3])}</p>${words(1)}</section>`))}
// 4. the writers
if(w.WRITERS){
  const W=w.WRITERS;
  out.push(page('writers.html','বাংলা সাহিত্যের লেখকেরা',`${W.length} জন লেখকের জীবন ও কাজ — আখতারুজ্জামান ইলিয়াস, আহমদ ছফা, শওকত আলী, শহীদুল জহির, অদ্বৈত মল্লবর্মণ, মানিক আর অন্যরা।`,'library-writers',
   W.map(x=>`<article><h2 lang="bn">${esc(x[1])} <small>(${x[3]}–${x[4]||''})</small></h2>${x[7].split('\n').map(t=>`<p>${esc(t)}</p>`).join('')}<p class="fine">${x[9].map(y=>esc(y[0])+(y[1]?' ('+y[1]+')':'')).join(' · ')}</p></article>`).join('')))}
// the chapters of history
{const src=fs.readFileSync(S+'chapters.js','utf8'),C=new Function(src.slice(0,src.indexOf('const chPics'))+';'+fs.readFileSync(S+'chapters-more.js','utf8')+';return CHAPTERS')();
  out.push(page('history.html','বাংলার ইতিহাস','প্রাচীন জনপদ থেকে আজ পর্যন্ত বাংলার ইতিহাস: ওলন্দাজ বাণিজ্য, আমস্টারডাম ও লন্ডনের শেয়ারবাজার, পাল, সুলতানি, পলাশী, মন্বন্তর, কৃষক বিদ্রোহ, দেশভাগ, ভাষা আন্দোলন আর একাত্তর।','history-chapters',
   C.map(c=>`<article><h2>${esc(c[4])} <small>(${esc(c[2])})</small></h2>${c[6].split('\n').map(t=>`<p>${esc(t)}</p>`).join('')}</article>`).join('')))}
// 5. the children's room — its own page, so a share has its own face
out.push(page('kids.html','ছোটদের জন্য','ছোটদের বাংলা শেখার ঘর — বর্ণ চেনা, শুনে খুঁজে বের করা, রং করা, গুনতে শেখা, ছড়া, গল্প আর গান। বিনামূল্যে, বিজ্ঞাপন ছাড়া।','kids',
 `<h2>ঘরে যা যা আছে</h2>
<ul class="plainlist">
<li><b>বর্ণ</b> — অ থেকে শুরু, প্রতিটি বর্ণে চাপ দিলেই উচ্চারণ শোনা যায়।</li>
<li><b>শুনে খুঁজি</b> — একটা শব্দ শোনা যায়, ছবির ভিড় থেকে সেটা খুঁজে বের করতে হয়।</li>
<li><b>রং করো</b> — ছবিতে রং বসাতে বসাতে শব্দগুলো মুখস্থ হয়ে যায়।</li>
<li><b>গুনে দেখো</b> — এক দুই তিন, বাংলা সংখ্যা হাতে-কলমে।</li>
<li><b>ছবির দেশ</b> — একটা গোটা দৃশ্য, যার প্রতিটি জিনিসের নাম শোনা যায়।</li>
<li><b>ছড়া ও গল্প</b> — পুরনো ছড়া আর গল্প, পড়ে শোনানো।</li>
<li><b>গান</b> — ছোটদের গান, সুরে সুরে শব্দ।</li>
<li><b>বাবা-মায়ের জন্য</b> — কীভাবে পাশে বসে শেখাবেন, আর শিশুটি কতদূর এগোল তার হিসাব।</li>
</ul>
<h2>বাবা-মায়ের জানার কথা</h2>
<p>কোনো খরচ নেই, কোনো বিজ্ঞাপন নেই, কিছু কিনতে বলা হয় না। নাম-ঠিকানা ছাড়াই পুরোটা চলে। ইন্টারনেট ছাড়াও চলে — একবার খুললে পরে বিনা সংযোগেও খেলা যায়।</p>
<p>দেশের বাইরে থাকা পরিবারের শিশুরা যাতে বাংলা অক্ষর আর শব্দের সঙ্গে পরিচিত হতে পারে, সেটাই এই ঘরের মূল উদ্দেশ্য।</p>`));
fs.writeFileSync(S+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[''].concat(out,['privacy.html','licence.html']).map(u=>`  <url><loc>${BASE}${u}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(S+'robots.txt',`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
console.log('made',out.join(', '),', sitemap.xml and robots.txt');
