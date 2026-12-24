import sys;sys.path.insert(0,'/home/claude/vox');import mim,bnpron,os,json,re,unicodedata
os.chdir('/home/claude/tts');exec(open('best.py').read().split("if __name")[0])
O='/home/claude/vox/out/';T=json.load(open('/home/claude/vox/alltexts.json'));IDX={t:i for i,t in enumerate(T)}
new=mim.ph;old=mim.ph_old
rr=lambda t:new(t).replace('r','ɾ')
rdz=lambda t:rr(t).replace('ɟ','dʒ')
def hyb(t):
    out=[]
    for w in re.findall(r'[\u0980-\u09ff]+|[।?!,]',t):
        n=unicodedata.normalize('NFC',w)
        if w in '।?!': out and out.__setitem__(-1,out[-1]+'.');continue
        if w==',': out and out.__setitem__(-1,out[-1]+',');continue
        out.append(rr(w).rstrip('.') if '\u09bc' in n else old(w).rstrip('.').replace(' ',''))
    s=' '.join(out);return s if s.endswith('.') else s+'.'
def save(x,sr,p):
    x=x/max(np.abs(x).max(),1e-6);nz=np.where(np.abs(x)>0.015)[0];x=x[max(nz[0]-1500,0):nz[-1]+3500]*.92
    n=int(sr*.012);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2','-ar','22050','-b:a','32k','-write_xing','0','-map_metadata','-1',p],input=x.astype(np.float32).tobytes(),check=True)
def job(a):
    v,t=a;p=O+v+'/%d.mp3'%IDX[t]
    if os.path.exists(p): return v,t,None
    say=NAMES.get(t,t);best=None;L=len(norm(say))
    if v=='f2': c=[(None,1.15,'।'),(None,1.25,'।'),(None,1.35,' ।'),(None,1.15,' ।'),(None,1.25,'.')]
    else:
        c=[(hyb,1.1,.333),(rr,1.1,.333),(rdz,1.05,.3),(hyb,1.2,.5),]
        if L<5: c=[(rr,1.2,.3),(hyb,1.2,.3),(rdz,1.2,.3)]
    for f,ls,ns in c:
        if v=='f2':
            s=say if say[-1] in '?!' else say.rstrip('।')+ns
            r=tts[ls].generate(unicodedata.normalize('NFC',s));x=np.array(r.samples,dtype=np.float32);sr=r.sample_rate
        else: mim.ph=f;x,sr=mim.gen(say,{'f1':0,'m1':3}[v],ls=ls,ns=ns)
        if not len(x): continue
        e=cer(say,heard(x,sr))
        if best is None or e<best[0]-1e-9: best=(e,x,sr)
        if e<=.02: break
    save(best[1],best[2],p);return v,t,best[0]
if __name__=='__main__':
    for v in('f1','m1','f2'): os.makedirs(O+v,exist_ok=True)
    import base64
    G=dict()
    for f in('audio.js','audio2.js','audio3.js'):
        raw=open('/home/claude/site/'+f).read();G.update(json.loads(raw[raw.index('{'):raw.rindex('}')+1]))
    for t,b in G.items():
        p=O+'f2/%d.mp3'%IDX[t]
        if not os.path.exists(p): subprocess.run(['ffmpeg','-y','-v','error','-i','-','-af','loudnorm=I=-18:TP=-2','-ar','22050','-ac','1','-b:a','32k','-write_xing','0','-map_metadata','-1',p],input=base64.b64decode(b),check=True)
    print('old done',len(G),flush=True)
    J=[(v,t) for v in('f1','m1','f2') for t in T];n=0
    with Pool(2,init) as P, open('/home/claude/vox/scores.tsv','a') as F:
        for v,t,e in P.imap_unordered(job,J,chunksize=4):
            n+=1
            if e is not None: F.write(f'{v}\t{t}\t{e:.3f}\n');F.flush()
    print('ALLDONE',n)
