// Writes the server address from server.txt (or GEETI_API) into the app.
const fs=require('fs');const u=(process.env.GEETI_API||fs.readFileSync('server.txt','utf8')).split('\n').map(x=>x.trim()).find(x=>x&&!x.startsWith('#'))||'';
if(u&&!/^https:\/\/[^\s'"\\]+$/.test(u)){console.error('server.txt must hold one https:// address');process.exit(1)}
if(fs.existsSync('../site/index.html')){fs.cpSync('../site','www',{recursive:true});for(const f of['www/README.txt','www/sw.js'])fs.rmSync(f,{force:true})}
const c='www/config.js';fs.writeFileSync(c,fs.readFileSync(c,'utf8').replace(/window\.GEETI_API='[^']*'/,`window.GEETI_API='${u}'`));console.log(u?'Server: '+u:'No server set: the app works, without log-in.');
