import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { CursorTag } from "../base/CursorTag.jsx";
import { ICONS } from "../base/Icons.jsx";
import { Selection } from "../base/Selection.jsx";
import { PhotoStack } from "./PhotoStack.jsx";
import { useTexts } from "../../conteudo/index.js";

// Sobre mim, na própria página inicial: fotos e texto. O quadro começa como um frame azul comum; o cursor cria o componente, e a caixa se ajusta ao texto
export function About(props) {
  const t = useTexts(),
    a = t.about,
    ref = useRef(null),
    [lead, ...more] = a.text;
  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.matchMedia().add(MOTION.motion, () => {
        const card = q(".ab-card")[0],
          role = q(".role")[0],
          stacked = matchMedia("(max-width: 900px)").matches,
          extra = stacked ? 0 : 84,
          x0 = role.offsetLeft,
          y0 = role.offsetTop,
          H = card.offsetHeight;
        const at = (x, y) => ({ x: x - x0, y: y - y0 });
        gsap.set(card, { "--sel": "var(--color-selection)", y: -extra / 2 });
        if (extra) gsap.set(q(".sel"), { height: H + extra });
        gsap.set(q(".sel i, h2"), { autoAlpha: 0 });
        gsap.set(role, { ...(stacked ? at(card.offsetWidth * 0.45, 150) : at(x0, y0 + extra)), autoAlpha: 0 });
        const tl = gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 72%", once: true } })
          .from(q(".sel"), { autoAlpha: 0, duration: 0.35 }, 0)
          .to(q(".ab-plus"), { autoAlpha: 1, duration: 0.35 }, 0)
          .from(q(".ab-text > *"), { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.1, ease: "power2.out" }, 0.1)
          .to(role, { autoAlpha: 1, duration: 0.25 }, 0.5)
          .to(role, { ...at(12, -16), duration: 0.9, ease: "power2.inOut" }, 0.9)
          .to(q(".role > div"), { scale: 0.86, transformOrigin: "0 0", duration: 0.1, yoyo: true, repeat: 1 }, 1.9) // clique no ícone: vira componente
          .set(card, { "--sel": "var(--color-accent)" }, 2)
          .set(q(".ab-plus"), { autoAlpha: 0 }, 2)
          .set(q("h2"), { autoAlpha: 1 }, 2)
          .fromTo(
            q("h2 span"),
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "steps(9)", clearProps: "clipPath" },
            2.05,
          )
          .fromTo(q(".sel i"), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, 2.05)
          .set(card, { clearProps: "--sel" }, 2.4);
        // no celular a caixa não muda de tamanho (o fim dela fica fora da tela): vira componente e o cursor vai para o lugar dele
        if (stacked) {
          tl.to(role, { x: 0, y: 0, duration: 1.1, ease: "power2.inOut" }, 2.5);
          return;
        }
        tl.to(role, { ...at(x0 + 10, H + extra - 2), duration: 0.85, ease: "power2.inOut" }, 2.4)
          .addLabel("fit", 3.4) // arrasta a borda de baixo até a altura do texto
          .to(q(".sel"), { height: H, duration: 0.7, ease: "power2.inOut", clearProps: "height" }, "fit")
          .to(role, { ...at(x0 + 10, H - 2), duration: 0.7, ease: "power2.inOut" }, "fit")
          .to(card, { y: 0, duration: 0.7, ease: "power2.inOut", clearProps: "transform" }, "fit")
          .to(role, { x: 0, y: 0, duration: 0.6, ease: "power2.inOut" }, "fit+=0.85");
      });
    },
    { scope: ref },
  );
  return (
    <section className="about" aria-labelledby="ab-title" {...props} ref={ref}>
      <div className="ab-row1">
        <PhotoStack photos={a.photos} next={a.next} />
        <div className="ab-card">
          <Selection />
          <span className="ab-plus" aria-hidden="true">
            {ICONS.newComponent}
          </span>
          <h2 className="frame-name" id="ab-title">
            {ICONS.component}
            <span>{a.title}</span>
          </h2>
          <div className="ab-text">
            <p className="ab-lead">{lead}</p>
            {more.map(x => (
              <p key={x}>{x}</p>
            ))}
            <p className="ab-edu">{a.edu}</p>
          </div>
          <CursorTag>{t.hero.role}</CursorTag>
        </div>
      </div>
    </section>
  );
}
