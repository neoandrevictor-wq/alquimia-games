# Alquimia Games

Portal estático com oito jogos gratuitos em português. O catálogo abre cada jogo na própria página. Os arquivos originais enviados pelo autor permanecem em Downloads.

## Executar no computador

Na pasta que contém este README, execute:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abra [o catálogo local](http://127.0.0.1:8000/). Use sempre a mesma porta para reencontrar as partidas. A PWA precisa de HTTPS ou localhost. Para encerrar o servidor, pressione Ctrl+C.

## Publicar na Vercel

1. Coloque os arquivos deste diretório em um repositório Git de sua conta.
2. Na Vercel, importe o repositório como um novo projeto no plano Hobby para uso pessoal. Selecione a pasta que contém `index.html` como raiz.
3. Escolha o preset **Other**, deixe o comando de build vazio e use `.` como diretório de saída. O arquivo `vercel.json` já define a saída e o encaminhamento do contador.
4. Clique em **Deploy** e abra o endereço HTTPS gerado. Abra um jogo por esse endereço e volte ao catálogo. Os links de WhatsApp passarão a conter o domínio público.

O projeto usa HTML, CSS e JavaScript puro e dispensa instalação de pacotes. [Configuração de projetos estáticos na Vercel](https://vercel.com/docs/builds/configure-a-build#output-directory).

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `index.html`, `css/portal.css`, `js/portal.js` | Catálogo, filtros por categoria, indicador de progresso e instalação |
| `js/catalog.js` | Nomes, versões, chaves de progresso, links do WhatsApp e leitura do contador |
| `games/` | Uma página HTML por jogo, com sua lógica, gráficos e áudio |
| `js/game.js`, `css/game.css` | Abertura, menu da partida, opções e integração de acessibilidade |
| `js/puzzle-support.js` | Controle de temporizadores e preferências dos jogos de raciocínio |
| `assets/` | Ilustrações do catálogo, logotipo e ícones instaláveis |
| `manifest.json`, `sw.js` | Instalação, recursos offline e atualização do cache |

## Jogar e continuar

Clique, toque, pressione Enter ou Espaço na abertura para ativar o áudio. **Novo jogo** pede confirmação quando existe progresso. **Continuar jogo** recupera o salvamento no menu inicial. Durante a partida, o botão de menu ou Esc pausa o jogo. Continuar nessa tela retoma a mesma partida em memória. **Sair do jogo** salva e volta ao catálogo.

As opções de som, volume, fonte, contraste e movimento ficam no menu de cada título. Os jogos usam efeitos e notas sintetizadas pelo Web Audio. Os títulos musicais conservam seus modos de identificação. Os jogos Idle mantêm o controle virtual, suas regras de produção e os cálculos próprios de rendimento offline.

O canto inferior direito exibe a versão da publicação. Ao publicar alterações, atualize `portalVersion` em `js/catalog.js` no formato ano.mês.dia.revisão. Os números nos cartões identificam as versões originais dos jogos.

## Progresso e atualização

O LocalStorage pertence ao navegador, perfil e origem (protocolo, domínio e porta). Partidas de arquivos abertos diretamente ou de um domínio de prévia podem ficar em outra origem. Remover os dados do site também remove o progresso.

| Jogo | Versão de origem | Chave principal |
| --- | --- | --- |
| Trilho Livre | 1.0 | `trilho-livre-recorde` (recorde em metros) |
| Alquimia das Poções | 1.4 | `alquimia-pocoes-v1` |
| Tile Fruit Musical | 1.1 | `alquimia-musical-tiles-v1` |
| Caça-Palavras | 1.0 | `alquimia-caca-palavras-v1` |
| Jardim da Memória | 1.1 | `alquimia-jardim-memoria-v1` |
| Farmácia Idle | 2.4 | `farmacia-idle-network-v2` |
| Beleza Idle | 1.1 | `beleza-idle-network-v1` |
| Fazenda Idle | 3.0 | `fazenda-idle-network-v1` |

Farmácia e Beleza também leem seus formatos anteriores. As preferências do menu usam `alquimia.options.<id>`. Para atualizar um jogo, preserve o domínio de produção, o identificador e suas chaves. Caso altere o formato, faça a leitura e a conversão da versão anterior no adaptador e teste com uma partida antiga antes da publicação.

## Instalação e uso offline

Abra o portal online uma vez para armazenar o catálogo. Abra online cada jogo que quiser usar offline. O navegador oferece a instalação quando há suporte. O botão **Instalar Alquimia Games** aparece no rodapé quando o navegador disponibiliza essa ação. No Safari para iPhone, use o menu de compartilhamento e **Adicionar à Tela de Início**.

Ao abrir ou recarregar uma página online, o navegador busca a versão publicada e guarda a resposta para uso offline. Atualizações comuns de HTML, CSS, JavaScript e imagens dispensam alteração manual da versão do cache. Uma partida aberta recebe o novo código na próxima navegação ou recarga. Os salvamentos permanecem no LocalStorage.

## Contadores

Em produção, cada página consulta `/contador/` com o domínio e o caminho daquela página. A regra em `vercel.json` encaminha a consulta para Hits.sh. O portal lê o número recebido no SVG e completa com zeros até oito dígitos. Recarregar a página pode somar outro acesso. Em localhost, offline ou quando a resposta é ilegível, aparece **Indisponível**.

Para trocar o fornecedor, altere o destino da regra e adapte `showCounter` em `js/catalog.js` ao formato retornado. Para hospedar fora da Vercel, configure a mesma rota no provedor.

## Adicionar outro jogo

1. Adicione o HTML em `games/` e a ilustração de mesmo identificador em `assets/art/`.
2. Cadastre o identificador, título, versão, categoria, descrição e chaves de salvamento em `js/catalog.js`.
3. Inclua a folha `css/game.css` e defina `window.alquimiaGame` antes de carregar `js/catalog.js` e `js/game.js`. Consulte um dos seis adaptadores para os caminhos relativos.
4. Implemente `hasSave()`, `activateAudio()`, `start(fresh)`, `pause()`, `resume()`, `save()` e `options(prefs)`. Use `extraOptions(container)` para controles próprios do jogo. Inicie seu ciclo de atualização em `start`. Preserve o estado na pausa e evite criar um segundo ciclo ao retomar.
5. Inclua o identificador no reconhecimento de páginas e na lista de ilustrações em `sw.js`. Acrescente ao cache os recursos adicionais necessários para a partida offline. Incremente a versão do cache.
6. Teste uma partida nova, uma partida existente e a reabertura offline antes de publicar.


## Validação desta entrega

- Chrome e Edge no Windows, com janelas de 320, 390, 768 e 1920 px. Foram exercitados os filtros do catálogo, a abertura dos seis jogos e o retorno ao portal.
- Foram testados o desbloqueio do AudioContext, as opções, o início de partida, a confirmação de substituição, a pausa, a retomada e o carregamento do progresso após recarregar. As URLs do WhatsApp continham o endereço da página correspondente.
- Em um perfil limpo, o catálogo abriu sem baixar o HTML dos jogos. Depois de visitar os seis e desligar o servidor, cada um abriu offline e iniciou uma partida. O Chrome retornou zero erros na verificação dos requisitos de instalação.
- Nos três Idle, 100 ciclos de pausa e retomada por jogo deixaram um único quadro de animação agendado durante a partida e nenhum na pausa. Com um salvamento de teste retrocedido em 60 segundos, a primeira retomada creditou os ganhos e a segunda, no mesmo instante, preservou o saldo.
- Os testes em navegador de desktop cobriram o funcionamento do áudio pelo estado do contexto. A avaliação em aparelhos físicos, a escuta do áudio, a instalação manual da PWA, o envio de mensagens pelo aplicativo, a contagem no domínio público e um perfil prolongado de uso de memória dependem de validação adicional.

O Caça-Palavras usa a API pública da Wikipédia em português (`list=random`, namespace de artigos). Aceita palavras inteiras de 4 a 9 letras cujo texto original contém apenas A–Z. Sem conexão, usa uma seleção guardada de títulos da Wikipédia. O tabuleiro e as palavras encontradas são salvos localmente.
