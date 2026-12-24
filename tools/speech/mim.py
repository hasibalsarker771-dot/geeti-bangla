import os,json,numpy as np,onnxruntime as ort,espeakng_loader,unicodedata
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
from phonemizer.backend import EspeakBackend
M='/home/claude/tts/vits-mimic3-bn-multi_low/'
B=EspeakBackend('bn',with_stress=True,preserve_punctuation=True)
V={}
for l in open(M+'tokens.txt',encoding='utf8'):
    k,i=l.rstrip('\n').rsplit(' ',1);V.setdefault(unicodedata.normalize('NFC',k),int(i))
so=ort.SessionOptions();so.intra_op_num_threads=1
S=ort.InferenceSession(M+'bn-multi_low.onnx',so)
import sys;sys.path.insert(0,'/home/claude/vox');import bnpron
def ph(t): return unicodedata.normalize('NFC',bnpron.text(t))
def ph_old(t): return unicodedata.normalize('NFC',B.phonemize([t.replace('।','.').replace('?','.').replace('!','.')])[0].strip())
def ids(t):
    r=[1,0];miss=set()
    for w in ph(t).split():
        for c in w:
            if c=='j' and 0: continue
            i=V.get(c)
            if i is None: miss.add(c);continue
            r+=[i,0]
        r+=[5,0]
    return r+[4,0,2],miss
def gen(t,sid,ls=1.15,ns=.333,nw=.333):
    r,m=ids(t);a=S.run(None,{'input':np.array([r],np.int64),'input_lengths':np.array([len(r)],np.int64),'scales':np.array([ns,ls,nw],np.float32),'sid':np.array([sid],np.int64)})[0].squeeze()
    return a.astype(np.float32),22050
if __name__=='__main__':
    for t in ['আপনি কেমন আছেন?','বাইরে বৃষ্টি হচ্ছে।','হাসপাতাল','ঘোড়া']: print(ph(t),ids(t)[1])
