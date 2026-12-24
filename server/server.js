// গীতি server: accounts, e-mail codes, history, points, uploads. No packages needed. Node 22.13 or newer.
'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),tls=require('tls');
const {DatabaseSync}=require('node:sqlite');
const ROOT=__dirname,DATA=process.env.GEETI_DATA||path.join(ROOT,'data'),UP=path.join(DATA,'uploads'),SITE=process.env.GEETI_SITE||path.join(ROOT,'site');
fs.mkdirSync(UP,{recursive:true,mode:0o700});
const CONF=path.join(DATA,'config.json');
const V=process.env,list=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
const cfg={port:+V.PORT||8080,host:V.HOST||'127.0.0.1',adminEmail:V.ADMIN_EMAIL||'',origins:list(V.APP_ORIGINS),smtp:V.SMTP_USER?{host:V.SMTP_HOST||'smtp.gmail.com',port:+V.SMTP_PORT||465,user:V.SMTP_USER,pass:V.SMTP_PASS}:null,resend:V.RESEND_KEY?{key:V.RESEND_KEY,from:V.MAIL_FROM}:null,...(fs.existsSync(CONF)?JSON.parse(fs.readFileSync(CONF,'utf8')):{})};
const db=new DatabaseSync(path.join(DATA,'geeti.db'));
db.exec(`PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,pass TEXT NOT NULL,kind TEXT NOT NULL,avatar TEXT DEFAULT '🌱',state TEXT DEFAULT '{}',at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,exp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS tickets(id TEXT PRIMARY KEY,purpose TEXT NOT NULL,email TEXT NOT NULL,code TEXT NOT NULL,payload TEXT,tries INTEGER DEFAULT 0,exp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,user INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,at INTEGER NOT NULL,type TEXT NOT NULL,label TEXT NOT NULL,page TEXT);
CREATE INDEX IF NOT EXISTS ev ON events(user,at);
CREATE TABLE IF NOT EXISTS points(id INTEGER PRIMARY KEY,user INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,at INTEGER NOT NULL,n INTEGER NOT NULL,reason TEXT NOT NULL,ref TEXT,UNIQUE(user,reason,ref));
CREATE TABLE IF NOT EXISTS uploads(id TEXT PRIMARY KEY,user INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,at INTEGER NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,note TEXT,ext TEXT NOT NULL,size INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending');`);
if(!db.prepare('PRAGMA table_info(uploads)').all().some(c=>c.name==='reports'))db.exec('ALTER TABLE uploads ADD COLUMN reports INTEGER NOT NULL DEFAULT 0');
const q=(s,...a)=>db.prepare(s).all(...a),one=(s,...a)=>db.prepare(s).get(...a),run=(s,...a)=>db.prepare(s).run(...a);
const DAY=864e5,now=()=>Date.now(),sha=s=>crypto.createHash('sha256').update(s).digest('hex'),rnd=()=>crypto.randomBytes(32).toString('hex');
const scrypt=(p,s)=>new Promise((ok,no)=>crypto.scrypt(p,s,64,{N:32768,r:8,p:1,maxmem:128*1024*1024},(e,k)=>e?no(e):ok(k)));
const hashPass=async p=>{const s=crypto.randomBytes(16).toString('hex');return s+':'+(await scrypt(p,s)).toString('hex')};
const checkPass=async(p,h)=>{const[s,k]=h.split(':');return crypto.timingSafeEqual(await scrypt(p,s),Buffer.from(k,'hex'))};
const DUMMY='00:'+'0'.repeat(128);
class Bad extends Error{constructor(code,key){super(key);this.code=code}}

