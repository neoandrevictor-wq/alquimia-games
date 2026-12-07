const rankingList = document.querySelector('#ranking-list');
const rankingStatus = document.querySelector('#ranking-status');
const formatCount = new Intl.NumberFormat('pt-BR');
const entries = catalog.map(game => ({ game, total: null }));

function renderRanking(loading) {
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

async function loadRanking() {
  entries.sort(comparePopularity);
  renderRanking(true);
  await loadPopularity(entries);
  renderRanking(false);
  const missing = entries.filter(entry => entry.total === null).length;
  rankingStatus.textContent = missing
    ? 'Contagens disponíveis para ' + (entries.length - missing) + ' de ' + entries.length + ' jogos.'
    : entries.length + ' jogos por total de acessos.';
}
loadRanking();
