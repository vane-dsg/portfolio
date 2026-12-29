import { Pagina } from "./Pagina.jsx";
import pt from "./pt.js";
import en from "./en.js";
import es from "./es.js";

export default {
  grupo: "autorais",
  ordem: 1,
  capa: { arquivo: "capa", cor: "teal", lado: "center" },
  textos: { pt, en, es },
  Pagina,
};