// points
const AWARD={voice:25,dvoice:50,fix:30,word:30,proverb:40,dialect:50,photo:50,writing:80,rec:150,music:200,book:300},PRACTICE_CAP=200,VISIT_CAP=30;
// contributors: a bonus at every 10th approved item, and a rank
const RANKS=[[1,50],[10,250],[50,1000],[200,4000],[1000,15000]];
function bonus(u){const n=approved(u);for(let i=10;i<=n;i+=10)give(u,100,'bonus','ten'+i);RANKS.forEach(([k,p])=>{if(n>=k&&!one("SELECT 1 FROM points WHERE user=? AND reason='rank' AND ref=?",u,String(k))){give(u,p,'rank',String(k));log(u,'reward',`Contributor rank, ${k} approved: +${p}`)}})}
const approved=u=>one("SELECT COUNT(*) n FROM uploads WHERE user=? AND status='approved'",u).n;
const dayStart=()=>new Date().setHours(0,0,0,0);
const total=u=>one('SELECT COALESCE(SUM(n),0) t FROM points WHERE user=?',u).t;
const today=(u,r)=>one('SELECT COALESCE(SUM(n),0) t FROM points WHERE user=? AND reason=? AND at>=?',u,r,dayStart()).t;
const give=(u,n,reason,ref=null)=>n>0&&run('INSERT OR IGNORE INTO points(user,at,n,reason,ref) VALUES(?,?,?,?,?)',u,now(),n,reason,ref);
const log=(u,type,label,page='')=>run('INSERT INTO events(user,at,type,label,page) VALUES(?,?,?,?,?)',u,now(),type,String(label).slice(0,120),String(page).slice(0,60));

// rate limits (in memory)
const hits=new Map();
function limit(key,max,ms){const t=now(),l=(hits.get(key)||[]).filter(x=>x>t-ms);if(l.length>=max)throw new Bad(429,'slow_down');l.push(t);hits.set(key,l)}
setInterval(()=>{for(const[k,l]of hits)if(l.at(-1)<now()-36e5)hits.delete(k);run('DELETE FROM tickets WHERE exp<?',now());run('DELETE FROM sessions WHERE exp<?',now())},6e5).unref();

// e-mail over TLS (port 465)
async function mail(to,subject,text){
  if(cfg.resend){const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+cfg.resend.key,'Content-Type':'application/json'},body:JSON.stringify({from:cfg.resend.from,to:[to],subject,text}),signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('mail refused: '+r.status);return}
  if(!cfg.smtp){if(cfg.host!=='127.0.0.1')throw Error('e-mail is not set up');console.log(`\n[E-MAIL NOT SET UP] ${to}\n${text}\n`);return}
  const{host,port=465,user,pass}=cfg.smtp,b64=s=>Buffer.from(s).toString('base64');
  return new Promise((ok,no)=>{
    const s=tls.connect({host,port,servername:host});let buf='',step=0;
    const cmds=['EHLO geeti','AUTH LOGIN',b64(user),b64(pass),`MAIL FROM:<${user}>`,`RCPT TO:<${to}>`,'DATA',
      `From: =?UTF-8?B?${b64('গীতি')}?= <${user}>\r\nTo: <${to}>\r\nSubject: =?UTF-8?B?${b64(subject)}?=\r\nDate: ${new Date().toUTCString()}\r\nMessage-ID: <${rnd().slice(0,24)}@geeti>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64(text).replace(/.{76}/g,'$&\r\n')}\r\n.`,'QUIT'];
    s.setTimeout(20000,()=>s.destroy(new Error('mail timeout')));s.on('error',no);
    s.on('data',d=>{buf+=d;const m=buf.match(/^(\d{3}) .*\r\n$/m);if(!m||!buf.endsWith('\r\n'))return;buf='';
      if(+m[1]>=400){s.destroy();return no(new Error('mail refused: '+m[1]))}
      if(step===8)ok();if(step<cmds.length)s.write(cmds[step++]+'\r\n');else s.end()})})}

// codes
async function ticket(purpose,email,payload,send=true){
  limit('mail:'+email,5,36e5);const id=rnd(),code=String(crypto.randomInt(1e6)).padStart(6,'0');
  run('INSERT INTO tickets(id,purpose,email,code,payload,exp) VALUES(?,?,?,?,?,?)',id,purpose,email,sha(id+code),payload?JSON.stringify(payload):null,now()+6e5);
  if(send)try{await mail(email,`${code} - গীতি কোড`,`আপনার গীতি কোড: ${code}\n১০ মিনিট পর্যন্ত কাজ করবে। কোডটি কাউকে দেবেন না।\n\nYour গীতি code is ${code}. It works for 10 minutes. Do not share it.\nIf you did not ask for this, ignore this e-mail.`)}catch(e){console.error(e.message);throw new Bad(502,'mail_failed')}
  return id}
