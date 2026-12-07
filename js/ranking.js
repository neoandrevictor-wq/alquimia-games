const rankingList = document.querySelector('#ranking-list');
const rankingStatus = document.querySelector('#ranking-status');
const formatCount = new Intl.NumberFormat('pt-BR');
const byName = new Intl.Collator('pt-BR');
const entries = catalog.map(game => ({ game, total: null }));

function renderRanking(loading) {
  entries.sort((a, b) => (b.total ?? -1) - (a.total ?? -1) || byName.compare(a.game.name, b.game.name));
  const rows = document.createDocumentFragment();
  let position = 0;
  entries.forEach(({ game, total }, index) => {
    const row = document.createElement('tr');
    if (!index || entries[index - 1].total !== total) position = index + 1;
    row.insertCell().textContent = total === null ? '—' : String(position);
    const link = document.createElement('a');
    link.href = 'games/' + game.id + '.html';
    const image = document.createElement('img');
    image.src = 'assets/art/' + game.id + '.svg';
    image.alt = '';
    image.loading = 'lazy';
    link.append(image, document.createTextNode(game.name));
    row.insertCell().append(link);
    row.insertCell().textContent = total === null ? (loading ? '…' : 'Indisponível') : formatCount.format(total);
    rows.append(row);
  });
  rankingList.replaceChildren(rows);
}

async function readTotal(game) {
  // Consultar estatísticas é uma operação de leitura. O selo SVG registra um acesso.
  const response = await fetch(counterService + 'api/urns/alquimia-games.vercel.app/games/' + game.id + '.html',
    { signal: AbortSignal.timeout(12000) });
  if (response.status === 404 && location.hostname === 'alquimia-games.vercel.app') return 0;
  if (!response.ok) throw new Error('Contador indisponível');
  const { total } = await response.json();
  if (!Number.isSafeInteger(total) || total < 0) throw new Error('Total inválido');
  return total;
}

async function loadRanking() {
  renderRanking(true);
  await Promise.all(entries.map(async entry => {
    try { entry.total = await readTotal(entry.game); }
    catch { entry.total = null; }
  }));
  renderRanking(false);
  const missing = entries.filter(entry => entry.total === null).length;
  rankingStatus.textContent = missing
    ? 'Contagens disponíveis para ' + (entries.length - missing) + ' de ' + entries.length + ' jogos.'
    : entries.length + ' jogos por total de acessos.';
}
loadRanking();
