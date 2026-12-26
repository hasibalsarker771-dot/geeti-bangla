# Puts the chapters of the Wikisource books back into reading order.
# Wikisource lists sub-pages alphabetically, so "অষ্টম পরিচ্ছেদ" arrived before "প্রথম পরিচ্ছেদ".
# Every chapter carries a header with its printed page range and its neighbours; this reads that
# header, sorts by page, takes the header out of the text, and writes site/book-meta.js:
# the edition each text was taken from, and how many printed pages are not there yet.
# Safe to run again: a book whose headers are already gone is left alone.
import glob,html,json,re
D=str.maketrans('০১২৩৪৫৬৭৮৯','0123456789')
HEAD=re.compile(r'^(?:(.*?)\s*)?\(পৃ\.\s*(.+?)\)\s*$')
CLEAN=lambda s:html.unescape(s).replace('\u200b','').replace('\ufeff','').strip()
META='site/book-meta.js'
def nums(s):return [int(x) for x in re.findall(r'\d+',s.translate(D))]
def header(lines):
    """(edition, first page, last page, prev, own name, next, lines used) or None"""
    for i,l in enumerate(lines[:5]):
        m=HEAD.match(CLEAN(l))
        if not m:continue
        n=nums(m[2])
        if not n:return None
        prev=nxt=own=None;j=i+1
        if j<len(lines) and CLEAN(lines[j]).startswith('◄'):prev=CLEAN(lines[j])[1:].strip();j+=1
        run=lambda x:CLEAN(x).endswith(m[2].strip()) and i>=1 and CLEAN(x).startswith(CLEAN(lines[i-1])[:6])
        if j<len(lines) and not CLEAN(lines[j]).endswith('►') and not run(lines[j]):own=CLEAN(lines[j]);j+=1
        if j<len(lines) and CLEAN(lines[j]).endswith('►'):nxt=CLEAN(lines[j])[:-1].strip();j+=1
        # the last header line runs title, author, chapter and pages together
        if j<len(lines) and run(lines[j]):j+=1
        return m[1] or '',(n[0] if len(n)>1 else n[-1]),n[-1],prev,own,nxt,j
    return None
def order(parts):
    """parts in reading order without their headers, and what is known about the edition"""
    H=[header(p[1]) for p in parts]
    if not any(H):return None
    at=[(h[1],h[2]) if h else None for h in H]
    # a part with no page numbers stays behind the part it followed
    keys=[];last=(0,0)
    for i,a in enumerate(at):
        if a:last=a
        keys.append((*(a or last),i))
    ix=sorted(range(len(parts)),key=lambda i:keys[i])
    names=[p[0] for p in parts];dup=len(set(names))<len(names)
    out=[];section='';missing=0;end=None;seen=set()
    for i in ix:
        h=H[i];name,lines=parts[i]
        if not h:out.append([name,[CLEAN(x) for x in lines if CLEAN(x)]]);continue
        ed,a,b,prev,own,nxt,used=h
        if end is not None and a-end>1:missing+=a-end-1
        end=max(end or 0,b)
        label=own or name
        if '—' not in label:
            label=re.sub(r'\s*\(\d+\)$','',name) if len(name)>len(label) else label
            if dup and prev and prev not in names and '—' not in prev:section=prev
            if dup and section and names.count(name)>1:label=f'{section} — {label}'
        if label in seen:label=f'{label} ({b})'.translate(str.maketrans('0123456789','০১২৩৪৫৬৭৮৯'))
        seen.add(label)
        out.append([label,[x for x in map(CLEAN,lines[used:]) if x]])
    firsts=[h for h in H if h];tail=max(firsts,key=lambda h:h[2])
    ed=max({h[0] for h in firsts},key=[h[0] for h in firsts].count)
    return out,{'ed':ed,'pages':[min(h[1] for h in firsts),tail[2]],'missing':missing,'more':bool(tail[5])}
def dump(bid,parts):
    open(f'site/shelf/{bid}.js','w',encoding='utf8').write(f'(window.BOOKS=window.BOOKS||{{}}).{bid}='+json.dumps(parts,ensure_ascii=False,separators=(',',':'))+';\n')
def run():
    try:meta=json.loads(open(META,encoding='utf8').read().split('window.BOOKMETA=')[1].rstrip().rstrip(';'))
    except (OSError,IndexError):meta={}
    t=open('site/texts.js',encoding='utf8').read();TX=json.loads(t[t.index('=')+1:t.rstrip().rstrip(';').rfind('}')+1])
    for f in sorted(glob.glob('site/shelf/b*.js')):
        bid=re.search(r'(b\d+)\.js',f)[1];s=open(f,encoding='utf8').read()
        parts=json.loads(s[s.index('}).'+bid+'=')+len('}).'+bid+'='):].rstrip().rstrip(';'))
        r=order(parts)
        if not r:continue
        parts,meta[bid]=r;dump(bid,parts)
        if bid in TX:TX[bid]='|'.join(f'{i}~{p[0]}' for i,p in enumerate(parts))
        print(bid,len(parts),'parts',meta[bid],parts[0][0],'→',parts[-1][0])
    open('site/texts.js','w',encoding='utf8').write('// Every poem, story and rhyme in the books here, by name.\nwindow.TEXTS='+json.dumps(TX,ensure_ascii=False,separators=(',',':'))+';\n')
    open(META,'w',encoding='utf8').write('// Written by tools/shelf-order.py: the printed edition behind each Wikisource text, and what is missing from it.\nwindow.BOOKMETA='+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n')
if __name__=='__main__':run()