function redeem(id,code,purpose){
  const t=one('SELECT * FROM tickets WHERE id=? AND purpose=?',String(id),purpose);
  if(!t||t.exp<now()||t.tries>=5)throw new Bad(400,'code_expired');
  run('UPDATE tickets SET tries=tries+1 WHERE id=?',t.id);
  if(!crypto.timingSafeEqual(Buffer.from(sha(t.id+String(code).trim())),Buffer.from(t.code)))throw new Bad(400,'code_wrong');
  run('DELETE FROM tickets WHERE id=?',t.id);return{email:t.email,...JSON.parse(t.payload||'{}')}}
const str=(v,min,max,key)=>{if(typeof v!=='string'||v.trim().length<min||v.length>max)throw new Bad(400,key);return v.trim()};
const email=v=>{const e=str(v,5,200,'bad_email').toLowerCase();if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e))throw new Bad(400,'bad_email');return e};
const password=v=>{if(typeof v!=='string'||v.length<8||v.length>200)throw new Bad(400,'bad_password');return v};
const KINDS=['child','new','heritage','native','teacher'];
const profile=u=>({name:u.name,email:u.email,kind:u.kind,avatar:u.avatar,since:u.at,points:total(u.id),given:approved(u.id),admin:!!cfg.adminEmail&&u.email===cfg.adminEmail.toLowerCase()});
function session(req,res,uid){const t=rnd();run('INSERT INTO sessions VALUES(?,?,?)',sha(t),uid,now()+30*DAY);
  res.setHeader('Set-Cookie',`geeti=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${req.headers['x-forwarded-proto']==='https'?'; Secure':''}`);return req.headers['x-remote']==='1'?t:undefined}
const tok=req=>/^Bearer ([0-9a-f]{64})$/.exec(req.headers.authorization||'')?.[1]||/(?:^|; )geeti=([0-9a-f]{64})/.exec(req.headers.cookie||'')?.[1];
const who=req=>{const t=tok(req);return t&&one('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user WHERE s.token=? AND s.exp>?',sha(t),now())};

const EXT={fix:'txt',word:'txt',proverb:'txt',dialect:'txt',dvoice:'webm mp4 m4a mp3 ogg wav opus',voice:'webm mp4 m4a mp3 ogg wav opus',rec:'webm mp4 m4a mp3 ogg wav opus',music:'mp3 m4a ogg wav opus flac',photo:'jpg jpeg png webp',book:'txt epub pdf docx',writing:'txt'};
const MIME={webm:'audio/webm',mp4:'audio/mp4',m4a:'audio/mp4',mp3:'audio/mpeg',ogg:'audio/ogg',opus:'audio/ogg',wav:'audio/wav',flac:'audio/flac',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain; charset=utf-8',epub:'application/epub+zip',pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',webmanifest:'application/manifest+json',woff2:'font/woff2'};
const FILE=50*1024*1024,QUOTA=500*1024*1024;

