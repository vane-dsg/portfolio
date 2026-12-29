import { useContext, useRef } from "react";
import { useGSAP, gsap, MOTION } from "../animacao.js";
import { GhostButton } from "../components/base/Buttons.jsx";
import { ICONS } from "../components/base/Icons.jsx";
import { useTexts } from "../conteudo/index.js";
import { enderecoHome } from "../rotas.js";
import { CloseCaseContext } from "./CaseSheet.jsx";

// voltar aos projetos, com o mesmo desenho no topo do case e no botão que reaparece ao rolar para cima
export function BackButton() {
  const u = useTexts().casePage,
    close = useContext(CloseCaseContext);
  return (
    <GhostButton as="a" href={enderecoHome} className="st-back cv-back" aria-label={u.toWork} onClick={close}>
      {ICONS.back}
      {u.back}
    </GhostButton>
  );
}

export function BackOnScroll() {
  const ref = useRef(null);
  useGSAP(
    () => {
      const el = ref.current,
        sc = el.closest(".cv").querySelector(".cv-scroll"),
        first = sc.querySelector(".cv-back"),
        mm = gsap.matchMedia();
      mm.add(MOTION, ({ conditions }) => {
        let last = sc.scrollTop,
          on = false;
        gsap.set(el, { autoAlpha: 0, y: -72 });
        const show = v => {
          if (v === on) return;
          on = v;
          gsap.to(el, {
            autoAlpha: v ? 1 : 0,
            y: v ? 0 : -72,
            duration: conditions.reduce ? 0 : 0.3,
            ease: v ? "power3.out" : "power2.in",
            overwrite: true,
          });
        };
        const onScroll = () => {
          const y = Math.min(sc.scrollTop, sc.scrollHeight - sc.clientHeight);
          if (first.getBoundingClientRect().top >= 0) {
            last = y;
            return show(false);
          } // o botão do topo já está na tela
          if (Math.abs(y - last) < 6) return;
          const up = y < last;
          last = y;
          if (up || !el.contains(document.activeElement)) show(up);
        };
        sc.addEventListener("scroll", onScroll, { passive: true });
        return () => sc.removeEventListener("scroll", onScroll);
      });
    },
    { scope: ref },
  );
  return (
    <div className="st-float" ref={ref}>
      <div className="st-w">
        <BackButton />
      </div>
    </div>
  );
}
