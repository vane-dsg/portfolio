// Textos do case. Troque tudo o que está entre colchetes; o build não deixa publicar com [preencher] sobrando.
// Seção que o case não tem: apague o bloco inteiro. Ela some da página e do índice.
// Dentro dos textos: **negrito**, [link](https://...) e, para outra página do site, [nome](/cases/sala-braille/)
export default {
  // o card da home, a aba do navegador e o "próximo projeto" saem daqui
  card: {
    name: "[preencher: nome do projeto]",
    meta: ["[preencher: área]", "[preencher: tipo de projeto]"],
    title: "[preencher: produto e intervenção]",
    text: "[preencher: resumo do card, em até duas frases]",
    teaser: "[preencher: frase de quando este for o próximo projeto]",
  },

  // abertura
  lede: "[preencher: resumo da página]",
  facts: [
    ["Meu papel", "[preencher]"],
    ["Equipe", "[preencher]"],
    ["Duração", "[preencher]"],
  ],
  cover: "[preencher: texto alternativo da imagem de capa]",
  // números do projeto, embaixo da capa (opcional): scale: [["12", "Telas"], ["5", "Testes"]],

  contexto: {
    title: "[preencher: o que acontecia antes]",
    text: ["[preencher: um parágrafo por item]"],
  },

  investigacao: {
    title: "[preencher: como você soube disso]",
    text: ["[preencher]"],
    imagem: ["investigacao", "[preencher: texto alternativo]"], // arquivo em assets/cases/<case>/, sem o .webp
    legenda: "[preencher: por que olhar para esta imagem]",
    // citação (opcional): quote: "“Fala da pessoa.”", by: "Quem falou",
  },

  // uma ou mais. Cada decisão tem o texto e, se quiser, uma imagem com comentários numerados
  decisoes: [
    {
      title: "[preencher: a decisão]",
      text: ["[preencher]"],
      tag: "[preencher: nome da tela]",
      imagem: ["decisao-1", "[preencher: texto alternativo]"],
      // área de cada comentário, em % da imagem: [esquerda, topo, largura, altura]
      pins: [
        [5, 10, 40, 30],
        [55, 10, 40, 30],
      ],
      notes: [
        ["[preencher: título do comentário 1]", "[preencher]"],
        ["[preencher: título do comentário 2]", "[preencher]"],
      ],
    },
  ],

  resultados: {
    title: "[preencher: o que mudou]",
    text: ["[preencher]"],
    // comparação em duas colunas (opcional)
    heads: ["Antes", "Agora"],
    rows: [["[preencher]", "[preencher]"]],
    // perguntas em aberto (opcional)
    ask: ["O que ainda quero investigar", [["[preencher: tema]", "[preencher: pergunta]"]]],
  },
};
