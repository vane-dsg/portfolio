// Título e descrição de cada página, na aba do navegador e nos buscadores. Saem dos textos que já existem
import { buscarCase, textosDoCase } from "./cases/index.js";
import { CONTENT } from "./conteudo/index.js";

const NOME = "Vanessa Sousa";
const curta = s => {
  const x = s.replace(/\*\*|\[|\]\([^)]*\)/g, "");
  if (x.length <= 200) return x;
  const f = x.match(/^.{60,200}?[.!?](?= )/);
  return f ? f[0] : `${x.slice(0, 190).replace(/\s+\S*$/, "")}…`;
};

export function cabecalho(slug, idioma = "pt") {
  if (!slug) return { titulo: `${NOME} — UX/UI Designer`, descricao: curta(CONTENT[idioma].hero.full) };
  const { card, lede } = textosDoCase(buscarCase(slug), idioma);
  return { titulo: `${card.title} — ${NOME}`, descricao: curta(card.text || lede) };
}
