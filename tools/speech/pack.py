import json,base64,os,glob
O='/home/claude/vox/out/';D='/home/claude/site/voice/';T=json.load(open('/home/claude/vox/alltexts.json'));os.makedirs(D,exist_ok=True)
for f in glob.glob(D+'*.js'): open(f,'w').close()
miss=0;tot=0
for v in('f1','m1','f2'):
    for c in range(0,len(T),60):
        l=[]
        for i in range(c,min(c+60,len(T))):
            p=O+f'{v}/{i}.mp3'
            if os.path.exists(p) and os.path.getsize(p)>300: l.append(base64.b64encode(open(p,'rb').read()).decode())
            else: l.append(None);miss+=1
        s=f"window.CLIPS['{v}-{c//60}']="+json.dumps(l,separators=(',',':'))+';';tot+=len(s);open(D+f'{v}-{c//60}.js','w').write(s)
json.dump
open('/home/claude/site/audio.js','w').write('window.AUDIO='+json.dumps({t:i for i,t in enumerate(T)},ensure_ascii=False,separators=(',',':'))+';\n')
print('missing',miss,'size MB',tot/1e6)
