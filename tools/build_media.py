"""Build the first local media pack with Pillow and Wikimedia API."""
import concurrent.futures, io, json, math, pathlib, re, subprocess, time
from urllib.parse import urlencode
from html import unescape
from PIL import Image, ImageOps
ROOT = pathlib.Path(__file__).resolve().parents[1] / 'archive' / 'golden-hollywood'
PEOPLE = [
 ('Audrey Hepburn','Одри Хепбёрн','Римские каникулы',1953),
 ('Marlon Brando','Марлон Брандо','Крёстный отец',1972),
 ('Marilyn Monroe','Мэрилин Монро','В джазе только девушки',1959),
 ('Cary Grant','Кэри Грант','К северу через северо-запад',1959),
 ('Grace Kelly','Грейс Келли','Окно во двор',1954),
 ('James Stewart','Джеймс Стюарт','Головокружение',1958),
 ('Ingrid Bergman','Ингрид Бергман','Касабланка',1942),
 ('Gregory Peck','Грегори Пек','Убить пересмешника',1962)]
def get(url):
 return subprocess.check_output(['curl.exe','-fsSL','--retry','3','--max-time','45','-A','CastingGamePrototype/1.0',url])
def query(host, **kw):
 data=get('https://'+host+'/w/api.php?'+urlencode(dict(action='query',format='json',**kw)))
 return next(iter(json.loads(data)['query']['pages'].values()))
def make(person):
 en,name,film,year=person
 file=query('en.wikipedia.org',titles=en,prop='pageimages',piprop='name')['pageimage']
 info=query('commons.wikimedia.org',titles='File:'+file,prop='imageinfo',iiprop='url|extmetadata',iiurlwidth=600)['imageinfo'][0]
 meta=info['extmetadata']
 field=lambda key: unescape(re.sub('<[^>]*>','',meta.get(key,{}).get('value',''))).strip()
 license=field('LicenseShortName')
 if not (license=='Public domain' or license.startswith(('CC BY','CC0'))): raise ValueError((file,license))
 slug=en.lower().replace(' ','-')
 im=ImageOps.exif_transpose(Image.open(io.BytesIO(get(info.get('thumburl',info['url']))))).convert('RGB')
 port=ImageOps.fit(im,(480,600),centering=(.5,.25))
 port.save(ROOT/'media'/f'{slug}.jpg',quality=88)
 frames=[]
 for i in range(24):
  shift=round(9*(1-math.cos(i*math.tau/24)))
  crop=port.crop((shift,shift,480-shift,600-shift)).resize((320,400),Image.Resampling.LANCZOS)
  frames.append(crop.convert('L'))
 frames[0].save(ROOT/'media'/f'{slug}.gif',save_all=True,append_images=frames[1:],duration=140,loop=0)
 print(slug,file,license,flush=True)
 return dict(id=slug,name=name,film=film,year=year,photo=f'media/{slug}.jpg',gif=f'media/{slug}.gif',author=field('Artist'),license=license,licenseUrl=field('LicenseUrl'),source=info['descriptionurl'])
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(2) as pool: actors=list(pool.map(make,PEOPLE))
 pack=dict(id='golden-hollywood-v1',title='Легенды Голливуда',description='Золотой век кино',actors=actors)
 (ROOT/'packs.js').write_text('window.PACKS = '+json.dumps([pack],ensure_ascii=False,indent=2)+';\n',encoding='utf-8')

