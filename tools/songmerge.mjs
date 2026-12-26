// Folds a fresh read of the song lists into the song house, keeping what is already there.
import fs from 'node:fs';
const raw=JSON.parse(fs.readFileSync('songs-raw.json','utf8'));
const src=fs.readFileSync('site/songs.js','utf8');
const pick=(n)=>{const i=src.indexOf('window.'+n+'=');const j=src.indexOf('\n',i);return JSON.parse(src.slice(i+('window.'+n+'=').length,src[j-1]===';'?j-1:j))};
const ART=pick('SONG_ARTISTS'),LAB=pick('SONG_LABELS');
const rs=src.indexOf('window.SONG_ROWS=');let rowsRaw=src.slice(rs+'window.SONG_ROWS='.length).trim().replace(/;\s*$/,'');
const q0=rowsRaw[0];
const rowsStr=(q0==='`'||q0==='"'||q0==="'")?(q0==='`'?rowsRaw.slice(1,rowsRaw.lastIndexOf('`')):JSON.parse(rowsRaw)):rowsRaw;
const ROWS=rowsStr.split('\n').map(r=>r.split('|'));
const byId=new Map(ROWS.map(r=>[r[0],r]));
// who sings what we have just looked for
const OLD={'আব্বাসউদ্দীন আহমদ':['Abbasuddin Ahmed','D','40','n'],'যূথিকা রায়':['Juthika Roy','K','40','n'],
 'ইন্দুবালা দেবী':['Indubala Devi','K','30',''],'আঙুরবালা দেবী':['Angurbala Devi','K','30',''],
 'কমলা ঝরিয়া':['Kamala Jharia','K','30',''],'কে মল্লিক':['K Mallick','K','20',''],
 'সচীন দেব বর্মন':['Sachin Dev Burman','K','40',''],'হেমন্ত মুখোপাধ্যায়':['Hemanta Mukhopadhyay','K','50',''],
 'সন্ধ্যা মুখোপাধ্যায়':['Sandhya Mukhopadhyay','K','50',''],'মান্না দে':['Manna Dey','K','50',''],
 'শ্যামল মিত্র':['Shyamal Mitra','K','50',''],'সতীনাথ মুখোপাধ্যায়':['Satinath Mukhopadhyay','K','50',''],
 'উৎপলা সেন':['Utpala Sen','K','50',''],'ধনঞ্জয় ভট্টাচার্য':['Dhananjay Bhattacharya','K','50','c'],
 'পান্নালাল ভট্টাচার্য':['Pannalal Bhattacharya','K','50','c'],'নির্মলেন্দু চৌধুরী':['Nirmalendu Chowdhury','K','50','f'],
 'আব্দুল আলীম':['Abdul Alim','D','50','f'],'ফিরোজা বেগম':['Firoza Begum','D','50','n'],
 'নীনা হামিদ':['Nina Hamid','D','60','f'],'অমর পাল':['Amar Pal','K','60','f'],
 'পূর্ণদাস বাউল':['Purna Das Baul','K','60','f'],'শাহ আবদুল করিম':['Shah Abdul Karim','D','60','f'],
 'বারী সিদ্দিকী':['Bari Siddiqui','D','90','f'],'কানন দেবী':['Kanan Devi','K','30',''],
 'জগন্ময় মিত্র':['Jaganmoy Mitra','K','40',''],'তালাত মাহমুদ':['Talat Mahmood','K','50',''],
 'আলপনা বন্দ্যোপাধ্যায়':['Alpana Bandyopadhyay','K','50',''],'ইলা বসু':['Ila Bose','K','60',''],
 'প্রতিমা বন্দ্যোপাধ্যায়':['Pratima Bandyopadhyay','K','50',''],'সুচিত্রা মিত্র':['Suchitra Mitra','K','50','r'],
 'কণিকা বন্দ্যোপাধ্যায়':['Kanika Bandyopadhyay','K','50','r'],'দেবব্রত বিশ্বাস':['Debabrata Biswas','K','50','r']};
const GENRE={'নজরুলগীতি':'n','পল্লীগীতি':'f','ভাটিয়ালি':'f','ভাওয়াইয়া':'f','কীর্তন':'c','শ্যামাসঙ্গীত':'c',
 'লালনগীতি':'f','পুরাতনী':'c','টপ্পা':'c','রামপ্রসাদী':'c','হেমন্ত রবীন্দ্রসংগীত':'r'};
const artIdx=n=>{let i=ART.findIndex(a=>a[0]===n);if(i<0){const o=OLD[n];ART.push([n,o[0],o[1],o[2],'']);i=ART.length-1}return i};
const labIdx=k=>{const i=LAB.findIndex(l=>l[0].replace(/\s+/g,'').toLowerCase().startsWith(k.replace(/\s+/g,'').toLowerCase().slice(0,6)));return i};
const bnRe=/[\u0980-\u09ff]/;
let added=0,touched=0;
for(const [vid,[chan,title,secs,tag]] of Object.entries(raw)){
  if(!/^[\w-]{11}$/.test(vid))continue;
  const q=(tag||'').split(',').map(t=>t.replace(/^q:/,'')).find(t=>OLD[t]||GENRE[t]);
  if(byId.has(vid)){ if(q&&OLD[q]){const r=byId.get(vid);if(r[3]===''||r[3]==null){r[3]=String(artIdx(q));touched++}} continue}
  if(!q)continue;                       // only the old-music searches add new songs here
  let t=(title||'').replace(/\s*[\|\-–]\s*(Official|Lyrical|Full Song|Audio|Video).*$/i,'').trim();
  if(/jukebox|best of|nonstop|non stop|full album|collection|audio juke|all songs|hit songs|superhit|mashup/i.test(t))continue;
  if(!t||secs<40||secs>900)continue;
  t=t.replace(/\|/g,' \u00b7 ').replace(/\s+/g,' ').trim();   // a pipe would split the row in two
  const bn=bnRe.test(t)?t.split(/\s*[\|\(]/)[0].trim():'';
  const en=bnRe.test(t)?(t.match(/[A-Za-z][A-Za-z '’,.\-]{3,}/)||[''])[0].trim():t;
  const li=labIdx(chan);
  const meta=OLD[q]||[null,li>=0&&/saregama|inreco|amara/i.test(LAB[li]?.[0]||'')?'K':'D','',GENRE[q]||''];
  const ai=OLD[q]?String(artIdx(q)):'';
  const city=OLD[q]?OLD[q][1]:meta[1];
  const era=OLD[q]?OLD[q][2]:'';
  const kind=OLD[q]?OLD[q][3]:(GENRE[q]||'');
  const clean=x=>String(x||'').replace(/\|/g,' \u00b7 ').replace(/\s+/g,' ').trim();
  ROWS.push([vid,clean(bn),clean(en),ai,li>=0?String(li):'',String(secs||0),city,era,kind,'']);
  byId.set(vid,ROWS[ROWS.length-1]);added++;
}
const out='// Songs: titles and video ids only. Nothing is copied; each song plays from the channel that published it.\n'
 +'window.SONG_ARTISTS='+JSON.stringify(ART)+';\n'
 +'window.SONG_LABELS='+JSON.stringify(LAB)+';\n'
 +'window.SONG_ROWS=`'+ROWS.map(r=>r.join('|')).join('\n')+'`;\n';
fs.writeFileSync('site/songs.js',out);
console.log('added',added,'songs, tagged',touched,'existing; total',ROWS.length,'artists',ART.length);
