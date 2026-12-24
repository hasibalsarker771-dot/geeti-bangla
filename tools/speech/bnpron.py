"""Bangla spelling -> sounds, for the speech model. Rules first, then a hand-checked list of exceptions."""
import re,unicodedata
C=dict(zip('কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহ',['k','kʰ','ɡ','ɡʰ','ŋ','tʃ','tʃʰ','ɟ','ɟʰ','n','ʈ','ʈʰ','ɖ','ɖʰ','n','t','tʰ','d','dʰ','n','p','f','b','bʰ','m','ɟ','ɾ','l','ʃ','ʃ','ʃ','h']))
C.update({'ড়':'r','ঢ়':'r','য়':'j','ৎ':'t'})
VS={'া':'a','ি':'i','ী':'i','ু':'u','ূ':'u','ৃ':'ri','ে':'e','ৈ':'oi','ো':'o','ৌ':'ou'}
VI={'অ':'ɔ','আ':'a','ই':'i','ঈ':'i','উ':'u','ঊ':'u','ঋ':'ɾi','এ':'e','ঐ':'oi','ও':'o','ঔ':'ou'}
NAS={'a':'ã','o':'õ','e':'ẽ','i':'ĩ','u':'ũ','ɔ':'õ','æ':'æ'}
def pre(w):
    w=unicodedata.normalize('NFC',w)
    return w.replace('ড\u09bc','\ue001').replace('ঢ\u09bc','\ue002').replace('য\u09bc','\ue003').replace('\u200c','').replace('\u200d','')
PU={'\ue001':'ড়','\ue002':'ঢ়','\ue003':'য়'}
def cons(ch): return C[unicodedata.normalize('NFC',PU.get(ch,ch))] if unicodedata.normalize('NFC',PU.get(ch,ch)) in C else {'\ue001':'r','\ue002':'r','\ue003':'j'}[ch]
isC=lambda c:c in 'কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহৎ\ue001\ue002\ue003'
def cluster(cl,first):
    """list of consonant letters joined by hasanta -> phone list, and whether it raises the vowel before it"""
    s=''.join(cl);r=False
    if s.startswith('ক্ষ'.replace('্','')): 
        o=['kʰ'] if first else ['k','kʰ'];return o,True
    if s=='জঞ': return (['ɡ'] if first else ['ɡ','ɡ']),True
    out=[];i=0
    while i<len(cl):
        c=cl[i];p=cons(c);prev=out[-1] if out else None
        if i>0 and c=='য':            # jophola: doubles, raises
            r=True
            if not first and len(out)==1 and prev!='h': out.append(prev)
            elif prev=='h': out[-1:]=['ɟ','ɟʰ']
        elif i>0 and c=='ব' and cl[i-1] not in 'মবরল' and not(cl[i-1]=='দ' and i==1 and False):
            if cl[i-1]=='হ': out.append('b')
            elif not first and len(out)==1: out.append(prev)
        elif i>0 and c=='ম' and cl[i-1] in 'তদশষস' and cl[i-1]!='ল':
            if not first and len(out)==1: out.append(prev)
        else:
            if c in 'সশষ' and i+1<len(cl) and (cl[i+1] in 'তথরলন' and c=='স' or c=='শ' and cl[i+1] in 'রঋল'): p='s'
            if c=='স' and i+1<len(cl) and cl[i+1] in 'কপফখ' : p='s'
            out.append(p)
        i+=1
    # aspirated geminate: kʰkʰ -> kkʰ
    for k in range(len(out)-1):
        if out[k]==out[k+1] and out[k].endswith('ʰ'): out[k]=out[k][:-1]
    return out,r
def parse(w):
    w=pre(w);S=[];i=0;first=True  # units: [onset phones, vowel, nasal, explicit, raiser, clusterlen]
    while i<len(w):
        c=w[i]
        if c in VI:
            v=VI[c];i+=1
            if c=='অ' and w[i:i+3]=='্যা': v='æ';i+=3
            elif c=='এ' and w[i:i+3]=='্যা': v='æ';i+=3
            S.append([[],v,False,c!='অ' or True,c in 'ইঈউঊ',0,c=='অ'])
        elif isC(c):
            cl=[c];i+=1
            while i+1<len(w) and w[i]=='্' and isC(w[i+1]): cl.append(w[i+1]);i+=2
            ph,r=cluster(cl,not S)
            if i<len(w) and w[i]=='্': S.append([ph,'',False,True,False,len(cl),False]);i+=1;continue
            if i<len(w) and w[i] in VS:
                v=VS[w[i]];i+=1
                if v=='a' and cl[-1]=='য' and len(cl)>1:
                    v='æ' if not S else 'a'
                if v=='ri': v='ɾi'
                S.append([ph,v,False,True,r or v[-1] in'iu' and v not in('oi','ou'),len(cl),False])
            else: S.append([ph,'' if c=='ৎ' else 'ɔ',False,c=='ৎ',r,len(cl),c!='ৎ'])
        elif c=='ং': S.append([['ŋ'],'',False,True,False,1,False]);i+=1
        elif c=='ঃ': S.append([[':'],'',False,True,False,1,False]);i+=1
        elif c=='ঁ':
            S[-1][2]=True;i+=1
        else: i+=1
    return S
