# Writes the list of what people have given to গীতি, so the site can show it without asking GitHub every visit.
import json,os,urllib.request,urllib.parse
REPO=os.environ.get('GITHUB_REPOSITORY') or 'geeti-bangla/geeti-bangla.github.io'
TOK=os.environ.get('GH_TOKEN') or os.environ.get('GITHUB_TOKEN') or ''
def api(path,**q):
    u=f'https://api.github.com/repos/{REPO}/{path}'+('?'+urllib.parse.urlencode(q) if q else '')
    r=urllib.request.Request(u,headers={'Accept':'application/vnd.github+json','User-Agent':'geeti-bangla',
        **({'Authorization':'Bearer '+TOK} if TOK else {})})
    return json.load(urllib.request.urlopen(r,timeout=45))
rows=[];page=1
while page<=10:
    try:b=api('issues',labels='contribution',state='all',per_page='100',page=str(page),sort='created',direction='desc')
    except Exception as e:print('fail',e);break
    if not b:break
    for i in b:
        if 'pull_request' in i:continue
        kinds=[l['name'] for l in i.get('labels',[]) if l['name']!='contribution']
        rows.append({'n':i['number'],'t':i['title'],'b':(i.get('body') or '')[:900],'k':kinds[0] if kinds else '','u':(i.get('user') or {}).get('login',''),
            'a':(i.get('user') or {}).get('avatar_url',''),'s':i['state'],'r':i.get('state_reason') or '',
            'd':i['created_at'][:10],'c':i.get('comments',0)})
    page+=1
tally={}
for r in rows:
    if r['u']:tally[r['u']]=tally.get(r['u'],0)+1
who=[{'u':u,'n':n,'a':next((r['a'] for r in rows if r['u']==u),'')} for u,n in sorted(tally.items(),key=lambda x:-x[1])]
# the shape the site's register reads
import datetime
people=[[w['u'],'@'+w['u'],w['n']] for w in who]
full=[{'number':r['n'],'title':r['t'],'body':r.get('b',''),'html_url':f"https://github.com/{REPO}/issues/{r['n']}",
       'state':r['s'],'created_at':r['d']+'T00:00:00Z','user':{'login':r['u']},
       'labels':[{'name':'contribution'}]+([{'name':r['k']}] if r['k'] else [])} for r in rows[:40]]
out={'people':people,'total':len(rows),'accepted':sum(1 for r in rows if r['s']!='open'),
     'updated':datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d'),'rows':full}
os.makedirs('site',exist_ok=True)
open('site/credit-data.js','w',encoding='utf8').write(
  '// Written by the hourly run from the open gift register. Do not edit by hand.\nwindow.CREDIT='
  +json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print('contributions',len(rows),'people',len(who))
