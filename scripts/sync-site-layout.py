"""Generate static navigation so menus work without JavaScript. Use --check in validation."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    ('index.html', 'home', '전체 에셋'),
    ('brand/index.html', 'brand', '브랜드'),
    ('brand/worker-host/index.html', 'worker-host', 'Worker'),
    ('icons/hr/index.html', 'hr', 'HR 에셋'),
    ('product-logos/index.html', 'products', '제품 로고'),
    ('footer/index.html', 'footer', '푸터'),
]

def layout(page, active):
    prefix = '../' * (len(Path(page).parts) - 1) or './'
    links = '\n'.join(
        f'        <a href="{prefix}{path}"' + (' aria-current="page"' if key == active else '') + f'>{label}</a>'
        for path, key, label in PAGES
    )
    header = f'''<!-- site-header:start -->
  <a class="skip-link" href="#main-content">본문으로 건너뛰기</a>
  <header class="site-header">
    <div class="wrap header-bar">
      <a class="brand-lockup" href="{prefix}index.html" aria-label="DreamLabs Assets 홈">
        <img src="{prefix}brand/dreamlabs/logos/dreamlabs-symbol-color.png" width="40" height="40" alt="">
        <div><strong>DreamLabs Assets</strong><span>브랜드와 제품을 위한 에셋 라이브러리</span></div>
      </a>
      <nav class="top-nav" aria-label="에셋 카테고리">
{links}
      </nav>
    </div>
  </header>
  <!-- site-header:end -->'''
    footer = f'''<!-- site-footer:start -->
  <footer class="site-footer">
    <div class="wrap footer-bar">
      <div><strong>DreamLabs Assets</strong><p>공개 배포와 사용 승인은 별도입니다. 자산별 승인 상태를 확인하세요.</p></div>
      <nav aria-label="에셋 이용 안내">
        <a href="{prefix}docs/asset-usage.md">사용 안내</a>
        <a href="{prefix}docs/asset-policy.md">사용 정책</a>
        <a href="{prefix}assets-manifest.json">Manifest JSON</a>
      </nav>
    </div>
  </footer>
  <!-- site-footer:end -->'''
    return header, footer

stale = []
for page, active, _ in PAGES:
    path = ROOT / page
    source = path.read_text()
    header, footer = layout(page, active)
    updated = re.sub(r'<!-- site-header:start -->.*?<!-- site-header:end -->', lambda _: header, source, flags=re.S)
    updated = re.sub(r'<!-- site-footer:start -->.*?<!-- site-footer:end -->', lambda _: footer, updated, flags=re.S)
    if 'site-header:start' not in source or 'site-footer:start' not in source:
        raise SystemExit(f'Missing layout markers: {page}')
    if updated != source:
        stale.append(page)
        if '--check' not in sys.argv:
            path.write_text(updated)
if '--check' in sys.argv and stale:
    raise SystemExit('Stale site layout: ' + ', '.join(stale))
print(f'Site layout OK: {len(PAGES)} pages')
