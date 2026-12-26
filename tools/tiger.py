# Fetches real photographs of the Royal Bengal tiger (Wikimedia Commons) and makes cut-outs.
import urllib.request,urllib.parse,json,io,os,time
from PIL import Image
from rembg import remove,new_session
F=['Bengal tiger (Panthera tigris tigris) female 3 crop.jpg','Bengal tiger in Sanjay Dubri Tiger Reserve December 2024 by Tisha Mukherjee 11.jpg','Bengal tiger in Sanjay Dubri Tiger Reserve December 2024 by Tisha Mukherjee 15.jpg','Bengal tiger in Sanjay Dubri Tiger Reserve December 2024 by Tisha Mukherjee 04.jpg','Royal Bengal Tiger in the mangrove habitat of Sundarban National Park, West Bengal, India.jpg','Bengal Tigress in Sundarban.jpg','Royal Bengal Tiger walking down Mangrove Island in Sundarbans 1.jpg','Sundarbans Tigress West Bengal 14.jpg','080 Bengal tiger in Ranthambore National Park Photo by Giles Laurent.jpg','Tiger of Dhikala.jpg','Royal Bengal Tiger of Sundarban.jpg','Panthera tigris tigris Tidoba 20150306.jpg']
U={'User-Agent':'GeetiBangla/1.0 (https://github.com/geeti-bangla/geeti-bangla.github.io)'}
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=U),timeout=60).read()
os.makedirs('t',exist_ok=True);s=new_session('isnet-general-use');sheet=Image.new('RGB',(1600,1500),'#00614a')
for i,f in enumerate(F):
    try:
        j=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',formatversion=2,titles='File:'+f,prop='imageinfo',iiprop='url',iiurlwidth=1920))))
        im=Image.open(io.BytesIO(get(j['query']['pages'][0]['imageinfo'][0]['thumburl']))).convert('RGB');im.save(f't/{i}.jpg',quality=90)
        c=remove(im,session=s,post_process_mask=True);c.save(f't/{i}.png')
        a=im.copy();a.thumbnail((400,245));b=c.crop(c.getbbox());b.thumbnail((390,245));x,y=(i%4)*400,(i//4)*500
        sheet.paste(a,(x,y));sheet.paste(b,(x+5,y+250),b);print(i,f,im.size,c.getbbox(),flush=True)
    except Exception as e:print(i,f,'ERR',e,flush=True)
    time.sleep(1)
sheet.save('t/sheet.jpg',quality=85)
