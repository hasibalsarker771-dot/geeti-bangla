# Two repairs to the library, from Bengali Wikisource:
#  1. books whose chapters were only partly fetched are fetched again, whole
#  2. the history books named below are added, if Wikisource has them
# A book is only replaced when every one of its pages arrived and the new text is not shorter.
import importlib.util,json,os,re,sys,time,unicodedata
def load(n,f):
    s=importlib.util.spec_from_file_location(n,f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
S=load('shelf','tools/shelf.py');SO=S.SO
N=lambda t:unicodedata.normalize('NFC',t)
KEY=lambda t:re.sub(r'[\s\u200c\u200d\-–—()]','',N(t))
# title as Wikisource begins it, author, shelf. Every author here died before 1966, so the sixty years are over.
WANT=[('সিরাজদ্দৌলা (অক্ষয়কুমার','অক্ষয়কুমার মৈত্রেয়'),('মীর কাসিম (অক্ষয়কুমার','অক্ষয়কুমার মৈত্রেয়'),('মীর কাসিম','অক্ষয়কুমার মৈত্রেয়'),
 ('বাঙ্গালার ইতিহাস (রাখালদাস','রাখালদাস বন্দ্যোপাধ্যায়'),('প্রাচীন মুদ্রা','রাখালদাস বন্দ্যোপাধ্যায়'),('শশাঙ্ক','রাখালদাস বন্দ্যোপাধ্যায়'),('ধর্ম্মপাল','রাখালদাস বন্দ্যোপাধ্যায়'),
 ('বাঙ্গালার ইতিহাস (ঈশ্বরচন্দ্র','ঈশ্বরচন্দ্র বিদ্যাসাগর'),('যশোহর-খুল্‌নার ইতিহাস','সতীশচন্দ্র মিত্র'),('রামতনু লাহিড়ী ও তৎকালীন','শিবনাথ শাস্ত্রী'),
 ('মুর্শিদাবাদ-কাহিনী','নিখিলনাথ রায়'),('মুর্শিদাবাদ কাহিনী','নিখিলনাথ রায়'),('মুর্শিদাবাদের ইতিহাস','নিখিলনাথ রায়'),('বাংলার ব্রত','অবনীন্দ্রনাথ ঠাকুর'),
 ('বৃহৎ বঙ্গ','দীনেশচন্দ্র সেন'),('বঙ্গভাষা ও সাহিত্য','দীনেশচন্দ্র সেন'),('হাজার বছরের পুরাণ বাঙ্গালা','হরপ্রসাদ শাস্ত্রী'),('বেণের মেয়ে','হরপ্রসাদ শাস্ত্রী'),
 ('দেশের কথা','সখারাম গণেশ দেউস্কর'),('সিপাহী যুদ্ধের ইতিহাস','রজনীকান্ত গুপ্ত'),('জীবনের ঝরাপাতা','সরলা দেবী চৌধুরাণী'),('আমার জীবন (রাসসুন্দরী','রাসসুন্দরী দেবী'),('আমার জীবন','রাসসুন্দরী দেবী'),
 ('সেকাল আর একাল','রাজনারায়ণ বসু'),('কলিকাতা সেকালের ও একালের','হরিসাধন মুখোপাধ্যায়'),('পলাশির যুদ্ধ','নবীনচন্দ্র সেন'),('পলাশীর যুদ্ধ','নবীনচন্দ্র সেন'),
 ('বিষাদ-সিন্ধু','মীর মশাররফ হোসেন'),('জমীদার দর্পণ','মীর মশাররফ হোসেন'),('রাজা প্রতাপাদিত্য চরিত্র','রামরাম বসু'),('হুতোম প্যাঁচার নক্‌শা','কালীপ্রসন্ন সিংহ'),('হুতোম প্যাঁচার নক্সা','কালীপ্রসন্ন সিংহ'),
 ('মতিচূর','রোকেয়া সাখাওয়াত হোসেন'),('পদ্মরাগ','রোকেয়া সাখাওয়াত হোসেন'),('সংবাদপত্রে সেকালের কথা','ব্রজেন্দ্রনাথ বন্দ্যোপাধ্যায়'),('বাংলা সাময়িক-পত্র','ব্রজেন্দ্রনাথ বন্দ্যোপাধ্যায়'),
 ('তিতাস একটি নদীর নাম','অদ্বৈত মল্লবর্মণ'),('অসাধু সিদ্ধার্থ','জগদীশ গুপ্ত'),('লঘু-গুরু','জগদীশ গুপ্ত'),('জাগরী','সতীনাথ ভাদুড়ী'),('ঢোঁড়াই চরিত মানস','সতীনাথ ভাদুড়ী'),('ইঁদুর','সোমেন চন্দ')]
KIND={'তিতাস একটি নদীর নাম':'Novel','অসাধু সিদ্ধার্থ':'Novel','লঘু-গুরু':'Novel','জাগরী':'Novel','ঢোঁড়াই চরিত মানস':'Novel','ইঁদুর':'Stories','শশাঙ্ক':'Novel','ধর্ম্মপাল':'Novel','বেণের মেয়ে':'Novel','বিষাদ-সিন্ধু':'Novel','জমীদার দর্পণ':'Play','পলাশির যুদ্ধ':'Poetry','পলাশীর যুদ্ধ':'Poetry','মতিচূর':'Essays','পদ্মরাগ':'Novel','হুতোম প্যাঁচার নক্‌শা':'Stories','হুতোম প্যাঁচার নক্সা':'Stories','জীবনের ঝরাপাতা':'Memoir and travel','আমার জীবন (রাসসুন্দরী':'Memoir and travel','আমার জীবন':'Memoir and travel'}
SKIP=re.compile(r'(নাম সূচী|নির্ঘণ্ট|বর্ণানুক্রমিক|শুদ্ধিপত্র)')
def roots(prefix):
    r=S.api(action='query',list='allpages',apprefix=prefix,apnamespace=0,aplimit='max',apfilterredir='nonredirects')
    return sorted({p['title'].split('/')[0] for p in r.get('query',{}).get('allpages',[])})
def fetch(title):
    """every chapter, or None if any page failed to come"""
    subs=[s for s in S.subpages(title) if not SKIP.search(s)][:400]
    parts=[]
    for s in subs or [title]:
        ls=S.text(s)
        if not ls:
            time.sleep(4);ls=S.text(s)
        if not ls:print('   no text:',s,flush=True);return None
        if len(''.join(ls))>60:parts.append([S.leaf(s),ls])
    return parts
size=lambda parts:sum(len(''.join(p[1])) for p in parts)
def booklist():
    b=open('site/books.js',encoding='utf8').read();return json.loads(b[b.index('=')+1:b.rstrip().rstrip(';').rfind(']')+1])
def main():
    BL=booklist();meta=json.loads(open(SO.META,encoding='utf8').read().split('window.BOOKMETA=')[1].rstrip().rstrip(';'))
    t=open('site/texts.js',encoding='utf8').read();TX=json.loads(t[t.index('=')+1:t.rstrip().rstrip(';').rfind('}')+1])
    def put(bid,parts):
        r=SO.order(parts)
        if r:parts,meta[bid]=r
        else:parts=[[n,[SO.CLEAN(x) for x in l if SO.CLEAN(x)]] for n,l in parts]
        SO.dump(bid,parts);TX[bid]='|'.join(f'{i}~{p[0]}' for i,p in enumerate(parts));return parts
    def save():
        open('site/books.js','w',encoding='utf8').write('window.BOOKLIST='+json.dumps(BL,ensure_ascii=False,separators=(',',':'))+';\n')
        open('site/texts.js','w',encoding='utf8').write('// Every poem, story and rhyme in the books here, by name.\nwindow.TEXTS='+json.dumps(TX,ensure_ascii=False,separators=(',',':'))+';\n')
        open(SO.META,'w',encoding='utf8').write('// Written by tools/shelf-order.py: the printed edition behind each Wikisource text, and what is missing from it.\nwindow.BOOKMETA='+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n')
    for b in BL:
        m=meta.get(b[0])
        if not m or not(m['missing'] or m['more'] or m['pages'][0]>9):continue
        s=open(f'site/shelf/{b[0]}.js',encoding='utf8').read();k='}).'+b[0]+'='
        old=json.loads(s[s.index(k)+len(k):].rstrip().rstrip(';'))
        new=fetch(b[1])
        if not new or size(new)<size(old)*.98 or len(new)<len(old):print('kept',b[0],b[1],len(old),'→',new and len(new),flush=True);continue
        parts=put(b[0],new);b[4]=len(parts);b[5]=size(parts);print('filled',b[0],b[1],len(old),'→',len(parts),meta.get(b[0]),flush=True);save()
    have={KEY(b[1]) for b in BL};done=set();nid=max(int(b[0][1:]) for b in BL if b[0][0]=='b')
    for prefix,author in WANT:
        author=N(author)
        rs=[r for r in roots(prefix) if KEY(r) not in have and r not in done]
        # an exact title, or the title with a bracketed author, year or volume after it; nothing longer
        rs=[r for r in rs if re.fullmatch(re.escape(N(prefix))+r'[^(]*(\(.*\))?.*',N(r)) and (N(r)==N(prefix) or '(' in prefix or re.match(r'\s*[(,]|\s+(প্রথম|দ্বিতীয়|তৃতীয়|ও)',N(r)[len(N(prefix)):]))]
        print('want',prefix,'→',rs,flush=True)
        for r in rs[:4]:
            br=re.search(r'\(([^)]*)\)',r)
            if br and re.search(r'[^\d০-৯,\s]',br[1]) and author.split()[-1] not in N(br[1]) and not re.search('খণ্ড|ভাগ|সংস্করণ',br[1]):print('   other author:',r);continue
            parts=fetch(r)
            if parts and size(parts)<4000 and not S.subpages(r):
                # a signpost page that only lists the editions: take the first edition by this author
                l=[x['title'] for g in S.api(action='query',prop='links',titles=r,pllimit='max',plnamespace=0).get('query',{}).get('pages',[]) for x in g.get('links',[])]
                l=[x for x in l if N(x).startswith(N(prefix)) and x!=r and KEY(x) not in have and '/' not in x];print('   signpost:',r,'→',l,flush=True)
                l=[x for x in l if author.split()[-1] in N(x)] or l
                if l:r=l[0];parts=fetch(r)
            if not parts or size(parts)<4000:print('   too little:',r,parts and size(parts),flush=True);continue
            # the header names the author; do not shelve a namesake's book under the wrong person
            top=N(' '.join(x for p in parts[:3] for x in p[1][:8]))
            if author.split()[-1] not in top:print('   author not named in',r,'::',top[:160],flush=True);continue
            nid+=1;bid=f'b{nid}';parts=put(bid,parts);BL.append([bid,r,author,KIND.get(prefix,'History and lives'),len(parts),size(parts)]);done.add(r);have.add(KEY(r))
            print('  +',bid,r,len(parts),'parts',size(parts),meta.get(bid),flush=True);save()
    save()
if __name__=='__main__':main()
