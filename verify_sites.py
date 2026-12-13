"""Verify public links and application responses without user data or credentials."""
import concurrent.futures
import json
import re
import subprocess
from pathlib import Path

def get(url):
    return subprocess.check_output(['curl','-fsSL','--max-time','45','--retry','1',
        '--proto','=https','--proto-redir','=https',url],text=True)

def check(url):
    name=url.split('khushx11-')[1].split('.')[0]
    html=get(url)
    assert '<title>' in html.lower() and len(html)>250, name
    def data(path):
        return json.loads(get(url+path))
    if name=='sonic-aid':
        sample=data('api/example')
        assert sample['label']=='dog' and 0<sample['score']<=1
    elif name=='query-lens':
        assert data('api/v1/health')['status']=='ready'
        assert len(data('api/v1/databases'))==8
    elif name=='handwriting-classification':
        assert any(data('model.json')['weights'])
    elif name=='data-insight-kit':
        assert data('api/sample.json')
    elif name=='retail-discount-response':
        model=data('api/refit.json')
        assert len(model['slopes'])==4 and model['trees']
    elif name=='crisis-lens':
        assert data('api/study.json')['rows']
        assert len(data('model/validation.json')['sha256'])==64
    elif name=='traffic-queue':
        assert 'Run detector' in html and data('detector/model.json')['weightsManifest']
    elif name=='invoice-extraction':
        assert 'Try a fictional invoice' in html and data('engine.json')['modules']
    elif name=='geospatial-traverse':
        assert 'chainage_m' in get(url+'results/chandrayaan/corridors-15/checkpoints.csv')
    elif name=='social-media-inbox-sorter':
        assert 'tweeteval' in get(url+'api/session').lower()
    elif name=='sheet-proof':
        assert 'SheetProof' in html
    elif name=='silver-spares':
        assert 'AutoPartsStore' in html and 'tel:+917058682012' in html
        assert 'Closed on Fridays' in html and 'google.com/maps' in html
        assert not re.search(r'catalog|quote|core team|<form', html, re.I)
        assert url+'sitemap.xml' in get(url+'robots.txt')
        assert '<loc>'+url+'</loc>' in get(url+'sitemap.xml')
    elif name=='penguins-streaming':
        assert 'NumCompute' in html
    else:
        raise ValueError(name)
    print('OK',name,flush=True)

if __name__=='__main__':
    pattern=r'https://khushx11-[a-z0-9-]+\.vercel\.app/'
    urls=set(re.findall(pattern,Path('portfolio/index.html').read_text()))
    assert len(urls)==13
    assert urls==set(re.findall(pattern,get('https://khushx11-portfolio.vercel.app/')))
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        jobs={pool.submit(check,url):url for url in urls}
        failures=[(url,str(job.exception())) for job,url in jobs.items() if job.exception()]
    if failures:
        raise SystemExit(str(failures))
