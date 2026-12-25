# Reads the same few lines under different settings so we can pick the one that sounds most like speech.
import os,sys,json,re,glob,subprocess,unicodedata,numpy as np,soundfile as sf,torch,sherpa_onnx
from omnivoice import OmniVoice
V='l';OUT='tools/speech/trial';os.makedirs(OUT,exist_ok=True)
LINES=["আপনার সাথে দেখা হয়ে ভালো লাগল।","এক বছর পরে গাছটি মিনার সমান লম্বা হলো।","এখন দিনটি সারা পৃথিবীতে মাতৃভাষা দিবস।","আমরা ভোরে খালি পায়ে শহীদ মিনারে যাই।","রহিম প্রতিদিন বিকেলে নদীর ধারে যায়।","সন্ধ্যায় বাউল গান শুনে বাড়ি ফিরলাম।","আমি ভাত খাই।","বাইরে বৃষ্টি হচ্ছে।","আমার মাথা ব্যথা করছে।","আপনি কেমন আছেন?"]
SET=[('a',.94,20),('b',.78,20),('c',.78,32),('d',.68,32),('e',.86,32)]
REFL='ষোলোই ডিসেম্বরে সারা দেশ বিজয়োল্লাসে মেতেছিল, অথচ তখনও রাজশাহী শহর হানাদারদের দখলে। অর্থাৎ বিজয়ের পতাকা উড়তে রাজশাহীর মানুষকে অপেক্ষা করতে হয়েছিল।'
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
torch.set_num_threads(os.cpu_count())
m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map='cpu',dtype=torch.float32)
P=m.create_voice_clone_prompt(ref_audio='tools/speech/ref/l.wav',ref_text=REFL)
rep={}
for tag,sp,st in SET:
    for i,t in enumerate(LINES):
        torch.manual_seed(7000+i)
        w=np.asarray(m.generate(text=t,language='bn',voice_clone_prompt=P,num_step=st,speed=sp)[0]).squeeze()
        c,h=cer(t,w);f=f'{OUT}/{tag}{i}'
        sf.write(f+'.wav',w,24000)
        subprocess.run(['ffmpeg','-y','-v','error','-i',f+'.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','64k','-map_metadata','-1',f+'.mp3'],check=True)
        os.remove(f+'.wav')
        rep[f'{tag}{i}']=[round(c,3),h,t,sp,st];print(tag,i,round(c,3),t[:30],'|',h[:30],flush=True)
json.dump(rep,open(f'{OUT}/report.json','w'),ensure_ascii=False,indent=0)
