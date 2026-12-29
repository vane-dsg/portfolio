// Lista dos cases. Toda pasta aqui dentro com um index.jsx entra no site sozinha: página, card da home e "próximo projeto".
// A posição vem de "grupo" e "ordem", no index.jsx de cada case
const GRUPOS = ["profissionais", "autorais"];
const pastas = import.meta.glob("./*/index.jsx", { eager: true });

export const cases = Object.entries(pastas)
  .map(([caminho, m]) => ({ slug: caminho.split("/")[1], ...m.default })) // o nome da pasta é o endereço: /cases/<pasta>/
  .sort((a, b) => GRUPOS.indexOf(a.grupo) - GRUPOS.indexOf(b.grupo) || a.ordem - b.ordem);
export const doGrupo = grupo => cases.filter(c => c.grupo === grupo);
export const buscarCase = slug => cases.find(c => c.slug === slug);

// textos do case no idioma pedido; sem tradução, mostra em português
export const textosDoCase = (c, idioma) => c.textos[idioma] || c.textos.pt;

// o próximo é o seguinte do mesmo grupo; depois do último, volta para o primeiro case da home
export function proximoCase(slug) {
  const atual = buscarCase(slug),
    grupo = doGrupo(atual.grupo);
  return grupo[grupo.indexOf(atual) + 1] || cases.find(c => c.slug !== slug);
}
