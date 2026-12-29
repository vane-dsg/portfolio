# Design system do portfólio

Este documento descreve o visual **do site**. As telas que aparecem dentro dos cases (aplicativo da Sala Braille, Meu Ônibus, Cabine de fotos) são imagens de outros produtos e seguem os design systems deles. Nada daqui se aplica a elas, e as cores delas não entram no site.

Os valores ficam em um lugar só: [`src/styles/design-system.css`](../src/styles/design-system.css). Mudar ali muda o site inteiro.

## Identidade

O site parece uma ferramenta de design aberta. É essa ideia que liga todas as páginas:

- **Grade fina ao fundo**, parada, enquanto o conteúdo rola por cima.
- **Contorno de seleção** com quatro alças em volta do que importa: apresentação, cards, Sobre mim, experiência e capa dos cases.
- **Etiqueta de componente** (losango e nome) em cima de cada peça selecionada.
- **Cursor com nome** para dizer quem fala: rosa para a Vanessa, azul para quem foi entrevistado.
- **Comentário numerado** sobre as telas, como os do Figma, com a nota ao lado ou embaixo.
- **Barra flutuante** no rodapé, no lugar do menu do topo. É escura nos dois temas.

Títulos em serifa com desenho irregular, texto em sans neutra, fundo quase preto (ou quase branco) e cor em pontos pequenos. Quem separa as partes é o espaço, sem linhas divisórias.

### Uso de cor

| Cor | Quando usar |
| --- | --- |
| Roxo (`--color-component`) | Seleção dos cards e dos cases, "Depois", o que é novo nos diagramas. |
| Azul (`--color-selection`) | Seleção da apresentação e da experiência, item atual da barra. Com texto branco em cima, use `--color-selection-strong`. |
| Rosa (`--color-accent`) | Foco do teclado e o cartão Sobre mim. |
| Cores de forma (`--shape-…`) | Fundo das capas, faixas e figurinhas. Nunca em texto. |

Uma capa usa uma cor só. O rodapé é sempre em preto, branco e cinza, no tema contrário ao da página.

## Tokens

As colunas de valor são preenchidas por `npm run docs`, que lê o arquivo de estilos. Edite só as duas últimas.

### Cores por tema

| Token | Escuro | Claro | Finalidade | Exemplo de uso |
| --- | --- | --- | --- | --- |
| `--color-bg` | `#0c0c0c` | `#faf7f9` | Fundo da página | `body` em `design-system.css` |
| `--color-bg-subtle` | `#161616` | `#f3eef4` | Fundo da foto enquanto carrega | `.intro-photo` em `Hero.css` |
| `--color-bg-raised` | `#1e1e1e` | `#eee8ef` | Nome que aparece sobre os botões da barra | `.dock-btn::before` em `Dock.css` |
| `--color-surface` | `#161616` | `#ffffff` | Cartões, blocos de diagrama | `.sel` em `Selection.css` |
| `--color-line` | `#2c2c2c` | `#dcd5de` | Linhas finas entre itens | `.xp` em `Experience.css` |
| `--color-line-strong` | `#404040` | `#bfb6c2` | Borda de blocos e linhas que precisam aparecer mais | `.st-do` em `Diagrams.css` |
| `--color-heading` | `#f9f9f9` | `#1f1f1f` | Títulos, valores e texto em destaque | `h1` a `h4` em `design-system.css` |
| `--color-text` | `#cdc9d0` | `#4b464e` | Texto corrido | `body` em `design-system.css` |
| `--color-accent` | `#f99dc0` | `#c2306f` | Foco e cartão Sobre mim | `--focus-ring` |
| `--color-component` | `#b88aff` | `#9747ff` | Contorno e preenchimento roxo | `.group` em `Projects.css` |
| `--color-component-text` | `#b88aff` | `#8a38f5` | O mesmo roxo em texto e traço fino | `.project-tag` em `Selection.css` |
| `--color-on-component` | `#1f1f1f` | `#fff` | Texto sobre o roxo cheio | `.project-tag` em `Selection.css` |
| `--color-frame-label` | `#7cc4f8` | `var(--color-selection-strong)` | Nome em cima da apresentação e da experiência | `.intro-name` em `Hero.css` |
| `--ribbon-tip-opacity` | `.12` | `.3` | Transparência da ponta das faixas dos projetos | `workL` em `Ribbon.jsx` |
| `--ribbon-tip-yellow` | `#b4531c` | `#fdebc4` | Ponta da faixa amarela | `workL` em `Ribbon.jsx` |
| `--ribbon-tip-pink` | `#a33a6c` | `#ffe3ee` | Ponta da faixa rosa | `workR` em `Ribbon.jsx` |

