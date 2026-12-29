import { useEffect, useRef, useState } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { ICONS } from "./Icons.jsx";
import { useTexts } from "../../conteudo/index.js";

// botão base do site; o hover é só um fundo suave, no CSS. as: "button" ou "a"; variant: "" (só texto) ou "icon"
export function GhostButton({ as: Tag = "button", variant = "", className = "", children, ...rest }) {
  const cls = ["gbtn", variant === "icon" && "gbtn--icon", className].filter(Boolean).join(" ");
  return (
    <Tag {...(Tag === "button" ? { type: "button" } : {})} className={cls} {...rest}>
      <span className="gbtn-in">{children}</span>
    </Tag>
  );
}

export const ExtLink = ({ href, label, ...rest }) => (
  <GhostButton
    as="a"
    href={href}
    target="_blank"
    rel="noopener"
    aria-label={label ? `${label} ${useTexts().newTab}` : undefined}
    {...rest}
  />
);

// botão que se preenche de baixo para cima com três faixas de cor (hover). É só o desenho: o link ou botão de verdade é quem o envolve
export function FillButton({ children, icon = ICONS.arrow }) {
  const ref = useRef(null),
    tl = useRef(null);
  const { contextSafe } = useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .fromTo("i", { autoAlpha: 1, yPercent: 102 }, { yPercent: 0, duration: 0.35, stagger: 0.09, ease: "power2.inOut" })
        .to(ref.current, { "--lit": 1, duration: 0.2, ease: "none" }, 0.28);
    },
    { scope: ref },
  );
  const fill = contextSafe(on =>
    matchMedia(MOTION.reduce).matches ? tl.current.progress(on ? 1 : 0).pause() : on ? tl.current.play() : tl.current.reverse(),
  );
  return (
    <span className="fill-btn" ref={ref} onPointerEnter={e => e.pointerType === "mouse" && fill(true)} onPointerLeave={() => fill(false)}>
      <i />
      <i />
      <i />
      <span>{children}</span>
      {icon}
    </span>
  );
}

// copia um texto e avisa por 2 s. Se o navegador não deixar copiar, abre o endereço de fallback
export function CopyButton({ value, label, done, fallback, className }) {
  const [ok, setOk] = useState(false),
    timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = Object.assign(document.createElement("textarea"), { value, readOnly: true, style: "position:fixed;opacity:0" }),
        back = document.activeElement;
      document.body.append(el);
      el.select();
      const did = document.execCommand("copy");
      el.remove();
      back?.focus({ preventScroll: true });
      if (!did) {
        location.href = fallback;
        return;
      }
    }
    setOk(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOk(false), 2000);
  };
  return (
    <button type="button" className={className} onClick={copy} aria-label={`${label}: ${value}`}>
      <FillButton icon={ok ? ICONS.tick : ICONS.copy}>
        <span className="copy-text">
          <span data-off={ok || undefined}>{value}</span>
          <span data-off={!ok || undefined} aria-hidden="true">
            {done}
          </span>
        </span>
      </FillButton>
      <span className="sr" role="status">
        {ok ? done : ""}
      </span>
    </button>
  );
}
