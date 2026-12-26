# One tempo and one pitch for everything গীতি says. A letter, a word and a long sentence share the same beat:
# a clip lasts BASE seconds plus BEAT for every syllable, and sits near PITCH hertz.
import re,sys,os,unicodedata
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import bnpron
BASE,BEAT,PITCH=.42,.19,205.
# signs and letters whose sound cannot stand alone are called by their names
NAME={'ং':'অনুস্বার','ঃ':'বিসর্গ','ঁ':'চন্দ্রবিন্দু','ৎ':'খণ্ড ত','য়':'অন্তঃস্থ অ'}
NAME={unicodedata.normalize('NFC',k):v for k,v in NAME.items()}
spoken=lambda t:NAME.get(unicodedata.normalize('NFC',t),t)
def syllables(t):
    n=0
    for w in re.findall(r'[\u0980-\u09ff\u200c\u200d]+',spoken(t)):
        n+=max(1,len(re.findall(r'oi|ou|[aeiouɔæãẽĩõũ]',bnpron.word(w))))
    return max(1,n)
# a comma or a full stop in the middle is a breath, not a beat
seconds=lambda t:BASE+BEAT*syllables(t)+.22*len(re.findall(r'[,;।?!](?=\s*\S)',t))
