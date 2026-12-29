# Portfólio de Vanessa Sousa

Portfólio de Product Design, em português, inglês e espanhol: **https://vane-dsg.github.io/portfolio/**

Reúne três estudos de caso completos (Sala Braille, Meu Ônibus e Cabine de fotos com IA), minha experiência e meus contatos.

- [Tecnologias](#tecnologias) · [Abrir no computador](#abrir-no-computador) · [Onde fica cada coisa](#onde-fica-cada-coisa)
- [Editar um texto](#editar-um-texto) · [Idiomas](#idiomas) · [Trocar uma imagem](#trocar-uma-imagem) · [Ajustar um estilo](#ajustar-um-estilo)
- [Criar um case](#criar-um-case) · [Projeto confidencial ou sem case](#projeto-confidencial-ou-sem-case) · [Usar os componentes](#usar-os-componentes)
- [Publicar](#publicar) · [Quando algo não aparece](#quando-algo-não-aparece)
- [Design system](docs/DESIGN-SYSTEM.md) · [Como criar um case, o guia editorial](docs/COMO-CRIAR-CASES.md)

## Tecnologias

Site estático em [React](https://react.dev), montado com o [Vite](https://vite.dev), com animações em [GSAP](https://gsap.com). O build gera um arquivo HTML para cada página, e o GitHub Pages publica o resultado.

## Abrir no computador

Você precisa do [Node.js](https://nodejs.org) 22 (serve a partir do 20.19). Abra o terminal na pasta do projeto e rode:

```bash
npm install      # só na primeira vez
npm run dev      # deixa o site em http://localhost:5173/portfolio/ e atualiza a cada mudança salva
```

`Ctrl + C` encerra. Para ver o site exatamente como vai para o ar:

```bash
npm run build    # confere tudo e atualiza as páginas publicadas
npm run preview  # mostra o resultado em http://localhost:4173/portfolio/
```

## Onde fica cada coisa

O que você edita:

```
src/
  pages/           home.jsx (página inicial) e case.jsx (estrutura de todos os cases)
  conteudo/        textos da home e dos botões: pt.js, en.js, es.js; experiencia.js; contato.js;
                   externos.js (projetos que só têm card, com link externo)
  cases/           uma pasta por case
    sala-braille/  index.jsx (posição e capa), pt.js, en.js, es.js (textos), Pagina.jsx (seções)
    meu-onibus/
    cabine-de-fotos/
  components/      base/ (botões, barra, seleção), home/ e case/. O .css fica ao lado do componente
  layouts/         a folha que abre o case, a barra dele e o "Voltar"
  styles/          design-system.css: cores, fontes, tamanhos e espaços do site inteiro
  fontes/          arquivos das fontes e as licenças
  index.html       molde de todas as páginas
assets/            imagens e vídeos: home/, logos/, cases/<case>/ e externos/
templates/case/    modelo para um case novo (não aparece no site)
docs/              design system e guia de cases
scripts/           última etapa do build e atualização das tabelas do design system
site.config.js     endereço do site
```

O que o `npm run build` cria, na raiz. **Não edite à mão**, porque o próximo build substitui:

```
index.html         página inicial
cases/             uma página por case
codigo/            JavaScript, estilos e fontes
sitemap.xml        lista de páginas para os buscadores
```

| Página | Endereço | Textos |
| --- | --- | --- |
| Início, com projetos, Sobre mim, Experiência e contato | `/portfolio/` | `src/conteudo/` |
| Sala Braille | `/portfolio/cases/sala-braille/` | `src/cases/sala-braille/` |
| Meu Ônibus | `/portfolio/cases/meu-onibus/` | `src/cases/meu-onibus/` |
| Cabine de fotos | `/portfolio/cases/cabine-de-fotos/` | `src/cases/cabine-de-fotos/` |

"Sobre mim" é uma parte da página inicial. O link direto é `/portfolio/#sobre`.

## Editar um texto

1. Abra o arquivo do idioma, por exemplo `src/cases/sala-braille/pt.js`.
2. Mude só o que está entre aspas. Se o texto tiver aspas dentro, use as curvas: “assim”.
3. Faça a mesma mudança em `en.js` e `es.js`.
4. Rode `npm run build` antes de publicar.

Dentro dos textos dos cases valem `**negrito**`, `[link](https://endereco.com)` e, para outra página do site, `[Sala Braille](/cases/sala-braille/)`.

O título, as categorias e o resumo do card ficam em `card`, no começo do arquivo. Eles aparecem na home, no topo do case, na aba do navegador e em "Próximo projeto". Mudou ali, mudou em todos.

A experiência fica em `src/conteudo/experiencia.js`, com os três idiomas juntos. E-mail e redes ficam em `src/conteudo/contato.js`.

## Idiomas

Português, inglês e espanhol. O navegador lembra a última escolha de quem visita; na primeira visita, o site abre em português.

- Textos da home, dos botões e para leitor de tela: `src/conteudo/pt.js`, `en.js` e `es.js`, com as mesmas chaves.
- Textos de cada case: `pt.js`, `en.js` e `es.js` na pasta dele. Sem tradução, o case aparece em português.
- Card com link externo: os três idiomas ficam juntos em `src/conteudo/externos.js`.

Depois de traduzir, confira o card nos três idiomas. O título mais longo define a altura da linha.

## Trocar uma imagem

Substitua o arquivo em `assets/`, **com o mesmo nome**. A largura e a altura são lidas do arquivo no build, sem precisar mudar nada no código.

- Use `.webp`. O [Squoosh](https://squoosh.app) converte de graça.
- Nomes em minúsculas, sem espaço nem acento. `Capa.webp` e `capa.webp` são arquivos diferentes no servidor.
- Imagem com o final `-celular` é o recorte usado em telas pequenas. Troque as duas.
- Se a tela tiver comentários numerados e a posição mudar, ajuste `pins` na `Pagina.jsx`: `[esquerda, topo, largura, altura]`, em porcentagem da imagem.
- O texto alternativo fica junto dos textos do case.
- `previa.jpg` é a imagem que aparece quando o link é compartilhado: 1200 × 630, em `.jpg`, com o assunto no centro. Fica em `home/` e em cada pasta de `cases/`. Case sem ela usa a capa.

Para trocar o vídeo do YouTube, mude o código em `<VideoClip youtube="…">`, em `src/cases/sala-braille/Pagina.jsx`. É o que vem depois de `watch?v=` no endereço. A capa é `video-sala-capa.webp`.

## Ajustar um estilo

Abra `src/styles/design-system.css` e mude o valor. Por exemplo, para os títulos das seções dos cases:

```css
--font-size-case-h2: clamp(28px, 2.65vw, 38px);   /* mínimo, proporcional à tela, máximo */
```

As cores têm um valor para o tema escuro e outro para o claro, em blocos separados no começo do arquivo. Depois, rode `npm run docs` para atualizar as tabelas do [design system](docs/DESIGN-SYSTEM.md).

## Criar um case

Antes do código, use o [guia editorial](docs/COMO-CRIAR-CASES.md) para chegar ao texto. Com o texto aprovado:

1. Copie a pasta `templates/case` para `src/cases/` e troque o nome dela, por exemplo `src/cases/meu-case`. **O nome da pasta vira o endereço:** `/portfolio/cases/meu-case/`.
2. Crie `assets/cases/meu-case/` e coloque as imagens. `capa.webp` é obrigatória.
3. Em `pt.js`, troque tudo o que está como `[preencher]`. Apague os blocos que o case não tem: a seção some da página e do índice.
4. Em `index.jsx`, escolha o bloco da home (`grupo`), a posição (`ordem`) e a cor da capa.
5. Rode `npm run dev` e confira. O card, o "Próximo projeto" e o índice aparecem sozinhos.
6. Quando o português estiver aprovado, copie `pt.js` como `en.js` e `es.js`, traduza e siga os comentários do `index.jsx`.

`npm run build` para com um aviso se sobrar `[preencher]` ou se faltar uma imagem.

Para mudar a ordem dos cards, mude `ordem` no `index.jsx` de cada case ou em `externos.js`. O "Próximo projeto" passa só pelos cases que têm página.

## Projeto confidencial ou sem case

Um projeto pode ter só o card na home, com link para uma publicação externa. Ele fica em `src/conteudo/externos.js` e usa o mesmo componente dos outros cards. Dá para configurar:

| Campo | O que é |
| --- | --- |
| `grupo`, `ordem` | Bloco da home e posição |
| `capa` | Imagem em `assets/`, cor de fundo e lado em que ela se apoia |
| `link` | Endereço, idioma da página de destino e ícone do botão. Abre em nova aba |
| `selo` | Ícone do selo sobre a capa. Sem esta linha, o card não tem selo |
| `textos.<idioma>.card` | Nome, categorias, título, descrição, texto do selo e texto do botão (`cta`) |

Este repositório é público. Escreva ali só o que pode ser lido por qualquer pessoa: o que está no código chega ao navegador, mesmo que não apareça na tela, e o que entra em um commit continua no histórico depois de apagado.

## Usar os componentes

Os componentes, com as variantes de cada um, estão na [lista do design system](docs/DESIGN-SYSTEM.md#componentes). Antes de criar um novo, procure ali. Para uma diferença pequena, acrescente uma propriedade ao que já existe. Um exemplo, dentro da `Pagina.jsx` de um case:

```jsx
<Section id="st-tests" aba="tests">
  <div className="st-row">
    <h2 id="st-tests" tabIndex={-1}>{tests.title}</h2>
    <TextBlock text={tests.text} />
  </div>
  <Figure img={img("teste", tests.alt)} cap={tests.cap} />
</Section>
```

## Publicar

O GitHub Pages publica a raiz da branch `main`. Por isso o resultado do build vai junto no commit:

```bash
npm run build
git add -A
git commit -m "Atualiza o resumo da Sala Braille"
git push
```

Com o [GitHub Desktop](https://desktop.github.com): rode `npm run build`, escreva o que mudou, clique em **Commit to main** e depois em **Push origin**. Em um ou dois minutos o site está atualizado; o andamento aparece na aba **Actions** do repositório.

A configuração fica em **Settings → Pages**: branch `main`, pasta `/ (root)`. O arquivo `.nojekyll` avisa o GitHub para publicar os arquivos como estão. Não apague.

**Outro endereço.** Mude `base` e `url` em `site.config.js` e refaça o build. Em um domínio próprio, `base` passa a ser `"/"`.

### Antes de publicar

- [ ] `npm run build` termina sem erro.
- [ ] Com `npm run preview`, abri a página que mudei no computador e no celular.
- [ ] Conferi os dois temas e os três idiomas.
- [ ] Nenhuma imagem nova mostra dado de outra pessoa, endereço interno ou tela de projeto confidencial. Borrão e corte precisam estar no arquivo: esconder por CSS não protege.

## Quando algo não aparece

| O que acontece | O que conferir |
| --- | --- |
| Mudei o texto e o site continua igual | Faltou `npm run build` antes do commit, ou o deploy ainda está em andamento na aba Actions. |
| Site sem estilo ou em branco depois de publicar | `base` em `site.config.js` precisa ser o caminho real do site: `/portfolio/` neste repositório. Refaça o build. |
| "Imagem não encontrada" no build | O nome no código e o do arquivo precisam ser iguais, inclusive maiúsculas. |
| Imagem trocada continua a antiga | É o cache do navegador. Recarregue com `Cmd + Shift + R` ou `Ctrl + F5`. |
| A página abre em outro idioma ou tema | O navegador lembra a última escolha. Teste em uma janela anônima. |
| Abrir o `index.html` com dois cliques mostra só parte do site | O site precisa de um servidor. Use `npm run preview`. |

## Como funciona por dentro

- **Páginas.** `scripts/gerar-paginas.js` cria um arquivo por endereço, com título, descrição e conteúdo. Por isso cada case abre e recarrega pelo próprio link. Depois que o JavaScript carrega, ir de uma página a outra não recarrega o site.
- **Endereços antigos.** `#case/onibus` e `#case/cabine` levam ao endereço novo.
- **Dependências.** React e React DOM (interface), GSAP e `@gsap/react` (animação). Só no build: Vite, o plugin de React e `image-size`, que mede as imagens. As versões exatas estão em `package-lock.json`.
- **Sem serviços externos.** Fontes e scripts são do próprio site. O YouTube só é chamado depois do clique no vídeo.
- **Créditos.** Ícones do [Lucide](https://lucide.dev) (licença ISC). Fontes Inter e Averia Serif Libre (licença em `src/fontes/LICENCAS.txt`).