### Cores iguais nos dois temas

| Token | Escuro | Claro | Finalidade | Exemplo de uso |
| --- | --- | --- | --- | --- |
| `--color-selection` | `#0c8ce9` | igual | Seleção azul e item atual | `.dock-btn[aria-current]` em `Dock.css` |
| `--color-selection-strong` | `#0a74c4` | igual | Azul com texto branco em cima | `.dock-tab[aria-current]` em `Dock.css` |
| `--color-note` | `#8a38f5` | igual | Comentário numerado e moldura tracejada | `.st-num` em `Case.css` |
| `--color-cursor` | `#e31274` | igual | Cursor "Product Designer" | `.role` em `Buttons.css` |
| `--color-sticker-line` | `#1f1f1f` | igual | Traço das figurinhas | `.sticker .line` em `Hero.css` |
| `--color-bar` | `#2c2c2c` | igual | Barra e botões sobre imagens | `.dock` em `Dock.css` |
| `--color-bar-hover` | `#414141` | igual | O mesmo, com o mouse em cima | `.vw-btn:hover` em `ImageViewer.css` |
| `--color-bar-line` | `rgb(255 255 255 / .12)` | igual | Contorno interno e divisória da barra | `.dock-side` em `Dock.css` |
| `--shape-rose` | `#f99dc0` | igual | Capa da Cabine de fotos, faixa rosa | `cor: "rose"` no `index.jsx` do case |
| `--shape-sky` | `#c0eeff` | igual | Lâmpada e capa do card confidencial | `cor: "sky"` |
| `--shape-yellow` | `#ffcf3f` | igual | Livre para um case novo | `cor: "yellow"` |
| `--shape-lilac` | `#c9b0ff` | igual | Caneta; livre para um case novo | `cor: "lilac"` |
| `--shape-mint` | `#caf2df` | igual | Capa da Sala Braille | `cor: "mint"` |
| `--shape-teal` | `#299593` | igual | Capa do Meu Ônibus | `cor: "teal"` |

### Tipografia

`clamp(mínimo, proporcional, máximo)` faz o tamanho acompanhar a largura da tela.

| Token | Escuro | Claro | Finalidade | Exemplo de uso |
| --- | --- | --- | --- | --- |
| `--font-title` | `"Averia Serif Libre", Georgia, serif` | igual | Títulos, citações e números grandes | `h1` a `h4` |
| `--font-body` | `"Inter", "Helvetica Neue", Arial, system-ui, sans-serif` | igual | Todo o resto. Peso 500, com as formas alternativas `cv03`, `cv04`, `cv09` e `cv11` | `body` |
| `--line-height-title` | `1.2` | igual | Entrelinha dos títulos | `h1` a `h4` |
| `--line-height-body` | `1.6` | igual | Entrelinha do texto | `body`, `.st-page` |
| `--font-size-body` | `clamp(16px, calc(9.5px + .546875vw), 20px)` | igual | Texto padrão | `body` |
| `--font-size-small` | `clamp(15px, calc(12px + .2083vw), 16px)` | igual | Legenda no visualizador | `.vw-cap p` em `ImageViewer.css` |
| `--font-size-label` | `14px` | igual | Contador e nomes da barra | `.vw-count` em `ImageViewer.css` |
| `--font-size-h4` | `clamp(18px, calc(12px + .5208vw), 22px)` | igual | Títulos pequenos | `h3`, `h4` |
| `--font-size-intro` | `46px` | igual | "Oi, eu sou Vanessa Sousa" | `.intro-text h1` em `Hero.css` |
| `--font-size-group` | `clamp(30px, 2.6vw, 40px)` | igual | "Projetos profissionais" | `.group > h2` em `Projects.css` |
| `--font-size-card` | `clamp(26px, 2.4vw, 32px)` | igual | Título dos cards | `.case h3` em `Projects.css` |
| `--font-size-case-h1` | `clamp(33px, 3.6vw, 52px)` | igual | Título do case | `.st h1` em `Case.css` |
| `--font-size-case-h2` | `clamp(28px, 2.65vw, 38px)` | igual | Título de seção do case | `.st h2` em `Case.css` |
| `--font-size-case-h3` | `clamp(23px, 1.9vw, 27px)` | igual | Subtítulo do case | `.st h3` em `Case.css` |
| `--font-size-case-quote` | `clamp(21px, 1.7vw, 24px)` | igual | Citação e pergunta em destaque | `.st-quote` em `Case.css` |
| `--font-size-case-number` | `clamp(44px, 4.6vw, 64px)` | igual | Números do resultado | `.kn strong` em `KeyNumbers.css` |
| `--font-size-case-body` | `clamp(17px, 1.25vw, 18px)` | igual | Texto do case | `.st-page` em `Case.css` |
| `--font-size-case-note` | `16px` | igual | Notas numeradas | `.sg-note` em `Case.css` |
| `--font-size-case-caption` | `15px` | igual | Legendas | `.st-cap` em `Case.css` |

