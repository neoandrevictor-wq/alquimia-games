// Identificador da publicação, independente da versão original de cada jogo.
const portalVersion = '2026.12.06.59';
const releaseBadge = document.createElement('small');
releaseBadge.className = 'portal-version';
releaseBadge.textContent = 'v' + portalVersion;
releaseBadge.title = 'Versão do Alquimia Games';
document.body.append(releaseBadge);
const catalog = [
  ["alquimia-chess-v2.2","Alquimia Chess V2.2","2.2",0,"Jogue Alquimia Chess V2.2 no navegador."],
  ["alquimia-chess960","Alquimia Chess960 V1.0","1.0",0,"Jogue Alquimia Chess960 V1.0 no navegador."],
  ["alquimia-damas","Alquimia Damas","1.0",0,"Jogue Alquimia Damas no navegador."],
  ["alquimia-go","Alquimia Go","1.0",0,"Jogue Alquimia Go no navegador."],
  ["alquimia-pinball","Alquimia Pinball — Núcleo Arcano","1.0",2,"Jogue Alquimia Pinball — Núcleo Arcano no navegador."],
  ["alquimia-poker","Alquimia Poker","1.0",0,"Jogue Alquimia Poker no navegador."],
  ["alquimia-shogi","Alquimia Shogi","1.0",0,"Jogue Alquimia Shogi no navegador."],
  ["alquimia-trilha","Alquimia Trilha","1.0",0,"Jogue Alquimia Trilha no navegador."],
  ["banco-infinito","Banco Infinito","1.0",1,"Jogue Banco Infinito no navegador."],
  ["bebe-modo-pesadelo-v4.1","Bebê: Modo Pesadelo","4.1",2,"Jogue Bebê: Modo Pesadelo no navegador."],
  ["freecell","FreeCell","1.0",0,"Jogue FreeCell no navegador."],
  ["golf","Paciência Golf","1.0",0,"Jogue Paciência Golf no navegador."],
  ["mahjong","Mahjong","1.0",0,"Jogue Mahjong no navegador."],
  ["mathtory(2)","Mathtory","1.0",3,"Jogue Mathtory no navegador."],
  ["paciencia(3)","Paciência","1.0",0,"Jogue Paciência no navegador."],
  ["paciencia-piramide","Paciência Pirâmide","1.0",0,"Jogue Paciência Pirâmide no navegador."],
  ["republica-dos-trabalhadores","República dos Trabalhadores","1.0",1,"Jogue República dos Trabalhadores no navegador."],
  ["spider","Spider","1.0",0,"Jogue Spider no navegador."],
  ["sudoku","Sudoku","1.0",0,"Jogue Sudoku no navegador."],
  ["templo-e-poder(2)","Templo ＆ Poder","1.0",1,"Jogue Templo ＆ Poder no navegador."],
  ["torre-de-hanoi","Torre de Hanói","1.0",0,"Jogue Torre de Hanói no navegador."],
  ["treasuku-v6","Treasuku","6",0,"Jogue Treasuku no navegador."],
  ["tripeaks","Paciência TriPeaks","1.0",0,"Jogue Paciência TriPeaks no navegador."],
  ["truco-sujo(4)","Alquimia Truco","1.0",0,"Jogue Alquimia Truco no navegador."],
  ["voltcraft","VoltCraft","1.0",0,"Jogue VoltCraft no navegador."],
  ["yukon","Yukon","1.0",0,"Jogue Yukon no navegador."],
  ['academia-arcana','Academia Arcana','1.0',1,'Funde uma escola de magia, recrute aprendizes e pesquise feitiços para expedições.','academia_arcana_v1_2026'],
  ['subsolo-99','Subsolo 99','2.0',2,'Perfure rochas, extraia minérios e alcance estações de suporte antes que o oxigênio acabe.','alquimia.subsolo99.save.v2'],
  ['sinal-verde','Sinal Verde','3.0',1,'Alterne os semáforos de quatro cruzamentos para reduzir as filas e evitar colisões.','alquimia-sinal-verde-v1'],
  ['civilizacao-eterna','Civilização Eterna','1.0',1,'Distribua trabalhadores, pesquise tecnologias e expanda seu povoado por novas regiões.','alquimia.civilizacao.eterna.v1'],
  ['paradoxo','Paradoxo','1.0',0,'Grave seus movimentos e coopere com ecos de turnos anteriores para abrir o portal de cada labirinto.','paradoxo-save-v1'],
  ['estacao-infinita','Estação Infinita','1.0',1,'Controle desvios e semáforos para levar cada trem à estação certa.','alquimia_estacao_infinita_v1'],
  ['fabrica-infinita','Fábrica Infinita','1.0',1,'Conecte minas, esteiras e máquinas para automatizar a produção e expandir sua fábrica.','alquimia-fabrica-infinita-v1'],
  ['forja-eterna','Forja Eterna','1.1',1,'Aqueça e martele o metal, entregue encomendas e contrate aprendizes para sua oficina.','alquimia.forja.eterna.v1'],
  ['taverna-dos-herois','Taverna dos Heróis','1.1',1,'Sirva aventureiros, contrate funcionários e envie heróis em expedições.','alquimia_taverna_herois_v1'],
  ['nexo-polar','Nexo Polar','1.0',2,'Alterne a polaridade do núcleo para absorver a energia da sua cor e sobreviver nos setores infinitos.','alquimia_nexo_polar_v1'],
  ['formiguerra','Formiguerra','2.0',1,'Escave túneis, recrute formigas e defenda sua colônia.','alquimia.formiguerra.v1'],
  ['nucleo-404-infinito','Núcleo 404: Infinito','1.0',2,'Construa torres e defenda o núcleo contra ondas sem fim.','alquimia-nucleo404-infinito-v1'],
  ['orbita-zero','Órbita Zero','1.1',2,'Alterne a fase da nave para capturar cristais e avançar pelos setores.','alquimia.orbitaZero.save.v1'],
  ['dungeon-2048','Dungeon 2048','1.3',0,'Escolha sua classe, deslize as peças e enfrente os monstros da masmorra.','alquimia.dungeon2048.v1'],
  ['nucleo-404','Núcleo 404','1.0',2,'Construa torres e proteja o núcleo da rede contra doze ondas de invasores.','alquimia-nucleo404-v1'],
  ['fusao-alquimica','Fusão Alquímica','1.0',0,'Solte minerais no caldeirão e combine pares para criar a Pedra Filosofal.','alquimia-games.fusao.v1.save'],
  ['alquimia-blocks','Alquimia Blocks','1.7',0,'Encaixe peças e complete linhas e colunas para provocar reações em cadeia.','ab-save'],
  ['vovogpt','VovôGPT','1.1',3,'Pratique conversas com a inteligência artificial em 12 missões guiadas.','vovogpt-v1-progress'],
  ['patinhas-e-blocos','Patinhas & Blocos','2.0',0,'Combine blocos da mesma cor para resgatar os bichinhos em seis mundos.','alquimia_patinhas_v2','alquimia_patinhas_v1'],
  ['trilho-livre','Trilho Livre','1.0',2,'Patine pela avenida, desvie dos ônibus e colete argolas para superar seu recorde.','trilho-livre-recorde'],
  ['pocoes','Alquimia das Poções','1.4',0,'Separe as cores, organize os frascos e descubra a harmonia de cada poção.','alquimia-pocoes-v1'],
  ['tile-fruit','Tile Fruit Musical','1.1',0,'Reúna três frutas iguais na bandeja e ouça as notas de cada peça.','alquimia-musical-tiles-v1'],
  ['memoria','Jardim da Memória','1.1',0,'Vire as cartas e encontre os pares escondidos neste jardim.','alquimia-jardim-memoria-v1'],
  ['caca-palavras','Caça-Palavras','1.0',0,'Encontre na grade seis palavras sorteadas de títulos da Wikipédia.','alquimia-caca-palavras-v1'],
  ['farmacia-idle','Farmácia Idle','2.4',1,'Cuide da farmácia, contrate funcionários e expanda sua rede de filiais.','farmacia-idle-network-v2','farmacia-idle-v1'],
  ['beleza-idle','Beleza Idle','1.1',1,'Produza cosméticos, embale pedidos e expanda sua rede de fábricas.','beleza-idle-network-v1','beleza-idle-legacy-v1'],
  ['fazenda-idle','Fazenda Idle','3.0',1,'Cuide da produção, gerencie sua equipe e expanda suas fazendas.','fazenda-idle-network-v1']
].map(([id,name,version,group,description,...keys])=>({id,name,version,group,description,keys}));
const categories=['Raciocínio e memória','Simulação e gerenciamento','Ação e corrida','Educativos'];
function whatsapp(url,title){
  return 'https://wa.me/?text='+encodeURIComponent('Conheça '+title+' no Alquimia Games! Jogos gratuitos para toda a família. '+new URL(url,location.href).href);
}
const counterService=new URL('../contador/',document.currentScript.src).href;
async function showCounter(element){
  if(!/^https?:$/.test(location.protocol)||['localhost','127.0.0.1'].includes(location.hostname))return;
  try{
    const key=location.host+location.pathname.replace(/index\.html$/,'');
    const response=await fetch(counterService+key.replace(/\/$/,'')+'.svg?label=acessos',{cache:'no-store'});
    if(!response.ok)return;
    const svg=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
    const value=svg.documentElement.getAttribute('aria-label')||svg.querySelector('title')?.textContent||'';
    const label=Array.from(svg.querySelectorAll('text')).map(node=>node.textContent.trim()).reverse().find(label=>/^[\d,]+$/.test(label));
    const match=value.match(/acessos:\s*([\d,]+)$/i)||(label && [label,label]);
    if(match)element.textContent=match[1].replaceAll(',','').padStart(8,'0');
  }catch{}
}
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register(new URL('../sw.js',document.currentScript.src)).then(()=>navigator.serviceWorker.ready).then(reg=>reg.active?.postMessage('cache-current-game')).catch(()=>{});
}
