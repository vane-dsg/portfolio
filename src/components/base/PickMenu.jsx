import { useEffect, useId, useRef, useState } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { GhostButton } from "./Buttons.jsx";
import { ICONS } from "./Icons.jsx";

// lista suspensa: o botão mostra a opção atual e abre a lista com todas (setas, Home/End e Esc no teclado). options: { key, text, hint, lang }
export function PickMenu({ options, current, onPick, label, name = label, className, children }) {
  const id = useId(),
    ref = useRef(null),
    first = useRef(true);
  const [open, setOpen] = useState(false);
  const opts = () => [...ref.current.querySelectorAll(".lang-menu button")],
    trigger = () => ref.current.querySelector("button");
  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      const d = matchMedia(MOTION.reduce).matches ? 0 : 1,
        q = s => ref.current.querySelectorAll(s);
      gsap.to(q(".ico--chev"), { rotation: open ? 180 : 0, duration: 0.3 * d, ease: "power2.inOut", overwrite: true });
      gsap.killTweensOf(q(".lang-menu"));
      if (open) {
        gsap.set(q(".lang-menu"), { visibility: "visible" });
        gsap.fromTo(
          q(".lang-menu"),
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.18 * d, ease: "power2.out", clearProps: "transform,opacity" },
        );
        opts()[current].focus({ preventScroll: true });
      } else
        gsap.to(q(".lang-menu"), {
          opacity: 0,
          duration: 0.12 * d,
          ease: "power1.in",
          onComplete: () => gsap.set(q(".lang-menu"), { visibility: "hidden", clearProps: "opacity" }),
        });
    },
    { dependencies: [open] },
  );
  useEffect(() => {
    // clicar fora ou rolar a página fecha
    if (!open) return;
    const out = e => {
        if (!ref.current.contains(e.target)) setOpen(false);
      },
      shut = () => setOpen(false);
    addEventListener("pointerdown", out, true);
    addEventListener("scroll", shut, { capture: true, passive: true });
    return () => {
      removeEventListener("pointerdown", out, true);
      removeEventListener("scroll", shut, true);
    };
  }, [open]);
  const onKey = e => {
    if (!open) return;
    if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
      trigger().focus({ preventScroll: true });
      return;
    } // Esc fecha só a lista, não o case
    const o = opts(),
      i = o.indexOf(document.activeElement);
    const to = { ArrowDown: (i + 1) % o.length, ArrowUp: (i - 1 + o.length) % o.length, Home: 0, End: o.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    o[to].focus({ preventScroll: true });
  };
  const pick = (key, i) => {
    setOpen(false);
    trigger().focus({ preventScroll: true });
    onPick(key, i);
  };
  return (
    <div
      className={className ? `lang ${className}` : "lang"}
      ref={ref}
      onKeyDown={onKey}
      onBlur={e => {
        if (e.relatedTarget && !ref.current.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <GhostButton aria-label={name} aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
        {children}
        {ICONS.chevron}
      </GhostButton>
      <ul className="lang-menu" id={id} aria-label={label}>
        {options.map((o, i) => (
          <li key={o.key}>
            <GhostButton
              className="lang-opt"
              aria-current={i === current ? "true" : undefined}
              lang={o.lang}
              onClick={() => pick(o.key, i)}
            >
              <span>{i === current && ICONS.tick}</span>
              <span>{o.text}</span>
              {o.hint && <small aria-hidden="true">{o.hint}</small>}
            </GhostButton>
          </li>
        ))}
      </ul>
    </div>
  );
}
