// Endereço e tamanho das imagens de assets. O tamanho é lido do próprio arquivo (vite.config.js), então trocar
// uma imagem é só trocar o arquivo. Se o nome não existir, com a mesma grafia, o build para e diz qual falta;
// no "npm run dev", a página abre com um aviso no lugar da imagem
import tamanhos from "virtual:tamanhos";

export const BASE = import.meta.env.BASE_URL; // "/" ou "/subpasta/", definido em site.config.js
export const arquivo = caminho => `${BASE}assets/${caminho}`;

// caminho sem extensão vira .webp. Devolve [endereço, texto alternativo, largura, altura]
export function imagem(caminho, alt = "") {
  const nome = /\.\w+$/.test(caminho) ? caminho : `${caminho}.webp`,
    tamanho = tamanhos[nome];
  if (!tamanho) {
    const aviso = `Imagem não encontrada: assets/${nome}. Confira o nome, inclusive maiúsculas e minúsculas.`;
    if (!import.meta.env.DEV) throw new Error(aviso);
    console.warn(aviso);
    const falta = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#333">Falta: assets/${nome}</text></svg>`;
    return [`data:image/svg+xml,${encodeURIComponent(falta)}`, alt, 1600, 1000];
  }
  return [arquivo(nome), alt, ...tamanho];
}
export const temImagem = nome => nome in tamanhos;
// atalho para as imagens de um case: const img = imagensDe("sala-braille"); img("capa", "texto alternativo")
export const imagensDe = slug => (nome, alt) => imagem(`cases/${slug}/${nome}`, alt);
