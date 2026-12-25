import os,sys,time,numpy as np,soundfile as sf,torch
from omnivoice import OmniVoice
dev=sys.argv[1];os.makedirs('out',exist_ok=True);log=open('out/log.txt','a')
def P(*a):
    print(*a,flush=True);print(*a,file=log,flush=True)
P(dev,os.cpu_count(),torch.__version__,torch.backends.mps.is_available() if hasattr(torch.backends,'mps') else '')
t=time.time();m=OmniVoice.from_pretrained('k2-fsa/OmniVoice',device_map=dev,dtype=torch.float32 if dev=='cpu' else torch.float16);P('load',round(time.time()-t))
REF='আজ সকালে আমি নদীর ধারে হাঁটতে গিয়েছিলাম। আকাশ ছিল পরিষ্কার।'
def go(name,text,**k):
    t=time.time();a=np.asarray(m.generate(text=text,language='bn',num_step=16,**k)[0]).squeeze();sf.write(f'out/{name}.wav',a,24000);P(name,round(len(a)/24000,2),'s of sound in',round(time.time()-t,1));return a
for n,i in [('w','female, young adult, moderate pitch'),('m','male, middle-aged, low pitch'),('w2','female, middle-aged, moderate pitch'),('m2','male, young adult, moderate pitch')]:
    torch.manual_seed(7);go('ref-'+n,REF,instruct=i)
    p=m.create_voice_clone_prompt(ref_audio=f'out/ref-{n}.wav',ref_text=REF)
    for k,s in enumerate(['আপনি কেমন আছেন?','বাইরে বৃষ্টি হচ্ছে, একটু বসে যান।','আমার গ্রামের পাশে একটি নদী আছে।']): go(f'{n}-{k}',s,voice_clone_prompt=p)
