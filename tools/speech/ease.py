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

# A letter on its own often comes out with an extra vowel hanging off the end.
# Cut the clip just after its own sound, with a short fade, so 'খ' does not become 'খো'.
LETTER=lambda t:len(re.sub(r'[^\u0980-\u09ff]','',t))==1 and (('\u0985'<=t<='\u0994') or ('\u0995'<=t<='\u09b9'))
def clipLetter(b64,cap=.62,frac=.18,hold=.045,fade=.025):
    import numpy as np,soundfile as sf
    open('/tmp/l.mp3','wb').write(base64.b64decode(b64))
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/l.mp3','-ar','24000','-ac','1','/tmp/l.wav'],check=True)
    a,sr=sf.read('/tmp/l.wav');a=np.asarray(a,dtype=float)
    if len(a)<sr*.2 or len(a)<=sr*.68:return None   # already short: leave it alone
    w=int(.01*sr);e=np.array([np.sqrt((a[i:i+w]**2).mean()) for i in range(0,max(1,len(a)-w),w)])
    if not len(e):return None
    pk=int(np.argmax(e));thr=frac*e[pk];need=int(hold/.01);cut=len(e);run=0
    for k in range(pk+1,len(e)):
        if e[k]<thr:
            run+=1
            if run>=need:cut=k-need+1;break
        else:run=0
    end=min(len(a),int(cut*.01*sr)+int(fade*sr))
    if end>int(cap*sr):end=int(cap*sr)
    if end>=len(a)-int(.02*sr):return None
    b=a[:end].copy();n=int(fade*sr)
    if len(b)>n:b[-n:]*=np.linspace(1,0,n)
    sf.write('/tmp/l2.wav',b,sr)
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/l2.wav','-af','loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','48k','-map_metadata','-1','/tmp/l2.mp3'],check=True)
    return base64.b64encode(open('/tmp/l2.mp3','rb').read()).decode()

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
                if LETTER(L[i]):
                    z=clipLetter(x)
                    if z:A[j]=z;ch=True;done+=1
                    continue
                y,f=ease(x,L[i])
                if f:A[j]=y;ch=True;done+=1
            if ch:open(p,'w',encoding='utf8').write(f"window.CLIPS['{v}-{c}']="+json.dumps(A,separators=(',',':'))+';\n')
        print(v,'eased',done,flush=True)
if __name__=='__main__':run(sys.argv[1:] or ['l','w','m'])
