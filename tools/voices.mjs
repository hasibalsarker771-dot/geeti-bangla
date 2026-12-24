// Packs recordings by native speakers (Wikimedia Commons, Lingua Libre) into the site, trimmed and levelled,
// so words play at once and offline. Anything that cannot be fetched is streamed or falls back to the computer voice.
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const w={};new Function('window',fs.readFileSync('site/human.js','utf8'))(w);
const DIR='site/human',KEEP='.voices';fs.mkdirSync(KEEP,{recursive:true});
const words=Object.keys(w.HUMAN),jobs=[],have={},stop=Date.now()+14*6e4,wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,miss=[],busy=0;
words.forEach((t,i)=>{const s=w.HUMAN[t],l=[];for(let j=0;j<s.length;j+=3)l.push([s[j],s.slice(j+1,j+3)]);for(const x of[l.find(x=>x[0]!=='T'),l.find(x=>x[0]==='T')])if(x)jobs.push([t,i,...x])});
async function one([t,i,k,f]){const name=`${k}${f}-${i.toString(36)}-${[...t].map(c=>c.codePointAt(0).toString(36)).join('').slice(-12)}.mp3`,out=`${KEEP}/${name}`;
  if(!fs.existsSync(out)){if(Date.now()>stop)return miss.push(t);const n=encodeURIComponent(`LL-Q9610_(ben)-${w.SPK[k]}-${t}.wav`.replace(/ /g,'_')),u=`https://upload.wikimedia.org/wikipedia/commons/transcoded/${f[0]}/${f}/${n}/${n}.mp3`;let r;
    for(let a=0;a<4;a++){try{r=await fetch(u,{headers:{'User-Agent':`GeetiBangla/1.0 (https://github.com/${process.env.REPO||'geeti'})`},signal:AbortSignal.timeout(20000)})}catch{r=null}if(r&&r.status!==429&&r.status<500)break;await wait((+r?.headers.get('retry-after')||2**a*2)*1000)}
    if(!r?.ok)return miss.push(`${t}/${k}/${r?.status}`);fs.writeFileSync(out+'.in',Buffer.from(await r.arrayBuffer()));
    try{execFileSync('ffmpeg',['-y','-v','error','-i',out+'.in','-af','silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','40k','-map_metadata','-1','-f','mp3',out])}catch{fs.rmSync(out,{force:true});miss.push(t+'/convert')}
    fs.rmSync(out+'.in',{force:true});await wait(150);if(!fs.existsSync(out))return}
  if(fs.statSync(out).size<800)return miss.push(t+'/short');fs.copyFileSync(out,`${DIR}/${name}`);have[k+f+t]=name;ok++}
const run=async()=>{while(jobs.length)await one(jobs.shift())};await Promise.all([run(),run(),run()]);
fs.writeFileSync(`${DIR}/have.js`,'window.HAVE='+JSON.stringify(have)+';\n');console.log(`Packed ${ok} recordings for ${new Set(Object.keys(have).map(x=>x.slice(3))).size} of ${words.length} words. Not packed: ${miss.length}\n${miss.join(', ')}`);
