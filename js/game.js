(()=>{
'use strict';
const adapter=window.alquimiaGame;
const game=catalog.find(g=>g.id===adapter.id);
const root=document.documentElement;
const prefKey='alquimia.options.'+game.id;
const defaults={volume:1,music:1,effects:1,sound:true,font:100,motion:matchMedia('(prefers-reduced-motion:reduce)').matches,contrast:false};
let prefs={...defaults,sound:adapter.getSound?.()??defaults.sound};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(prefKey)))}catch{}
let playing=false,screen='activation';
const dialog=document.createElement('dialog');
dialog.id='ag-dialog';dialog.setAttribute('aria-labelledby','ag-title');
dialog.innerHTML=`<div class="ag-art" style="background-image:url('../assets/art/${game.id}.svg')"></div><div class="ag-inner"><div class="ag-brand"><img src="../assets/icon.svg" alt="">Alquimia Games</div><h2 id="ag-title"></h2><div class="ag-version"></div><div class="ag-buttons"></div><div class="ag-foot"><a target="_blank" rel="noopener">Compartilhar pelo WhatsApp</a><span class="ag-counter">Acessos <output>Indisponível</output></span></div></div>`;
dialog.append(releaseBadge.cloneNode(true));
const toggle=document.createElement('button');toggle.id='ag-toggle';toggle.textContent='☰ Menu';toggle.hidden=true;
(document.querySelector('[data-game-menu-slot]') || document.body).append(toggle);
document.body.append(dialog);
const find=sel=>dialog.querySelector(sel),box=find('.ag-buttons');
const shareLink=find('a');
const shareUrl=whatsapp(location.href,game.name);
const shareFromMenu = game.id === 'pocoes';
if (shareFromMenu) shareLink.remove();
showCounter(find('output'));
function apply(write=false){
 root.style.setProperty('--ag-font',prefs.font+'%');root.classList.toggle('ag-reduce',!!prefs.motion);root.classList.toggle('ag-contrast',!!prefs.contrast);
 adapter.options?.(prefs);
 if(write)try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}
}
function view(name,title){
 if (!shareFromMenu) shareLink.href=shareUrl;
 screen=name;find('h2').textContent=title;find('.ag-version').textContent=game.name===title?'Versão '+game.version:game.name+' · v'+game.version;
 box.replaceChildren();find('.ag-foot').hidden=name==='options';root.classList.add('ag-paused');toggle.hidden=true;
 if(!dialog.isConnected)document.body.append(dialog);
 if(!dialog.open)dialog.showModal();
}
function button(label,action,main=false){
 const b=document.createElement('button');b.type='button';b.textContent=label;if(main)b.className='ag-main';b.onclick=action;box.append(b);return b;
}
function run(fresh){
 // Remove the modal and its backdrop before the game measures or draws its scene.
 dialog.close();
 dialog.remove();
 root.classList.remove('ag-paused');
 try {
   if(fresh!==undefined){
     if(adapter.start(fresh)===false){menu();return}
   }else adapter.resume();
 } catch(error) {
   console.error('Falha ao abrir a partida', error);
   view('error','Não foi possível abrir a partida');
   button('Voltar ao menu',menu,true).focus();
   return;
 }
 shareLink.removeAttribute('href');
 playing=true;screen='play';toggle.hidden=false;
}
function updateContinueButton(newGame, cont) {
 const available = playing || adapter.hasSave();
 let label = 'Continuar jogo';
 if (!available) {
   try {
     localStorage.getItem(game.keys[0]);
     label += ' · sem progresso salvo';
   } catch {
     label += ' · armazenamento indisponível';
   }
 }
 cont.disabled = !available;
 cont.textContent = label;
 cont.classList.toggle('ag-main', available);
 newGame.classList.toggle('ag-main', !available);
 return available ? cont : newGame;
}
function menu(){
 view('menu',game.name);
 const newGame=button('Novo jogo',()=>{
 if(!playing&&!adapter.hasSave()){run(true);return}
 view('confirm','Iniciar novo jogo?');const p=document.createElement('p');p.textContent='O progresso atual será substituído.';box.append(p);button('Voltar',menu,true).focus();button('Iniciar novo jogo',()=>run(true));
 });
 const cont=button('Continuar jogo',()=>run(playing?undefined:false));
 button('Opções',options);button('Sair do jogo',()=>{if(playing){adapter.save();playing=false}location.assign('../index.html')});
 if (shareFromMenu) button('Compartilhar', () => {
   view('share','Compartilhar Alquimia das Poções');
   shareLink.href = shareUrl;
   shareLink.textContent = 'Abrir WhatsApp';
   box.append(shareLink);
   button('Voltar',menu).focus();
 });
 updateContinueButton(newGame,cont).focus();
}
window.addEventListener('storage', event=>{
 if(!playing && screen==='menu' && (event.key===null || game.keys.includes(event.key))){
   const [newGame,cont]=box.querySelectorAll('button');
   const hadFocus=cont===document.activeElement;
   const preferred=updateContinueButton(newGame,cont);
   if(hadFocus && cont.disabled) preferred.focus();
 }
});
function options(){
 view('options','Opções');
 function field(key,label,type){
 const row=document.createElement('label');row.textContent=label;
 const input=document.createElement(type==='select'?'select':'input');
 if(type==='select'){[100,115,130].forEach(n=>input.add(new Option(n+'%',n)));input.value=prefs[key]}
 else{input.type=type;if(type==='range'){input.min=0;input.max=1;input.step=.05;input.value=prefs[key]}else input.checked=prefs[key]}
 input.oninput=()=>{prefs[key]=type==='checkbox'?input.checked:Number(input.value);apply(true)};row.append(input);box.append(row);
 }
 field('sound','Ativar sons','checkbox');field('volume','Volume geral','range');if(adapter.music)field('music','Volume da música','range');field('effects','Volume dos efeitos','range');field('font','Tamanho das fontes','select');field('motion','Reduzir animações','checkbox');field('contrast','Alto contraste','checkbox');
 adapter.extraOptions?.(box);
 if(document.fullscreenEnabled)button(document.fullscreenElement?'Sair da tela cheia':'Tela cheia',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();options()}catch{}});
 button('Restaurar configurações padrão',()=>{prefs={...defaults};adapter.resetOptions?.();apply(true);options()});button('Voltar',menu,true);
 box.querySelector('input')?.focus();
}
function pause(){if(playing&&screen==='play'){adapter.pause();menu()}}
toggle.onclick=pause;
function escape(){if(screen==='play')pause();else if(screen==='options'||screen==='confirm'||screen==='share')menu();else if(screen==='menu'&&playing)run()}
dialog.addEventListener('cancel',e=>{e.preventDefault();escape()});
document.addEventListener('keydown',e=>{
 if(screen==='activation' && (e.key==='Enter'||e.key===' ') && !e.target.closest?.('a')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)activate();return}
 if(e.key==='Escape'&&!document.querySelector('dialog[open]:not(#ag-dialog)')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)escape()}
},true);
function persist(){if(playing)adapter.save()}
window.addEventListener('pagehide',persist);document.addEventListener('visibilitychange',()=>{if(document.hidden)persist()});
apply();view('activation',game.name);
function activate(){
 if(screen!=='activation')return;
 adapter.activateAudio();
 // The menu must enter the top layer after the fullscreen transition.
 screen='activating';
 dialog.close();
 if(!document.fullscreenElement && !document.webkitFullscreenElement){
   const request=root.requestFullscreen || root.webkitRequestFullscreen;
   if(request){
     try{
       const transition=request.call(root);
       if(transition?.then){transition.then(menu,menu);return}
     }catch{}
   }
 }
 menu();
}
button('PRESSIONE AQUI PARA COMEÇAR',activate,true).focus();
dialog.addEventListener('click',e=>{if(screen==='activation'&&!e.target.closest('a'))activate()});
})();

