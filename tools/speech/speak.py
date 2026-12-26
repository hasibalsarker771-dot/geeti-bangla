# Speaks everything গীতি says in one natural voice (OmniVoice, Apache 2.0). The voices were designed from a
# description, not copied from any person. Every clip is asked for at the same beat (pace.py), a speech recogniser
# listens to each take, and the take that is clearest and nearest the common tempo and pitch is kept.
# AGAIN=file.json reads only the lines numbered in that list, even if the site already has them.
import os,sys,json,time,re,glob,math,subprocess,unicodedata,numpy as np,soundfile as sf,torch,sherpa_onnx,parselmouth
sys.path.insert(0,'tools/speech');import pace
from omnivoice import OmniVoice
SH,N=int(sys.argv[1]),int(sys.argv[2]);VS=sys.argv[3] if len(sys.argv)>3 else 'wm';STEPS=int(os.environ.get('STEPS','32'));TAKES=int(os.environ.get('TAKES','4'));FRESH=os.environ.get('FRESH','')=='1';L=json.load(open('tools/speech/lines.json'));os.makedirs('clips',exist_ok=True)
REF='আজ সকালে আমি নদীর ধারে হাঁটতে গিয়েছিলাম। আকাশ ছিল পরিষ্কার, আর বাতাসে ছিল শিউলি ফুলের গন্ধ।'
G=lambda k:glob.glob(f'sherpa-onnx-streaming-zipformer-bn*/**/{k}',recursive=True)[0]
R=sherpa_onnx.OnlineRecognizer.from_transducer(tokens=G('tokens.txt'),encoder=G('encoder*.onnx'),decoder=G('decoder*.onnx'),joiner=G('joiner*.onnx'),num_threads=2,decoding_method='modified_beam_search')
nz=lambda s:re.sub(r'[^\u0980-\u09ff]','',unicodedata.normalize('NFC',s)).translate(str.maketrans({'ী':'ি','ূ':'ু','ণ':'ন','ষ':'শ','স':'শ','ঈ':'ই','ঊ':'উ','ঁ':None}))
def lev(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1):q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def cer(t,a):
    s=R.create_stream();z=np.zeros(9600);s.accept_waveform(24000,np.concatenate([z,a,z,z]).astype('float32'));s.input_finished()
    while R.is_ready(s):R.decode_stream(s)
    h=R.get_result(s);return lev(nz(t),nz(h))/max(1,len(nz(t))),h
DEV=os.environ.get('DEVICE','cpu')
if DEV=='cpu':torch.set_num_threads(os.cpu_count())
DT=torch.float32 if DEV=='cpu' else (torch.float16 if DEV=='cuda' else torch.float32)
m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map=DEV,dtype=DT)
print('device',DEV,'steps',STEPS,flush=True)
# the first sentence of the sample is enough to hold the voice, and a short sample is quicker to read from.
# Cut in the pause after its last word: if the words and the sound do not match, the leftover slips into every clip.
REFL='ষোলোই ডিসেম্বরে সারা দেশ বিজয়োল্লাসে মেতেছিল, অথচ তখনও রাজশাহী শহর হানাদারদের দখলে।'
def ref(v):
    f=f'tools/speech/ref/{v}.wav'
    if v!='l':return f,REF
    a,sr=sf.read(f);sf.write('ref-l.wav',a[:int(6.35*sr)],sr);return 'ref-l.wav',REFL
P={v:m.create_voice_clone_prompt(ref_audio=ref(v)[0],ref_text=ref(v)[1]) for v in VS}
def shape(w):
    """how long the voice itself lasts, and how high it sits"""
    k=240;e=np.sqrt((w[:len(w)//k*k].reshape(-1,k)**2).mean(1));o=np.where(e>e.max()*.04)[0]
    f=parselmouth.Sound(w.astype(float),24000).to_pitch_ac(pitch_floor=90,pitch_ceiling=450).selected_array['frequency'];f=f[f>0]
    return (o[-1]-o[0]+1)*.01,float(np.median(f)) if len(f)>4 else 0.
def have(v):
    o=set()
    for c in range(0,len(L),60):
        try:
            t=open(f'site/voice/{v}-{c//60}.js').read();a=json.loads(t[t.index('=')+1:t.rindex(';')])
        except Exception:continue
        for j,x in enumerate(a):
            if x:o.add(c+j)
    return o
H={v:(set() if FRESH else have(v)) for v in VS};print({v:len(H[v]) for v in VS},flush=True)
again=json.load(open(os.environ['AGAIN'])) if os.environ.get('AGAIN') else None
jobs=([(v,i) for i in again for v in VS] if again is not None else [(v,i) for i in range(len(L)) for v in VS if i not in H[v]])[SH::N];out={};end=time.time()+130*60
RESUME=os.environ.get('RESUME','')=='1'
for n,(v,i) in enumerate(jobs):
    if RESUME and os.path.exists(f'clips/{v}-{i}.mp3') and os.path.getsize(f'clips/{v}-{i}.mp3')>900:continue
    t=L[i];say=pace.spoken(t);want=pace.seconds(t);text=say if re.search('[।?!]$',say) else say+'।';best=None
    for a in range(TAKES):
        if time.time()>end and best is not None:break
        # before a whole sentence the voice takes a breath of about .58 s; leave room for it, it is trimmed later
        torch.manual_seed(1000*a+i);w=np.asarray(m.generate(text=text,language='bn',voice_clone_prompt=P[v],num_step=STEPS,duration=want+.1+(.58 if ' ' in t else 0))[0]).squeeze()
        c,h=cer(say,w);d,f=shape(w);far=abs(math.log(d/want)),abs(math.log(f/pace.PITCH)) if f else .3
        # one letter gives the recogniser too little to go on, so its verdict counts for less
        mark=c*(.2 if len(nz(say))<3 else 1)+.4*far[0]+.6*far[1]
        if best is None or mark<best[0]:best=(mark,c,h,w,d,f)
        if c<=.02 and far[0]<.2 and far[1]<.09:break
    _,c,h,w,d,f=best;p=f'clips/{v}-{i}';sf.write(p+'.wav',w,24000)
    subprocess.run(['ffmpeg','-y','-v','error','-i',p+'.wav','-ar','24000','-ac','1','-b:a','128k','-map_metadata','-1',p+'.mp3'],check=True);os.remove(p+'.wav')
    out[f'{v}-{i}']=[round(c,3),a+1,h];print(n,len(jobs),v,i,round(c,2),a+1,f'{d:.2f}s of {want:.2f}s, {f:.0f} Hz',t[:40],'|',h[:40],flush=True)
json.dump(out,open(f'clips/score-{VS}{SH}.json','w'),ensure_ascii=False)
