// Every passage on the "In their own words" page must stand, letter for letter, in the book it names,
// and every book the library guide points to must be on the shelf.
import fs from 'node:fs';
const g=fs.readFileSync('site/granth.js','utf8'),cut=(a,z)=>g.slice(g.indexOf(a),g.indexOf(z,g.indexOf(a)));
const w={BOOKS:{}},run=f=>new Function('window',fs.readFileSync(f,'utf8'))(w);
const [WORDS,PATHS]=new Function(cut('const OLDWORDS','function oldWordsPage')+cut('const PATHS','function guidePage')+'return [OLDWORDS,PATHS]')();
run('site/books.js');const have=new Set(w.BOOKLIST.map(b=>b[0])),bad=[];let n=0;
for(const x of WORDS){const [id,q]=x.slice(6);if(!have.has(id)){bad.push('no book '+id);continue}
  if(!w.BOOKS[id])run(`site/shelf/${id}.js`);const t=w.BOOKS[id].flatMap(c=>c[1]).join('\n').replace(/\n/g,' ');
  for(const s of q.split(/ … |\n/)){n++;if(!t.includes(s))bad.push(`${id}: ${s.slice(0,60)}`)}}
for(const [name,,l] of PATHS)for(const x of l.split(';')){const id=x.split(' ')[0];if(!have.has(id))bad.push(`guide "${name[1]}": no book ${id}`)}
if(bad.length){console.error('Not found:\n '+bad.join('\n '));process.exit(1)}
console.log(n,'passages match their books');
