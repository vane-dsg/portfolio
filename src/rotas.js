// Endereços do site: a home em / e cada case em /cases/<slug>/
import { cases } from "./cases/index.js";
import { BASE } from "./imagens.js";

export const enderecoHome = BASE;
export const enderecoDoCase = slug => `${BASE}cases/${slug}/`;
export const existe = slug => cases.some(c => c.slug === slug);

// slug do case aberto, ou null na home
export function caseDoEndereco(caminho = location.pathname) {
  const m = caminho.startsWith(BASE) && caminho.slice(BASE.length).match(/^cases\/([\w-]+)\/?(?:index\.html)?$/);
  return m && existe(m[1]) ? m[1] : null;
}

// endereços das versões anteriores (#case/<nome>, #case-<nome>) levam ao case certo
const ANTIGOS = { edukabraille: "sala-braille", onibus: "meu-onibus", cabine: "cabine-de-fotos" };
export function atualizarEnderecoAntigo() {
  const m = location.hash.match(/^#case[/-]([\w-]+)/),
    slug = m && (ANTIGOS[m[1]] || m[1]);
  if (slug && existe(slug)) history.replaceState(null, "", enderecoDoCase(slug));
}

// troca de página sem recarregar, para a transição entre a home e os cases continuar
export function irPara(endereco) {
  history.pushState(null, "", endereco);
  dispatchEvent(new Event("rota"));
}
// clique em link interno: os links são de verdade (abrem em nova aba, funcionam sem JavaScript); aqui só se evita o recarregamento
export function interceptarLinks(e) {
  const a = e.target.closest?.("a[href]");
  if (
    !a ||
    e.defaultPrevented ||
    e.button ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    a.target === "_blank" ||
    a.origin !== location.origin
  )
    return;
  if (!caseDoEndereco(a.pathname) && a.pathname !== enderecoHome) return;
  if (a.pathname === location.pathname && a.hash) return;
  e.preventDefault();
  irPara(a.href);
}
