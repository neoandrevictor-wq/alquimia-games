const icon=(path)=>'<svg class="ic" aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
const chatIcon=icon('<path d="M20.7 11.6a8.7 8.7 0 0 1-12.9 7.7L3 20.6l1.3-4.7a8.7 8.7 0 1 1 16.4-4.3Z"/><path d="M8.2 7.4c-.8.4-.7 2.1-.1 3.2 1 2 3.6 4.6 6 5 .9.2 2-.4 2.2-1.5l-2.4-1.4-.9 1c-1.5-.8-2.6-1.8-3.3-3.2l.8-.9-1.1-2.2Z"/>');
const playIcon=icon('<path fill="currentColor" stroke="none" d="m8 5 11 7-11 7z"/>');
const share=document.querySelector('#share');share.href=whatsapp('./','o portal');share.insertAdjacentHTML('afterbegin',chatIcon);
function saved(game) {
  return game.keys.some(key => {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (!data) return false;
      if (game.id === 'dungeon-2048') return data.run?.board?.length === 36 && data.run.hero?.hp > 0 && !data.run.ended;
      if (game.id === 'academia-arcana') return data.version === 1 && Array.isArray(data.students) && !!data.buildings;
      if (game.id === 'subsolo-99') return data.v === 2 && !data.ended && !!data.up && Array.isArray(data.falls);
      if (game.id === 'sinal-verde') return [1,2,3].includes(data.version) && !!data.lights && Array.isArray(data.cars) && data.stress < 100;
      if (game.id === 'civilizacao-eterna') return data.version === 1 && data.regions?.length > 0 && Number.isFinite(data.pop);
      if (game.id === 'paradoxo') return data.v === 1 && Array.isArray(data.grid) && Array.isArray(data.path);
      if (game.id === 'estacao-infinita') return data.version === 1 && data.active && data.lives > 0 && Array.isArray(data.trains);
      if (game.id === 'fabrica-infinita') return data.version === 1 && !!data.entities && Number.isFinite(data.cash);
      if (game.id === 'forja-eterna') return data.version === 1 && !!data.materials && Array.isArray(data.contracts);
      if (game.id === 'taverna-dos-herois') return data.version === 1 && data.tables?.length === 8 && Array.isArray(data.queue);
      if (game.id === 'nexo-polar') return data.run?.version === 1 && data.run.hp > 0 && Array.isArray(data.run.orbs);
      if (game.id === 'formiguerra') return Array.isArray(data.ants) && Array.isArray(data.tiles);
      if (game.id === 'orbita-zero') return data.v === 1 && data.hp > 0 && !data.done;
      if (game.id === 'nucleo-404' || game.id === 'nucleo-404-infinito') return Array.isArray(data.state?.towers) && !data.state.won && !data.state.lost;
      if (game.id === 'fusao-alquimica') return Array.isArray(data.bodies);
      if (game.id === 'alquimia-blocks') return data.version === 1 && !data.finished && data.board?.length === 24 && Array.isArray(data.piece?.cells) && Array.isArray(data.queue) && Array.isArray(data.bag);
      if (game.id === 'vovogpt') return !!(data.started || data.current || data.completed?.length);
      if (game.id === 'patinhas-e-blocos') return !!(data.run || data.unlocked > 1);
      if (game.id === 'trilho-livre') return Number.isFinite(data) && data > 0;
      if (game.id === 'pocoes') return Array.isArray(data.state) && data.state.length > 0;
      if (game.id === 'tile-fruit') return Array.isArray(data.history);
      if (game.id === 'caca-palavras') return data.grid?.length === 100 && data.words?.length === 6;
      if (game.id === 'memoria') return Array.isArray(data.game?.deck) && data.game.deck.length > 0;
      return data.branches?.length > 0 || data.farms?.length > 0 ||
        (Array.isArray(data.stocks) && typeof data.cash === 'number');
    } catch {
      return false;
    }
  });
}
const search = document.querySelector('#game-search');
const popularity = catalog.map(game => ({game, total:null})).sort(comparePopularity);
const multiplayerOnly = document.querySelector('#multiplayer-only');
let activeGroup = -1;
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function render(){
  const words = normalize(search.value).split(' ');
  const games = popularity.map(entry => entry.game).filter(game => (activeGroup === -1 || game.group === activeGroup)
    && (!multiplayerOnly.checked || game.multiplayer)
    && words.every(word => normalize(game.name).includes(word)));
  if (activeGroup === -1) {
    const featured = games.findIndex(game => game.id === 'gladisforge');
    if (featured > 0) games.unshift(games.splice(featured, 1)[0]);
  }
  document.querySelector('#no-games').hidden = games.length > 0;
  document.querySelector('#total').textContent=games.length+(games.length===1?' jogo':' jogos');
  document.querySelector('#games').innerHTML=games.map(g=>{
    const url='games/'+g.id+'.html';
    return `<article><a href="${url}" tabindex="-1" aria-hidden="true"><img loading="lazy" class="art" alt="" src="assets/art/${g.id}.svg"></a><div class="details"><div class="meta"><span>${categories[g.group]}</span><span>v${g.version}</span></div><h3>${g.name}</h3><p>${g.description}</p>${saved(g)?'<span class="saved">Progresso salvo</span>':''}<div class="card-actions"><a class="play" href="${url}" aria-label="Jogar ${g.name}">${playIcon} Jogar</a><a class="share-icon" target="_blank" rel="noopener" href="${whatsapp(url,g.name)}" aria-label="Compartilhar ${g.name} pelo WhatsApp">${chatIcon}</a></div></div></article>`;
  }).join('');
}
const filters = document.querySelector('.filters');
['Todos os jogos', ...categories].forEach((label, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.setAttribute('aria-pressed', String(index === 0));
  button.onclick = () => {
    activeGroup = index - 1;
    for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
    render();
  };
  filters.append(button);
});
search.addEventListener('input', render);
multiplayerOnly.addEventListener('change', render);
window.addEventListener('pageshow', render);
render();
loadPopularity(popularity).then(render);
showCounter(document.querySelector('.counter'));

let installEvent;
const install = document.querySelector('#install');
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installEvent = event;
  install.hidden = false;
});
install.onclick = async () => {
  if (!installEvent) return;
  const event = installEvent;
  install.hidden = true;
  installEvent = null;
  await event.prompt();
};
window.addEventListener('appinstalled', () => { install.hidden = true; installEvent = null; });