### Larguras e grade

| Token | Escuro | Claro | Finalidade | Exemplo de uso |
| --- | --- | --- | --- | --- |
| `--page-margin` | `clamp(12px, 5.20833vw, 100px)` | igual | Margem do quadro da página | `.frame` |
| `--content-width` | `min(1000px, 100vw - var(--sbw, 0px) - 2 * clamp(20px, 6vw, 80px))` | igual | Cards e Sobre mim | `.group` em `Projects.css` |
| `--case-width` | `1080px` | igual | Conteúdo dos cases | `.st-w` em `Case.css` |
| `--case-margin` | `clamp(20px, 5vw, 56px)` | igual | Margem lateral dos cases no celular | `.st-w` em `Case.css` |
| `--reading-width` | `680px` | igual | Coluna de leitura (65 a 85 caracteres por linha) | `.st-txt` em `Case.css` |
| `--reading-width-lede` | `720px` | igual | Resumo da abertura | `.sg-lede` em `Case.css` |
| `--reading-width-title` | `640px` | igual | Títulos de seção | `.st h2` em `Case.css` |
| `--grid-columns` | `16` | igual | Colunas da grade do fundo: 16, depois 12 (até 1100 px) e 6 (até 760 px) | `--grid-cell` |
| `--grid-cell` | `calc(min(1720px, 100vw - var(--sbw, 0px) - 2 * var(--page-margin)) / var(--grid-columns))` | igual | Tamanho de cada quadrado | `.canvas::before` em `Hero.css`, `.st` em `Case.css` |
| `--color-grid` | `color-mix(in srgb, var(--color-line) 36%, var(--color-bg))` | igual | Linha da grade | `.canvas::before` em `Hero.css` |

### Espaço, cantos, foco e sombra

| Token | Escuro | Claro | Finalidade | Exemplo de uso |
| --- | --- | --- | --- | --- |
| `--space-chapter` | `clamp(120px, 12.8vw, 184px)` | igual | Entre seções do case | `.st-sec` em `Case.css` |
| `--space-part` | `clamp(88px, 8.9vw, 128px)` | igual | Entre partes de uma seção | `.st-sec` em `Case.css` |
| `--space-visual` | `clamp(40px, 4.2vw, 60px)` | igual | Entre o texto e a imagem da mesma decisão | `.sg-part` em `Case.css` |
| `--space-caption` | `20px` | igual | Entre a imagem e a legenda ou as notas | `.st-fig` em `Case.css` |
| `--radius-xs` | `3px` | igual | Etiquetas pequenas, fotos em papel | `.print` em `About.css` |
| `--radius-s` | `4px` | igual | Etiqueta de componente e telas | `.project-tag` em `Selection.css` |
| `--radius-m` | `6px` | igual | Botões da barra, imagens dos cases | `.st .cv-zoom` em `Case.css` |
| `--radius-l` | `8px` | igual | Blocos dos diagramas | `.st-do` em `Diagrams.css` |
| `--radius-xl` | `13px` | igual | Barra, menus e botões do visualizador | `.dock` em `Dock.css` |
| `--focus-ring` | `3px solid var(--color-accent)` | igual | Contorno do foco do teclado | `:focus-visible` |
| `--shadow-bar` | `inset 0 0 0 1px var(--color-bar-line), 0 2px 5px rgb(0 0 0 / .25), 0 10px 24px rgb(0 0 0 / .3)` | igual | Barra e "Voltar" flutuante | `.dock` em `Dock.css` |
| `--shadow-floating` | `inset 0 0 0 1px var(--color-bar-line), 0 10px 24px rgb(0 0 0 / .3)` | igual | Botões sobre imagens e vídeos | `.clip-play` em `VideoClip.css` |
| `--shadow-device` | `0 18px 22px rgb(0 0 0 / .28)` | igual | Sombra dos aparelhos nas capas | `.case-cover img` em `Projects.css` |

