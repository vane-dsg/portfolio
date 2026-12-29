export default {
  card: {
    name: "Cabine de fotos",
    meta: ["Eventos", "Projeto voluntário"],
    title: "Cabine de fotos com IA: do design à implementação",
    teaser: "Como criei uma cabine de fotos com IA para um evento, da ideia à versão funcional.",
  },
  lede: "Criei uma cabine de fotos para o evento da comunidade UXFor: o participante tira três fotos no notebook e recebe no celular um template de stories pronto para postar. O projeto era voluntário e sem orçamento. Desenhei a experiência e conduzi a implementação com IA, da concepção visual à versão funcional em um dia, sem escrever uma linha de código.",
  facts: [
    ["Meu papel", "Ideia, fluxo, UX/UI e direção do desenvolvimento com IA"],
    ["Para", "Comunidade UXFor"],
    ["Tipo", "Trabalho voluntário"],
    ["Ferramentas", "Figma, Claude, VS Code, Supabase e GitHub Pages"],
  ],
  cover: "Notebook com a tela Suas fotos estão prontas e o QR code, ao lado de um celular com os templates de stories.",
  scale: [
    ["1", "Dia da concepção visual à versão funcional"],
    ["50+", "Sessões de fotos no evento"],
  ],
  why: {
    title: "Uma cabine de estudos que podia virar cabine de fotos",
    text: [
      "Fui a um evento no mesmo espaço onde, uma semana depois, aconteceria o da nossa comunidade. Lá havia uma cabine de estudos individual, e pensamos: por que não usar esse espaço para fazer uma cabine de fotos?",
      "A ideia era dar aos participantes um jeito diferente e divertido de registrar o evento. Cada story postado levaria a identidade visual do evento e o [@uxfor.br](https://www.instagram.com/uxfor.br/).",
    ],
    issues: [
      "O que a cabine precisava resolver",
      [
        ["Uso rápido e sem instrução", "A pessoa chega, tira as fotos e vai embora. A aplicação precisava ser fácil e intuitiva."],
        ["Envio para o celular", "As fotos tinham que sair do notebook e chegar ao celular de cada pessoa, prontas para postar."],
        ["Sem orçamento", "Era um projeto voluntário, sem dinheiro para ferramentas pagas de hospedagem."],
      ],
    ],
  },
  brief: {
    title: "O fluxo resolvido antes da primeira tela",
    text: [
      "Antes de qualquer tela, escrevi para a IA como se fosse um briefing: o cenário, quem ia usar, o que acontecia passo a passo e o que a pessoa levava no final.",
      "Com esse contexto, ela precisou adivinhar menos e perguntou o que faltava.",
    ],
    me: "O que eu disse",
    ai: "O que o Claude respondeu",
    prompt: [
      ["p", "quero fazer uma aplicação que vai servir para o seguinte cenário:"],
      [
        "ul",
        [
          "vou deixar meu notebook disponível em uma cabine durante um evento para as pessoas entrarem nela para tirar fotos",
          "ao entrar na cabine vai clicar em tirar foto",
          "o comportamento da tela deve se assemelhar à uma cabine de fotos real",
        ],
      ],
      [
        "ol",
        [
          "Irá aparecer um contador de 3 segundos para a pessoa se preparar para tirar a foto",
          "isso irá se repetir 3 vezes (3 fotos)",
          "o sistema, ao tirar as 3 fotos, vai disponibilizar um qr code na tela, que poderá ser lido com o celular",
          "ao abrir o qr code pelo celular, as fotos aparecem dentro do template que vou fazer (template já feito para colocar no story do instagram) e as fotos separadas também (fotos individuais)",
        ],
      ],
      ["p", "minhas perguntas antes de começar esse projeto:"],
      [
        "ol",
        [
          "como fazer essa integração entre o sistema que vai rodar no web e no mobile",
          "posso deixar a aplicação só local? ou seria interessante hospedar em algum lugar? (pensei no github)",
        ],
      ],
    ],
    reply: [
      "Com base no meu prompt, ele me orientou sobre toda a arquitetura da solução: fluxo inicial, como integrar a cabine web ao celular via QR Code, hospedar a aplicação e guardar as fotos na nuvem.",
      "Também antecipou limitações técnicas, riscos e estados de erro, tudo antes de escrever qualquer código.",
    ],
  },
  flow: {
    title: "Do notebook ao celular, sem precisar de instrução",
    tag: "Frames no Figma",
    text: [
      "Com base no fluxo, desenhei a tela de espera, a câmera, a tela do QR code e a página do celular, com a identidade visual do evento.",
      "Depois mandei os links dos frames para a IA e pedi que ela construísse seguindo esse layout.",
    ],
    alt: "Telas desenhadas no Figma: tela de espera, câmera, contagem, fotos prontas com o QR code e as telas do celular.",
    notes: [
      ["Espera", "Um convite e um único botão para começar."],
      ["Câmera e contagem", "O contador prepara a pessoa antes de cada uma das três fotos."],
      ["Fotos prontas", "O QR code leva as fotos do notebook para o celular."],
      ["No celular", "O template de stories preenchido e as fotos individuais para salvar."],
    ],
  },
  tools: {
    title: "Como decidi entre ferramentas que eu não conhecia",
    text: [
      "Em cada decisão, pedi para a IA me mostrar as opções e o que mudava em cada uma. A escolha final foi minha.",
      "Conectei a pasta do projeto ao Claude, que criou e editou os arquivos lá dentro. Meu trabalho foi um ciclo: pedir, testar no VS Code e voltar dizendo o que estava certo e o que precisava mudar.",
      "No Supabase, mandava um print de cada etapa quando travava. Aprendi o que é um bucket, para que serve uma regra de acesso e qual chave pode ficar no código.",
    ],
    heads: ["Decisão", "Escolha", "Por quê"],
    rows: [
      [
        "Onde fazer o código",
        "Pasta no VS Code, com HTML, CSS e JavaScript, sem framework",
        "Um site pequeno, que eu conseguia abrir e testar sozinha.",
      ],
      ["Onde guardar as fotos", "Supabase", "Gratuito e com armazenamento suficiente para o evento."],
      ["Onde publicar", "GitHub Pages", "Grátis e com https, que a câmera exige."],
    ],
  },
  tests: {
    title: "O que quebrou nos testes e como resolvi",
    text: "Nada saiu perfeito de primeira. Para cada bug, eu dizia à IA o que aconteceu, onde aconteceu e mandava um print.",
    heads: ["Bug", "O que acontecia", "Como foi resolvido"],
    rows: [
      [
        "Filtro no Safari",
        "As fotos em preto e branco eram salvas coloridas.",
        "O filtro passou a ser aplicado na própria imagem, pixel a pixel.",
      ],
      [
        "Granulado no celular",
        "Na prévia da câmera, o filtro se mexia e ficava forte demais.",
        "O efeito foi refeito para ficar parado e mais leve.",
      ],
      ["Imagens quebradas", "Alguns desenhos do template não apareciam.", "Os arquivos SVG foram simplificados."],
    ],
  },
  event: {
    title: "O que mudou depois que as pessoas usaram",
    text: "Com a cabine em uso, a aplicação mudou duas vezes: uma durante o evento e outra depois dele.",
    sides: [
      [
        "Durante o evento: fotos pelo celular",
        "Percebi que algumas pessoas poderiam não ir até a cabine, mas iam querer o template. O site passou a funcionar também no celular, e espalhei o QR code dele pelo local.",
        ["iteracao-camera", "Câmera da cabine aberta no celular, com os filtros e o botão de tirar foto."],
      ],
      [
        "Depois do evento: fotos da galeria",
        "O pessoal quis continuar usando o template com fotos que já tinha tirado. Antes da câmera, entrou uma tela com duas opções: tirar foto ou selecionar da galeria.",
        ["iteracao-escolha", "Tela do celular com as opções Tirar foto e Selecionar da galeria."],
      ],
    ],
  },
  end: {
    title: "Mais de 50 sessões de fotos no evento",
    text: "Cada sessão é alguém que tirou ou selecionou fotos e recebeu o template de stories pronto, com a identidade da UXFor.",
    cap: "Stories feitos na cabine, com os rostos desfocados.",
    alt: "Mosaico de stories feitos na cabine, com os rostos desfocados.",
    ask: [
      "O que a IA fez e o que continuou comigo",
      [
        [
          "Decisões de design",
          "A IA escreveu o código. Fui eu que observei o que construir, como cada tela devia ser, quando algo estava errado e o que mudar depois que as pessoas usaram.",
        ],
        [
          "Contexto no prompt",
          "Cenário, quem usa, o que acontece e o resultado esperado. Quanto mais contexto, menos a IA precisou adivinhar.",
        ],
        [
          "Limites",
          "Funcionou por ser um site pequeno, sem login e sem pagamento. Com dados sensíveis, alguém que entende de código precisaria revisar o que a IA escreveu, principalmente por segurança.",
        ],
      ],
    ],
  },
};
