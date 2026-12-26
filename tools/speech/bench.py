import os,sys,time,glob,re,unicodedata,json,numpy as np,soundfile as sf,torch,subprocess
sys.path.insert(0,'tools/speech');import pace
from omnivoice import OmniVoice
torch.set_num_threads(os.cpu_count());print(subprocess.run('lscpu | grep -E "Model name|Flags" | grep -oE "Model name.*|avx512_bf16|amx_[a-z0-9]+|avx512_vnni|avx_vnni"',shell=True,capture_output=True,text=True).stdout,torch.__config__.parallel_info()[:200])
m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map='cpu',dtype=torch.float32)
a,sr=sf.read('tools/speech/ref/l.wav');os.makedirs('clips',exist_ok=True)
A='ষোলোই ডিসেম্বরে সারা দেশ বিজয়োল্লাসে মেতেছিল, অথচ';B=A+' তখনও রাজশাহী শহর হানাদারদের দখলে।'
P={}
for k,(e,t) in{'s':(3.32,A),'f':(6.35,B)}.items():
    sf.write(k+'.wav',a[:int(e*sr)],sr);P[k]=m.create_voice_clone_prompt(ref_audio=k+'.wav',ref_text=t)
T=['অ','ক','তাকা','নৌকা','আমি যামু না।','আপনি মাছ খান।','সাত দিন পরে একটি ছোট চারা বের হলো।']
def go(tag,p,st,batch=False):
    t0=time.time();torch.manual_seed(5);x=[pace.spoken(t) for t in T];x=[y if y[-1] in'।?' else y+'।' for y in x];d=[pace.seconds(t)+.1 for t in T]
    if batch:w=m.generate(text=x,language=['bn']*len(x),voice_clone_prompt=[P[p]]*len(x),num_step=st,duration=d)
    else:w=[m.generate(text=y,language='bn',voice_clone_prompt=P[p],num_step=st,duration=z)[0] for y,z in zip(x,d)]
    for i,y in enumerate(w):sf.write(f'clips/{tag}-{i}.wav',np.asarray(y).squeeze(),24000)
    print(tag,round((time.time()-t0)/len(T),1),'s each',flush=True)
go('s24','s',24);go('f24','f',24);go('s16','s',16);go('s24b','s',24,True)
with torch.autocast('cpu',dtype=torch.bfloat16):go('s24bf','s',24)
for n,c in m.named_children():print(n,type(c).__name__,sum(p.numel() for p in c.parameters())/1e6)
l=max(((n,c) for n,c in m.named_children()),key=lambda x:sum(p.numel() for p in x[1].parameters()))[0]
setattr(m,l,torch.ao.quantization.quantize_dynamic(getattr(m,l),{torch.nn.Linear},dtype=torch.qint8))
go('s24q','s',24)
