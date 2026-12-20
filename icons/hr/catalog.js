(async () => {
  const status = document.getElementById('status');
  const cards = document.getElementById('cards');
  const style = document.getElementById('style');
  const group = document.getElementById('group');
  const query = document.getElementById('query');
  try {
    const response = await fetch('v1.0.0/manifest.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const manifest = await response.json();
    const assets = manifest.assets.filter(a => a.format === 'png');
    function render() {
      const text = query.value.trim().toLowerCase();
      const selected = assets.filter(a => (!style.value || a.style === style.value) && (!group.value || a.group === group.value) && `${a.id} ${a.title} ${a.review_id}`.toLowerCase().includes(text));
      cards.replaceChildren();
      status.textContent = selected.length ? `${selected.length}개 / 전체 96개` : '검색 결과가 없습니다.';
      for (const a of selected) {
        const card = document.createElement('article'); card.className = 'card';
        const title = document.createElement('h2'); title.textContent = `${a.style} · ${a.review_id} ${a.title}`;
        const img = document.createElement('img'); img.src = a.path.replace('/icons/hr/', ''); img.alt = a.title; img.loading = 'lazy';
        const id = document.createElement('code'); id.textContent = a.id;
        const open = document.createElement('a'); open.href = img.src; open.textContent = '원본 열기';
        const download = document.createElement('a'); download.href = img.src; download.download = `${a.id}-v1.0.0.png`; download.textContent = '다운로드';
        const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = '공개 URL 복사';
        copy.onclick = async () => { try { await navigator.clipboard.writeText(a.url); status.textContent = '배포 예정 URL을 복사했습니다. 공개 배포 상태를 확인 후 사용하세요.'; } catch { status.textContent = a.url; } };
        card.append(title, img, id, document.createElement('br'), open, download, copy); cards.append(card);
      }
    }
    for (const control of [style, group, query]) control.addEventListener('input', render);
    render();
  } catch (error) { status.textContent = `카탈로그를 불러오지 못했습니다: ${error.message}`; }
})();
