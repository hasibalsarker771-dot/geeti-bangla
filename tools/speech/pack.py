# Packs the spoken sentences into small files of 60, which the site loads when it needs them.
import json,base64,os,glob,sys
L=json.load(open('tools/speech/lines.json'));D='site/voice';os.makedirs(D,exist_ok=True);S={}
for f in glob.glob('clips/score-*.json'):S.update(json.load(open(f)))
miss=[]
import glob as _g,re as _re
VS=sorted({_re.match(r'score-([a-z]+)\d+\.json',f.split('/')[-1]).group(1) for f in _g.glob('clips/score-*.json') if _re.match(r'score-([a-z]+)\d+\.json',f.split('/')[-1])} or {'w','m'})
VS=sorted({c for v in VS for c in v})
def old(v,c):
    try:
        t=open(f'{D}/{v}-{c}.js').read();return json.loads(t[t.index('=')+1:t.rindex(';')])
    except Exception:return []
for v in VS:
    for c in range(0,len(L),60):
        l=[];O=old(v,c//60)
        for i in range(c,min(c+60,len(L))):
            p=f'clips/{v}-{i}.mp3';ok=os.path.exists(p) and os.path.getsize(p)>900
            prev=O[i-c] if i-c<len(O) else None
            l.append(base64.b64encode(open(p,'rb').read()).decode() if ok else prev)
            if not ok and not prev:miss.append(f'{v}-{i}')
        open(f'{D}/{v}-{c//60}.js','w').write(f"window.CLIPS['{v}-{c//60}']="+json.dumps(l,separators=(',',':'))+';\n')
have=[]
for v in ('l','w','m'):
    n=0
    for c in range((len(L)+59)//60):
        n+=sum(1 for x in old(v,c) if x)
    if n>=len(L)*0.9:have.append(v)
open(f'{D}/have.js','w').write('window.HAVEV='+json.dumps(have or ['l'],separators=(',',':'))+';\n')
print('voices ready:',have)
b=sorted(((s[0],k,L[int(k[2:])],s[2]) for k,s in S.items()),reverse=True)
json.dump([x for x in b if x[0]>.1],open('tools/speech/unclear.json','w'),ensure_ascii=False,indent=0)
print(len(S),'clips, average error',round(sum(s[0] for s in S.values())/max(1,len(S)),4),'exact',sum(s[0]<=.02 for s in S.values()),'missing',len(miss));print(*b[:60],sep='\n')
