"""Make SCEN's generated presentation self-contained, including licensed fonts."""
from browser import ROOT, fetch, fonts_css
import base64
import io
import json
import re
import sys

def compact_screenshots(html):
    """Resize only embedded tour stills. Keep source images, coordinates and video intact."""
    from PIL import Image

    def compact(match):
        deck = json.loads(match[2])
        for key, uri in deck['images'].items():
            if not key.startswith('bilder/verktygspresentation/vandring/') or not uri.startswith('data:image/webp;base64,'):
                continue
            with Image.open(io.BytesIO(base64.b64decode(uri.split(',', 1)[1]))) as image:
                if image.width <= 2240 or image.is_animated:
                    continue
                image.thumbnail((2240, 2240), Image.Resampling.LANCZOS)
                out = io.BytesIO()
                image.save(out, 'WEBP', quality=87, method=5)
                small = 'data:image/webp;base64,' + base64.b64encode(out.getvalue()).decode('ascii')
                if len(small) < len(uri):
                    deck['images'][key] = small
        data = json.dumps(deck, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
        return match[1] + data + match[3]

    html, count = re.subn(r'(<script type="application/json" id="scen-data">)(.*?)(</script>)', compact, html, flags=re.S)
    if count != 1:
        raise ValueError('Hittade inte ett entydigt SCEN-manus i exporten.')
    return html


target=ROOT/'dist'/(sys.argv[1]+'.html')  # kunskapsgymmet-elev eller kunskapsgymmet-larare
html=target.read_text()
if '--kompakt' in sys.argv[2:]:
    html=compact_screenshots(html)
html=re.sub(r'<link[^>]+href="https://fonts\.(?:googleapis|gstatic)\.com[^>]*>', '', html)
html=re.sub(r'<style id="presentation-fonts">.*?</style>', '', html, flags=re.S)
html=re.sub(r'<script type="application/json" id="presentation-font-licenses">.*?</script>', '', html, flags=re.S)
families=['instrument-sans'] if target.stem == 'kunskapsgymmet-elev' else ['familjen-grotesk','hanken-grotesk']
licenses={}
for family in families:
    license_text,_=fetch(f'https://cdn.jsdelivr.net/npm/@fontsource/{family}@5.3.0/LICENSE')
    licenses[family+' 5.3.0']=license_text.decode()
    (ROOT/'docs/verktygspresentation'/('LICENSE-'+family+'.txt')).write_text(license_text.decode())
bundle='<style id="presentation-fonts">'+fonts_css(families)+'</style>'
bundle+='<script type="application/json" id="presentation-font-licenses">'+json.dumps(licenses).replace('<','\\u003c')+'</script>'
html=html.replace('</head>',bundle+'</head>',1)
target.write_text(html)
assert 'href="https://fonts.' not in html
print(f'{target.name}: {target.stat().st_size/1024/1024:.1f} MiB; images, fonts and licenses embedded.')