const POST={
  async signup(b,{ip}){limit('auth:'+ip,20,9e5);const e=email(b.email),name=str(b.name,1,60,'bad_name'),p=password(b.password);if(!b.agree)throw new Bad(400,'must_agree');
    const kind=KINDS.includes(b.kind)?b.kind:'new',pass=await hashPass(p);
    if(one('SELECT 1 FROM users WHERE email=?',e)){const id=await ticket('signup',e,null,false);await mail(e,'গীতি','এই ইমেইলে আগে থেকেই একটি গীতি অ্যাকাউন্ট আছে। লগইন করুন।\nYou already have a গীতি account. Please log in.').catch(()=>{});return{ticket:id}}
    return{ticket:await ticket('signup',e,{name,pass,kind})}},
  async signup_verify(b,{req,res,ip}){limit('code:'+ip,30,9e5);const t=redeem(b.ticket,b.code,'signup');if(!t.pass)throw new Bad(400,'code_wrong');
    if(one('SELECT 1 FROM users WHERE email=?',t.email))throw new Bad(400,'code_expired');
    const id=Number(run('INSERT INTO users(email,name,pass,kind,at) VALUES(?,?,?,?,?)',t.email,t.name,t.pass,t.kind,now()).lastInsertRowid);
    give(id,50,'welcome','1');log(id,'account','Joined গীতি');const token=session(req,res,id);return{token,me:profile(one('SELECT * FROM users WHERE id=?',id)),state:{}}},
  async login(b,{ip}){limit('auth:'+ip,20,9e5);const e=email(b.email);limit('login:'+e,10,9e5);const u=one('SELECT * FROM users WHERE email=?',e),ok=await checkPass(String(b.password||'').slice(0,200),u?.pass||DUMMY);
    if(!u||!ok)throw new Bad(401,'login_wrong');return{ticket:await ticket('login',e)}},
  async login_verify(b,{req,res,ip}){limit('code:'+ip,30,9e5);const t=redeem(b.ticket,b.code,'login'),u=one('SELECT * FROM users WHERE email=?',t.email);if(!u)throw new Bad(400,'code_expired');const token=session(req,res,u.id);log(u.id,'account','Logged in');return{token,me:profile(u),state:JSON.parse(u.state)}},
  async forgot(b,{ip}){limit('auth:'+ip,20,9e5);const e=email(b.email);return{ticket:await ticket('reset',e,null,!!one('SELECT 1 FROM users WHERE email=?',e))}},
  async reset(b,{ip}){limit('code:'+ip,30,9e5);const p=password(b.password),t=redeem(b.ticket,b.code,'reset'),u=one('SELECT id FROM users WHERE email=?',t.email);if(!u)throw new Bad(400,'code_expired');run('UPDATE users SET pass=? WHERE id=?',await hashPass(p),u.id);run('DELETE FROM sessions WHERE user=?',u.id);return{}},
  logout(b,{req,res}){const t=tok(req);if(t)run('DELETE FROM sessions WHERE token=?',sha(t));res.setHeader('Set-Cookie','geeti=; Path=/; Max-Age=0');return{}},
  events(b,{u}){need(u);limit('ev:'+u.id,120,6e5);for(const e of(Array.isArray(b.events)?b.events:[]).slice(0,50)){if(!e||typeof e.label!=='string')continue;
      if(e.type==='visit'||e.type==='book'){log(u.id,e.type,e.label,e.page);if(today(u.id,'visit')<VISIT_CAP)give(u.id,1,'visit',new Date().toDateString()+':'+String(e.page||e.label).slice(0,60))}
      else if(e.type==='practice'){const n=Math.min(Math.max(0,e.points|0),200,PRACTICE_CAP-today(u.id,'practice'));log(u.id,'practice',e.label,e.page);give(u.id,n,'practice')}}
    if(b.state&&typeof b.state==='object'){const s=JSON.stringify(b.state);if(s.length<4e5)run('UPDATE users SET state=? WHERE id=?',s,u.id)}
    return{points:total(u.id)}},
  update(b,{u}){need(u);run('UPDATE users SET name=?,kind=?,avatar=? WHERE id=?',str(b.name,1,60,'bad_name'),KINDS.includes(b.kind)?b.kind:u.kind,str(b.avatar||u.avatar,1,12,'bad_name'),u.id);return{me:profile(one('SELECT * FROM users WHERE id=?',u.id))}},
  clear_history(b,{u}){need(u);run('DELETE FROM events WHERE user=?',u.id);return{}},
  async delete_account(b,{u,res}){need(u);limit('login:'+u.email,10,9e5);if(!await checkPass(String(b.password||'').slice(0,200),u.pass))throw new Bad(401,'login_wrong');
    for(const f of q('SELECT id,ext FROM uploads WHERE user=?',u.id))fs.rmSync(path.join(UP,f.id+'.'+f.ext),{force:true});run('DELETE FROM users WHERE id=?',u.id);run('DELETE FROM tickets WHERE email=?',u.email);res.setHeader('Set-Cookie','geeti=; Path=/; Max-Age=0');return{}},
  delete_upload(b,{u}){need(u);const f=one('SELECT * FROM uploads WHERE id=? AND user=?',String(b.id),u.id);if(!f)throw new Bad(404,'not_found');fs.rmSync(path.join(UP,f.id+'.'+f.ext),{force:true});run('DELETE FROM uploads WHERE id=?',f.id);run("DELETE FROM points WHERE user=? AND reason='upload' AND ref=?",u.id,f.id);return{}},
  // anyone can report; three reports take an item down until it is reviewed again
  report(b,{ip}){limit('rep:'+ip,20,36e5);const id=String(b.id);limit('rep:'+ip+id,1,DAY);run("UPDATE uploads SET reports=reports+1 WHERE id=? AND status='approved'",id);run("UPDATE uploads SET status='pending' WHERE id=? AND reports>=3",id);return{}},
  review(b,{u}){admin(u);const f=one('SELECT * FROM uploads WHERE id=?',String(b.id));if(!f)throw new Bad(404,'not_found');
    run('UPDATE uploads SET status=?,reports=0 WHERE id=?',b.ok?'approved':'rejected',f.id);if(b.ok){give(f.user,AWARD[f.kind],'upload',f.id);log(f.user,'reward',`${f.title}: +${AWARD[f.kind]}`);bonus(f.user)}else run("DELETE FROM points WHERE reason='upload' AND ref=?",f.id);return{}}};
