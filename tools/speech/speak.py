# Speaks every sentence of গীতি in two natural voices (OmniVoice, Apache 2.0). The voices were designed from a
# description, not copied from any person. A speech recogniser listens to each clip; unclear ones are made again.
import os,sys,json,time,re,glob,subprocess,unicodedata,numpy as np,soundfile as sf,torch,sherpa_onnx
from omnivoice import OmniVoice
SH,N=int(sys.argv[1]),int(sys.argv[2]);VS=sys.argv[3] if len(sys.argv)>3 else 'wm';STEPS=int(os.environ.get('STEPS','32'));SPEED=float(os.environ.get('SPEED','.68'));FRESH=os.environ.get('FRESH','')=='1';L=json.load(open('tools/speech/lines.json'));os.makedirs('clips',exist_ok=True)
REF='আজ সকালে আমি নদীর ধারে হাঁটতে গিয়েছিলাম। আকাশ ছিল পরিষ্কার, আর বাতাসে ছিল শিউলি ফুলের গন্ধ।'
NAME={'ং':'অনুস্বার','ঃ':'বিসর্গ','ঁ':'চন্দ্রবিন্দু'}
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
print('device',DEV,'steps',STEPS,'speed',SPEED,flush=True)
REFL='ষোলোই ডিসেম্বরে সারা দেশ বিজয়োল্লাসে মেতেছিল, অথচ তখনও রাজশাহী শহর হানাদারদের দখলে। অর্থাৎ বিজয়ের পতাকা উড়তে রাজশাহীর মানুষকে অপেক্ষা করতে হয়েছিল।'
P={v:m.create_voice_clone_prompt(ref_audio=f'tools/speech/ref/{v}.wav',ref_text=REFL if v=='l' else REF) for v in VS}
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
jobs=[(v,i) for i in range(len(L)) for v in VS if i not in H[v]][SH::N];out={};end=time.time()+130*60
RESUME=os.environ.get('RESUME','')=='1'
for n,(v,i) in enumerate(jobs):
    if RESUME and os.path.exists(f'clips/{v}-{i}.mp3') and os.path.getsize(f'clips/{v}-{i}.mp3')>900:continue
    t=L[i];say=NAME.get(t,t);say=say if re.search('[।?!]$',say) else say+'।';best=None
    for a in range(4):
        if time.time()>end and best is not None:break
        torch.manual_seed(1000*a+i);w=np.asarray(m.generate(text=say,language='bn',voice_clone_prompt=P[v],num_step=STEPS,speed=SPEED)[0]).squeeze()
        c,h=cer(NAME.get(t,t),w)
        if best is None or c<best[0]:best=(c,h,w)
        if c<=.02 or (len(nz(t))<4 and a>=3):break   # a letter is worth a few more tries
    c,h,w=best;f=f'clips/{v}-{i}';sf.write(f+'.wav',w,24000)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f+'.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','48k','-map_metadata','-1',f+'.mp3'],check=True);os.remove(f+'.wav')
    out[f'{v}-{i}']=[round(c,3),a+1,h];print(n,len(jobs),v,i,round(c,2),a+1,t[:40],'|',h[:40],flush=True)
json.dump(out,open(f'clips/score-{VS}{SH}.json','w'),ensure_ascii=False)
