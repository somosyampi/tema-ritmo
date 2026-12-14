# tema-ritmo

O Ritmo é um tema cinematográfico da vitrine nova da Yampi, para marcas que vendem pela imagem e pelo
movimento. A plataforma da Yampi monta o modelo de cada página com o núcleo (`@useyampi/storefront-core`), e o
tema só devolve o HTML. O [README](README.md) explica o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`. Capítulos e Benefícios em sequência
  dividem o mesmo desenho (`sections/chapters/`), cada um com o seu schema e os seus textos.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`,
  com a arte do tema, `Scene`, e os textos que se revelam, `Words` e `FillText`), os traçados dos ícones
  (`icons.ts`), as ilhas do tema (`islands.tsx`), o código do navegador (`client.tsx`) e os substitutos de
  `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas do editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   carrosséis são scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde
   o navegador tem. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o
   mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. As do tema são duas, em `src/islands.tsx`: a
   `HeaderScroll`, que marca no `<html>` a direção da rolagem para o cabeçalho sumir, e a `HeroVideo`, que só
   põe o player do YouTube depois do carregamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--btn`, `--stage`, `--save`, `--accent-ink`), que o
   esquema de cores (`data-scheme`) de cada seção troca. Cor fixa no CSS, só no que fica sobre foto.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, menu, banner, carrinho,
   rodapé, card, categorias, página e fotos do produto, filtros e o grupo Landing page) moram nas configurações
   globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
12. **Número que o lojista escreve leva `manual`.** Contagem, pessoas na loja e números da loja avisam no editor
    que o dado é dele (Código de Defesa do Consumidor, art. 37), e nenhum deles aparece por padrão: a contagem em
    tela cheia começa sem data, e os números começam vazios.

## Movimento

- Tudo o que se move fica dentro de `@media (prefers-reduced-motion: no-preference)` e sob `[data-motion]`, que
  o `src/page.tsx` põe num invólucro com `display: contents` quando a configuração Movimento está ligada. O que
  depende da rolagem fica também dentro de `@supports (animation-timeline: view())`. O mesmo invólucro leva
  `data-over` quando o cabeçalho transparente fica sobre o banner principal, para o CSS não depender de `:has()`.
- Texto na fonte de títulos que quebra linha usa a entrelinha `--leading` (1,13em + 2px) ou mais: abaixo
  disso, a cedilha de uma linha encosta no acento da maiúscula de baixo ("PROMOÇÃO" sobre "NUTRIÇÃO"). Ficam
  de fora só o que não quebra linha (faixas, logo) e os números.
- O CSS de base é o estado parado e completo: sem suporte, sem movimento ou para quem pede menos movimento, o
  manifesto aparece aceso, os capítulos viram imagem e texto lado a lado, a galeria horizontal vira uma fileira
  que se desliza com o dedo, o antes e depois mostra as duas fotos lado a lado e as faixas ficam paradas.
- As animações usam só `transform` e `opacity` (e o `clip-path` da moldura do banner): nada que mude o layout
  durante a rolagem. Os letreiros pausam com o mouse ou o foco, e a faixa de logos tem o botão de pausa.
- A barra de compra fixa aparece quando o bloco de compra sai da tela: o `.product-info` dá nome à linha do
  tempo (`--buy`), e o `<main>` a expõe com `timeline-scope`. Sem suporte, ela fica sempre à vista.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem, compra, faixa corrida,
  manifesto da oferta, benefícios, garantias, avaliações, detalhes, perguntas e barra de compra), sem seção fixa.
  A contagem começa no modo "numa data" e sem data: ela só aparece quando o lojista escolhe o fim.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma. A personalização delas vem do grupo Landing page das configurações globais (`lp_*`), que vira
  `data-lp` no `<main>` e `data-layout`/`data-style` nos invólucros das seções.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra aproveita o tamanho das fotos da página de produto
  (`sections/product-main/`).
- Seções do tema feitas para a landing page, que leem `model.product`: `offer-manifesto`, `buy-bar`,
  `product-motion`, `product-closeups` e `size-table`; também valem nela `benefits`, `countdown`, `stats`,
  `before-after`, `video-testimonial`, `how-to`, `chapters`, `ticker`, `reel`, `closeup`, `manifesto` e as de
  conteúdo que só leem os próprios campos.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca. No
  estilo "numa barra no topo", o computador mostra a `FilterBar` e o celular continua com o painel.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e a vitrine ganha de 4 a 6 colunas.
