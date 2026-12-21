(async () => {
  const status = document.getElementById('status');
  const cards = document.getElementById('cards');
  const style = document.getElementById('style');
  const group = document.getElementById('group');
  const query = document.getElementById('query');
  const reset = document.getElementById('reset-filters');
  function resetFilters() { style.value = 'B'; group.value = ''; query.value = ''; }
  try {
    const response = await fetch('v1.0.0/manifest.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const manifest = await response.json();
    const assets = manifest.assets.filter(a => a.format === 'png');
    function render() {
      const text = query.value.trim().toLowerCase();
      const selected = assets.filter(a => (!style.value || a.style === style.value) && (!group.value || a.group === group.value) && `${a.id} ${a.title} ${a.review_id}`.toLowerCase().includes(text));
      cards.replaceChildren();
      status.textContent = selected.length ? `${selected.length}개 / 전체 ${assets.length}개` : '검색 결과가 없습니다.';
      if (!selected.length) {
        const empty = document.createElement('div'); empty.className = 'notice';
        const message = document.createElement('p'); message.textContent = '조건에 맞는 아이콘이 없습니다. 검색어나 필터를 변경해 보세요.';
        const clear = document.createElement('button'); clear.className = 'button button--secondary'; clear.textContent = '필터 초기화'; clear.onclick = () => { resetFilters(); render(); query.focus(); };
        empty.append(message, clear); cards.append(empty);
      }
      for (const a of selected) {
        const card = document.createElement('article'); card.className = 'card hr-card';
        const title = document.createElement('h3'); title.textContent = `${a.style} · ${a.review_id} ${a.title}`;
        const img = document.createElement('img'); img.src = a.path.replace('/icons/hr/', ''); img.alt = a.title; img.loading = 'lazy';
        const id = document.createElement('code'); id.className = 'mono'; id.textContent = a.id;
        const preview = document.createElement('div'); preview.className = 'preview'; preview.append(img);
        const meta = document.createElement('p'); meta.className = 'meta'; meta.textContent = `${a.group} · PNG · 192 × 192`;
        img.width = 192; img.height = 192;
        const actions = document.createElement('div'); actions.className = 'card-actions';
        const open = document.createElement('a'); open.className = 'button button--secondary'; open.href = img.src; open.textContent = '원본 열기';
        const download = document.createElement('a'); download.className = 'button button--secondary'; download.href = img.src; download.download = `${a.id}-v1.0.0.png`; download.textContent = '다운로드';
        const copy = document.createElement('button'); copy.className = 'button'; copy.type = 'button'; copy.textContent = '공개 URL 복사';
        copy.onclick = async () => { try { await navigator.clipboard.writeText(a.url); status.textContent = '공개 URL을 복사했습니다.'; } catch { status.textContent = a.url; } };
        actions.append(open, download, copy);
        card.append(preview, title, meta, id, actions); cards.append(card);
      }
    }
    for (const control of [style, group, query]) control.addEventListener('input', render);
    reset.addEventListener('click', () => { resetFilters(); render(); });
    render();
  } catch (error) {
    status.textContent = '카탈로그를 불러오지 못했습니다. 다시 시도하거나 PDF 인덱스를 이용해 주세요.';
    const retry = document.createElement('button'); retry.className = 'button button--secondary'; retry.textContent = '다시 시도'; retry.onclick = () => location.reload(); cards.append(retry);
  } finally { cards.setAttribute('aria-busy', 'false'); }
})();
