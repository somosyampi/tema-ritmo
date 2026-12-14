# Ritmo

Um tema cinematográfico e em movimento para a vitrine nova da Yampi, pensado para marcas de moda, beleza,
esporte e bem-estar que vendem pela imagem. Seções de tela cheia, títulos que se revelam, textos que se
acendem com a rolagem e uma página de produto em palco, com a compra num cartão flutuante.

## Usar numa loja

Instale o Ritmo pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código
do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Página inicial:** banner principal em tela cheia, com vídeo do YouTube sem cookies, foto ou a arte do
  tema, e o título que sobe palavra por palavra; faixa corrida com o Pix e as parcelas da loja; categorias em
  nomes grandes, em quadros ou em mosaico; vitrines com os cards entrando em cascata; manifesto que se acende
  com a rolagem; capítulos com a imagem fixa enquanto o texto passa; galeria que corre de lado; detalhe em
  close que aproxima a foto; depoimentos em letreiro.
- **Página de produto:** três layouts (palco com o cartão de compra flutuante, clássico e galeria
  horizontal) e três jeitos de mostrar as fotos; preço com Pix e parcelas, cashback, desconto por quantidade
  e pelo valor, kits, estoque baixo e garantias perto do botão; descrição e especificações em colunas,
  sanfonas ou abas; seções Em movimento (o vídeo do produto), Detalhes, Tabela de medidas, Passo a passo,
  compre junto, avaliações com a distribuição das notas, dúvidas e a barra de compra fixa.
- **Landing pages:** as oito seções do kit de conversão com o desenho do tema e seções novas para elas:
  manifesto da oferta com o preço, benefícios em sequência, vídeo depoimento, antes e depois que se revela
  com a rolagem, contagem em tela cheia, números da loja e a barra de compra fixa. O grupo Landing page das
  configurações escolhe o estilo das seções, da compra, da contagem, das garantias e das avaliações, a cor do
  botão de compra e o formato da barra.
- **Estilos para escolher:** cabeçalho que some ao rolar, com o logo no centro ou numa barra lateral; menu
  em tela cheia ou em gaveta; carrinho em gaveta, em tela cheia ou sob o ícone; rodapé com o nome em
  letreiro, em créditos ou em colunas; card com as informações sobre a foto, em legenda ou em cartaz;
  filtros em tela cheia, na lateral ou numa barra; banner em tela cheia, em moldura que abre ou em letreiro.
- **Movimento:** as animações seguem a rolagem e são feitas em CSS, só com `transform` e `opacity`. Sem
  suporte no navegador, com o movimento desligado nas configurações ou para quem pede menos movimento no
  aparelho, a página fica parada e completa.
- **Presets:** Cinema (o padrão, preto profundo e vermelho-filme), Luz do dia (off-white, grafite e azul) e
  Duna (areia, marrom e laranja, com títulos serifados).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as miniaturas
  do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Epilogue](https://fonts.google.com/specimen/Epilogue), da Etcetera Type Co.
- [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk), da Hanken Design Co.
- [Spectral](https://fonts.google.com/specimen/Spectral), da Production Type.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
