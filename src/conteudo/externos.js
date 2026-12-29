// Projetos que têm card na home, mas não têm página: o card leva a uma publicação externa.
// Não entram em src/cases, então não ganham endereço próprio nem aparecem em "Próximo projeto".
// Aqui só entra o que pode ser público. Os textos vão no código que o navegador recebe
export default [
  {
    id: "pge-ce",
    grupo: "profissionais",
    ordem: 2, // posição dentro do bloco, junto com os cases
    capa: { arquivo: "externos/capa-abstrata.svg", cor: "sky", lado: "right" }, // ilustração original, com uma interface genérica
    link: { url: "https://www.ce.gov.br/pge/2026/12/01/pge-ce-lanca-sistema-gestao-divida-ativa/", idioma: "pt-BR", icone: "out" },
    selo: "lock", // ícone do selo sobre a capa; o texto fica em card.selo. Sem esta linha, o card não tem selo
    textos: {
      pt: {
        card: {
          name: "SGDAE e Portal das Origens",
          meta: ["GovTech", "B2G", "Sistemas complexos"],
          title: "SGDAE e Portal das Origens: modernização da gestão da Dívida Ativa do Ceará",
          text: "Atuei como UX/UI Designer em dois produtos digitais desenvolvidos para a Procuradoria-Geral do Estado do Ceará.",
          selo: ["Confidencial", "projeto sem estudo de caso público"], // [texto do selo, complemento para leitor de tela]
          cta: "Ver lançamento oficial",
        },
      },
      en: {
        card: {
          name: "SGDAE and Portal das Origens",
          meta: ["GovTech", "B2G", "Complex systems"],
          title: "SGDAE and Portal das Origens: modernizing the management of debts owed to the State of Ceará, Brazil",
          text: "I worked as a UX/UI Designer on two digital products built for the Ceará State Attorney General's Office.",
          selo: ["Confidential", "no public case study for this project"],
          cta: "See the official launch",
        },
      },
      es: {
        card: {
          name: "SGDAE y Portal das Origens",
          meta: ["GovTech", "B2G", "Sistemas complejos"],
          title: "SGDAE y Portal das Origens: modernización de la gestión de deudas con el Estado de Ceará, Brasil",
          text: "Trabajé como UX/UI Designer en dos productos digitales desarrollados para la Procuraduría General del Estado de Ceará.",
          selo: ["Confidencial", "proyecto sin caso de estudio público"],
          cta: "Ver el lanzamiento oficial",
        },
      },
    },
  },
];
