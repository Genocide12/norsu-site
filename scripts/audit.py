from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
class Page(HTMLParser):
    def __init__(self): super().__init__(); self.links=[]; self.ids=set(); self.lang=''; self.title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='html': self.lang=a.get('lang','')
        if 'id' in a: self.ids.add(a['id'])
        if tag=='a' and 'href' in a: self.links.append(a['href'])
        if tag=='title': self.title=True
root=Path('.')
pages={}
for p in root.glob('*.html'):
    x=Page(); x.feed(p.read_text()); pages[p.name]=x
errors=[]
for name,x in pages.items():
    expected='en' if name=='en.html' or name.endswith('-en.html') else 'ru'
    if x.lang!=expected or not x.title: errors.append((name,'language/title'))
    for link in x.links:
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        path=u.path or name
        if path.endswith('.html') and path not in pages: errors.append((name,link))
        elif u.fragment and path in pages and u.fragment not in pages[path].ids: errors.append((name,link))
print('HTML pages:',len(pages))
for error in errors: print(error)
raise SystemExit(bool(errors))