// the owner's report: open the address in Excel (Data, From Web) and it refreshes itself
const KEYF=path.join(DATA,'report.key');if(!fs.existsSync(KEYF))fs.writeFileSync(KEYF,rnd(),{mode:0o600});const REPORT_KEY=fs.readFileSync(KEYF,'utf8').trim();
function reportCsv(){const day=c=>`date(${c}/1000,'unixepoch','localtime')`,m=new Map(),put=(k,rows)=>rows.forEach(r=>{const x=m.get(r.d)||{};x[k]=r.n;m.set(r.d,x)});
  put('accounts',q(`SELECT ${day('at')} d,COUNT(*) n FROM users GROUP BY d`));put('active',q(`SELECT ${day('at')} d,COUNT(DISTINCT user) n FROM events GROUP BY d`));put('practice',q(`SELECT ${day('at')} d,COUNT(*) n FROM events WHERE type='practice' GROUP BY d`));put('uploads',q(`SELECT ${day('at')} d,COUNT(*) n FROM uploads GROUP BY d`));put('points',q(`SELECT ${day('at')} d,SUM(n) n FROM points GROUP BY d`));
  let t=0;return'Date,New accounts,Total accounts,Active accounts,Practice sessions,Uploads,Points earned\r\n'+[...m.keys()].sort().map(d=>{const x=m.get(d);t+=x.accounts||0;return[d,x.accounts||0,t,x.active||0,x.practice||0,x.uploads||0,x.points||0].join(',')}).join('\r\n')+'\r\n'}
const need=u=>{if(!u)throw new Bad(401,'login_first')},admin=u=>{need(u);if(!profile(u).admin)throw new Bad(403,'not_allowed')};
const GET={
  ping:()=>({geeti:1}),
  me:(_,{u})=>u?{me:profile(u),state:JSON.parse(u.state)}:{me:null},
  history:(_,{u})=>{need(u);return{events:q('SELECT at,type,label,page FROM events WHERE user=? ORDER BY id DESC LIMIT 300',u.id),uploads:q('SELECT id,at,kind,title,status FROM uploads WHERE user=? ORDER BY at DESC LIMIT 200',u.id),counts:q('SELECT type,COUNT(*) n FROM events WHERE user=? GROUP BY type',u.id)}},
  leaders:()=>({top:q("SELECT u.name,u.avatar,SUM(p.n) points,(SELECT COUNT(*) FROM uploads f WHERE f.user=u.id AND f.status='approved') given FROM points p JOIN users u ON u.id=p.user GROUP BY u.id ORDER BY points DESC LIMIT 20")}),
  shared:()=>({items:q("SELECT f.id,f.kind,f.title,f.note,f.ext,u.name,u.id AS by FROM uploads f JOIN users u ON u.id=f.user WHERE f.status='approved' AND f.kind NOT IN('voice','dvoice','fix') ORDER BY f.at DESC LIMIT 500"),voices:q("SELECT id,title FROM uploads WHERE status='approved' AND kind IN('voice','dvoice') ORDER BY at")}),
  queue:(_,{u})=>{admin(u);return{items:q("SELECT f.id,f.kind,f.title,f.note,f.ext,f.size,f.reports,u.name FROM uploads f JOIN users u ON u.id=f.user WHERE f.status='pending' OR f.reports>0 ORDER BY f.reports DESC,f.at LIMIT 100"),users:one('SELECT COUNT(*) n FROM users').n}}};

