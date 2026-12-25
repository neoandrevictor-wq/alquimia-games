const prefix='alquimia-portal:'+self.registration.scope;
const version=prefix+'v68';
const gamePath=/\/games\/[^/]+\.html$/;
const art=["bingo","universidade-turing-matematica","gladischess","age-of-forge-v1.0.18","alquimia-triple-dice","alquimia-wall-go","alquimia-ilha-do-tesouro-3d-v1.1","estacionamento-v1.1","torre-war","alquimia-blackjack","alquimia-gomoku","alquimia-leilao-de-tempo","alquimia-monster-arena","alquimia-sniper-poker","alquimia-tamagotchi","alquimia-unknown","alquimia_dj_neon_v5","batalha-naval-v1.1","campo-minado","come-come","detetive","forca","genius-n-cores","guerras","jogo-da-velha","maps-imobiliario-v1.0","material-dourado-3d","mimica-wiki","pouso-de-foguete","resta-um","alquimia-remove-one","alquimia-passeio-do-cavalo","gladisforge","alquimia-blind-gomoku-v1.1","alquimia-conquest-v3.9","alquimia-dice-poker","alquimia-hexagon","alquimia-math-poker","alquimia-stack-3","alquimia-timeline-v1.4","alquimia-antichess","arcane-mmorpg","alquimia-montagem","alquimia-chess-civilization","alquimia-territorios","alquimia-zombie-rush-v2","alquimia-tactics","alquimia-balanca","alquimia-zoologico","adventurers-life","alquimia-numero-secreto","kardashev","alquimia-corrida-de-regras","civilization-languages","alquimia-puzzle-cooperativo","alquimia-senet","alquimia-stratego","cryptography-academy","alquimia-virus-v2.2","alchemy-chess","alquimia-espadas","alquimia-mancala","wizard-chess","alquimia-copas","alquimia-cacheta","alquimia-domino-v1.3","alquimia-pife","solitaire-collection-500","alquimia-cancan","alquimia-tranca","alquimia-billiards-v2","alquimia-bridge","alquimia-buraco","alquimia-gamao","alquimia-ludo","forty-thieves","solitaire-collection","alquimia-chess-v2.2","alquimia-chess960","alquimia-damas","alquimia-go","alquimia-pinball","alquimia-poker","alquimia-shogi","alquimia-trilha","banco-infinito","bebe-modo-pesadelo-v4.1","freecell","golf","mahjong","mathtory(2)","paciencia(3)","paciencia-piramide","republica-dos-trabalhadores","spider","sudoku","templo-e-poder(2)","torre-de-hanoi","treasuku-v6","tripeaks","truco-sujo(4)","voltcraft","yukon",'hero','academia-arcana','subsolo-99','sinal-verde','civilizacao-eterna','paradoxo','estacao-infinita','fabrica-infinita','forja-eterna','taverna-dos-herois','nexo-polar','formiguerra','nucleo-404-infinito','orbita-zero','dungeon-2048','nucleo-404','fusao-alquimica','alquimia-blocks','vovogpt','patinhas-e-blocos','trilho-livre','pocoes','tile-fruit','memoria','caca-palavras','farmacia-idle','beleza-idle','fazenda-idle'];
const essential=['index.html','mais-jogados.html','js/ranking.js','js/contador.js','js/menu-nativo.js','css/menu-nativo.css','manifest.json','assets/icon.svg','assets/icon-192.png','assets/icon-512.png','css/portal.css','css/game.css','css/version.css','js/catalog.js','js/portal.js','js/game.js','js/puzzle-support.js',...art.map(id=>'assets/art/'+id+'.svg')];
const essentialUrls=new Set(essential.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 const previous=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==version);
 const visited=new Set();
 for(const key of previous)for(const req of await (await caches.open(key)).keys())if(gamePath.test(new URL(req.url).pathname))visited.add(req.url);
 await cache.addAll([...essential,...visited].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
// A direct first visit can precede control by the worker.
self.addEventListener('message',event=>{
 const url=event.source?.url && new URL(event.source.url);
 if(event.data==='cache-current-game'&&url?.origin===self.location.origin&&gamePath.test(url.pathname)){
   event.waitUntil((async()=>{const cache=await caches.open(version);if(!await cache.match(url.href,{ignoreSearch:true}))await cache.add(url.origin+url.pathname)})());
 }
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const key=url.pathname.endsWith('/')?new URL('index.html',url).href:url.origin+url.pathname;
 if(!gamePath.test(url.pathname) && !essentialUrls.has(key))return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(req,{cache:'no-store'});
   if(response.ok){
    try{await (await caches.open(version)).put(key,response.clone());}catch{}
   }else if(response.status>=500){
    const saved=await caches.match(key,{cacheName:version});
    if(saved)return saved;
   }
   return response;
  }catch{
   const saved=await caches.match(key,{cacheName:version});
   if(saved)return saved;
   if(req.mode==='navigate')return new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Jogo indisponível offline</title><main><h1>Este jogo precisa de conexão na primeira visita.</h1><p>Depois de aberto online, ele ficará disponível neste aparelho.</p><a href="../index.html">Voltar ao catálogo</a></main></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}});
   return Response.error();
  }
 })());
});
