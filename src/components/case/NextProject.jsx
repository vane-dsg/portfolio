import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { FillButton } from "../base/Buttons.jsx";
import { ICONS } from "../base/Icons.jsx";
import { Selection } from "../base/Selection.jsx";
import { textosDoCase } from "../../cases/index.js";
import { useTexts } from "../../conteudo/index.js";
import { imagem } from "../../imagens.js";
import { enderecoDoCase } from "../../rotas.js";

// próximo projeto: o card da home em versão compacta, só para navegar entre cases. O cartão inteiro é o link
export function NextProject({ project }) {
  const ref = useRef(null),
    t = useTexts(),
    { card } = textosDoCase(project, t.code),
    { arquivo, cor, lado } = project.capa,
    [src, , w, h] = imagem(`cases/${project.slug}/${arquivo}`);
  const { contextSafe } = useGSAP({ scope: ref });
  const lit = contextSafe(on =>
    gsap.to(ref.current, {
      "--on": on ? 1 : 0,
      duration: matchMedia(MOTION.reduce).matches ? 0 : 0.25,
      ease: "power1.out",
      overwrite: "auto",
    }),
  );
  return (
    <aside className="sg-next st-w">
      <a
        className="sg-next-card"
        href={enderecoDoCase(project.slug)}
        ref={ref}
        onPointerEnter={e => e.pointerType === "mouse" && lit(true)}
        onPointerLeave={() => lit(false)}
        onFocus={e => e.currentTarget.matches(":focus-visible") && lit(true)}
        onBlur={() => lit(false)}
      >
        <Selection />
        <span className="project-tag">
          {ICONS.component}
          {t.casePage.next}
        </span>
        <span className="sg-next-body">
          <strong>{card.name}</strong>
          <span>{card.teaser || card.text || card.title}</span>
          <FillButton>{t.card.open}</FillButton>
        </span>
        <span className={`case-cover case-cover--${lado}`} style={{ "--tone": `var(--shape-${cor})` }}>
          <img src={src} alt="" width={w} height={h} loading="lazy" />
        </span>
      </a>
    </aside>
  );
}
