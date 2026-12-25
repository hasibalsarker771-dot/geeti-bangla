# Packs the spoken sentences into small files of 60, which the site loads when it needs them.
import json,base64,os,glob,sys
L=json.load(open('tools/speech/lines.json'));D='site/voice';os.makedirs(D,exist_ok=True);S={}
for f in glob.glob('clips/score-*.json'):S.update(json.load(open(f)))
miss=[]
import glob as _g
VS=sorted({f.split('/')[-1][6] for f in _g.glob('clips/score-*.json')} or {'w','m'})
for v in VS:
    for c in range(0,len(L),60):
        l=[]
        for i in range(c,min(c+60,len(L))):
            p=f'clips/{v}-{i}.mp3';ok=os.path.exists(p) and os.path.getsize(p)>900
            l.append(base64.b64encode(open(p,'rb').read()).decode() if ok else None)
            if not ok:miss.append(f'{v}-{i}')
        open(f'{D}/{v}-{c//60}.js','w').write(f"window.CLIPS['{v}-{c//60}']="+json.dumps(l,separators=(',',':'))+';\n')
b=sorted(((s[0],k,L[int(k[2:])],s[2]) for k,s in S.items()),reverse=True)
json.dump([x for x in b if x[0]>.1],open('tools/speech/unclear.json','w'),ensure_ascii=False,indent=0)
print(len(S),'clips, average error',round(sum(s[0] for s in S.values())/max(1,len(S)),4),'exact',sum(s[0]<=.02 for s in S.values()),'missing',len(miss));print(*b[:60],sep='\n')
