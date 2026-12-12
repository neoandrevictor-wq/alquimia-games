// Identificador da publicação, independente da versão original de cada jogo.
const portalVersion = '2026.12.12.1';
const releaseBadge = document.createElement('small');
releaseBadge.className = 'portal-version';
releaseBadge.textContent = 'v' + portalVersion;
releaseBadge.title = 'Versão do Alquimia Games';
document.body.append(releaseBadge);
const multiplayerIds = new Set([
  'alquimia-ilha-do-tesouro-3d-v1.1',
  'alquimia-blackjack',
  'alquimia-gomoku',
  'alquimia-leilao-de-tempo',
  'alquimia-monster-arena',
  'alquimia-sniper-poker',
  'alquimia-unknown',
  'batalha-naval-v1.1',
  'detetive',
  'forca',
  'guerras',
  'jogo-da-velha',
  'maps-imobiliario-v1.0',
  'mimica-wiki',
  'alquimia-timeline-v1.4',
  'alquimia-stack-3',
  'alquimia-math-poker',
  'alquimia-hexagon',
  'alquimia-dice-poker',
  'alquimia-blind-gomoku-v1.1',
  'alquimia-remove-one',
  'alquimia-antichess',
  'alquimia-montagem',
  'alquimia-chess-civilization',
  'alquimia-territorios',
  'alquimia-balanca',
  'alchemy-chess',
  'alquimia-billiards-v2',
  'alquimia-bridge',
  'alquimia-buraco',
  'alquimia-cacheta',
  'alquimia-cancan',
  'alquimia-chess-v2.2',
  'alquimia-chess960',
  'alquimia-copas',
  'alquimia-corrida-de-regras',
  'alquimia-damas',
  'alquimia-domino-v1.3',
  'alquimia-espadas',
  'alquimia-gamao',
  'alquimia-go',
  'alquimia-ludo',
  'alquimia-mancala',
  'alquimia-numero-secreto',
  'alquimia-pife',
  'alquimia-poker',
  'alquimia-puzzle-cooperativo',
  'alquimia-senet',
  'alquimia-shogi',
  'alquimia-stratego',
  'alquimia-tranca',
  'alquimia-trilha',
  'alquimia-virus-v2.2',
  'alquimia-zoologico',
  'truco-sujo(4)',
  'wizard-chess',
]);
const catalog = [
  ["alquimia-ilha-do-tesouro-3d-v1.1","Ilha do Tesouro 3D","1.1",6,"Decida quanto apostar no leilão e encaixe setas em 3D para abrir os baús da ilha."],
  ["estacionamento-v1.1","Estacionamento","1.1",0,"Escolha como manobrar até a vaga ou mova os carros para liberar a saída."],
  ["torre-war","Torre War","1.0",6,"Escolha quais torres conectar e quando cortar uma rota para conquistar o campo de batalha."],
  ["alquimia-blackjack","Alquimia Blackjack","1.0",5,"Peça outra carta ou pare antes de estourar 21 contra a banca."],
  ["alquimia-gomoku","Alquimia Gomoku","1.0",4,"Ataque em duas direções ou bloqueie o adversário para alinhar cinco pedras."],
  ["alquimia-leilao-de-tempo","Leilão de Tempo","1.0",6,"Escolha quando interromper o cronômetro e quanto da sua reserva arriscar no leilão."],
  ["alquimia-monster-arena","Monster Arena","1.0",6,"Escolha o alvo e calcule o momento de dar o último golpe no monstro."],
  ["alquimia-sniper-poker","Alquimia Sniper Poker","1.0",5,"Observe as mãos e escolha em qual adversário apostar sua previsão."],
  ["alquimia-tamagotchi","Alquimia Tamagotchi","1.0",1,"Equilibre comida, descanso e brincadeiras para acompanhar a evolução da criatura."],
  ["alquimia-unknown","Alquimia Unknown","1.0",0,"Gire o cubo e teste hipóteses para descobrir as regras ocultas de cada rodada."],
  ["alquimia_dj_neon_v5","Alquimia DJ","5",1,"Combine os dois decks e escolha quando soltar efeitos e samples na mixagem."],
  ["batalha-naval-v1.1","Batalha Naval","1.1",4,"Distribua a frota e use os acertos anteriores para escolher a próxima coordenada."],
  ["campo-minado","Campo Minado","1.0",0,"Compare as pistas numéricas para marcar as minas e abrir um caminho seguro."],
  ["come-come","Come-Come","1.0",2,"Escolha uma rota pelo labirinto para recolher as partículas e escapar dos perseguidores."],
  ["detetive","Detetive","1.0.0",4,"Cruze as pistas da mansão antes de acusar um suspeito, indicar a arma e apontar o local."],
  ["forca","Forca","1.0",0,"Escolha cada letra com base na categoria para revelar a palavra antes do último erro."],
  ["genius-n-cores","Genius N Cores","1.0",0,"Observe as luzes e repita a sequência na ordem em que as cores acenderam."],
  ["guerras","Guerras","1.0",6,"Distribua reforços pelas fronteiras e decida onde atacar para cumprir seu objetivo secreto."],
  ["jogo-da-velha","Jogo da Velha","1.0",4,"Dispute o centro, bloqueie uma ameaça ou prepare duas chances de alinhar três símbolos."],
  ["maps-imobiliario-v1.0","Maps Imobiliário","1.0",1,"Explore o mapa e escolha em quais quadras investir para expandir seu patrimônio."],
  ["material-dourado-3d","Material Dourado 3D","1.0",3,"Combine unidades, dezenas e centenas para representar números e resolver operações."],
  ["mimica-wiki","Mímica Wiki","1.0",4,"Escolha como representar o tema sem falar para sua equipe adivinhar e avançar no tabuleiro."],
  ["pouso-de-foguete","Pouso de Foguete","1.0",2,"Dose o empuxo e corrija a inclinação para alcançar a plataforma com o combustível restante."],
  ["resta-um","Resta Um","1.0",4,"Planeje a ordem dos saltos para retirar as peças e deixar só uma no tabuleiro."],
  ["gladisforge","Gladisforge","3.7.183",9,"Forje equipamentos em Brasa Velha, prepare seus companheiros e entre na arena."],
  ["alquimia-passeio-do-cavalo","Passeio do Cavalo","1.0",0,"Planeje os saltos em L para visitar cada casa do tabuleiro uma única vez."],
  ["alquimia-remove-one","Descarte Uma","1.0",5,"Escolha duas cartas e descarte uma para tentar manter o menor número que ninguém mais jogou."],
  ["alquimia-blind-gomoku-v1.1","Alquimia Blind Gomoku","1.1",4,"Memorize suas jogadas e alinhe cinco pedras mesmo quando as cores estão disfarçadas."],
  ["alquimia-conquest-v3.9","Alquimia Conquest","3.9",6,"Escolha sua capital e distribua reforços para conquistar territórios vizinhos."],
  ["alquimia-dice-poker","Dice Poker","1.0",4,"Decida quais dados reservar e quando apostar suas fichas na melhor combinação."],
  ["alquimia-hexagon","Alquimia Hexagon","1.0",0,"Memorize os números e encontre três hexágonos em linha cuja soma alcance o alvo."],
  ["alquimia-math-poker","Math Poker","1.0",5,"Combine quatro números em uma expressão e dispute o alvo alto ou baixo com sua mão."],
  ["alquimia-stack-3","Alquimia Stack 3","1.0",4,"Posicione ou mova peças para alinhar três da sua cor no topo das pilhas."],
  ["alquimia-timeline-v1.4","Alquimia Timeline","1.3",0,"Ouça uma música e escolha onde encaixá-la na sua linha do tempo."],
  ["alquimia-antichess","Alquimia Antichess","1.0",4,"Use as capturas obrigatórias para entregar suas peças ao adversário. Você vence quando fica sem peças ou sem lances legais."],
  ["arcane-mmorpg","Arcane MMORPG","1.0",9,"Escolha sua primeira escola de magia e explore Aetheria ao lado de 144 aventureiros simulados."],
  ["alquimia-montagem","Montagem","1.0",0,"Memorize as imagens e aperte o botão quando uma delas voltar a aparecer."],
  ["alquimia-chess-civilization","Alquimia Chess Civilization","1.0",6,"Desenvolva tecnologias, expanda suas cidades e conduza um exército de peças de xadrez até a capital rival."],
  ["alquimia-territorios","Territórios","1.0",4,"Encaixe peças para formar o maior quadrado, cercar recompensas e bloquear o avanço dos rivais."],
  ["alquimia-zombie-rush-v2","Zombie Rush","2.0",2,"Guie o esquadrão pelos portais para ganhar reforços e impeça que a horda atravesse a linha de defesa."],
  ["alquimia-tactics","Alquimia Tactics","1.0",9,"Posicione seu esquadrão nas alturas e combine habilidades de ataque, cura e proteção em batalhas por turnos."],
  ["alquimia-balanca","A Balança","1.0",0,"Compare os minerais em duas balanças, deduza suas massas e equilibre a balança principal antes que os recursos acabem."],
  ["alquimia-zoologico","Zoológico","1.0",4,"Negocie lances com os outros jogadores e alinhe três animais no tabuleiro sem revelar seu objetivo."],
  ["adventurers-life","Adventurer's Life","1.0",9,"Parta da Vila do Carvalho, explore um mundo gerado a cada jornada e escolha quais habilidades e equipamentos desenvolver."],
  ["alquimia-numero-secreto","Número Secreto","1.0",0,"Escolha com quem fazer operações e cruze as pistas para deduzir seu número secreto entre cem possibilidades."],
  ["kardashev","Kardashev","1.0",1,"Escolha quais tecnologias pesquisar e onde investir recursos para levar sua civilização do domínio do fogo à exploração galáctica."],
  ["alquimia-corrida-de-regras","Corrida de Regras","1.0",4,"Combine uma condição e um efeito para criar sua regra secreta e negocie bilhetes para avançar no tabuleiro."],
  ["civilization-languages","Civilization Languages","1.0",1,"Funde colônias e decida quais comunidades conectar por rotas de intercâmbio para acompanhar a evolução de suas línguas."],
  ["alquimia-puzzle-cooperativo","Quebra-cabeça Cooperativo","1.0",0,"Combine sua jogada com a dos colegas para montar o quebra-cabeça na plataforma giratória antes que o tempo acabe."],
  ["alquimia-senet","Alquimia Senet","1.0",4,"Escolha qual peça avançar pelas trinta casas do Senet e conduza todas até a saída."],
  ["alquimia-stratego","Alquimia Stratego","1.0",4,"Proteja sua bandeira e deduza as patentes das peças adversárias antes de avançar."],
  ["cryptography-academy","Cryptography Academy","1.0",3,"Aprenda doze métodos de criptografia e decifre mensagens ao longo de 36 missões."],
  ["alquimia-virus-v2.2","Protocolo 12","2.2",6,"Escolha em quem confiar e com quem dividir a sala em uma disputa de dedução social entre 12 jogadores."],
  ["alchemy-chess","Alchemy Chess","1.0",4,"Decida quando sacrificar uma peça para combinar elementos e dar novos movimentos a outra."],
  ["alquimia-espadas","Alquimia Espadas","1.0",5,"Preveja quantas vazas vai ganhar e use os trunfos para cumprir o contrato da sua dupla."],
  ["alquimia-mancala","Alquimia Mancala","1.0",4,"Escolha uma casa e distribua suas sementes para superar o adversário em Kalah, Oware ou Congkak."],
  ["wizard-chess","Wizard Chess","1.0",4,"Escolha entre mover uma peça ou gastar o turno com um poder arcano para conquistar a Torre dos Magos."],
  ["alquimia-copas","Alquimia Copas","1.0",5,"Evite levar copas e a dama de espadas nas vazas, ou arrisque conquistar todos os 26 pontos."],
  ["alquimia-cacheta","Alquimia Cacheta","1.0",5,"Use os curingas para completar trincas e sequências antes dos adversários."],
  ["alquimia-domino-v1.3","Alquimia Dominó","1.3",4,"Encaixe pedras nas pontas da mesa e procure somas múltiplas de cinco no modo Todos os Cincos."],
  ["alquimia-pife","Alquimia Pife","1.0",5,"Escolha sua compra e seu descarte para fechar a mão com trincas e sequências do mesmo naipe."],
  ["solitaire-collection-500","Alquimia Solitaire Collection 500","2.0",5,"Escolha entre 500 modalidades de paciência ou encare o desafio diário."],
  ["alquimia-cancan","Alquimia Can Can","1.0",5,"Combine cores ou símbolos e use as cartas de ação para esvaziar sua mão."],
  ["alquimia-tranca","Alquimia Tranca","1.0",5,"Monte canastras com sua dupla e escolha quando trancar o descarte com um três preto."],
  ["alquimia-billiards-v2","Alquimia Billiards","2.0",8,"Ajuste o ângulo e a força da tacada para encaçapar as bolas."],
  ["alquimia-bridge","Alquimia Bridge","1.0",5,"Faça o leilão com seu parceiro e planeje as vazas para cumprir o contrato."],
  ["alquimia-buraco","Alquimia Buraco","1.0",5,"Escolha entre comprar e recolher o descarte para montar suas canastras."],
  ["alquimia-gamao","Alquimia Gamão","1.0",4,"Use os dados para avançar suas peças, bloquear o adversário e sair primeiro."],
  ["alquimia-ludo","Alquimia Ludo","1.0",4,"Escolha qual peão mover e leve sua equipe até o centro do tabuleiro."],
  ["forty-thieves","Forty Thieves","1.0",5,"Libere cartas nas dez colunas e complete as oito fundações do ás ao rei."],
  ["solitaire-collection","Alquimia Solitaire Collection","1.0",5,"Escolha uma variante de paciência e descubra como organizar as cartas em cada mesa."],
  ["alquimia-chess-v2.2","Alquimia Chess","2.2",4,"Antecipe a resposta do adversário e conduza o rei rival ao xeque-mate."],
  ["alquimia-chess960","Alquimia Chess960","1.0",4,"Descubra uma nova posição inicial e adapte sua abertura no xadrez de Fischer."],
  ["alquimia-damas","Alquimia Damas","1.0",4,"Domine as diagonais e encadeie capturas no tabuleiro de damas brasileiras."],
  ["alquimia-go","Alquimia Go","1.0",4,"Cerque territórios e encontre o momento certo de capturar as pedras rivais."],
  ["alquimia-pinball","Alquimia Pinball — Núcleo Arcano","1.0",2,"Mantenha a esfera em jogo e acerte os alvos do Núcleo Arcano."],
  ["alquimia-poker","Alquimia Poker","1.0",5,"Combine suas duas cartas com as da mesa e dispute o pote no Texas Hold’em."],
  ["alquimia-shogi","Alquimia Shogi","1.0",4,"Capture peças e recoloque-as em jogo neste clássico japonês."],
  ["alquimia-trilha","Alquimia Trilha","1.0",4,"Alinhe três peças para formar um moinho e remover uma peça adversária."],
  ["banco-infinito","Banco Infinito","1.0",1,"Administre seu banco e acompanhe os resultados mês a mês."],
  ["bebe-modo-pesadelo-v4.1","Bebê: Modo Pesadelo","4.1",1,"Interprete o choro do bebê e escolha os cuidados que ele precisa."],
  ["freecell","FreeCell","1.0",5,"Use as células livres para abrir caminho e completar os quatro naipes."],
  ["golf","Paciência Golf","1.0",5,"Escolha cartas de valor vizinho à carta aberta para limpar a mesa."],
  ["mahjong","Mahjong","1.0",4,"Encontre pares de peças livres para desmontar o tabuleiro."],
  ["mathtory(2)","Mathtory","1.0",3,"Monte linhas de produção e combine números com operações matemáticas."],
  ["paciencia(3)","Paciência","1.0",5,"Alterne cores nas colunas e reúna cada naipe do ás ao rei."],
  ["paciencia-piramide","Paciência Pirâmide","1.0",5,"Encontre pares que somem treze para desmontar a pirâmide."],
  ["republica-dos-trabalhadores","República dos Trabalhadores","1.0",1,"Distribua o orçamento e acompanhe os efeitos das decisões do governo."],
  ["spider","Spider","1.0",5,"Ordene as cartas do rei ao ás para retirar sequências completas."],
  ["sudoku","Sudoku","1.0",0,"Complete linhas, colunas e blocos com os números de um a nove."],
  ["templo-e-poder(2)","Templo & Poder","1.0",1,"Planeje obras, organize cultos e administre seu templo."],
  ["torre-de-hanoi","Torre de Hanói","1.0",0,"Transfira os discos entre as torres respeitando a ordem dos tamanhos."],
  ["treasuku-v6","Treasuku","6",0,"Use a lógica do Sudoku para avançar na exploração e ampliar sua coleção."],
  ["tripeaks","Paciência TriPeaks","1.0",5,"Abra caminhos pelos três picos escolhendo cartas de valor vizinho."],
  ["truco-sujo(4)","Alquimia Truco","1.0",5,"Dispute vazas e escolha a hora de pedir truco."],
  ["voltcraft","VoltCraft","1.0",3,"Monte circuitos e cumpra os objetivos de cada desafio."],
  ["yukon","Yukon","1.0",5,"Mova grupos de cartas para liberar os ases e completar os quatro naipes."],
  ['academia-arcana','Academia Arcana','1.0',1,'Funde uma escola de magia, recrute aprendizes e pesquise feitiços para expedições.','academia_arcana_v1_2026'],
  ['subsolo-99','Subsolo 99','2.0',2,'Perfure rochas, extraia minérios e alcance estações de suporte antes que o oxigênio acabe.','alquimia.subsolo99.save.v2'],
  ['sinal-verde','Sinal Verde','3.0',1,'Alterne os semáforos de quatro cruzamentos para reduzir as filas e evitar colisões.','alquimia-sinal-verde-v1'],
  ['civilizacao-eterna','Civilização Eterna','1.0',6,'Distribua trabalhadores, pesquise tecnologias e expanda seu povoado por novas regiões.','alquimia.civilizacao.eterna.v1'],
  ['paradoxo','Paradoxo','1.0',0,'Grave seus movimentos e coopere com ecos de turnos anteriores para abrir o portal de cada labirinto.','paradoxo-save-v1'],
  ['estacao-infinita','Estação Infinita','1.0',1,'Controle desvios e semáforos para levar cada trem à estação certa.','alquimia_estacao_infinita_v1'],
  ['fabrica-infinita','Fábrica Infinita','1.0',7,'Conecte minas, esteiras e máquinas para automatizar a produção e expandir sua fábrica.','alquimia-fabrica-infinita-v1'],
  ['forja-eterna','Forja Eterna','1.1',1,'Aqueça e martele o metal, entregue encomendas e contrate aprendizes para sua oficina.','alquimia.forja.eterna.v1'],
  ['taverna-dos-herois','Taverna dos Heróis','1.1',1,'Sirva aventureiros, contrate funcionários e envie heróis em expedições.','alquimia_taverna_herois_v1'],
  ['nexo-polar','Nexo Polar','1.0',2,'Alterne a polaridade do núcleo para absorver a energia da sua cor e sobreviver nos setores infinitos.','alquimia_nexo_polar_v1'],
  ['formiguerra','Formiguerra','3.10',6,'Escave túneis, recrute formigas e defenda sua colônia.','alquimia.formiguerra.v1'],
  ['nucleo-404-infinito','Núcleo 404: Infinito','1.0',6,'Construa torres e defenda o núcleo contra ondas sem fim.','alquimia-nucleo404-infinito-v1'],
  ['orbita-zero','Órbita Zero','1.1',2,'Alterne a fase da nave para capturar cristais e avançar pelos setores.','alquimia.orbitaZero.save.v1'],
  ['dungeon-2048','Dungeon 2048','1.3',0,'Escolha sua classe, deslize as peças e enfrente os monstros da masmorra.','alquimia.dungeon2048.v1'],
  ['nucleo-404','Núcleo 404','1.0',6,'Construa torres e proteja o núcleo da rede contra doze ondas de invasores.','alquimia-nucleo404-v1'],
  ['fusao-alquimica','Fusão Alquímica','1.0',0,'Solte minerais no caldeirão e combine pares para criar a Pedra Filosofal.','alquimia-games.fusao.v1.save'],
  ['alquimia-blocks','Alquimia Blocks','1.0',0,'Gire as peças em queda para completar linhas no modo infinito ou vencer desafios contra o relógio.','alquimia-blocks-v1-save'],
  ['vovogpt','VovôGPT','1.1',3,'Pratique conversas com a inteligência artificial em 12 missões guiadas.','vovogpt-v1-progress'],
  ['patinhas-e-blocos','Patinhas & Blocos','2.0',0,'Combine blocos da mesma cor para resgatar os bichinhos em seis mundos.','alquimia_patinhas_v2','alquimia_patinhas_v1'],
  ['trilho-livre','Trilho Livre','1.0',2,'Patine pela avenida, desvie dos ônibus e colete argolas para superar seu recorde.','trilho-livre-recorde'],
  ['pocoes','Alquimia das Poções','1.4',0,'Separe as cores, organize os frascos e descubra a harmonia de cada poção.','alquimia-pocoes-v1'],
  ['tile-fruit','Tile Fruit Musical','1.1',0,'Reúna três frutas iguais na bandeja e ouça as notas de cada peça.','alquimia-musical-tiles-v1'],
  ['memoria','Jardim da Memória','1.1',0,'Vire as cartas e encontre os pares escondidos neste jardim.','alquimia-jardim-memoria-v1'],
  ['caca-palavras','Caça-Palavras','1.0',0,'Encontre na grade seis palavras sorteadas de títulos da Wikipédia.','alquimia-caca-palavras-v1'],
  ['farmacia-idle','Farmácia Idle','2.4',7,'Cuide da farmácia, contrate funcionários e expanda sua rede de filiais.','farmacia-idle-network-v2','farmacia-idle-v1'],
  ['beleza-idle','Beleza Idle','1.1',7,'Produza cosméticos, embale pedidos e expanda sua rede de fábricas.','beleza-idle-network-v1','beleza-idle-legacy-v1'],
  ['fazenda-idle','Fazenda Idle','3.0',7,'Cuide da produção, gerencie sua equipe e expanda suas fazendas.','fazenda-idle-network-v1']
].map(([id,name,version,group,description,...keys])=>({id,name,version,group,description,keys,multiplayer:multiplayerIds.has(id)}));
const categories=['Raciocínio e memória','Simulação e gerenciamento','Ação e corrida','Educativos','Tabuleiro','Cartas','Estratégia e defesa','Idle e produção','Esportes','RPG e aventura'];
function whatsapp(url,title){
  return 'https://wa.me/?text='+encodeURIComponent('Conheça '+title+' no Alquimia Games! Jogos gratuitos para toda a família. '+new URL(url,location.href).href);
}
const counterService=new URL('../contador/',document.currentScript.src).href;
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

const popularityNameOrder = new Intl.Collator('pt-BR');
function comparePopularity(a, b) {
  return (b.total ?? -1) - (a.total ?? -1) || popularityNameOrder.compare(a.game.name, b.game.name);
}
async function loadPopularity(entries) {
  await Promise.all(entries.map(async entry => {
    try { entry.total = await readTotal(entry.game); }
    catch { entry.total = null; }
  }));
  entries.sort(comparePopularity);
}

const counterModule = new URL('contador.js', document.currentScript.src).href;
async function showCounter(element){return (await import(counterModule)).showCounter(element)}
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register(new URL('../sw.js',document.currentScript.src)).then(()=>navigator.serviceWorker.ready).then(reg=>reg.active?.postMessage('cache-current-game')).catch(()=>{});
}
