import { useId, useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { Selection } from "../base/Selection.jsx";
import { doGrupo } from "../../cases/index.js";
import externos from "../../conteudo/externos.js";
import { ProjectCard } from "./ProjectCard.jsx";

// cards do bloco: os cases e os projetos que só têm link externo, na mesma ordem
const cardsDoGrupo = grupo => [...doGrupo(grupo), ...externos.filter(p => p.grupo === grupo)].sort((a, b) => a.ordem - b.ordem);

// rótulo dentro de uma seleção, digitado quando aparece
function Eyebrow({ children }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } })
          .from(".sel", { width: 0, autoAlpha: 0, duration: 0.7, ease: "power3.out", clearProps: "width" }, 0)
          .fromTo(
            "span",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: `steps(${children.length})`, clearProps: "clipPath" },
            0.15,
          )
          .to("b", { opacity: 0, duration: 0.45, ease: "steps(1)", repeat: 5, yoyo: true }, 0.9);
      });
    },
    { scope: ref },
  );
  return (
    <div className="eyebrow" ref={ref}>
      <Selection />
      <span>
        {children}
        <b aria-hidden="true">_</b>
      </span>
    </div>
  );
}

export function ProjectGroup({ group: g }) {
  const id = useId(),
    items = cardsDoGrupo(g.id);
  if (!items.length) return null;
  return (
    <section className="group" aria-labelledby={id}>
      <Eyebrow>{g.label}</Eyebrow>
      <h2 id={id}>{g.title}</h2>
      <div className={g.compact ? "project-grid" : "project-grid project-grid--lead"}>
        {items.map((c, i) => (
          <ProjectCard key={c.slug || c.id} project={c} compact={g.compact} ribbon={g.compact ? undefined : ["workL", "workR"][i]} />
        ))}
      </div>
    </section>
  );
}
