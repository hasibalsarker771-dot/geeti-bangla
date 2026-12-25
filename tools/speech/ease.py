# Slows the hurried clips so a learner can follow them: each line is stretched (pitch kept)
# until it sits near a calm speaking rate. Short items (letters, single words) are left alone.
import json,base64,os,re,subprocess,sys,unicodedata
D='site/voice';L=json.load(open('tools/speech/lines.json'));TARGET=4.2;LIMIT=4.6;FLOOR=.62
def syl(t):
    t=re.sub(r'[^\u0980-\u09ff]','',unicodedata.normalize('NFC',t))
    v=len(re.findall(r'[\u0985-\u0994\u09be-\u09cc]',t));c=len(re.findall(r'[\u0995-\u09b9]',t));h=t.count('\u09cd')
    return max(v,c-h)
def dur(p):
    return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0)
def ease(b64,text):
    n=syl(text)
    if n<5:return b64,None
    open('/tmp/e.mp3','wb').write(base64.b64decode(b64));d=dur('/tmp/e.mp3')
    if d<=0:return b64,None
    rate=n/d
    if rate<=LIMIT:return b64,None
    f=max(FLOOR,min(1.0,TARGET/rate))
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/e.mp3','-af',f'atempo={f:.3f}','-ar','24000','-ac','1','-b:a','48k','-map_metadata','-1','/tmp/e2.mp3'],check=True)
    return base64.b64encode(open('/tmp/e2.mp3','rb').read()).decode(),round(f,3)
def run(vs):
    for v in vs:
        done=0
        for c in range((len(L)+59)//60):
            p=f'{D}/{v}-{c}.js'
            if not os.path.exists(p):continue
            t=open(p,encoding='utf8').read();A=json.loads(t[t.index('=')+1:t.rstrip().rstrip(';').rfind(']')+1])
            ch=False
            for j,x in enumerate(A):
                if not x:continue
                i=c*60+j
                if i>=len(L):continue
                y,f=ease(x,L[i])
                if f:A[j]=y;ch=True;done+=1
            if ch:open(p,'w',encoding='utf8').write(f"window.CLIPS['{v}-{c}']="+json.dumps(A,separators=(',',':'))+';\n')
        print(v,'eased',done,flush=True)
if __name__=='__main__':run(sys.argv[1:] or ['l','w','m'])
