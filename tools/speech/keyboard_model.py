import json,re,glob,unicodedata,math,collections
import wordfreq
N=lambda s:unicodedata.normalize('NFC',s)
W=re.compile(r'[\u0981-\u0983\u0985-\u09b9\u09bc-\u09ce\u09d7\u09dc-\u09e3]+')
ok=re.compile(r'^[\u0985-\u09b9\u09dc-\u09e1]')
mod=wordfreq.get_frequency_dict('bn',wordlist='best');mod={N(k):v for k,v in mod.items() if W.fullmatch(N(k)) and ok.match(k)}
print('modern list',len(mod))
C=collections.Counter();B=collections.Counter();mine=collections.Counter()
for f in sorted(glob.glob('/home/claude/site/shelf/k*.js')):
    s=N(open(f,encoding='utf8').read())
    for sent in re.split(r'[।?!\n"“”;:,]|\\n',s):
        w=[x for x in W.findall(sent) if ok.match(x)]
        C.update(w);B.update(zip(w,w[1:]))
for t in json.load(open('/home/claude/vox/alltexts.json')):
    w=W.findall(N(t));mine.update(w)
    for p in zip(w,w[1:]): B[p]+=(6 if p[0] in mod and p[1] in mod and mod[p[1]]>2e-6 else 0)
tot=sum(C.values());print('book words',tot,len(C))
sc={}
for w in set(mod)|{x for x,c in C.items() if c>=8}|set(mine):
    if len(w)<1 or len(w)>22 or re.search(r'(.)\1\1',w) or w.endswith('্') and w not in mod: continue
    f=mod.get(w,0)+0.12*C[w]/tot+(3e-5 if w in mine else 0)
    sc[w]=f
top=sorted(sc,key=lambda w:-sc[w])[:45000]
ix={w:i for i,w in enumerate(top)}
nx=collections.defaultdict(list)
for (a,b),c in B.items():
    if a in ix and b in ix and c>=4: nx[a].append((c*math.sqrt(sc[b]/ (C[b]/tot+1e-7)) if b in mod else c*.3,b))
big={}
for a,l in nx.items():
    if ix[a]<12000: big[ix[a]]=[ix[b] for _,b in sorted(l,reverse=True)[:6]]
# word|score where score is a digit 0-9 bucket: order already gives rank
json.dump
s='window.KBM={w:"'+' '.join(top)+'",n:"'+';'.join(f'{a.__format__("")}:'+','.join(map(str,b)) for a,b in sorted(big.items()))+'"};'
open('/home/claude/site/kb-model.js','w').write(s);print(len(top),len(big),len(s.encode())/1e6,'MB')
print(top[:60]);print([ (a,[top[i] for i in big.get(ix[a],[])]) for a in ['আমি','আমার','তুমি','কেমন','ভাত','শুভ'] if a in ix])