- A página de produto tem três layouts (`product_layout`): palco, com as fotos na altura da tela e a compra num
  cartão fixo sobreposto; clássico, com as fotos de um lado e a compra presa do outro; e galeria horizontal, com
  as fotos numa faixa e a compra embaixo. As fotos (`product_gallery`) vão empilhadas, em mosaico ou com
  miniaturas (a galeria da `ProductView`). Na galeria do tema, a foto da `ProductView` fica escondida, com o
  mesmo `sizes` da primeira foto, para o navegador baixá-la uma vez só.
- A descrição e os detalhes (`info_layout`, na seção do produto) vão em colunas ou em abas, abaixo das fotos, ou
  em sanfonas dentro do painel de compra. Os detalhes passam pelo `Specs` do store-components; o tema não inventa
  campos de produto: medidas e cuidados só aparecem quando o lojista os escreve.
- Com a seção Tabela de medidas preenchida na página, o painel de compra ganha o link para ela.

## Estilo do tema

- **Segmento:** moda, beleza, esporte e bem-estar: marcas de estilo de vida que vendem pela imagem.
- **Tom:** de cinema, confiante e curto. Os textos falam com "você", em frases de trailer ("Feito para o seu
  ritmo", "Olhe de perto", "Agora é com você"), e o vocabulário de cena aparece pouco: "cena", "capítulo",
  "em movimento".
- **Tipografia:** Epilogue nos títulos, variável e pesada (800), com as letras juntas (-0,04em) e em maiúsculas;
  Hanken Grotesk no texto; rótulos em maiúsculas espaçadas, com um ponto do acento antes, como a luz de gravação.
  A Spectral, serifada, dá o ar editorial do preset Duna.
- **Cores:** Cinema é preto profundo (`--c-bg`), branco quente (`--c-text`) e vermelho-filme (`--c-accent`),
  usado no botão de compra, nos selos, na arte e nos detalhes. `--stage` é o palco das fotos: um holofote suave
  sobre a superfície, que faz as fotos de fundo transparente flutuarem.
- **Formas e ritmo:** cantos retos no preset padrão (o lojista arredonda em Cantos), linhas de 1px, sombra só no
  que flutua. Seções de tela cheia e espaço generoso entre elas (`--section`, de 64 a 144px vezes `--space`).
- **Arte sem foto:** quatro composições em CSS (`Scene`): a lente de uma câmera, um feixe de projetor, rastros de
  luz e um horizonte, sempre nas cores do tema e com grão. Valem no banner, nos capítulos, na galeria, no close,
  na contagem e no 404; nada de pessoas, marcas ou logos.
- **Variações:** cabeçalho que some ao rolar, com o logo no centro ou numa barra lateral; menu em tela cheia ou em
  gaveta; banner em tela cheia, em moldura que abre ou em letreiro; card sobre a foto, em legenda ou em cartaz;
  categorias em nomes grandes, em quadros ou em mosaico; carrinho em gaveta, em tela cheia ou sob o ícone;
  rodapé com o nome em letreiro, em créditos ou em colunas; filtros em tela cheia, na lateral ou numa barra.
- **Presets:** Cinema (o padrão: escuro, cabeçalho que some, card sobre a foto, produto em palco), Luz do dia
  (claro e azul, logo no centro, moldura que abre, card em legenda, produto clássico em mosaico, carrinho em tela
  cheia) e Duna (areia e laranja com Spectral, barra lateral, letreiro, card em cartaz, galeria horizontal,
  filtros numa barra).
- **Fotos:** produto em fundo transparente ou liso, inteiro no card; banners com luz de cena, espaço para o texto
  embaixo à esquerda, sem rostos identificáveis nem logos.
- **Evite:** movimento que esconda conteúdo sem volta, animação de layout (largura, altura, posição), letreiro sem
  pausa, e o acento em áreas grandes de texto pequeno: no fundo escuro, o vermelho só vai em texto grande, e o
  `--accent-ink` cuida do resto.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura, nos três presets, com o movimento
  ligado e desligado.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
