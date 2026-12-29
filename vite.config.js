import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imageSize } from "image-size";
import site from "./site.config.js";

// lista de todas as imagens de assets/ com a largura e a altura reais, para o código não repetir medidas
const PASTA = "assets",
  ID = "virtual:tamanhos";
const listar = pasta =>
  readdirSync(pasta, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? listar(join(pasta, e.name)) : [join(pasta, e.name)]));
const medir = () =>
  Object.fromEntries(
    listar(PASTA)
      .filter(f => /\.(webp|png|jpe?g|gif|avif|svg)$/i.test(f))
      .map(f => {
        const { width, height } = imageSize(readFileSync(f));
        return [relative(PASTA, f).split(sep).join("/"), [width, height]];
      }),
  );
const tamanhos = {
  name: "tamanhos-das-imagens",
  resolveId: id => (id === ID ? "\0" + ID : null),
  load: id => (id === "\0" + ID ? `export default ${JSON.stringify(medir())}` : null),
  configureServer(server) {
    // imagem nova ou trocada: mede de novo e recarrega a página
    server.watcher.add(PASTA);
    const nova = f => {
      if (!relative(process.cwd(), f).startsWith(PASTA + sep)) return;
      const m = server.moduleGraph.getModuleById("\0" + ID);
      if (m) server.moduleGraph.invalidateModule(m);
      server.ws.send({ type: "full-reload" });
    };
    ["add", "change", "unlink"].forEach(e => server.watcher.on(e, nova));
  },
};

// O código fica em src/ e as imagens em assets/, na raiz, que é a pasta publicada. No "npm run dev", este trecho entrega as imagens
const TIPOS = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
const imagensNoDev = {
  name: "imagens-no-dev",
  configureServer(server) {
    server.middlewares.use(`${site.base}assets`, (req, res, next) => {
      const f = join(PASTA, decodeURIComponent(req.url.split("?")[0]));
      if (!existsSync(f) || !statSync(f).isFile()) return next();
      res.setHeader("Content-Type", TIPOS[extname(f)] || "application/octet-stream");
      createReadStream(f).pipe(res);
    });
  },
};

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  root: "src",
  base: site.base,
  publicDir: false,
  appType: isPreview ? "mpa" : "spa", // no preview, endereço que não existe dá 404, como no GitHub Pages
  plugins: [react(), tamanhos, imagensNoDev],
  build: isSsrBuild
    ? { outDir: "../.cache/paginas", emptyOutDir: true }
    : { outDir: "../.cache/site", emptyOutDir: true, assetsDir: "codigo", chunkSizeWarningLimit: 900 },
  ssr: { noExternal: true },
}));
