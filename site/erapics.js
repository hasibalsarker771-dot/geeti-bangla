// A picture for each age of Bengal, drawn here rather than borrowed, so nothing is anyone else's.
// Flat shapes in the manner of a woodblock print; one palette for each age.
(function(){
const P=(sky,land,ink,glow)=>({sky,land,ink,glow});
const art={};

// প্রাচীন — the old cities, a palm-leaf page, a river
art['প্রাচীন']=`
<rect width="400" height="160" fill="#2b4a3f"/>
<circle cx="330" cy="44" r="20" fill="#e8c56a"/>
<path d="M0 118 Q60 108 110 118 T220 118 T330 116 T400 120 V160 H0Z" fill="#1d3730"/>
<path d="M0 126 Q80 136 160 128 T320 132 T400 126 V160 H0Z" fill="#14271f"/>
<g fill="#c9a24a">
 <path d="M26 118 h40 v-8 a20 20 0 0 0 -40 0z"/><rect x="42" y="88" width="8" height="14"/><circle cx="46" cy="86" r="5"/>
 <path d="M74 118 h56 v-12 a28 28 0 0 0 -56 0z"/><rect x="98" y="74" width="8" height="18"/><circle cx="102" cy="71" r="6"/>
 <path d="M138 118 h32 v-6 a16 16 0 0 0 -32 0z"/>
 <rect x="22" y="118" width="152" height="5" opacity=".85"/>
</g>
<g opacity=".92">
 <rect x="208" y="86" width="150" height="34" rx="5" fill="#e6d7ae"/>
 <g stroke="#6b5330" stroke-width="2" opacity=".75">
  <path d="M218 96h130M218 103h120M218 110h96"/>
 </g>
 <circle cx="283" cy="103" r="4" fill="#6b5330" opacity=".5"/>
</g>
<g fill="#e6d7ae" opacity=".85">
 <path d="M150 140 q18 -10 36 0 q-18 6 -36 0z"/>
 <path d="M168 140 v-16" stroke="#e6d7ae" stroke-width="2"/>
 <path d="M168 126 l16 10 h-16z"/>
</g>`;

// সুলতানি ও মুঘল — domes, an arch, a loom thread of muslin
art['সুলতানি']=`
<rect width="400" height="160" fill="#1d3b4a"/>
<circle cx="64" cy="40" r="16" fill="#f0e2bc" opacity=".9"/>
<path d="M0 120 H400 V160 H0Z" fill="#12272f"/>
<g fill="#d8c48d">
 <rect x="96" y="78" width="210" height="42"/>
 <g>
  <path d="M110 78 a16 16 0 0 1 32 0z"/><path d="M152 72 a20 20 0 0 1 40 0 v6 h-40z"/>
  <path d="M202 66 a26 26 0 0 1 52 0 v12 h-52z"/>
  <path d="M264 72 a20 20 0 0 1 40 0 v6 h-40z"/>
 </g>
 <rect x="88" y="70" width="10" height="50"/><rect x="304" y="70" width="10" height="50"/>
 <path d="M88 70 a5 5 0 0 1 10 0z"/><path d="M304 70 a5 5 0 0 1 10 0z"/>
</g>
<g fill="#12272f">
 <path d="M168 120 v-22 a12 12 0 0 1 24 0 v22z"/>
 <path d="M212 120 v-22 a12 12 0 0 1 24 0 v22z"/>
</g>
<g stroke="#f0e2bc" stroke-width="1.4" opacity=".6" fill="none">
 <path d="M330 86 q22 10 44 0 M330 96 q22 10 44 0 M330 106 q22 10 44 0"/>
</g>`;

// ঔপনিবেশিক — a steamer on the river, a press, a chimney
art['ঔপনিবেশিক']=`
<rect width="400" height="160" fill="#6b5330"/>
<rect width="400" height="86" fill="#8a6a3b"/>
<circle cx="70" cy="40" r="18" fill="#f2e3c0" opacity=".55"/>
<g fill="#3a2d1a">
 <rect x="250" y="40" width="14" height="46"/>
 <rect x="276" y="56" width="10" height="30"/>
 <rect x="236" y="70" width="140" height="16"/>
</g>
<g fill="#2b2113" opacity=".5">
 <ellipse cx="257" cy="34" rx="14" ry="7"/><ellipse cx="243" cy="24" rx="10" ry="5"/>
</g>
<path d="M0 86 H400 V160 H0Z" fill="#4a3c22"/>
<g fill="#e6d7ae">
 <path d="M60 112 h150 l-12 18 h-126z"/>
 <rect x="92" y="94" width="76" height="18"/>
 <rect x="150" y="80" width="12" height="16"/>
 <circle cx="112" cy="103" r="4" fill="#4a3c22"/><circle cx="130" cy="103" r="4" fill="#4a3c22"/><circle cx="148" cy="103" r="4" fill="#4a3c22"/>
</g>
<g stroke="#e6d7ae" stroke-width="2" opacity=".45" fill="none">
 <path d="M0 142 q50 -8 100 0 t100 0 t100 0 t100 0"/>
 <path d="M0 152 q50 -8 100 0 t100 0 t100 0 t100 0"/>
</g>`;

// ভাষা আন্দোলন — a minar at first light, letters rising
art['ভাষা']=`
<rect width="400" height="160" fill="#101d1a"/>
<path d="M0 0 H400 V96 H0Z" fill="#17302a"/>
<circle cx="200" cy="96" r="54" fill="#d3152f" opacity=".28"/>
<circle cx="200" cy="96" r="30" fill="#d3152f" opacity=".5"/>
<g fill="#f3ead6">
 <rect x="150" y="48" width="12" height="72"/>
 <rect x="170" y="34" width="14" height="86"/>
 <rect x="216" y="34" width="14" height="86"/>
 <rect x="238" y="48" width="12" height="72"/>
 <path d="M184 34 h32 v-8 a16 16 0 0 0 -32 0z"/>
 <rect x="138" y="120" width="124" height="8"/>
 <rect x="128" y="128" width="144" height="7" opacity=".85"/>
</g>
<g fill="#e8c56a" font-family="serif" font-size="19" opacity=".9">
 <text x="54" y="70">অ</text><text x="86" y="48">আ</text><text x="320" y="62">ক</text><text x="352" y="86">খ</text>
</g>
<path d="M0 135 H400 V160 H0Z" fill="#0b1513"/>`;

// মুক্তিযুদ্ধ — the crossing at dawn: boats, reeds, a rising sun
art['মুক্তিযুদ্ধ']=`
<rect width="400" height="160" fill="#123028"/>
<circle cx="208" cy="78" r="34" fill="#d3152f"/>
<path d="M0 92 H400 V160 H0Z" fill="#0d6e5a"/>
<g stroke="#0a4d40" stroke-width="2" fill="none" opacity=".8">
 <path d="M0 108 q60 -8 120 0 t120 0 t160 0"/>
 <path d="M0 124 q60 -8 120 0 t120 0 t160 0"/>
 <path d="M0 142 q60 -8 120 0 t120 0 t160 0"/>
</g>
<g fill="#0b2a23">
 <path d="M70 118 q34 -8 66 0 q-16 12 -33 12 t-33 -12z"/>
 <path d="M103 118 v-26" stroke="#0b2a23" stroke-width="3"/>
 <path d="M103 94 q22 8 0 22z" fill="#e6d7ae"/>
 <path d="M250 134 q26 -6 50 0 q-12 9 -25 9 t-25 -9z"/>
 <path d="M275 134 v-18" stroke="#0b2a23" stroke-width="2.5"/>
 <path d="M275 118 q16 6 0 16z" fill="#e6d7ae"/>
</g>
<g stroke="#1d4f42" stroke-width="3" fill="none">
 <path d="M14 160 v-34 M26 160 v-26 M38 160 v-40 M372 160 v-30 M384 160 v-38"/>
</g>`;

// স্বাধীন বাংলাদেশ — the city that grew: looms, a rickshaw, a tower
art['স্বাধীন']=`
<rect width="400" height="160" fill="#14233a"/>
<circle cx="340" cy="38" r="14" fill="#f0e2bc" opacity=".8"/>
<g fill="#22395c">
 <rect x="20" y="62" width="46" height="62"/><rect x="74" y="44" width="34" height="80"/>
 <rect x="116" y="72" width="40" height="52"/><rect x="164" y="52" width="30" height="72"/>
 <rect x="286" y="66" width="44" height="58"/><rect x="338" y="80" width="34" height="44"/>
</g>
<g fill="#e8c56a" opacity=".85">
 <rect x="28" y="70" width="6" height="6"/><rect x="42" y="70" width="6" height="6"/><rect x="28" y="84" width="6" height="6"/>
 <rect x="82" y="54" width="6" height="6"/><rect x="94" y="54" width="6" height="6"/><rect x="82" y="70" width="6" height="6"/>
 <rect x="124" y="82" width="6" height="6"/><rect x="138" y="82" width="6" height="6"/>
 <rect x="294" y="76" width="6" height="6"/><rect x="310" y="76" width="6" height="6"/><rect x="294" y="92" width="6" height="6"/>
</g>
<g fill="#8fa6c4">
 <path d="M212 124 V58 l10 -14 10 14 v66z"/>
 <path d="M206 78 h32 M204 94 h36" stroke="#8fa6c4" stroke-width="2"/>
</g>
<path d="M0 124 H400 V160 H0Z" fill="#0d1727"/>
<g fill="#d3152f">
 <path d="M118 148 q24 -16 48 0z"/>
 <rect x="116" y="148" width="54" height="4"/>
</g>
<g fill="none" stroke="#e6d7ae" stroke-width="2.5">
 <circle cx="124" cy="152" r="6"/><circle cx="164" cy="152" r="6"/>
 <path d="M164 148 l12 -14"/>
</g>`;

window.ERAART=art;
window.eraArt=function(key){
  const k=Object.keys(art).find(x=>key.includes(x));
  if(!k)return null;
  const d=document.createElement('div');d.className='erapic';
  d.innerHTML=`<svg viewBox="0 0 400 160" role="img" aria-label="${key.replace(/"/g,'')}" preserveAspectRatio="xMidYMid meet">${art[k]}</svg>`;
  return d};
})();
