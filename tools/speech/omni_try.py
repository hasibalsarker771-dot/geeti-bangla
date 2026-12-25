import os,sys,json,time,re,unicodedata,numpy as np,soundfile as sf,torch
from omnivoice import OmniVoice
from huggingface_hub import hf_hub_download
print(open(hf_hub_download('k2-fsa/OmniVoice','README.md')).read()[:700])
torch.set_num_threads(os.cpu_count());os.makedirs('out',exist_ok=True)
t=time.time();m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map='cpu',dtype=torch.float32);print('load',time.time()-t,flush=True)
REF='আজ সকালে আমি নদীর ধারে হাঁটতে গিয়েছিলাম। আকাশ ছিল পরিষ্কার, আর বাতাসে ছিল শিউলি ফুলের গন্ধ।'
S=['আপনি কেমন আছেন?','আমি ভালো আছি, ধন্যবাদ।','বাইরে বৃষ্টি হচ্ছে।','আমার গ্রামের পাশে একটি নদী আছে।','একটু আস্তে বলুন।']
for name,ins in {'w1':'female, young adult, moderate pitch','w2':'female, middle-aged, low pitch','m1':'male, young adult, moderate pitch','m2':'male, middle-aged, low pitch'}.items():
    for k in range(2):
        torch.manual_seed(100+k);t=time.time();a=m.generate(text=REF,instruct=ins,language='bn') if True else 0
        a=np.asarray(a[0]).squeeze();sf.write(f'out/ref-{name}-{k}.wav',a,24000);print(name,k,len(a)/24000,'s in',round(time.time()-t,1),flush=True)
    p=m.create_voice_clone_prompt(ref_audio=f'out/ref-{name}-0.wav',ref_text=REF)
    for i,s in enumerate(S):
        t=time.time();a=np.asarray(m.generate(text=s,voice_clone_prompt=p,language='bn')[0]).squeeze();sf.write(f'out/{name}-{i}.wav',a,24000);print(' ',i,round(len(a)/24000,2),'s in',round(time.time()-t,1),flush=True)
