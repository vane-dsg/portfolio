import { Pagina } from "./Pagina.jsx";
import pt from "./pt.js";
import en from "./en.js";
import es from "./es.js";

export default {
  grupo: "profissionais", // bloco da home: "profissionais" ou "autorais"
  ordem: 1, // posição dentro do bloco
  capa: { arquivo: "capa", cor: "mint", lado: "left" }, // cor de fundo (em design-system.css) e lado em que a imagem se apoia
  abertura: { arquivo: "abertura", className: "eb-cover" }, // imagem do topo da página, quando não é a do card
  textos: { pt, en, es }, // título, categorias, resumo e textos da página
  Pagina, // sequência das seções
};
