// গীতি AI keyboard engine. Runs on the device: nothing typed is sent anywhere.
(function(){
const NFC=s=>s.normalize('NFC'),NK='\u09bc',HS='\u09cd';
// ---- spelling-exact typing (the familiar phonetic layout) ----
const CON=[['kkh','ক্ষ'],['NGch','ঞ্চ'],['NGj','ঞ্জ'],['jNG','জ্ঞ'],['Ngg','ঙ্গ'],['Ngk','ঙ্ক'],['ngg','ঙ্গ'],['chh','ছ'],['Rh','ঢ়'],['kh','খ'],['gh','ঘ'],['Ng','ঙ'],['NG','ঞ'],['ch','চ'],['jh','ঝ'],['Th','ঠ'],['Dh','ঢ'],['th','থ'],['dh','ধ'],['ph','ফ'],['bh','ভ'],['Sh','ষ'],['sh','শ'],['ng','ং'],['t``','ৎ'],['k','ক'],['g','গ'],['c','চ'],['j','জ'],['J','জ'],['T','ট'],['D','ড'],['N','ণ'],['t','ত'],['d','দ'],['n','ন'],['p','প'],['f','ফ'],['b','ব'],['v','ভ'],['m','ম'],['z','য'],['r','র'],['l','ল'],['S','শ'],['s','স'],['h','হ'],['H','হ'],['R','ড়'],['y','য়'],['Y','য়'],['w','ও'],['q','ক'],['x','ক্স'],['B','ব'],['K','ক'],['G','গ'],['M','ম'],['L','ল'],['P','প'],['F','ফ'],['V','ভ'],['C','চ'],['Z','য']];
const VOW=[['rri','ঋ','ৃ'],['OI','ঐ','ৈ'],['OU','ঔ','ৌ'],['oi','ই','ই'],['ou','উ','উ'],['ee','ঈ','ী'],['oo','উ','ু'],['aa','আ','া'],['a','আ','া'],['A','আ','া'],['i','ই','ি'],['I','ঈ','ী'],['u','উ','ু'],['U','ঊ','ূ'],['e','এ','ে'],['E','এ','ে'],['O','ও','ো'],['o','অ','']];
const JOIN=new Set('ক্ক ক্ট ক্ত ক্ন ক্ম ক্র ক্ল ক্ষ ক্স গ্ধ গ্ন গ্ম গ্র গ্ল ঘ্ন ঘ্র ঙ্ক ঙ্খ ঙ্গ ঙ্ঘ চ্চ চ্ছ জ্জ জ্ঞ জ্র ঞ্চ ঞ্ছ ঞ্জ ট্ট ট্র ড্ড ড্র ণ্ট ণ্ঠ ণ্ড ণ্ণ ত্ত ত্থ ত্ন ত্ম ত্র থ্র দ্গ দ্দ দ্ধ দ্ভ দ্ম দ্র ধ্ন ধ্র ন্ট ন্ঠ ন্ড ন্ত ন্থ ন্দ ন্ধ ন্ন ন্ম ন্স প্ট প্ত প্ন প্প প্র প্ল প্স ফ্র ফ্ল ব্জ ব্দ ব্ধ ব্ব ব্র ব্ল ভ্র ভ্ল ম্ন ম্প ম্ফ ম্ব ম্ভ ম্ম ম্র ম্ল র্ক র্খ র্গ র্ঘ র্চ র্ছ র্জ র্ঝ র্ট র্ড র্ণ র্ত র্থ র্দ র্ধ র্ন র্প র্ফ র্ব র্ভ র্ম র্ল র্শ র্ষ র্স র্হ ল্ক ল্গ ল্ট ল্ড ল্প ল্ব ল্ম ল্ল শ্চ শ্ন শ্ম শ্র শ্ল ষ্ক ষ্ট ষ্ঠ ষ্ণ ষ্প ষ্ম স্ক স্খ স্ট স্ত স্থ স্ন স্প স্ফ স্ম স্র স্ল হ্ন হ্ম হ্র হ্ল'.split(' '));
function exact(s){let out='',last=null,i=0;
  while(i<s.length){const r=s.slice(i);
    if(r[0]==='^'){out+='ঁ';i++;last=null;continue}if(r[0]===':'){out+='ঃ';i++;last=null;continue}if(r[0]==='`'){i++;last=null;continue}
    if(/\d/.test(r[0])){out+='০১২৩৪৫৬৭৮৯'[r[0]];i++;last=null;continue}
    if(last&&(r[0]==='y'||r[0]==='Z')&&/^.[aeiouAEIOU]?/.test(r)&&last!=='য়'){out+=HS+'য';i++;last='য';continue}
    if(last&&r[0]==='w'){out+=HS+'ব';i++;last='ব';continue}
    const v=VOW.find(x=>r.startsWith(x[0]));
    if(v){const dip=(v[0]==='oi'||v[0]==='ou');out+=last?(dip?v[2]:v[2]):(dip?'অ'+v[1]:v[1]);i+=v[0].length;last=null;continue}
    const c=CON.find(x=>r.startsWith(x[0]));
    if(c){const b=c[1];if(last&&b!=='ং'&&b!=='ৎ'&&JOIN.has(last+HS+b[0]))out+=HS;out+=b;i+=c[0].length;last=(b==='ং'||b==='ৎ')?null:b.slice(b.lastIndexOf(HS)+1);continue}
    out+=r[0];i++;last=null}
  return NFC(out)}
// ---- forgiving typing: sound keys ----
const RO={ক:'k',খ:'kh',গ:'g',ঘ:'gh',ঙ:'ng',চ:'ch',ছ:'chh',জ:'j',ঝ:'jh',ঞ:'n',ট:'t',ঠ:'th',ড:'d',ঢ:'dh',ণ:'n',ত:'t',থ:'th',দ:'d',ধ:'dh',ন:'n',প:'p',ফ:'f',ব:'b',ভ:'bh',ম:'m',য:'j',র:'r',ল:'l',শ:'sh',ষ:'sh',স:'s',হ:'h',ৎ:'t'};
const RV={'া':'a','ি':'i','ী':'i','ু':'u','ূ':'u','ৃ':'ri','ে':'e','ৈ':'oi','ো':'o','ৌ':'ou'},RI={অ:'o',আ:'a',ই:'i',ঈ:'i',উ:'u',ঊ:'u',ঋ:'ri',এ:'e',ঐ:'oi',ও:'o',ঔ:'ou'};
// inherent vowels are written '.', so a missing "o" costs almost nothing
function roman(w){let o='';for(let i=0;i<w.length;i++){const c=w[i],n=w[i+1];
    if(RI[c]){if(c==='ও'&&n==='য'&&w[i+2]===NK){o+='w';i+=2;if(!RV[w[i+1]])o+='.';continue}o+=RI[c];continue}
    if(RV[c]){o+=RV[c];continue}if(c==='ং'){o+='ng';continue}if(c==='ঁ'){o+='~';continue}if(c==='ঃ'||c===HS||c===NK)continue;
    if(!RO[c])continue;let r=RO[c],j=i+1;
    if(c==='ক'&&n===HS&&w[i+2]==='ষ'){r=i?'kkh':'kh';j=i+3}
    else if(c==='জ'&&n===HS&&w[i+2]==='ঞ'){r=i?'gg':'g';j=i+3}
    else if(n===NK){r=c==='য'?'y':'r';j=i+2}
    else if(w[i-1]===HS&&c==='য')r='y';
    else if(w[i-1]===HS&&c==='ব'&&!'মরলব'.includes(w[i-2]))r='w';
    o+=r;i=j-1;const m=w[j];if(m===undefined||m===HS)continue;if(!RV[m]&&m!=='ং'&&m!=='ঃ'||m==='ং'||m==='ঃ'){if(c!=='ৎ')o+='.'}}
  return o}
const canon=s=>s.toLowerCase().replace(/[`^:]/g,'').replace(/ee/g,'i').replace(/oo/g,'u').replace(/v/g,'bh').replace(/z/g,'j').replace(/x/g,'ks').replace(/q/g,'k').replace(/ph/g,'f').replace(/c(?!h)/g,'ch').replace(/w/g,'w');
function skel(r){return(/^[aeiou]/.test(r)?'*':'')+r.replace(/ng[gkh]?/g,'N').replace(/([kgjtdbr])h/g,'$1').replace(/chh?/g,'c').replace(/sh/g,'s').replace(/[aeiou.~yw]/g,'').replace(/(.)\1+/g,'$1')}
let WORDS=null,RK=null,ROM=null,KEY=null,NEXT=null,KEYS=null;
const user=(()=>{try{return JSON.parse(localStorage.getItem('geeti-kb')||'{}')}catch{return{}}})();let usave;
const learn=w=>{if(!w||w.length>24||!/^[\u0980-\u09ff]+$/.test(w))return;user[w]=(user[w]||0)+1;clearTimeout(usave);usave=setTimeout(()=>{try{const k=Object.keys(user);if(k.length>3000)k.sort((a,b)=>user[a]-user[b]).slice(0,800).forEach(x=>delete user[x]);localStorage.setItem('geeti-kb',JSON.stringify(user))}catch{}},800);if(WORDS&&!RK.has(w))add(w)};
const put=(k,i)=>{const l=KEY.get(k);l?l.push(i):KEY.set(k,[i])};
function add(w){const i=WORDS.length;WORDS.push(w);RK.set(w,i);index(i)}
function index(i){const w=WORDS[i],r=ROM[i]=roman(w),k=skel(r);put(k,i);
  if(w.includes('ছ'))put(skel(r.replace(/chh/g,'s')),i);if(r.includes('~'))put(skel(r.replace(/~/g,'n')),i);
  if(r.includes('w')&&w.includes(HS+'ব'))put(skel(r.replace(/w/g,'b')),i);if(/[^ঙ]্য/.test(w)&&/y/.test(r)===false)put(k,i);if(w.includes('জ্ঞ'))put(skel(r.replace(/gg?/,'jn')),i)}
function load(m){if(WORDS)return;WORDS=m.w.split(' ').map(NFC);RK=new Map(WORDS.map((w,i)=>[w,i]));ROM=[];KEY=new Map();NEXT=new Map(m.n.split(';').map(x=>{const[a,b]=x.split(':');return[+a,b.split(',').map(Number)]}));
  const n=WORDS.length;for(let i=0;i<n;i++)index(i);for(const w in user)if(!RK.has(w))add(w);KEYS=[...KEY.keys()].sort()}
// how far what was typed is from how a word sounds
const VW=new Set('aeiou'),CL={k:1,g:2,c:3,j:4,t:5,d:6,n:7,p:8,f:8,b:9,m:10,r:11,l:12,s:13,h:14,y:15,w:16};
function dist(a,b){const n=a.length,m=b.length;let p=new Float32Array(m+1);const ins=c=>c==='.'?.06:c==='~'?.3:c==='h'?.35:c==='y'||c==='w'?.4:VW.has(c)?.75:1.1;
  for(let j=1;j<=m;j++)p[j]=p[j-1]+ins(b[j-1]);
  for(let i=1;i<=n;i++){const q=new Float32Array(m+1),x=a[i-1];q[0]=p[0]+(x==='h'?.45:1);
    for(let j=1;j<=m;j++){const y=b[j-1];let s;if(x===y)s=0;else if(y==='.')s=x==='o'?0:x==='a'?.35:1.2;else if(VW.has(x)&&VW.has(y))s=(x==='o'&&y==='u')||(x==='u'&&y==='o')||(x==='e'&&y==='i')||(x==='i'&&y==='e')||(x==='a'&&y==='e')?.55:.8;else if((x==='y'||x==='w')&&(y==='y'||y==='w'||VW.has(y)))s=.4;else if(x==='n'&&y==='~')s=.15;else if((x==='c'&&y==='s')||(x==='s'&&y==='c'))s=.35;else s=1.4;
      const del=x==='h'?.45:x==='o'?.5:x===a[i-2]?.25:VW.has(x)?.75:1.1;q[j]=Math.min(p[j-1]+s,p[j]+del,q[j-1]+ins(y))}p=q}
  return p[m]}
function suggest(typed,prev,max=6){if(!typed)return next(prev,max);const ex=exact(typed);if(!WORDS)return[ex];
  if(/^\d+$/.test(typed))return[ex];
  const c=canon(typed),k=skel(c),seen=new Map(),nx=prev&&RK.has(prev)?NEXT.get(RK.get(prev))||[]:[];
  const consider=(i,pen)=>{const w=WORDS[i],u=user[w]||0,d=dist(c,ROM[i])+pen,b=nx.indexOf(i),s=-2.6*d-.62*Math.log(i+12)+(b>=0?2.2-.25*b:0)+Math.min(2.4,.9*Math.log1p(u))+(w===ex?1.6:0);if(!(seen.get(i)>=s))seen.set(i,s)};
  for(const i of KEY.get(k)||[])consider(i,0);
  if(c.length>=3&&k.length>=2){let lo=0,hi=KEYS.length;while(lo<hi){const m=lo+hi>>1;KEYS[m]<k?lo=m+1:hi=m}
    for(let n=0;lo<KEYS.length&&KEYS[lo].startsWith(k)&&n<260;lo++,n++)if(KEYS[lo]!==k)for(const i of KEY.get(KEYS[lo]))if(i<20000){const r=ROM[i];let best=9;for(let L=Math.max(1,c.length-1);L<=Math.min(r.length,c.length+4);L++)best=Math.min(best,dist(c,r.slice(0,L)));const w=WORDS[i],b=nx.indexOf(i),s=-2.6*best-.75*Math.log(i+12)-1.7-.12*(r.length-c.length)+(b>=0?2:0)+Math.min(2,.8*Math.log1p(user[w]||0));if(!(seen.get(i)>=s))seen.set(i,s)}}
  if(seen.size<3&&k.length>2)for(let j=0;j<k.length;j++)for(const i of(KEY.get(k.slice(0,j)+k.slice(j+1))||[]).slice(0,40))consider(i,.6);
  const l=[...seen].sort((a,b)=>b[1]-a[1]).slice(0,max+4),out=l.map(([i])=>WORDS[i]);
  const good=l.length&&dist(c,ROM[l[0][0]])<Math.max(1,c.length*.28)||RK.has(ex)&&out.includes(ex);
  const res=good?[...out.slice(0,max-1),ex]:[ex,...out];return[...new Set(res)].slice(0,max)}
function next(prev,max=6){if(!WORDS||!prev)return[];const i=RK.get(prev);if(i===undefined)return[];return(NEXT.get(i)||[]).map(j=>WORDS[j]).slice(0,max)}
// words not in the dictionary, with close spellings
const known=w=>!WORDS||RK.has(w)||(user[w]||0)>1||/^[০-৯]+$/.test(w);
function lev(a,b,lim){if(Math.abs(a.length-b.length)>lim)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
const SUF=/(গুলোর|গুলোকে|গুলো|গুলি|দেরকে|দের|েরা|রা|টির|টিকে|টি|টার|টাকে|টা|কে|ের|য়ের|র|তে|য়|ে|ও|ই)$/;
function check(text){const bad=[];for(const w of new Set(text.normalize('NFC').match(/[\u0981-\u09e3]+/g)||[])){if(w.length<3||known(w)||known(w.replace(SUF,'')))continue;const k=skel(roman(w)),c=[];for(const i of KEY.get(k)||[])c.push([lev(w,WORDS[i],3),i]);if(c.length<4)for(let i=0;i<20000&&c.length<60;i++){const d=lev(w,WORDS[i],1);if(d<=1)c.push([d,i])}
    bad.push([w,[...new Set(c.filter(x=>x[0]<=3).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>WORDS[x[1]]))].slice(0,4)])}return bad}
// words that start with what has already been written in Bangla
function bnSuggest(prefix,prev,max=6){if(!WORDS||!prefix)return next(prev,max);
  const p=NFC(prefix),nx=prev&&RK.has(prev)?NEXT.get(RK.get(prev))||[]:[],out=[];
  const lim=Math.min(WORDS.length,30000);
  for(let i=0;i<lim;i++){const w=WORDS[i];if(w.length>p.length&&w.startsWith(p)){
    const b=nx.indexOf(i),s=-Math.log(i+12)+(b>=0?3.2-.3*b:0)+Math.min(2.4,.9*Math.log1p(user[w]||0))-.08*(w.length-p.length);
    out.push([w,s])}}
  for(const w in user)if(w.length>p.length&&w.startsWith(p)&&!RK.has(w))out.push([w,.6+Math.min(2.4,.9*Math.log1p(user[w]))]);
  out.sort((a,b)=>b[1]-a[1]);
  return [...new Set(out.slice(0,max).map(x=>x[0]))]}
window.GKB={exact,suggest,next,learn,load,check,roman,bnSuggest,ready:()=>!!WORDS,forget(){for(const k in user)delete user[k];try{localStorage.removeItem('geeti-kb')}catch{}}};
})();
