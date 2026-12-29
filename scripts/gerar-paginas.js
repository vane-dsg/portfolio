// Última etapa do build: cria index.html, cases/<case>/index.html e sitemap.xml na raiz do repositório, que é o que o GitHub Pages publica.
// Cada página tem o seu título, descrição e conteúdo, então cada case abre e recarrega pelo próprio endereço, sem regra de redirecionamento
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import site from "../site.config.js";

process.env.NODE_ENV = "production";
const { paginas } = await import(new URL("../.cache/paginas/gerar.js", import.meta.url));
const molde = readFileSync(".cache/site/index.html", "utf8");
const seguro = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = site.url.replace(/\/$/, ""),
  enderecos = [];

const prontas = paginas(),
  sobra = p => p.html.split("[preencher").length - 1,
  modelo = prontas.filter(p => p.slug && sobra(p)).sort((a, b) => sobra(b) - sobra(a))[0];
if (modelo) throw new Error(`O case "${modelo.slug}" ainda tem texto do modelo. Procure por [preencher em src/cases/${modelo.slug}/pt.js.`);

// só depois de tudo conferido a versão anterior sai. Estas duas pastas são inteiras do build: não guarde nada nelas
rmSync("cases", { recursive: true, force: true });
rmSync("codigo", { recursive: true, force: true });
cpSync(".cache/site/codigo", "codigo", { recursive: true });

for (const p of prontas) {
  const caminho = `${site.base}${p.slug ? `cases/${p.slug}/` : ""}`,
    titulo = seguro(p.titulo),
    descricao = seguro(p.descricao),
    [imagem, , largura, altura] = p.previa;
  const extras = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${titulo}">`,
    `<meta property="og:description" content="${descricao}">`,
    ...(url
      ? [
          `<link rel="canonical" href="${url}${caminho}">`,
          `<meta property="og:url" content="${url}${caminho}">`,
          `<meta property="og:image" content="${url}${imagem}">`,
          `<meta property="og:image:width" content="${largura}">`,
          `<meta property="og:image:height" content="${altura}">`,
          `<meta name="twitter:card" content="summary_large_image">`,
        ]
      : []),
  ].join("\n");
  const html = molde
    .replace(/<!-- Molde.*?-->\n/s, "")
    .replace(/<title>.*?<\/title>/, () => `<title>${titulo}</title>`)
    .replace('<meta name="description" content="">', () => `<meta name="description" content="${descricao}">`)
    .replace("<!--cabecalho-->", () => extras)
    .replace("<!--pagina-->", () => p.html);
  const pasta = join(".", p.slug ? `cases/${p.slug}` : "");
  mkdirSync(pasta, { recursive: true });
  writeFileSync(join(pasta, "index.html"), html);
  enderecos.push(caminho);
}
if (url)
  writeFileSync(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${enderecos.map(e => `  <url><loc>${url}${e}</loc></url>`).join("\n")}\n</urlset>\n`,
  );
rmSync(".cache", { recursive: true, force: true });
console.log(`\nPáginas criadas:\n${enderecos.map(e => `  ${e}`).join("\n")}`);