function upload(req,u){need(u);limit('up:'+u.id,60,36e5);let m;try{m=JSON.parse(decodeURIComponent(req.headers['x-meta']||''))}catch{throw new Bad(400,'bad_file')}
  const kind=m.kind,ext=String(m.ext||'').toLowerCase();if(!Object.hasOwn(EXT,kind)||!EXT[kind].split(' ').includes(ext))throw new Bad(400,'bad_file');if(!m.agree)throw new Bad(400,'must_agree');
  const title=str(m.title,1,160,'bad_name'),note=String(m.note||'').slice(0,600),used=one('SELECT COALESCE(SUM(size),0) s FROM uploads WHERE user=?',u.id).s,max=Math.min(FILE,QUOTA-used),id=rnd().slice(0,32),file=path.join(UP,id+'.'+ext);
  if(one("SELECT COUNT(*) n FROM uploads WHERE user=? AND status='pending'",u.id).n>=50)throw new Bad(400,'too_many');
  return new Promise((ok,no)=>{let n=0,bad;const out=fs.createWriteStream(file,{mode:0o600});const fail=e=>{if(bad)return;bad=1;req.unpipe(out);out.destroy();fs.rm(file,{force:true},()=>{});req.resume();no(e)};
    req.on('data',d=>{n+=d.length;if(n>max)fail(new Bad(413,'too_big'))});req.on('aborted',()=>fail(new Bad(400,'bad_file')));out.on('error',fail);
    out.on('finish',()=>{if(bad)return;if(!n)return fail(new Bad(400,'bad_file'));run('INSERT INTO uploads(id,user,at,kind,title,note,ext,size) VALUES(?,?,?,?,?,?,?,?)',id,u.id,now(),kind,title,note,ext,n);log(u.id,'upload',title);ok({id})});req.pipe(out)})}
function send(req,res,file,type,extra={}){fs.stat(file,(e,s)=>{if(e||!s.isFile()){res.writeHead(404);return res.end('Not found')}
  const h={'Content-Type':type,'Accept-Ranges':'bytes',...extra},r=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');let a=0,z=s.size-1,code=200;
  if(r&&(r[1]||r[2])){a=r[1]?+r[1]:Math.max(0,s.size-+r[2]);z=r[1]&&r[2]?Math.min(+r[2],z):z;if(a>z){res.writeHead(416,{'Content-Range':'bytes */'+s.size});return res.end()}code=206;h['Content-Range']=`bytes ${a}-${z}/${s.size}`}
  else if(!extra['Content-Security-Policy']){h.ETag=`"${s.size}-${s.mtimeMs|0}"`;h['Cache-Control']='no-cache';if(req.headers['if-none-match']===h.ETag){res.writeHead(304,h);return res.end()}}
  h['Content-Length']=Math.max(0,z-a+1);res.writeHead(code,h);if(req.method==='HEAD'||!s.size)return res.end();fs.createReadStream(file,{start:a,end:z}).on('error',()=>res.destroy()).pipe(res)})}
const body=req=>new Promise((ok,no)=>{let s=[],n=0;req.on('data',d=>{n+=d.length;if(n<=5e5)s.push(d)});req.on('end',()=>{if(n>5e5)return no(new Bad(413,'too_big'));try{const v=JSON.parse(Buffer.concat(s).toString()||'{}');ok(v&&typeof v==='object'?v:{})}catch{no(new Bad(400,'bad_request'))}});req.on('error',no)});

