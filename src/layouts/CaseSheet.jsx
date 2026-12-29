import { createContext, useEffect, useRef } from "react";
import { useGSAP, gsap, MOTION } from "../animacao.js";

// fecha o case e volta para a home. Os botões "Voltar" e o da casinha usam este contexto
export const CloseCaseContext = createContext(null);

// Folha do case: sobe por cima da home e desce ao fechar. Quem chega direto pelo endereço já encontra a página aberta (direct)
// lang: idioma do conteúdo; children: o conteúdo; after: o que fica fixo por cima dele (barra, botão de voltar e visualizador de imagens)
export function CaseSheet({ slug, lang, labelledby, direct, onClose, children, after }) {
  const ref = useRef(null),
    closing = useRef(false);
  const { contextSafe } = useGSAP(
    () => {
      const el = ref.current;
      gsap.matchMedia().add(MOTION, ({ conditions }) => {
        gsap.set(el, { autoAlpha: 1 });
        if (!direct) el.querySelector(".cv-back").focus({ preventScroll: true });
        if (direct || conditions.reduce) return void gsap.set(".cv-seam", { autoAlpha: 0 });
        gsap
          .timeline()
          .fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "power3.inOut" })
          .set(".cv-seam", { autoAlpha: 0 });
      });
    },
    { scope: ref, dependencies: [slug] },
  );

  const close = contextSafe(e => {
    if (e?.metaKey || e?.ctrlKey || e?.shiftKey) return; // abrir a home em outra aba segue o caminho normal do link
    e?.preventDefault();
    if (closing.current) return;
    closing.current = true;
    // a home aparece no card deste case, mesmo para quem chegou por um link direto ou pelo "Próximo projeto"
    const card = document.querySelector(`.case-link[data-case="${slug}"]`)?.closest(".project")?.getBoundingClientRect();
    if (card && (card.bottom < 120 || card.top > innerHeight - 120))
      scrollTo({ top: scrollY + card.top - Math.max(0, (innerHeight - card.height) / 2), behavior: "instant" });
    if (matchMedia(MOTION.reduce).matches) return onClose();
    gsap.set(".cv-seam", { autoAlpha: 1 });
    gsap.to(ref.current, { yPercent: 100, duration: 0.7, ease: "power3.inOut", overwrite: true, onComplete: onClose });
  });
  useEffect(() => {
    const k = e => {
      if (e.key === "Escape") close();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  return (
    <CloseCaseContext.Provider value={close}>
      <div className="cv st" ref={ref} role="dialog" aria-modal="true" aria-labelledby={labelledby} lang={lang}>
        <div className="cv-seam" aria-hidden="true" />
        <div className="cv-scroll" tabIndex={-1}>
          <article className="st-page">{children}</article>
        </div>
        {after}
      </div>
    </CloseCaseContext.Provider>
  );
}
