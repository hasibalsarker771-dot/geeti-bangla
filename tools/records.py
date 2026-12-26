# Finds more old Bangla recordings on Wikimedia Commons that are free to play, and adds them to the listening room.
import json,re,hashlib,urllib.parse,urllib.request,unicodedata,time,os
API='https://commons.wikimedia.org/w/api.php'
UA='geeti-bangla/1.0 (library build; github.com/geeti-bangla/geeti-bangla.github.io)'
CATS=['Category:Bengali-language songs','Category:Songs of Rabindranath Tagore','Category:Nazrul geeti',
 'Category:Music of Bangladesh','Category:Music of Bengal','Category:Baul songs','Category:Bengali folk music',
 'Category:Gramophone records of India','Category:Audio files of music of India','Category:Bengali-language audio files',
 'Category:Kirtan','Category:Shyama Sangeet','Category:Audio files of songs']
SEARCH=['রবীন্দ্রসংগীত','নজরুলগীতি','বাউল','ভাটিয়ালি','কীর্তন','শ্যামাসঙ্গীত','লালন','পল্লীগীতি','আব্বাসউদ্দীন','যূথিকা রায়']
def api(**p):
    p.update(format='json',formatversion='2')
    for a in range(4):
        try:
            q=urllib.request.Request(API+'?'+urllib.parse.urlencode(p,doseq=True),headers={'User-Agent':UA})
            return json.load(urllib.request.urlopen(q,timeout=45))
        except Exception as e:
            if a==3:print('fail',e,flush=True);return {}
            time.sleep(3+3*a)
def members(cat):
    out=[];c=None
    while True:
        r=api(action='query',list='categorymembers',cmtitle=cat,cmtype='file',cmlimit='500',**({'cmcontinue':c} if c else {}))
        out+=[m['title'] for m in r.get('query',{}).get('categorymembers',[])]
        c=r.get('continue',{}).get('cmcontinue')
        if not c or len(out)>3000:break
    return out
def found(q):
    r=api(action='query',list='search',srsearch=q+' filetype:audio',srnamespace=6,srlimit='200')
    return [s['title'] for s in r.get('query',{}).get('search',[])]
AUD=re.compile(r'\.(ogg|oga|mp3|wav|flac|opus)$',re.I)
titles=[]
for c in CATS:titles+=members(c)
for q in SEARCH:titles+=found(q)
titles=[t for t in dict.fromkeys(titles) if AUD.search(t)]
print('candidates',len(titles),flush=True)
old=open('site/media.js',encoding='utf8').read()
M=json.loads(old[old.index('=')+1:old.rstrip().rstrip(';').rfind(']')+1])
have={m[3] for m in M}
OKL=re.compile(r'(public domain|^pd|cc0|cc[ -]by([ -]sa)?([ -][0-9.]+)?$|cc[ -]by([ -]sa)?[ -][0-9.]+)',re.I)
rows=[];seen=set()
for i in range(0,len(titles),50):
    r=api(action='query',titles=titles[i:i+50],prop='imageinfo',iiprop='extmetadata|url|size|mime',iiextmetadatafilter='LicenseShortName|Artist|DateTimeOriginal|ObjectName')
    for p in r.get('query',{}).get('pages',[]):
        ii=(p.get('imageinfo') or [{}])[0];em=ii.get('extmetadata') or {}
        name=p['title'][5:].replace(' ','_')
        if name in have or name in seen:continue
        lic=(em.get('LicenseShortName',{}).get('value') or '').strip()
        if not OKL.search(lic):continue
        if (ii.get('size') or 0)<120000:continue
        art=re.sub(r'<[^>]+>','',em.get('Artist',{}).get('value') or '').strip()
        art=re.sub(r'\s+',' ',art)[:60]
        ttl=re.sub(r'<[^>]+>','',em.get('ObjectName',{}).get('value') or '').strip() or re.sub(AUD,'',p['title'][5:])
        ttl=unicodedata.normalize('NFC',re.sub(r'\s+',' ',ttl))[:70]
        md=hashlib.md5(name.encode()).hexdigest()
        rows.append(['voice',ttl,art or 'Commons',name,md[0]+'/'+md[:2],'PD' if 'public' in lic.lower() or 'pd' in lic.lower()[:3] else lic[:14],'C'])
        seen.add(name)
print('new rows',len(rows),flush=True)
M+=rows
open('site/media.js','w',encoding='utf8').write('window.MEDIA='+json.dumps(M,ensure_ascii=False,separators=(',',':'))+';\n')
json.dump(rows,open('tools/records-new.json','w'),ensure_ascii=False)