## Hierarquia e composição dos cases

1. **Abertura:** categorias, título (`h1`), resumo à esquerda e dados do projeto à direita. A capa vem embaixo, selecionada em roxo.
2. **Seção:** título (`h2`) à esquerda e texto à direita, em colunas de 5 e 7 partes. Com citação ou foto ao lado, as colunas se invertem (`sg-rev`).
3. **Evidência:** a imagem na largura toda, com a etiqueta em cima e as notas numeradas embaixo.
4. **Subtítulo (`h3`):** outra decisão dentro da mesma seção.

O texto é alinhado à esquerda em tudo. Só os títulos dos grupos da home, as etiquetas de tamanho e o rodapé são centralizados.

Exemplo, de `src/cases/sala-braille/Pagina.jsx`:

```jsx
<Section id="st-track">
  <div className="sg-part">
    <div className="st-row">
      <h2 id="st-track">{track.title}</h2>
      <TextBlock text={track.text} />
    </div>
    <AnnotatedFigure tag={track.tag} notes={track.notes} img={img("turma", track.alt)} pins={…} />
  </div>
</Section>
```

### Classes de composição

| Classe | O que faz |
| --- | --- |
| `st-row` | Duas colunas (5 e 7). No celular, uma embaixo da outra. |
| `st-row sg-rev` | Colunas de 7 e 5: texto largo e citação, celular ou vídeo ao lado. |
| `st-row--mid` | Centraliza as colunas na vertical. |
| `sg-part` | Agrupa o texto e a imagem de uma mesma decisão. |
| `sg-pair` | Duas imagens lado a lado. |
| `sg-duo` | Duas colunas sobre um fundo mais claro, cada uma com título e texto. |

## Componentes

Todos ficam em `src/components/`. Antes de criar um, procure aqui.

| Componente | Para que serve | Variantes |
| --- | --- | --- |
| `base/Selection` | Contorno com quatro alças. `--sel` define a cor e `--on` o preenchimento | `size` mostra o tamanho em pixels |
| `base/Buttons` | `GhostButton` (sem moldura), `ExtLink` (abre em nova aba), `FillButton` (preenche com três cores), `CopyButton` | `variant="icon"` no `GhostButton` |
| `base/CursorTag` | Cursor com nome | Rosa na home, azul nos cases |
| `home/ProjectCard` | Card de projeto: um case ou um projeto só com link externo (`src/conteudo/externos.js`) | `compact` para os autorais; `selo` e `link` para o confidencial |
| `case/Section` | Seção do case | `aba` coloca no índice da barra |
| `case/TextBlock` | Título e parágrafos na largura de leitura | `h="h3"` para subtítulo |
| `case/Figure` | Imagem que abre ampliada, com legenda | `eager` carrega junto com a página |
| `case/AnnotatedImage`, `case/AnnotatedFigure` | Tela com comentários numerados | `crops` troca por recortes no celular |
| `case/TaggedFigure` | Imagem ou vídeo com etiqueta em cima | |
| `case/Quote` | Citação com o cursor de quem falou | `small` |
| `case/ComparisonTable` | Antes e depois em texto | Duas ou três colunas |
| `case/KeyNumbers` | Números do resultado: o número, o que ele mede e a comparação | `note` para a observação sobre os dados |
| `case/TopicList` | Título à esquerda e lista à direita | |
| `case/PhoneRow` | Telas de celular lado a lado | `now` para as novas (etiqueta roxa) |
| `case/VideoClip` | Vídeo com capa, que só carrega depois do clique | `video` (arquivo) ou `youtube` (código) |

### Estados

