import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, MOTION } from "../animacao.js";
import { About } from "../components/home/About.jsx";
import { Experience } from "../components/home/Experience.jsx";
import { Footer } from "../components/home/Footer.jsx";
import { Hero } from "../components/home/Hero.jsx";
import { HomeDock } from "../components/home/HomeDock.jsx";
import { ProjectGroup } from "../components/home/ProjectGroup.jsx";
import { SECTIONS, useTexts } from "../conteudo/index.js";

// Página inicial, em rolagem única: abertura, projetos, Sobre mim, experiência e contato
// covered: há um case aberto por cima. A home continua montada, para a transição, mas sai do alcance do teclado e do leitor de tela
export function HomePage({ covered, onLang }) {
  const t = useTexts(),
    root = useRef(null),
    [active, setActive] = useState(0),
    off = covered ? { inert: "" } : {};
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [t.code]);

  // a seção que passa pelo meio da tela é a marcada no menu
  const { contextSafe } = useGSAP(
    () => {
      const mark = () =>
        setActive(
          Math.max(
            0,
            SECTIONS.findLastIndex(id => document.getElementById(id).getBoundingClientRect().top <= innerHeight / 2),
          ),
        );
      ScrollTrigger.create({ start: 0, end: 9999999, onUpdate: mark, onRefresh: mark });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(root.current);
      return () => ro.disconnect();
    },
    { scope: root },
  );

  // clicar no menu rola até a seção, até o topo da tela; 0 (Início) leva ao começo da página
  const go = contextSafe(i => {
    const el = document.getElementById(SECTIONS[i]),
      still = matchMedia(MOTION.reduce).matches;
    gsap.to(window, {
      scrollTo: { y: i > 0 ? el : 0, autoKill: true },
      duration: still ? 0 : 0.9,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: () => el.focus({ preventScroll: true }),
    });
  });
  // endereço com âncora (/#sobre, /#trabalho): a página só existe depois do JavaScript, então a posição é acertada aqui
  useEffect(() => {
    const at = () => SECTIONS.indexOf(location.hash.slice(1)),
      onHash = () => {
        if (at() >= 0) go(at());
      };
    if (at() > 0)
      document.fonts.ready.then(() => window.scrollTo(0, document.getElementById(SECTIONS[at()]).getBoundingClientRect().top + scrollY));
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  const sec = i => ({ id: SECTIONS[i], tabIndex: -1, style: { outline: "none" } });
  return (
    <>
      <main className="frame" ref={root} {...off}>
        <div className="canvas">
          <Hero />
          <section {...sec(1)} className="work" aria-label={t.sections[1]}>
            {t.groups.map(g => (
              <ProjectGroup key={g.id} group={g} />
            ))}
          </section>
          <About {...sec(2)} />
          <Experience />
        </div>
        <Footer />
      </main>
      <div {...off} style={{ display: "contents" }}>
        <HomeDock active={active} go={go} onLang={onLang} />
      </div>
    </>
  );
}
