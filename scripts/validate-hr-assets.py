import hashlib
import json
from collections import Counter
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parents[1]
public = json.loads((root / 'icons/hr/v1.0.0/manifest.json').read_text())
main = json.loads((root / 'assets-manifest.json').read_text())
registered = {a['id']: a for a in main['assets']}
assets = public['assets']
assert len(assets) == len({a['id'] for a in assets}) == 97
assert len([a for a in main['assets'] if a['collection'] == 'hr']) == 97
counts = Counter()
for asset in assets:
    assert {k: v for k, v in asset.items() if k != 'url'} == registered[asset['id']]
    assert asset['url'] == 'https://assets.dreamlabs.co.kr' + asset['path']
    path = root / asset['path'].lstrip('/')
    raw = path.read_bytes()
    assert len(raw) == asset['size_bytes']
    assert hashlib.sha256(raw).hexdigest() == asset['sha256']
    if asset['format'] == 'png':
        with Image.open(path) as im:
            im.load()
            assert im.format == 'PNG' and im.mode == 'RGBA' and im.size == (192, 192)
            assert asset['dimensions'] == {'width': im.width, 'height': im.height}
            assert im.getchannel('A').getextrema()[0] == 0
        counts[(asset['style'], asset['group'])] += 1
    else:
        assert asset['mime_type'] == 'application/pdf' and raw.startswith(b'%PDF-')
assert counts == Counter({(s,g):n for s in 'ABC' for g,n in [('Human',2),('Worker',8),('System',22)]})
text = json.dumps(public)
for forbidden in ['entityId', 'hrReferenceProfileUrl', 'sourceFile', '@dreamlabs', 'source_ref', 'starter_chat_session_id']:
    assert forbidden not in text
print('HR assets OK: 96 PNGs + 1 PDF; hashes, dimensions, transparency, counts and registries agree')
