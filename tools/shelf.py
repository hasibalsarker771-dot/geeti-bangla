# Brings more out-of-copyright Bangla books into the library, straight from Bengali Wikisource.
# Only authors whose work is in the public domain are listed here.
import json,os,re,sys,time,urllib.error,urllib.parse,urllib.request,unicodedata
API='https://bn.wikisource.org/w/api.php'
UA='geeti-bangla/1.0 (library build; contact via github.com/geeti-bangla/geeti-bangla.github.io)'
AUTHORS=json.load(open('tools/shelf-authors.json'))
import importlib.util
_s=importlib.util.spec_from_file_location('shelf_order','tools/shelf-order.py');SO=importlib.util.module_from_spec(_s);_s.loader.exec_module(SO)
PAUSE=2;last=[0]
def api(**p):
    p.update(format='json',formatversion='2')
    for a in range(7):
        # Wikisource asks scripts to go slowly, one request at a time, and to wait as long as it says when it says stop
        time.sleep(max(0,last[0]+PAUSE-time.time()));last[0]=time.time()
        try:
            q=urllib.request.Request(API+'?'+urllib.parse.urlencode(p),headers={'User-Agent':UA})
            return json.load(urllib.request.urlopen(q,timeout=45))
        except urllib.error.HTTPError as e:
            if e.code!=429 and e.code<500 or a==6:print('api fail',p.get('page') or p.get('titles'),e,flush=True);return {}
            w=e.headers.get('Retry-After') or '';time.sleep(min(600,max(int(w) if w.isdigit() else 0,30*(a+1))))
        except Exception as e:
            if a==6:print('api fail',p.get('page') or p.get('titles'),e,flush=True);return {}
            time.sleep(3+3*a)
def links(author):
    out=[];c=None
    while True:
        r=api(action='query',prop='links',titles='লেখক:'+author,pllimit='max',plnamespace=0,**({'plcontinue':c} if c else {}))
        pg=(r.get('query',{}).get('pages') or [{}])[0]
        out+=[l['title'] for l in pg.get('links',[])]
        c=r.get('continue',{}).get('plcontinue')
        if not c:break
    return out
def subpages(t):
    r=api(action='query',list='allpages',apprefix=t+'/',apnamespace=0,aplimit='max')
    return [p['title'] for p in r.get('query',{}).get('allpages',[])]
TAG=re.compile(r'<[^>]+>')
def text(t):
    r=api(action='parse',page=t,prop='text',redirects=1,disabletoc=1,disableeditsection=1)
    html=(r.get('parse') or {}).get('text') or ''
    if not html:return []
    html=re.sub(r'(?s)<(style|script|table)\b.*?</\1>',' ',html)
    html=re.sub(r'(?s)<span class="pagenum".*?</span>',' ',html)
    html=re.sub(r'(?s)<div class="(ws-noexport|licenseContainer|printfooter)".*?</div>',' ',html)
    html=re.sub(r'(?s)<sup class="reference".*?</sup>',' ',html)
    html=html.replace('</p>','\n').replace('<br />','\n').replace('<br/>','\n').replace('</div>','\n')
    s=TAG.sub('',html)
    s=re.sub(r'&nbsp;',' ',s);s=re.sub(r'&amp;','&',s);s=re.sub(r'&lt;','<',s);s=re.sub(r'&gt;','>',s);s=re.sub(r'&#(\d+);',lambda m:chr(int(m.group(1))),s)
    ls=[unicodedata.normalize('NFC',x.strip()) for x in s.split('\n')]
    return [x for x in ls if len(x)>1 and not re.match(r'^(সম্পাদনা|উৎস|ভাষা|পরিভ্রমণ)$',x)]
def leaf(t):return t.split('/')[-1]
def build():
    BL=json.load(open('tools/shelf-booklist.json')) if os.path.exists('tools/shelf-booklist.json') else []
    have={b[1] for b in BL}
    exist=open('site/books.js',encoding='utf8').read()
    old=json.loads(exist[exist.index('=')+1:exist.rstrip().rstrip(';').rfind(']')+1])
    have|={b[1] for b in old}
    nid=max([int(b[0][1:]) for b in old if re.fullmatch(r'b\d+',b[0])]+[0])
    new=[];texts={}
    for author,kind in AUTHORS:
        works=[w for w in links(author) if ':' not in w and '/' not in w]
        print('==',author,len(works),'works',flush=True)
        for w in works:
            if w in have:continue
            subs=subpages(w)
            parts=[]
            if subs:
                for s in subs[:200]:
                    ls=text(s)
                    if len(''.join(ls))>120:parts.append([leaf(s),ls])
            else:
                ls=text(w)
                if len(''.join(ls))>2000:parts.append([w,ls])
            chars=sum(len(''.join(p[1])) for p in parts)
            if not parts or chars<4000:continue
            nid+=1;bid=f'b{nid:02d}'
            os.makedirs('site/shelf',exist_ok=True)
            open(f'site/shelf/{bid}.js','w',encoding='utf8').write(f'(window.BOOKS=window.BOOKS||{{}}).{bid}='+json.dumps(parts,ensure_ascii=False,separators=(',',':'))+';\n')
            new.append([bid,w,author,kind,len(parts),chars])
            texts[bid]='|'.join(f'{i}~{p[0]}' for i,p in enumerate(parts))
            print('  +',bid,w,len(parts),'parts',chars,'chars',flush=True)
            have.add(w)
    json.dump(new,open('tools/shelf-new.json','w'),ensure_ascii=False)
    json.dump(texts,open('tools/shelf-texts.json','w'),ensure_ascii=False)
    if new:
        b=open('site/books.js',encoding='utf8').read()
        BL=json.loads(b[b.index('=')+1:b.rstrip().rstrip(';').rfind(']')+1])
        ids={x[0] for x in BL};BL+=[x for x in new if x[0] not in ids]
        open('site/books.js','w',encoding='utf8').write('window.BOOKLIST='+json.dumps(BL,ensure_ascii=False,separators=(',',':'))+';\n')
        t=open('site/texts.js',encoding='utf8').read()
        TX=json.loads(t[t.index('=')+1:t.rstrip().rstrip(';').rfind('}')+1])
        TX.update({k:v for k,v in texts.items() if k not in TX})
        open('site/texts.js','w',encoding='utf8').write('// Every poem, story and rhyme in the books here, by name.\nwindow.TEXTS='+json.dumps(TX,ensure_ascii=False,separators=(',',':'))+';\n')
        print('shelf now',len(BL),'books')
    print('new books',len(new))

if __name__=='__main__':
    build()
    SO.run()
