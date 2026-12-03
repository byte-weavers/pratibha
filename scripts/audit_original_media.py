from urllib.request import Request,urlopen
from urllib.parse import urlsplit
from bs4 import BeautifulSoup
import json
for page in ['https://pratibhafoundation.org/','https://pratibhafoundation.org/contact/','https://pratibhafoundation.org/team/']:
    try:
        req=Request(page,headers={'User-Agent':'Mozilla/5.0'})
        with urlopen(req,timeout=25) as res: soup=BeautifulSoup(res.read(),'html.parser')
        links=set()
        for a in soup.select('a[href]'):
            href=a['href'].strip()
            host=(urlsplit(href).hostname or '').lower()
            if any(host==d or host.endswith('.'+d) for d in ['facebook.com','fb.com','instagram.com','linkedin.com','twitter.com','x.com','youtube.com','youtu.be','threads.net','whatsapp.com','wa.me','pinterest.com']):
                links.add(href)
        print('SOCIAL_LINKS '+json.dumps({'page':page,'links':sorted(links)}))
    except Exception as ex: print('SOURCE_UNAVAILABLE '+str(ex))
