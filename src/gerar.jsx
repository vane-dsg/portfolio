// Usado só no build (scripts/gerar-paginas.js): devolve o HTML pronto de cada página, em português,
// para buscadores, prévias de link e quem navega sem JavaScript
import { renderToStaticMarkup } from "react-dom/server";
import { ThemeContext } from "./components/base/Theme.jsx";
import { cabecalho } from "./cabecalho.js";
import { cases } from "./cases/index.js";
import { imagem, temImagem } from "./imagens.js";
import { CasePage } from "./pages/case.jsx";
import { HomePage } from "./pages/home.jsx";

const nada = () => {},
  tema = { mode: "dark", toggle: nada };
// imagem que aparece quando o link é compartilhado: previa.jpg (1200 × 630). Sem ela, a capa do case
const previa = slug => {
  const pasta = slug ? `cases/${slug}` : "home";
  return imagem(`${pasta}/${temImagem(`${pasta}/previa.jpg`) || !slug ? "previa.jpg" : cases.find(c => c.slug === slug).capa.arquivo}`);
};
export const paginas = () =>
  [null, ...cases.map(c => c.slug)].map(slug => ({
    slug,
    ...cabecalho(slug),
    previa: previa(slug),
    html: renderToStaticMarkup(
      <ThemeContext.Provider value={tema}>
        {slug ? <CasePage slug={slug} direct onClose={nada} onLang={nada} /> : <HomePage onLang={nada} />}
      </ThemeContext.Provider>,
    ),
  }));