| Estado | Como aparece |
| --- | --- |
| Mouse em cima | Card: etiqueta e alças ficam cheias. Botão: preenche de baixo para cima. Botão sem moldura: fundo suave |
| Foco do teclado | Contorno rosa de 3 px (`--focus-ring`) |
| Atual | Fundo azul na barra e `aria-current` |
| Desligado | Setas do visualizador com 35% de opacidade |

## Cards da home

- **Projetos profissionais:** dois por linha a partir de 1000 px, com a capa em cima (proporção 456 × 452), categoria, título, descrição e botão. Os dois têm a mesma altura, e o botão fica preso à base. De 761 a 999 px, um por linha, com a capa ao lado do texto. Até 760 px, um por linha, com a capa em cima (proporção 1,6).
- **Projetos autorais:** dois por linha, menores, sem descrição e com o "Ver case" só em texto. Até 760 px, um por linha, com a capa à esquerda.
- **Selo "Confidencial":** no canto superior direito da capa, na faixa livre acima do aparelho. Cadeado de 14 px e texto de 14 px, sobre um tom mais claro da cor da capa. É secundário: a capa não escurece e o card funciona como os outros.
- **Capa do card confidencial:** `assets/externos/capa-abstrata.svg`, desenhada para o portfólio no padrão das outras: notebook e celular de frente, sobre cor sólida (`--shape-sky`). A interface é genérica e sem texto, com gráficos, documento e ícones do setor público. Não use tela, dado, menu ou logotipo de produto nessa capa, nem borrados.

## No celular

- Até 720 px, as colunas dos cases viram uma só, com o texto antes da imagem.
- Até 760 px, telas largas usam um recorte próprio, com o final `-celular` no nome do arquivo.
- Até 639 px, as seções da barra viram uma lista.
- Nenhuma página rola para os lados. Imagens e diagramas mantêm a proporção.

## Movimento

Tudo em GSAP, importado de `src/animacao.js`. Não há animação em CSS. Toda animação fica dentro de `gsap.matchMedia()`, e quem pede menos movimento recebe a página parada, já completa.

## Acessibilidade

- Texto e fundo têm contraste de pelo menos 4,5:1 nos dois temas.
- Toda imagem com informação tem texto alternativo, que descreve o que se vê. A legenda diz por que olhar.
- O case aberto prende o foco: a home, que fica por baixo, sai do alcance do teclado.
- `Esc` fecha primeiro a imagem ampliada e depois o case.
- Vídeos nunca começam sozinhos.
- Link externo tem a seta ↗ e avisa o leitor de tela que abre em nova aba.
- O selo "Confidencial" é texto, não só o ícone. O leitor de tela ouve também que o projeto não tem estudo de caso público.

## Onde alterar cada padrão

| Quero mudar | Arquivo |
| --- | --- |
| Cor, fonte, tamanho de título, espaço ou canto | `src/styles/design-system.css` |
| Cards e grupos da home | `src/components/home/Projects.css` |
| Abertura da home | `src/components/home/Hero.css` |
| Composição das páginas de case | `src/components/case/Case.css` |
| Diagramas | `src/components/case/Diagrams.css` |
| Barra e menus | `src/components/base/Dock.css` |
| Algo que só um case usa | `estilos.css` na pasta do case, como em `src/cases/sala-braille/` |

## Manter este documento em dia

1. Mude o valor em `src/styles/design-system.css`.
2. Rode `npm run docs`. Os valores das tabelas são copiados do código.
3. Se o comando avisar que um token está sem explicação, acrescente a linha na tabela com o nome dele e rode de novo.

## Divergências registradas

Estes valores existem de propósito fora da escala. Foram mantidos na migração:

- **Azul em dois tons.** `#0c8ce9` é o azul de seleção do Figma; com texto branco pequeno em cima, ou em texto sobre o fundo claro, usa-se `#0a74c4`, que tem contraste suficiente.
- **Raios próprios.** Telas de celular (até 26 px), cursor com nome (20 px), botão do vídeo (18 px) e balões têm o raio do objeto que imitam.
- **Tamanhos pequenos fixos.** 12, 13, 14, 15 e 16 px aparecem direto nos componentes quando o texto não deve encolher com a tela.
- **Dois pontos de quebra próximos**, 720 e 760 px: o primeiro muda colunas; o segundo troca imagens largas por recortes.
- **Respiro no fim do case** (`.st-page`) usa uma medida própria, menor que `--space-chapter`, para somar com o espaço da barra.
