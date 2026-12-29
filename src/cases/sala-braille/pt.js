export default {
  card: {
    name: "Sala Braille",
    meta: ["EdTech", "Tecnologia assistiva", "Acessibilidade"],
    title: "Sala Braille: ensino presencial e remoto de braille",
    text: "Estruturei os fluxos e layouts do aplicativo que permite ao professor acompanhar em tempo real a escrita dos alunos em braille.",
    teaser:
      "Como desenhei a experiência de um aplicativo que conecta professores, alunos e dispositivos braille em aulas presenciais e remotas.",
  },
  lede: "Como permitir que um professor acompanhe a escrita em braille de vários alunos, inclusive à distância? Estruturei os fluxos e layouts do aplicativo da Sala Braille e trabalhei com as equipes de software e firmware para conectar a experiência digital aos equipamentos utilizados nas aulas presenciais e remotas.",
  facts: [
    ["Meu papel", "UX/UI Designer · Bolsista"],
    ["Instituição", "Instituto Iracema"],
    ["Equipe", "2 designers, equipes de software e firmware e coordenação do projeto"],
    ["Duração", "Cerca de 1 ano e 4 meses"],
  ],
  cover:
    "Tablet sobre uma mesa, com a tela de acompanhamento da turma aberta, e, logo atrás dele, quatro células braille físicas lado a lado, formando a palavra casa.",
  why: {
    title: "Ensinar braille exigia alternativas aos materiais disponíveis",
    text: [
      "No Instituto dos Cegos, em Fortaleza, as professoras buscavam alternativas para tornar a alfabetização em braille mais interessante para as crianças. Os recursos disponíveis eram limitados e, para alguns alunos, o deslocamento até a instituição também dificultava a participação nas aulas.",
      "Desenvolvida a partir das pesquisas em tecnologia assistiva do [Instituto Iracema ↗](https://institutoiracema.org.br/pt/tecnologia-assistiva), a Sala Braille reúne dispositivos físicos a um aplicativo que permite aos professores acompanhar a escrita dos alunos durante as atividades.",
    ],
    alt: "Mãos de estudante sobre uma mesa: a direita escreve em braille com um punção e uma reglete de metal presa a uma prancheta, e a esquerda acompanha uma folha impressa com letras.",
    cap: "Antes da Sala Braille, os alunos utilizavam recursos como a reglete e a punção para escrever em braille no papel.",
  },
  remote: {
    title: "Como adaptei a dinâmica da sala de aula para o ensino remoto",
    text: [
      "Quando entrei no projeto, o escopo das aulas presenciais já estava definido em alguns esboços de interface. Assumi a estruturação dos fluxos e layouts, enquanto outro designer ficou responsável pela parte visual.",
      "O professor que coordenava o projeto propôs ampliar a solução para o ensino remoto. O desafio era permitir que os professores continuassem gerenciando os equipamentos mesmo estando distantes dos alunos.",
      "Propus que o professor pudesse visualizar os equipamentos conectados e escolher qual dispositivo cada aluno utilizaria durante a atividade. Trabalhei com as equipes de software e firmware para definir como essa interação funcionaria nas aulas presenciais e remotas.",
    ],
    tags: ["Professor", "Aluno", "Bluetooth", "Sala online", "Na atividade", "Disponível"], // pessoas, conexões e situação de cada equipamento
    // [título, lugares, o que cada pessoa faz, legenda, descrição para leitor de tela]
    modes: [
      [
        "Na aula presencial",
        ["Na mesma sala"],
        ["Vê os equipamentos no tablet e associa cada um a um aluno."],
        "O Bluetooth liga os equipamentos direto ao tablet do professor, que está na sala com a turma.",
        "Diagrama da aula presencial. Professor e alunos estão na mesma sala. Os equipamentos dos três alunos se conectam por Bluetooth ao tablet do professor, que associa cada um a um aluno.",
      ],
      [
        "Na aula remota",
        ["Longe dos equipamentos", "Perto dos equipamentos"],
        ["Vê os equipamentos do aluno e escolhe qual usar na atividade.", "Entra na sala com um código."],
        "O Bluetooth liga os equipamentos ao dispositivo do próprio aluno, que está perto deles. O professor gerencia tudo à distância, pelo aplicativo.",
        "Diagrama da aula remota. Professor e aluno estão em lugares diferentes, ligados pela sala online do aplicativo. O aluno entra com um código, e os equipamentos dele se conectam por Bluetooth ao dispositivo que ele usa. O professor escolhe qual será usado na atividade.",
      ],
    ],
    both: "Nos dois formatos, o professor acompanha a escrita em tempo real pelo aplicativo.",
  },
  track: {
    title: "Acompanhamento simultâneo da escrita dos alunos",
    tag: "Acompanhamento da turma",
    text: [
      "Alguns equipamentos permitiam escrever frases completas. A interface precisava reservar espaço para exibir esses textos sem reduzir a quantidade de alunos que o professor conseguia acompanhar ao mesmo tempo.",
      "Organizei os estudantes em linhas, com uma área central dedicada à escrita e à tradução em tempo real. Na lateral direita, mantive visíveis os tipos de equipamentos associados a cada aluno.",
    ],
    alt: "Tela do professor com seis alunos em linhas e a barra lateral minimizada: nome à esquerda, escrita em braille com a tradução no centro e dispositivos à direita.",
    notes: [
      ["Identificação do aluno", "Nome e acesso ao registro de presença."],
      ["Escrita em tempo real", "Espaço horizontal para acompanhar desde caracteres individuais até frases completas."],
      ["Dispositivos associados", "Identificação dos tipos de equipamento disponíveis para cada estudante."],
    ],
  },
  pair: {
    title: "Como identificar e testar os dispositivos antes da aula",
    text: [
      "Um equipamento podia aparecer como conectado e, ainda assim, não responder corretamente. Com vários dispositivos semelhantes disponíveis, o professor também precisava descobrir qual deles estava selecionando.",
      "Na janela de associação, organizei os equipamentos de forma que fosse possível identificar quais já estavam vinculados e testar a resposta de cada um antes de distribuí-los.",
      "Ao selecionar um dispositivo no aplicativo, suas células braille se movimentavam, produzindo uma resposta física e sonora que ajudava o professor a identificá-lo.",
    ],
    app: [
      "No aplicativo",
      "Seleção e verificação dos dispositivos disponíveis para associação.",
      "Janela Associar dispositivo, com os equipamentos agrupados por tipo: EdukaBraille, SlateBraille e NoteBraille.",
    ],
    device: [
      "No dispositivo",
      "As células se conectam, aparecem no aplicativo e respondem ao que o professor digita.",
      "Vídeo sem som. Quatro células braille são encaixadas uma a uma, e o aplicativo passa a mostrar cada uma delas até formar casa. Depois, a palavra bola é digitada no aplicativo, os pinos das células sobem e duas mãos leem a palavra.",
      "Reproduzir vídeo",
    ],
  },
  access: {
    title: "O que mudou depois dos testes com professores e alunos",
    text: [
      "Participei de cinco testes de usabilidade no Instituto dos Cegos. Três foram realizados com professores, principalmente para verificar a conectividade e o funcionamento dos equipamentos. Nos outros dois, acompanhamos a experiência de acesso remoto dos alunos.",
      "As sessões também revelaram necessidades da rotina das professoras e oportunidades de melhorar a navegação com leitor de tela.",
    ],
    roll: {
      title: "A chamada na própria tela de acompanhamento",
      text: [
        "Durante os testes, as professoras sugeriram incluir o registro de presença. Como a lista de alunos já fazia parte da tela que utilizavam durante a aula, incorporei a chamada à mesma interface.",
        "Separei as áreas de interação para que fosse possível registrar a presença sem abrir a janela de associação dos equipamentos.",
      ],
      alt: "Linha de uma aluna na lista da turma, com a caixa de seleção à esquerda do nome.",
      notes: [
        ["Caixa de seleção", "Registra a presença do aluno."],
        ["Área da linha", "Abre a associação de dispositivos."],
      ],
    },
    talk: {
      title: "O que o TalkBack precisava comunicar",
      tag: "Acesso do aluno",
      cap: "Fluxo de acesso à aula remota, da escolha do perfil à confirmação de entrada na sala.",
      text: [
        "Embora as crianças geralmente contassem com o apoio de um responsável, considerei também a possibilidade de acessarem a aula sozinhas. Para isso, estruturei um fluxo guiado, com poucas informações e ações por etapa.",
        "Durante os testes de acesso remoto, identificamos que o TalkBack anunciava ícones e outros elementos que não ajudavam os alunos a compreender o que fazer em cada tela.",
        "Revisamos o conteúdo anunciado pelo leitor de tela para que os elementos decorativos fossem ignorados e os alunos ouvissem apenas as orientações e ações relevantes para avançar no fluxo.",
      ],
      steps: [
        ["Seleção do perfil", "Tela de seleção do perfil, com as opções Sou professor e Sou aluno."],
        [
          "Entrada por código",
          "Tela em que o aluno entra na sala, com o texto Peça para seu professor o código ou link da sala e digite-o aqui e um código digitado no campo.",
        ],
        ["Confirmação de acesso", "Tela da sala com o aviso: Esta sala está online, sua aula já vai começar!"],
      ],
    },
  },
  end: {
    title: "Da interface à sala de aula",
    text: [
      "Em 29 de novembro de 2024, a primeira Sala Braille foi inaugurada na EEF Instituto dos Cegos, em Fortaleza (CE). O aplicativo que ajudei a desenvolver integra a solução utilizada diariamente por estudantes cegos durante as atividades de alfabetização.",
    ],
    film: [
      "Aplicativo e células em uso na Sala Braille da EEF Instituto dos Cegos, em Fortaleza. [Vídeo do Instituto Iracema, no YouTube ↗](https://www.youtube.com/watch?v=zjfVbb5PSzE).",
      "Vídeo vertical do Instituto Iracema que apresenta a Sala Braille da EEF Instituto dos Cegos, com o aplicativo no tablet, os dispositivos braille e estudantes usando as células durante uma atividade. As falas têm legenda na imagem.",
    ],
    link: "[Conheça a Sala Braille no site oficial ↗](https://salabraille.inovaeye.com.br/pt/)",
  },
};
