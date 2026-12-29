export default {
  card: {
    name: "Meu Ônibus",
    meta: ["Mobilidade urbana", "Redesign conceitual"],
    title: "Meu Ônibus: redesign do aplicativo de transporte público de Fortaleza",
  },
  lede: "O Meu Ônibus é um aplicativo de transporte público de Fortaleza. Com a consulta de horários e a recarga do cartão divididas entre dois aplicativos, tarefas frequentes exigiam várias etapas. Neste projeto pessoal, investiguei essas dificuldades com cinco usuários, redesenhei os principais fluxos e voltei aos mesmos participantes para avaliar a nova experiência.",
  facts: [
    ["Meu papel", "UX/UI Designer"],
    ["Tipo", "Projeto pessoal, sem ligação com o app oficial"],
    ["Duração", "3 meses"],
  ],
  cover:
    "Dois celulares com o app redesenhado: a tela inicial com o mapa e a parada mais próxima, e a carteira com os cartões de transporte.",
  why: {
    title: "Duas tarefas do dia a dia, divididas em dois aplicativos",
    text: [
      "O Meu Ônibus foi feito para reunir o que quem anda de ônibus mais precisa: ver os horários nas paradas em tempo real e recarregar o cartão de transporte sem ir a um posto.",
      "Com o tempo, as funções foram separadas. Um app ficou com a consulta e a recarga dos cartões, e o outro, só com os horários. Os fluxos ficaram confusos e as informações, mal organizadas.",
    ],
  },
  study: {
    title: "O que as avaliações e as sessões presenciais mostraram",
    text: [
      "Uso o app no dia a dia, então comecei pela minha experiência. Depois fui ver se outras pessoas passavam pelo mesmo.",
      "Nas lojas, analisei os comentários em destaque dos dois apps. Fiquei com os que explicavam onde o usuário travava e descartei os vagos, como “o app é ruim” ou “trava demais”.",
      "Nessa primeira rodada, também observei cinco pessoas usando o aplicativo original para ver o horário do ônibus, ver o saldo e recarregar o cartão.",
    ],
    board: [
      "Quadro das sessões presenciais. Em roxo, as respostas. Em verde, as ideias que surgiram.",
      "Quadro da pesquisa presencial: cada pergunta do roteiro com as respostas dos participantes e as ideias de solução que surgiram.",
    ],
    persona: {
      title: "Quem orientou as prioridades",
      name: "Ana Carolina, 20 anos",
      sub: "Persona. Estuda Publicidade, mora longe do centro e pega ônibus todo dia para a faculdade.",
      alt: "Foto da persona Ana Carolina.",
      text: "Criei a persona a partir da pesquisa, principalmente das sessões presenciais, para decidir quais problemas vinham primeiro.",
      items: [
        [
          "Objetivos",
          "Ir e voltar da faculdade rápido, planejar o trajeto com horários confiáveis e recarregar o cartão sem ir a um posto.",
        ],
        [
          "Frustrações",
          "Precisa de vários cliques para ver o saldo e de outro app para recarregar. Já confiou na previsão, e o ônibus não apareceu ou demorou muito.",
        ],
        ["Comportamentos", "Usa o app todo dia para ver a previsão e prefere apps que economizam tempo."],
      ],
    },
    map: {
      title: "Da abertura do app à recarga, onde a frustração aparecia",
      text: "Organizei o que a pessoa faz, pensa e sente em cinco etapas do uso. A frustração começava na abertura, sem as paradas próximas, e voltava no saldo e na recarga.",
      cap: "Mapa de jornada, com as melhorias possíveis em cada etapa.",
      alt: "Mapa de jornada em cinco etapas (abertura do app, localização da parada, consulta de horários, visualização do saldo e recarga), com o que o usuário faz, pensa, sente e as melhorias.",
    },
    issues: [
      "Os problemas que priorizei",
      [
        ["Saldo e recarga", "Ver o saldo exigia vários cliques, e o fluxo de recarga era demorado e confuso."],
        ["Dois aplicativos", "Para recarregar, a pessoa saía do Meu Ônibus e abria outro app."],
        ["Pesquisa e navegação", "Itinerários difíceis de encontrar, interface confusa e muitos cliques."],
        ["Contraste", "Textos com cor parecida com a do fundo, difíceis de ler para idosos e pessoas com baixa visão."],
      ],
    ],
  },
  before: "Antes",
  after: "Depois",
  draft: {
    title: "Menos cliques, a começar pelo saldo e pela recarga",
    text: [
      "Desenhei os novos fluxos à mão antes de ir para o Figma. Revisitei o fluxo antigo para encurtá-lo e deixar as tarefas mais simples.",
      "Priorizei a consulta do saldo e a recarga, as duas tarefas que exigiam vários cliques e outro app.",
    ],
    cap: "Rascunhos dos três fluxos: início, pesquisa e recarga.",
    caps: ["Início, com o saldo e a busca no topo.", "Pesquisa e resultado da linha.", "Recarga, com valores e formas de pagamento."],
    alt: "Wireframes à mão dos novos fluxos: tela inicial com saldo e busca, pesquisa e resultado da linha, e recarga com valores e formas de pagamento.",
  },
  home: {
    title: "A parada mais próxima já na abertura",
    text: [
      "Quem abria o app esperava ver logo as paradas próximas. O mapa, porém, aparecia longe da cidade, e era preciso dar zoom até encontrá-las.",
      "Redesenhei a abertura para começar pela parada mais próxima, já com os próximos ônibus e quanto tempo falta para cada um. O saldo do cartão principal fica no topo.",
      "Com um clique na parada, a pessoa vê todas as linhas que passam nela e a previsão de chegada de cada uma. Antes, essa consulta levava 3 cliques.",
    ],
    quote:
      "“Ao abrir, poderia mostrar os pontos de ônibus e seus horários de forma rápida, mas exige vários cliques para visualizar as informações.”",
    by: "Avaliação marcada como útil por 317 pessoas",
    old: [
      [["inicio-antes-1", "App antigo ao abrir: mapa da América do Sul, muito afastado da cidade."], "O mapa abria longe da cidade."],
      [
        ["inicio-antes-2", "App antigo com zoom no mapa: dezenas de marcadores de ônibus sobrepostos."],
        "Com o zoom, os marcadores se sobrepunham.",
      ],
    ],
    now: [
      [
        [
          "inicio-depois",
          "Nova tela inicial: saldo da carteirinha no topo, busca e mapa com a parada mais próxima, as linhas e o tempo até cada ônibus chegar.",
        ],
        "O app abre na parada mais próxima, com o tempo de cada ônibus.",
      ],
    ],
  },
  search: {
    title: "Uma pesquisa só, com sugestões antes de digitar",
    text: [
      "A pesquisa falhava se o filtro certo não fosse escolhido antes. Procurei o número da minha linha com o filtro “Local” marcado e recebi resultados de outros lugares do mundo.",
      "Nas sessões, as pessoas também precisavam clicar algumas vezes nos filtros até ver o ônibus.",
      "Transformei linhas, paradas e viagem em abas da mesma pesquisa. Cada uma já mostra sugestões antes de a pessoa digitar.",
    ],
    old: [
      [
        ["pesquisa-antes-1", "Busca antiga pelo número 029 trazendo resultados de outros lugares do mundo."],
        "Com o filtro errado, a linha não aparecia.",
      ],
      [["pesquisa-antes-2", "Busca antiga em que o campo some ao digitar."], "O campo de pesquisa sumia ao digitar."],
    ],
    now: [
      [["pesquisa-linhas", "Nova pesquisa na aba Linhas, com linhas sugeridas."], "Linhas sugeridas logo na abertura da pesquisa."],
      [
        ["pesquisa-paradas", "Nova pesquisa na aba Paradas, com paradas sugeridas e as linhas de cada uma."],
        "Paradas, com as linhas que passam em cada uma.",
      ],
      [
        ["pesquisa-viagem", "Nova pesquisa na aba Viagem, com origem, destino e as combinações de linhas."],
        "Viagem, com as combinações de linhas e o tempo total.",
      ],
    ],
  },
  line: {
    title: "Trocar o sentido sem refazer a pesquisa",
    text: [
      "Depois de escolher um sentido, era preciso pesquisar tudo de novo para trocar. O contraste baixo dificultava a leitura, e os marcadores do mapa abriam a mesma tela em qualquer filtro.",
      "Cada resultado ganhou a sua tela: a linha com o itinerário inteiro, a parada com os próximos ônibus e a viagem com o ponto onde descer.",
    ],
    old: [
      [
        ["pesquisa-antes-3", "Modal Escolha o trajeto, para escolher o sentido da linha."],
        "O sentido precisava ser escolhido antes de ver a linha.",
      ],
      [["pesquisa-antes-4", "Linha no mapa com pouco contraste e a lista de ônibus abaixo."], "O nome da parada quase sumia sobre o mapa."],
    ],
    now: [
      [
        ["linha", "Itinerário da linha Náutico com todas as paradas e o botão Trocar sentido."],
        "Itinerário completo e troca de sentido na mesma tela.",
      ],
      [
        ["parada", "Parada Avenida 13 de maio com todas as linhas e o tempo de cada uma."],
        "Todas as linhas da parada e quanto falta para cada uma.",
      ],
      [
        ["viagem", "Trajeto da viagem no mapa, com horário de chegada e onde descer."],
        "Trajeto no mapa, horário de chegada e onde descer.",
      ],
    ],
  },
  balance: {
    title: "O saldo saiu do fim da tela para o topo do app",
    text: [
      "Antes, ver o saldo levava 4 cliques. Era preciso abrir o app de recarga, escolher o cartão e chegar ao fim da tela para encontrar a informação mais procurada.",
      "Reuni os cartões em uma carteira, cada um com o saldo e o botão de recarregar. A pessoa escolhe o que mais consulta, e o saldo dele passa a aparecer na tela inicial, sem nenhum clique.",
    ],
    quote: "“A visualização do saldo é complicada, exigindo vários cliques, e a cor da fonte não contrasta bem com o fundo.”",
    by: "Avaliação marcada como útil por 159 pessoas",
    old: [
      [
        ["recarga-antes-3", "Lista de cartões que precisa ser escolhida antes de ver o saldo. Nomes e números borrados."],
        "Antes do saldo, a escolha do cartão.",
      ],
      [["recarga-antes-4", "Tela do cartão com o saldo no fim, depois dos botões. Número borrado."], "O saldo ficava no fim da tela."],
    ],
    now: [
      [
        ["carteira", "Nova carteira com a carteirinha de estudante e o vale transporte, o saldo de cada um e o botão Recarregar."],
        "Saldo e recarga de cada cartão na carteira.",
      ],
    ],
  },
  topup: {
    title: "Recarga completa sem sair do aplicativo",
    text: [
      "Para recarregar, a pessoa saía do Meu Ônibus e precisava usar outro app. Nas sessões, a maioria descreveu isso como “inconveniente”.",
      "Coloquei valor, forma de pagamento e confirmação em um fluxo só, dentro do app, e a recarga passou de 6 para 3 cliques.",
      "Também propus a recarga automática: quando o saldo fica menor que uma passagem, a recarga é cobrada no cartão de crédito cadastrado.",
    ],
    old: [
      [
        ["recarga-antes-1", "Aviso do app antigo dizendo que o usuário será levado para outro ambiente para recarregar."],
        "O app avisava que levaria a pessoa para outro ambiente.",
      ],
      [
        ["recarga-antes-2", "Tela inicial do app de recarga, com vários botões de cartão e de QR Code."],
        "No outro app, a recarga ficava entre vários botões.",
      ],
    ],
    now: [
      [
        ["recarga-completa", "Nova recarga em uma tela: valores sugeridos, outro valor, formas de pagamento e recarga automática."],
        "Valor e forma de pagamento na mesma tela.",
      ],
      [
        ["recarga-auto", "Recarga automática ligada, com os cartões de crédito cadastrados."],
        "Recarga automática com um cartão de crédito cadastrado.",
      ],
      [["recarga-ok", "Tela de pagamento confirmado."], "Confirmação, com o prazo para o saldo aparecer."],
    ],
  },
  end: {
    title: "O que mudou nas principais tarefas",
    text: "Depois de redesenhar os fluxos, voltei aos cinco participantes da pesquisa inicial para avaliar a nova experiência. Retomei três tarefas do dia a dia que haviam apresentado dificuldades na primeira rodada: consultar a previsão de chegada, verificar o saldo e recarregar o cartão.",
    // [número, o que ele mede, comparação]
    numbers: [
      ["67%", "menos cliques para consultar a previsão de chegada", "De 3 para 1 clique"],
      ["0 cliques", "para visualizar o saldo do cartão", "Antes, eram necessários 4 cliques"],
      ["50%", "menos cliques para recarregar o cartão", "De 6 para 3 cliques"],
    ],
    note: "Os dados comparam os cliques necessários nos fluxos analisados do aplicativo original e do protótipo. O estudo foi realizado de forma independente, sem vínculo com o aplicativo oficial. Ainda quero avaliar como pessoas idosas e com baixa visão usam as novas telas.",
    auto: {
      title: "O risco de ficar sem saldo na hora de embarcar",
      text: [
        "Quatro dos cinco participantes consideraram a recarga automática útil. Segundo eles, o saldo pode levar cerca de 30 minutos para ficar disponível após o pagamento. Para quem percebe que está sem crédito pouco antes de embarcar, fazer uma recarga naquele momento pode ser tarde demais.",
        "Na proposta inicial, a recarga automática seria acionada quando o saldo ficasse abaixo do valor de uma passagem. Considerando o tempo de processamento relatado, uma possibilidade a investigar é permitir que cada pessoa defina o saldo mínimo para acionar a recarga.",
      ],
      rule: [
        "Detalhe da tela de recarga: a opção Auto-recarregar meu cartão, com o texto “Recarrega quando o saldo disponível for menor que o valor de uma passagem”.",
        "A regra da proposta inicial, na tela de recarga.",
      ],
    },
  },
};
