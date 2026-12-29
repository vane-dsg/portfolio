import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { FillButton } from "../base/Buttons.jsx";
import { ICONS } from "../base/Icons.jsx";
import { Ribbon, drawOnScroll } from "../base/Ribbon.jsx";
import { caseText } from "../base/richText.jsx";
import { Selection } from "../base/Selection.jsx";
import { textosDoCase } from "../../cases/index.js";
import { useTexts } from "../../conteudo/index.js";
import { imagem } from "../../imagens.js";
import { enderecoDoCase } from "../../rotas.js";

// cartão de projeto: contorno de seleção, etiqueta com o nome do projeto em cima, capa e texto. O cartão inteiro é clicável, com um link só
// a capa vem do index.jsx do case: cor de fundo, lado em que a imagem se apoia e altura dela (80% se não disser). O aparelho sempre começa a 20% do topo da capa
// opacity (e não autoAlpha) na entrada: o link do cartão precisa existir para o teclado antes de aparecer na rolagem
// project: um case (src/cases) ou um projeto só com link externo (src/conteudo/externos.js). O externo define o endereço, o texto e o ícone do
// botão, e pode ter um selo sobre a capa
// compact: a versão dos projetos autorais, menor e sem descrição. Capa em cima e texto embaixo; no celular, capa à esquerda e texto à direita
export function ProjectCard({ project, ribbon, compact }) {
  const ref = useRef(null),
    t = useTexts(),
    p = textosDoCase(project, t.code).card,
    { arquivo, cor, lado, altura } = project.capa,
    [src, , w, h] = imagem(project.slug ? `cases/${project.slug}/${arquivo}` : arquivo),
    { link, selo } = project,
    destino = link
      ? { href: link.url, hrefLang: link.idioma, target: "_blank", rel: "noopener noreferrer" }
      : { href: enderecoDoCase(project.slug), "data-case": project.slug },
    cta = p.cta || t.card.open,
    icone = ICONS[link?.icone || "arrow"];
  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.matchMedia().add(MOTION.motion, () => {
        // a seleção cresce do canto, como na abertura, e o conteúdo entra em seguida
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "top 82%", once: true } })
          .from(q(".sel"), { width: 0, height: 0, duration: 0.85, ease: "power3.out", clearProps: "width,height" }, 0)
          .from(q(".sel"), { autoAlpha: 0, duration: 0.3 }, 0)
          .from(q(".project-tag"), { autoAlpha: 0, y: 8, duration: 0.4, ease: "power2.out" }, 0.1)
          .from(
            q(".case-cover, .case-body > *"),
            { opacity: 0, y: 18, duration: 0.55, stagger: 0.07, ease: "power2.out", clearProps: "transform" },
            0.35,
          );
        if (ribbon) drawOnScroll(q(".ribbon")[0], ribbon === "workL" ? "up" : "down");
      });
    },
    { scope: ref },
  );
  const hover = contextSafe(on => {
    if (matchMedia("(min-width: 761px)").matches)
      gsap.to(ref.current, {
        "--on": on ? 1 : 0,
        duration: matchMedia(MOTION.reduce).matches ? 0 : 0.25,
        ease: "power1.out",
        overwrite: "auto",
        clearProps: on ? "" : "--on",
      });
  });
  return (
    <div className={compact ? "project project--compact" : "project"} ref={ref}>
      {ribbon && <Ribbon side={ribbon} />}
      <Selection />
      <p className="project-tag">
        {ICONS.component}
        {p.name}
      </p>
      <article
        className="case"
        onPointerEnter={e => e.pointerType === "mouse" && hover(true)}
        onPointerLeave={() => hover(false)}
        onFocus={e => e.target.matches(":focus-visible") && hover(true)}
        onBlur={() => hover(false)}
      >
        <div className={`case-cover case-cover--${lado}`} style={{ "--tone": `var(--shape-${cor})`, "--h": altura }}>
          <img src={src} alt="" width={w} height={h} />
          {selo && (
            <p className="case-seal">
              {ICONS[selo]}
              {p.selo[0]}
              <span className="sr">: {p.selo[1]}</span>
            </p>
          )}
        </div>
        <div className="case-body">
          <ul className="case-meta">
            {p.meta.map(m => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h3>{caseText(p.title)}</h3>
          {!compact && p.text && <p className="case-text">{caseText(p.text)}</p>}
          <a className="case-link" {...destino}>
            {compact ? (
              <span className="case-more">
                {cta}
                {icone}
              </span>
            ) : (
              <FillButton icon={icone}>{cta}</FillButton>
            )}
            <span className="sr">
              : {p.name}
              {link && ` ${t.newTab}`}
            </span>
          </a>
        </div>
      </article>
    </div>
  );
}
