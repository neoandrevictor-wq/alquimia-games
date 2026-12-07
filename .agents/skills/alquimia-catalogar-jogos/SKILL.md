---
name: alquimia-catalogar-jogos
description: Organize jogos HTML do portal Alquimia Games após o cadastro emergencial pelo BAT, com capas, filtros, menus nativos e contador por jogo.
---

Identifique o lote pelo diff do commit “Catalogar jogos automaticamente”. Leia as linhas novas em js/catalog.js e os títulos, controles e objetivos nesses HTMLs. Preserve IDs, URLs, salvamentos e alterações locais fora do lote.

Troque o texto genérico por uma frase sobre uma decisão do jogador. Ajuste nome, versão e grupo conforme o jogo. Crie uma capa SVG em assets/art/<id>.svg legível também no ranking. Mantenha o formato das linhas do catálogo reconhecido pelo publicar-jogos.cjs.

Jogos com window.alquimiaGame já usam css/game.css e js/game.js. Para jogos com menus próprios, localize o painel estável que contém os comandos nativos. Reaproveite css/menu-nativo.css e carregue js/menu-nativo.js como módulo com data-menu apontando para esse painel. Consulte games/freecell.html e games/alquimia-damas.html para os dois formatos. Preserve as ações originais, inclusive seleção de modos e multijogador. O módulo chama showCounter de js/contador.js uma vez por visita e reaproveita o valor ao reabrir o menu. Evite uma segunda chamada ao mesmo contador.

Confira portalVersion, recursos offline em sw.js e artes no cache. Sirva o projeto por HTTP, confira cartão, menu, início e retorno, telas estreitas e a presença de um único contador por painel. Em localhost o valor previsto é Indisponível. Para verificar o formato sem registrar visitas artificiais, intercepte /contador/ com um SVG de teste. Se houver publicação autorizada, inclua só arquivos do lote e confira o commit no upstream.
