import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeContext, useTheme } from "./components/base/Theme.jsx";
import { CONTENT, LANGS, TextsContext } from "./conteudo/index.js";
import { CasePage } from "./pages/case.jsx";
import { HomePage } from "./pages/home.jsx";
import { cabecalho } from "./cabecalho.js";
import { caseDoEndereco, enderecoHome, interceptarLinks, irPara } from "./rotas.js";

const guardado = () => {
  try {
    const v = localStorage.getItem("vs-lang");
    return LANGS.includes(v) ? v : "pt";
  } catch {
    return "pt";
  }
};

// Layout comum: idioma, tema e página aberta. O case abre por cima da home, que continua montada
export function App() {
  const [lang, setLang] = useState(guardado),
    [slug, setSlug] = useState(() => caseDoEndereco());
  const t = CONTENT[lang],
    theme = useTheme(),
    entrada = useRef(slug); // entrada: o case pelo qual a pessoa chegou ao site, se foi por um

  useLayoutEffect(() => {
    document.documentElement.classList.add("pronto");
  }, []); // troca o HTML pronto pela página viva (ver index.html)
  useEffect(() => {
    // idioma da página e escolha lembrada neste navegador
    document.documentElement.lang = t.html;
    try {
      localStorage.setItem("vs-lang", lang);
    } catch {}
  }, [lang]);
  useEffect(() => {
    const { titulo, descricao } = cabecalho(slug, lang);
    document.title = titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", descricao);
  }, [slug, lang]);
  useEffect(() => {
    const onRota = () => {
      entrada.current = null;
      setSlug(caseDoEndereco());
    };
    addEventListener("popstate", onRota);
    addEventListener("rota", onRota);
    document.addEventListener("click", interceptarLinks);
    return () => {
      removeEventListener("popstate", onRota);
      removeEventListener("rota", onRota);
      document.removeEventListener("click", interceptarLinks);
    };
  }, []);
  useLayoutEffect(() => {
    const h = document.documentElement;
    if (!h.classList.contains("case-open")) h.style.setProperty("--sbw", `${innerWidth - h.clientWidth}px`); // largura da barra de rolagem, para a barra não se mexer
    h.classList.toggle("case-open", !!slug);
  }, [slug]);
  const fechar = () => {
    irPara(enderecoHome);
    requestAnimationFrame(() => document.querySelector(`.case-link[data-case="${slug}"]`)?.focus({ preventScroll: true }));
  };

  return (
    <TextsContext.Provider value={t}>
      <ThemeContext.Provider value={theme}>
        <HomePage covered={!!slug} onLang={setLang} />
        {slug && <CasePage key={slug} slug={slug} direct={entrada.current === slug} onClose={fechar} onLang={setLang} />}
      </ThemeContext.Provider>
    </TextsContext.Provider>
  );
}
