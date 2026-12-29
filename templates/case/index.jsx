import { Pagina } from "./Pagina.jsx";
import pt from "./pt.js";
// import en from "./en.js";      // tradução: copie o pt.js com o nome en.js, traduza e tire as barras desta linha e de "textos"
// import es from "./es.js";

export default {
  grupo: "profissionais", // bloco da home: "profissionais" ou "autorais"
  ordem: 4, // posição dentro do bloco
  capa: { arquivo: "capa", cor: "lilac", lado: "right" }, // cor: rose, sky, yellow, lilac, mint ou teal. lado: left, center ou right
  textos: { pt }, // com tradução: { pt, en, es }. Sem ela, a página aparece em português nos outros idiomas
  Pagina,
};
