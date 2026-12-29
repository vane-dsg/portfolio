import { useContext, useRef } from "react";
import { useGSAP, gsap, ScrollTrigger, MOTION } from "../../animacao.js";
import { FillButton } from "../base/Buttons.jsx";
import { ICONS } from "../base/Icons.jsx";
import { Selection } from "../base/Selection.jsx";
import { ThemeContext } from "../base/Theme.jsx";
import { LINKS } from "../../conteudo/contato.js";
import experiencia from "../../conteudo/experiencia.js";
import { useTexts } from "../../conteudo/index.js";
import { arquivo } from "../../imagens.js";

// Experiência. Sem logo (freelancer), a coluna fica vazia e o texto segue alinhado
export function Experience() {
  const t = useTexts(),
    a = t.about,
    { mode } = useContext(ThemeContext),
    ref = useRef(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.matchMedia().add(MOTION.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: q(".exp-card")[0], start: "top 82%", once: true } })
          .from(q(".sel"), { width: 0, height: 0, duration: 1, ease: "power3.out", clearProps: "width,height" }, 0)
          .from(q(".sel"), { autoAlpha: 0, duration: 0.3 }, 0)
          .from(q(".frame-name"), { autoAlpha: 0, y: 8, duration: 0.4 }, 0.1);
        const rows = q(".xp, .exp-foot");
        gsap.set(rows, { opacity: 0, y: 20 });
        ScrollTrigger.batch(rows, {
          start: "top 90%",
          once: true,
          onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, delay: 0.15, ease: "power2.out" }),
        });
      });
    },
    { scope: ref },
  );
  return (
    <section className="exp" aria-labelledby="exp-title" ref={ref}>
      <div className="exp-card">
        <Selection />
        <h2 className="frame-name" id="exp-title">
          <span>{a.career}</span>
        </h2>
        <ol className="exp-list">
          {experiencia.map((x, i) => {
            const j = x[t.code];
            return (
              <li className="xp" key={i}>
                <div className="xp-logo">
                  {x.logo && <img src={arquivo(`logos/${x.logo}${x.doisTemas ? "-" + mode : ""}.webp`)} alt="" />}
                </div>
                <h3>{j.org}</h3>
                <time>{j.time}</time>
                <p>{j.role}</p>
              </li>
            );
          })}
        </ol>
        <div className="exp-foot">
          <a className="exp-link" href={LINKS.linkedin} target="_blank" rel="noopener">
            <FillButton icon={ICONS.out}>{a.more}</FillButton>
            <span className="sr"> {t.newTab}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
