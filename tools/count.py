"""Keeps a daily history of the anonymous counters on the "history" branch. Run every hour by count.yml."""
import json,os,subprocess,datetime as dt,urllib.request,csv,io
R=os.environ['REPO'];today=dt.datetime.now(dt.timezone(dt.timedelta(hours=6))).date().isoformat();K=['k7','m2','q4','t9','w3','z1']
rel=[r for page in json.loads(subprocess.check_output(['gh','api','--paginate','--slurp',f'repos/{R}/releases?per_page=100'])) for r in page]
c={a['name'][:-4]:a['download_count'] for r in rel if r['tag_name']=='counters' for a in r['assets']}
c['z1']=sum(a['download_count'] for r in rel for a in r['assets'] if a['name']=='geeti.apk')
try: old=urllib.request.urlopen(f'https://raw.githubusercontent.com/{R}/history/d.csv',timeout=30).read().decode()
except urllib.error.HTTPError as e:
    if e.code!=404: raise          # never start again from nothing because of a passing fault
    old=''
rows=[r for r in csv.reader(io.StringIO(old)) if r and r[0][:2]=='20' and r[0]!=today]
sums=[sum(int(r[i]) for r in rows) for i in range(1,7)]
rows.append([today]+[max(0,c.get(k,0)-s) for k,s in zip(K,sums)])
os.makedirs('out',exist_ok=True)
with open('out/d.csv','w',newline='') as f: w=csv.writer(f);w.writerow(['date']+K);w.writerows(rows)
print(len(rows),'days')
