// Projetos que têm card na home, mas não têm página: o card leva a uma publicação externa.
// Não entram em src/cases, então não ganham endereço próprio nem aparecem em "Próximo projeto".
// Aqui só entra o que pode ser público. Os textos vão no código que o navegador recebe
export default [
  {
    id: "pge-ce",
    grupo: "profissionais",
    ordem: 2, // posição dentro do bloco, junto com os cases
    capa: { arquivo: "externos/capa-sistema-2.webp", cor: "sky", lado: "right" }, // tela fictícia, desenhada para o portfólio
    link: { url: "https://www.ce.gov.br/pge/2026/12/01/pge-ce-lanca-sistema-gestao-divida-ativa/", idioma: "pt-BR", icone: "out" },
    selo: "lock", // ícone do selo sobre a capa; o texto fica em card.selo. Sem esta linha, o card não tem selo
    textos: {
      pt: {
        card: {
          name: "SGDAE e Portal das Origens",
          meta: ["GovTech", "B2G", "Sistemas complexos"],
          title: "SGDAE e Portal das Origens: modernização da gestão da Dívida Ativa do Ceará",
          text: "Como única designer dos dois produtos, conduzi o desenho das experiências web e mobile, traduzindo regras de negócio complexas em interfaces e fluxos em colaboração com especialistas e engenharia.",
          selo: ["Confidencial", "projeto sem estudo de caso público"], // [texto do selo, complemento para leitor de tela]
          cta: "Ver lançamento oficial",
        },
      },
      en: {
        card: {
          name: "SGDAE and Portal das Origens",
          meta: ["GovTech", "B2G", "Complex systems"],
          title: "SGDAE and Portal das Origens: modernizing the management of debts owed to the State of Ceará, Brazil",
          text: "As the sole designer on both products, I led the design of the web and mobile experiences, translating complex business rules into interfaces and flows in collaboration with subject-matter experts and engineering.",
          selo: ["Confidential", "no public case study for this project"],
          cta: "See the official launch",
        },
      },
      es: {
        card: {
          name: "SGDAE y Portal das Origens",
          meta: ["GovTech", "B2G", "Sistemas complejos"],
          title: "SGDAE y Portal das Origens: modernización de la gestión de deudas con el Estado de Ceará, Brasil",
          text: "Como única diseñadora de los dos productos, conduje el diseño de las experiencias web y mobile, traduciendo reglas de negocio complejas en interfaces y flujos en colaboración con especialistas e ingeniería.",
          selo: ["Confidencial", "proyecto sin caso de estudio público"],
          cta: "Ver el lanzamiento oficial",
        },
      },
    },
  },
];
