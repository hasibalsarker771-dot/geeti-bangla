// Fills in the addresses the site and app need. Run by the workflows.
import fs from 'node:fs';
const f='site/config.js',R=process.env.REPO,[o,n]=R.split('/');let s=fs.readFileSync(f,'utf8');
const set=(k,v)=>{s=s.replace(new RegExp('window\\.'+k+'=[^;]*;'),()=>`window.${k}=${JSON.stringify(v).replace(/^"|"$/g,"'")};`)};
const keep=k=>{const m=s.match(new RegExp("window\\."+k+"='([^']*)'"));return m?m[1]:''};
set('GEETI_API',process.env.API||keep('GEETI_API'));set('GEETI_CONTACT',process.env.CONTACT||keep('GEETI_CONTACT'));set('GEETI_REPO',R);set('GEETI_SITE',n.toLowerCase()===o.toLowerCase()+'.github.io'?`https://${n}/`:`https://${o}.github.io/${n}/`);
set('GEETI_APK',`https://github.com/${R}/releases/latest/download/geeti.apk`);fs.writeFileSync(f,s);
