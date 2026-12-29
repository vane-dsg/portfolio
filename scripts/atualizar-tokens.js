// npm run docs: copia para docs/DESIGN-SYSTEM.md os valores que estão em src/styles/design-system.css
// e avisa se algum token ficou sem explicação no documento ou deixou de existir no código
import { readFileSync, writeFileSync } from "node:fs";

const css = readFileSync("src/styles/design-system.css", "utf8").replace(/\/\*.*?\*\//gs, ""), arquivo = "docs/DESIGN-SYSTEM.md";
const ler = bloco => Object.fromEntries([...bloco.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].replace(/\s+/g, " ").trim()]));
const blocos = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => [m[1].trim(), ler(m[2])]);
const escuro = {}, claro = {};
for (const [seletor, valores] of blocos) {
  if (seletor.startsWith(":root[data-mode")) Object.assign(claro, valores);
  else if (seletor.startsWith(":root")) for (const k in valores) escuro[k] ??= valores[k];
}

const citados = new Set();
const doc = readFileSync(arquivo, "utf8").replace(/^\| `(--[\w-]+)` \|[^|\n]*\|[^|\n]*\|/gm, (linha, nome) => {
  if (!(nome in escuro)) { console.warn(`No documento, mas não no código: ${nome}`); return linha; }
  citados.add(nome);
  return `| \`${nome}\` | \`${escuro[nome]}\` | ${claro[nome] ? `\`${claro[nome]}\`` : "igual"} |`;
});
writeFileSync(arquivo, doc);
Object.keys(escuro).filter(k => !citados.has(k)).forEach(k => console.warn(`No código, mas sem explicação no documento: ${k}`));
console.log(`${citados.size} tokens atualizados em ${arquivo}`);