const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','same-origin');res.setHeader('X-Frame-Options','DENY');
  const json=(c,o)=>{res.writeHead(c,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(o))};
  try{
    let p;try{p=decodeURIComponent(new URL(req.url,'http://x').pathname)}catch{throw new Bad(400,'bad_request')}
    if(p.startsWith('/api/')){
      // the phone apps, and any website listed in APP_ORIGINS, log in with a token instead of a cookie
      const o=req.headers.origin;if(o&&['https://localhost','capacitor://localhost',...(cfg.origins||[])].includes(o)){res.setHeader('Access-Control-Allow-Origin',o);res.setHeader('Vary','Origin');if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'content-type, authorization, x-geeti, x-remote, x-meta, range','Access-Control-Max-Age':'86400'});return res.end()}}
      const loop=/^(::1|127\.|::ffff:127\.)/.test(req.socket.remoteAddress||''),hop=V.TRUST_PROXY==='cf'?req.headers['cf-connecting-ip']:V.TRUST_PROXY==='1'&&(req.headers['x-forwarded-for']||'').split(',').at(-1).trim(),ip=(loop&&req.headers['cf-connecting-ip'])||hop||req.socket.remoteAddress,u=who(req),c={req,res,u,ip},name=p.slice(5);
      if(name.startsWith('file/')&&req.method==='GET'){const f=one('SELECT * FROM uploads WHERE id=?',name.slice(5));if(!f||!(f.status==='approved'||u&&(u.id===f.user||profile(u).admin)))throw new Bad(404,'not_found');
        return send(req,res,path.join(UP,f.id+'.'+f.ext),MIME[f.ext],{'Content-Security-Policy':"default-src 'none'; sandbox",'Cache-Control':'private, max-age=3600','Content-Disposition':/^(audio|image)/.test(MIME[f.ext])?'inline':'attachment'})}
      if(name==='report.csv'&&req.method==='GET'){limit('rep:'+ip,60,36e5);const k=new URL(req.url,'http://x').searchParams.get('key')||'';if(sha(k)!==sha(REPORT_KEY))throw new Bad(403,'not_allowed');res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Cache-Control':'no-store'});return res.end('\ufeff'+reportCsv())}
      if(req.method==='GET'&&Object.hasOwn(GET,name))return json(200,GET[name](null,c));
      if(req.method==='POST'){if(req.headers['x-geeti']!=='1')throw new Bad(403,'not_allowed');
        if(name==='upload')return json(200,await upload(req,u));
        if(Object.hasOwn(POST,name))return json(200,await POST[name](await body(req),c))}
      throw new Bad(404,'not_found')}
    if(req.method!=='GET'&&req.method!=='HEAD')throw new Bad(405,'not_allowed');
    const f=path.join(SITE,p==='/'?'index.html':p);if(!f.startsWith(SITE+path.sep)||/(^|\/)\./.test(p))throw new Bad(404,'not_found');
    if(f.endsWith('index.html'))res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob: https://commons.wikimedia.org https://upload.wikimedia.org; connect-src 'self' https://commons.wikimedia.org https://api.github.com https://raw.githubusercontent.com; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'");
    send(req,res,f,MIME[path.extname(f).slice(1)]||'application/octet-stream');
  }catch(e){if(!(e instanceof Bad))console.error(e);if(!res.headersSent)json(e instanceof Bad?e.code:500,{error:e instanceof Bad?e.message:'server_error'});else res.destroy()}
});
// one database copy a day, last seven kept
function backup(){const d=path.join(DATA,'backup');fs.mkdirSync(d,{recursive:true,mode:0o700});const f=path.join(d,`geeti-${new Date().toISOString().slice(0,10)}.db`);if(!fs.existsSync(f))db.prepare('VACUUM INTO ?').run(f);fs.readdirSync(d).filter(x=>/^geeti-.*\.db$/.test(x)).sort().slice(0,-7).forEach(x=>fs.rmSync(path.join(d,x)))}
backup();setInterval(backup,36e5).unref();
// On your own computer only the tunnel can reach it. A hosted server sets HOST=0.0.0.0.
server.listen(cfg.port,cfg.host,()=>console.log(`গীতি is running: http://localhost:${server.address().port}\n${cfg.smtp||cfg.resend?'E-mail codes: on':'E-mail codes: NOT set up. Codes are printed in this window.'}\nLive report for Excel: http://localhost:${server.address().port}/api/report.csv?key=${REPORT_KEY}`));