def rules(w):
    S=parse(w);n=len(S);inh=[s[6] and s[0]!=[] for s in S]
    vow=[bool(s[1]) for s in S]
    # word-final inherent vowel
    if n>1 and inh[-1]:
        if S[-1][5]>1: S[-1][1]='o'
        elif S[-2][1]=='' and S[-2][0] in(['ŋ'],[':']): S[-1][1]='o'
        elif S[-1][0]==['h']: S[-1][1]='o'
        else: S[-1][1]='';vow[-1]=False
    # medial: drop when an open syllable precedes and a single consonant + vowel follows
    i=n-2
    while i>0:
        if inh[i] and S[i][5]==1 and S[i-1][1] and S[i+1][1] and S[i+1][5]<=1 and S[i+1][0]: S[i][1]='';i-=1
        i-=1
    for i in range(n):
        if S[i][1]=='ɔ':
            j=i+1
            while j<n and S[j][1]=='' and not S[j][4]: j+=1
            if j<n and S[j][4] and not(i==0 and S[i][0]==[] and w.startswith(('অস','অন','অব','অপ','অধ')) and False): S[i][1]='o'
            elif i>0 and i==n-2 and S[n-1][1]=='' : S[i][1]='o'      # নগর-type closed last syllable
            elif i>0 and S[i][5]>1 and False: S[i][1]='o'
    out=[]
    for i,s in enumerate(S):
        if s[0]==[':']:
            if i+1<n: S[i+1][0]=[S[i+1][0][0].rstrip('ʰ')]+S[i+1][0]
            else: out.append('h')
            continue
        out+=s[0]
        if s[1]:
            v=s[1]
            if s[2]: v=''.join(v[:-1])+NAS.get(v[-1],v[-1])
            out.append(v)
    return ''.join(out)
# exceptions, respelled so the rules give the spoken form
EX={}
def ex(s):
    for p in s.split():
        a,b=p.split('=');EX[unicodedata.normalize('NFC',a)]=b
