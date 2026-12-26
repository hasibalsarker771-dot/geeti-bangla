// Two scripts must never declare the same name at the top level: the second one dies silently.
import fs from 'node:fs';
const h=fs.readFileSync('site/index.html','utf8');
const files=[...h.matchAll(/<script src="([^"]+\.js)"/g)].map(m=>m[1]).filter(f=>fs.existsSync('site/'+f));
const seen=new Map(),bad=[];
for(const f of files){
  const s=fs.readFileSync('site/'+f,'utf8');
  for(const m of s.matchAll(/^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/gm)){
    const n=m[1];
    if(seen.has(n)&&seen.get(n)!==f)bad.push(`${n}: ${seen.get(n)} and ${f}`);
    else seen.set(n,f);
  }
}
// a name declared in one file and also assigned to window in another is fine; a second declaration is not
if(bad.length){console.error('Two scripts declare the same name:\n '+bad.join('\n '));process.exit(1)}
console.log(files.length,'scripts,',seen.size,'names, no clashes');
