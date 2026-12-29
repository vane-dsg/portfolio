import { useLayoutEffect, useState } from "react";
import { gsap, useGSAP, MOTION } from "../animacao.js";
import { buscarCase, proximoCase, textosDoCase } from "../cases/index.js";
import { CaseHero } from "../components/case/CaseHero.jsx";
import { ImageViewer } from "../components/case/ImageViewer.jsx";
import { NextProject } from "../components/case/NextProject.jsx";
import { CONTENT, useTexts } from "../conteudo/index.js";
import { imagensDe } from "../imagens.js";
import { BackOnScroll } from "../layouts/BackButton.jsx";
import { CaseDock } from "../layouts/CaseDock.jsx";
import { CaseSheet } from "../layouts/CaseSheet.jsx";

const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;
const scroller = () => document.querySelector(".st .cv-scroll");

// Página de um case, igual para todos: abertura, as seções de src/cases/<case>/Pagina.jsx e o próximo projeto
export function CasePage({ slug, direct, onClose, onLang }) {
  const t = useTexts(),
    u = t.casePage,
    project = buscarCase(slug),
    texts = textosDoCase(project, t.code),
    { Pagina } = project,
    proximo = proximoCase(slug);

  // o índice da barra sai das seções que existem na página e têm "aba"; sem elas, sobra só a visão geral
  const [tabs, setTabs] = useState([["cv-title", u.tabs.top]]),
    [active, setActive] = useState(0);
  useIsoLayoutEffect(() => {
    setTabs([
      ["cv-title", u.tabs.top],
      ...[...scroller().querySelectorAll("[data-aba]")].map(s => [s.getAttribute("aria-labelledby"), s.dataset.aba]),
    ]);
  }, [slug, t.code]);

  // a seção marcada é a última cujo título já passou do meio de cima da tela; no fim da página, a última
  const { contextSafe } = useGSAP(
    () => {
      const sc = scroller();
      const mark = () => {
        const end = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4;
        setActive(
          end
            ? tabs.length - 1
            : Math.max(
                0,
                tabs.findLastIndex(([el], i) => !i || document.getElementById(el).getBoundingClientRect().top <= sc.clientHeight * 0.4),
              ),
        );
      };
      sc.addEventListener("scroll", mark, { passive: true });
      addEventListener("resize", mark);
      mark();
      return () => {
        sc.removeEventListener("scroll", mark);
        removeEventListener("resize", mark);
        gsap.killTweensOf(sc);
      };
    },
    { dependencies: [tabs], revertOnUpdate: true },
  );
  const go = contextSafe(i => {
    const sc = scroller(),
      h = document.getElementById(tabs[i][0]),
      y = () => (i ? sc.scrollTop + h.getBoundingClientRect().top - Math.min(72, sc.clientHeight * 0.1) : 0);
    const done = () => {
      if (Math.abs(y() - sc.scrollTop) > 2) sc.scrollTop = y();
      h.focus({ preventScroll: true });
    }; // uma imagem que carregou no caminho pode ter empurrado a seção
    if (matchMedia(MOTION.reduce).matches) {
      sc.scrollTop = y();
      return done();
    }
    gsap.to(sc, { scrollTo: { y: y(), autoKill: true }, duration: 0.8, ease: "power3.inOut", overwrite: true, onComplete: done });
  });

  return (
    <CaseSheet
      slug={slug}
      lang={project.textos[t.code] ? t.html : CONTENT.pt.html}
      labelledby="cv-title"
      direct={direct}
      onClose={onClose}
      after={
        <>
          <BackOnScroll />
          <CaseDock tabs={tabs} active={Math.min(active, tabs.length - 1)} go={go} onLang={onLang} />
          <ImageViewer />
        </>
      }
    >
      <div className="sg">
        <CaseHero project={project} texts={texts} />
        <Pagina t={texts} img={imagensDe(slug)} />
        {proximo && <NextProject project={proximo} />}
      </div>
    </CaseSheet>
  );
}
