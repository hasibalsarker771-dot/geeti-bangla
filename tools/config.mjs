// Fills in the addresses the site and app need. Run by the workflows.
import fs from 'node:fs';
const f='site/config.js',R=process.env.REPO,[o,n]=R.split('/');let s=fs.readFileSync(f,'utf8');
const set=(k,v)=>{s=s.replace(new RegExp('window\\.'+k+'=[^;]*;'),()=>`window.${k}=${JSON.stringify(v).replace(/^"|"$/g,"'")};`)};
set('GEETI_API',process.env.API||'');set('GEETI_CONTACT',process.env.CONTACT||'');set('GEETI_REPO',R);set('GEETI_SITE',`https://${o}.github.io/${n}/`);
set('GEETI_APK',`https://github.com/${R}/releases/latest/download/geeti.apk`);fs.writeFileSync(f,s);
