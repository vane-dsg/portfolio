// Endereço do site. É o único lugar para mudar isso.
export default {
  // caminho base, com barra no começo e no fim: "/portfolio/" no GitHub Pages deste repositório; "/" se o site for para a raiz de um domínio
  base: process.env.BASE_PATH || "/portfolio/",

  // endereço público, sem o caminho base e sem barra no fim. Serve para a prévia do link nas redes, para o endereço oficial
  // de cada página nos buscadores e para o sitemap.xml
  url: process.env.SITE_URL || "https://vane-dsg.github.io",
};
