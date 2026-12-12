import {showCounter} from './contador.js';

const selector = document.querySelector('script[data-menu]').dataset.menu;
const total = document.createElement('output');
total.textContent = 'Indisponível';
const panels = [...document.querySelectorAll(selector)];
const id = decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html$/, '');
for (const panel of panels) {
  panel.classList.add('ag-native-menu');
  panel.style.setProperty('--ag-cover', 'url("../assets/art/' + encodeURIComponent(id) + '.svg")');
  const foot = document.createElement('div');
  foot.className = 'ag-native-foot';
  const back = document.createElement('a');
  back.href = '../index.html';
  back.textContent = 'Voltar ao catálogo';
  const count = document.createElement('span');
  count.append('Acessos ', total.cloneNode(true));
  foot.append(back, count);
  const attach = () => {
    if (foot.parentNode !== panel) panel.append(foot);
  };
  attach();
  new MutationObserver(attach).observe(panel, {childList:true});
}
const outputs = document.querySelectorAll('.ag-native-foot output');
showCounter(total, outputs).then(() => {
  for (const output of outputs) output.textContent = total.textContent;
});