ex("""অজগর=/ɔɟɔɡɔɾ এক=/æk একটা=/ækʈa একতারা=/æktaɾa এখন=/ækʰon একজন=/ækɟon একশো=/ækʃo একের=/ækeɾ একবার=/ækbaɾ একা=/æka দুঃখিত=/dukkʰito হ্যাঁ=/hæ ধন্যবাদ=/dʰonnobad কত=/kɔto যত=/ɟɔto তত=/tɔto এত=/æto শুভ=/ʃubʰo ছোট=/tʃʰoʈo বড়=/bɔro ভালো=/bʰalo মত=/mɔto মতো=/mɔto খেল=/kʰelo ছিল=/tʃʰilo
পড়লাম=/porlam পড়ব=/porbo পড়লে=/porle পড়বে=/porbe পড়লেন=/porlen পড়বেন=/porben পড়ল=/porlo পড়ছে=/portʃʰe দেখব=/dekʰbo দেখল=/dekʰlo কিনব=/kinbo কিনল=/kinlo লিখব=/likʰbo লিখল=/likʰlo খাব=/kʰabo যাব=/ɟabo আসব=/aʃbo দেব=/debo করব=/koɾbo বলব=/bolbo থাকব=/tʰakbo পারব=/paɾbo চাইব=/tʃaibo
করছে=/koɾtʃʰe করছেন=/koɾtʃʰen করছ=/koɾtʃʰo করছি=/koɾtʃʰi হচ্ছে=/hotʃtʃʰe করলে=/koɾle করলেই=/koɾlei করতে=/koɾte করবে=/koɾbe করবেন=/koɾben করলাম=/koɾlam বলছে=/boltʃʰe বলতে=/bolte চলছে=/tʃoltʃʰe লাগল=/laɡlo হয়নি=/hɔjni হবে=/hobe হয়েছে=/hojetʃʰe হয়ে=/hoje হলো=/holo হতে=/hote
দেখা=/dækʰa দেখো=/dækʰo দেখেন=/dækʰen দেখে=/dækʰe দেখায়=/dækʰaj খেলা=/kʰæla কেন=/kæno যেমন=/ɟæmon তেমন=/tæmon কেমন=/kæmon ব্যথা=/bætʰa ব্যবসা=/bæbʃa ব্যবহার=/bæbohaɾ ব্যস্ত=/bæsto
উপকার=/upokaɾ উপকারীর=/upokaɾiɾ অপকার=/ɔpokaɾ সাহসী=/ʃahoʃi নব্বই=/nobboi গতকাল=/ɡɔtokal মঙ্গলবার=/moŋɡolbaɾ বৃহস্পতিবার=/bɾihoʃpotibaɾ শুক্রবার=/ʃukɾobaɾ আসসালামু=/assalamu নমস্কার=/nɔmoʃkaɾ পুরস্কার=/puɾoʃkaɾ বাস=/bas গ্লাস=/ɡlas ক্লাস=/klas সাইকেল=/saikel স্টেশন=/sʈeʃon অফিস=/ofis পেন্সিল=/pensil প্যান্ট=/pænʈ বসন্ত=/bɔʃonto হেমন্ত=/hemonto রান্নাঘর=/ɾannaɡʰɔɾ তারপর=/taɾpɔɾ পুরনো=/puɾono অগ্রহায়ণ=/oɡɾohajon প্রজাপতি=/pɾoɟapoti প্রশ্ন=/pɾosno মিঞা=/mija বাহ=/bah
আকাঙ্ক্ষা=/akaŋkʰa সান্ত্বনা=/ʃantona ব্যাকরণ=/bækoɾon বজ্রপাত=/bɔɟɾopat কাঁচকলায়=/kãtʃkɔlaj ইঁচড়ে=/ĩtʃore চকচক=/tʃɔktʃɔk পাগলে=/paɡole ছাগলে=/tʃʰaɡole শ্রদ্ধাঞ্জলি=/sɾoddʰanɟoli স্বায়ত্তশাসন=/ʃajɔttoʃaʃon জন্মায়নি=/ɟɔnmajni
শিখেছ=/ʃikʰetʃʰo আছ=/atʃʰo যাইতাছ=/ɟaitatʃʰo করতাছ=/kɔɾtatʃʰo যাতিছ=/ɟatitʃʰo করতিছ=/kɔɾtitʃʰo যেছ=/ɟetʃʰo হরতেআছ=/hɔɾteatʃʰo সহজে=/ʃɔhoɟe তাহলে=/tahole প্রথম=/pɾotʰom প্রতি=/pɾoti প্রতিদিন=/pɾotidin প্রিয়=/pɾijo মন=/mon বন=/bon ধরন=/dʰɔɾon অবশ্যই=/ɔboʃʃoi অনেক=/ɔnek জনগণ=/ɟɔnoɡɔn স্বপ্ন=/ʃɔpno বিশ্ব=/biʃʃo বিশ্ববিদ্যালয়=/biʃʃobiddalɔj সরকার=/ʃɔɾkaɾ লক্ষ্য=/lokkʰo সংবাদ=/ʃɔŋbad""")
ex("""প্রশ্নটা=/pɾosnoʈa শব্দটার=/ʃɔbdoʈaɾ আলপনা=/alpona ভেতরে=/bʰetoɾe আনন্দ=/anondo আগ্রহ=/aɡɾoho বিরক্ত=/biɾokto ধনেপাতা=/dʰonepata এরকম=/eɾɔkom তুলনা=/tulona হচ্ছি=/hotʃtʃʰi চশমা=/tʃɔʃma""")
def word(w):
    k=unicodedata.normalize('NFC',w)
    return EX[k][1:] if k in EX and EX[k][0]=='/' else rules(EX.get(k,k))
def stress(p):
    m=re.search(r'[aeiouɔæãẽĩõũ]',p);return p[:m.start()]+'ˈ'+p[m.start():] if m else p
def text(t):
    r=[]
    for m in re.finditer(r'[\u0980-\u09ff\u200c\u200d]+|[।?!,;.]',t):
        x=m[0]
        if x in ',;': r and r.__setitem__(-1,r[-1]+',')
        elif x in '।?!.': r and r.__setitem__(-1,r[-1]+'.')
        else: r.append(stress(word(x)))
    s=' '.join(r);return s if s.endswith('.') else s+'.'
