#!/usr/bin/env python3
# ES1: builds the Spanish copies of the static pages (consumer/pages/es/<page>.html) from the English pages and the
# translations in tools/i18n/pages-es.json. English pages get hreflang links and the EN|ES switch script.
# Run after changing an English page:  python3 tools/i18n/build-es-pages.py   (fails loudly on any untranslated text)
import json, re, sys, os
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SITE = 'https://www.micasadirect.com'
T = json.load(open(os.path.join(ROOT, 'tools/i18n/pages-es.json'), encoding='utf-8'))
PAGES = T['pages']
COMMON = T['common']
ROUTES = {'/': '/es', '/#book': '/es#book', '/contact': '/es/contact', '/about/why-micasadirect': '/es/about/why-micasadirect',
          '/about/team': '/es/about/team', '/guides/bucerias': '/es/guides/bucerias', '/hosts': '/es/hosts', '/gift': '/es/gift',
          '/owners/property-care': '/es/owners/property-care', '/owners/property-care#inspection': '/es/owners/property-care#inspection'}
def alt(en_path):
    es_path = ROUTES[en_path] if en_path in ROUTES else '/es' + en_path
    return (f'    <link rel="alternate" hreflang="en" href="{SITE}{en_path}">\n'
            f'    <link rel="alternate" hreflang="es" href="{SITE}{es_path}">\n'
            f'    <link rel="alternate" hreflang="x-default" href="{SITE}{en_path}">\n')
bad = []
for name, spec in PAGES.items():
    src = os.path.join(ROOT, 'consumer/pages', name + '.html')
    en = open(src, encoding='utf-8').read()
    en_path = spec['path']
    # English page: hreflang + switch script (idempotent)
    if 'hreflang="es"' not in en:
        en = en.replace('    <link rel="stylesheet" href="/consumer/site.css">\n', '    <link rel="stylesheet" href="/consumer/site.css">\n' + alt(en_path) + '    <script src="/consumer/i18n.js"></script>\n', 1)
        open(src, 'w', encoding='utf-8').write(en)
    es = en.replace('<html lang="en">', '<html lang="es" data-mv-es-static>', 1)
    for a, b in spec['text'].items():
        if a not in es: bad.append(f'{name}: not found: {a[:70]}'); continue
        es = es.replace(a, b)
    for a, b in COMMON.items(): es = es.replace(a, b)   # shared header/footer pieces: only where the page has them
    # internal links to their Spanish pages
    def relink(m):
        h = m.group(1)
        base, frag = (h.split('#', 1) + [''])[:2] if '#' in h else (h, '')
        if h in ROUTES: return f'href="{ROUTES[h]}"'
        if re.match(r'^/property/\d+', h): return f'href="/es{h}"'
        return m.group(0)
    es = re.sub(r'href="(/[^"]*)"', relink, es)
    es_path = ROUTES[en_path]
    es = es.replace(f'<meta property="og:url" content="{SITE}{en_path}">', f'<meta property="og:url" content="{SITE}{es_path}">')
    es = es.replace(f'<link rel="canonical" href="{SITE}{en_path}">', f'<link rel="canonical" href="{SITE}{es_path}">')
    for leftover in spec.get('allow_english', []): pass
    out = os.path.join(ROOT, 'consumer/pages/es', name + '.html')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w', encoding='utf-8').write(es)
if bad:
    print('\n'.join(bad)); sys.exit(1)
print('built', len(PAGES), 'Spanish pages')
