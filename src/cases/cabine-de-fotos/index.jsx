import { Pagina } from "./Pagina.jsx";
import pt from "./pt.js";
import en from "./en.js";
import es from "./es.js";

export default {
  grupo: "autorais",
  ordem: 2,
  capa: { arquivo: "capa", cor: "rose", lado: "right" },
  textos: { pt, en, es },
  Pagina,
};
