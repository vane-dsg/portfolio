import { createContext, useContext, useState } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { GhostButton } from "./Buttons.jsx";
import { ICONS } from "./Icons.jsx";
import { useTexts } from "../../conteudo/index.js";

// tema claro e escuro: as cores passam de uma para a outra e a escolha fica lembrada neste navegador
const TOKENS = [
  "--color-bg",
  "--color-bg-subtle",
  "--color-bg-raised",
  "--color-surface",
  "--color-line",
  "--color-line-strong",
  "--color-heading",
  "--color-text",
  "--color-accent",
];

export const ThemeContext = createContext(null);

export function useTheme() {
  const [mode, setMode] = useState(() => (typeof document === "undefined" ? "dark" : document.documentElement.dataset.mode || "dark"));
  const { contextSafe } = useGSAP();
  const toggle = contextSafe(() => {
    const el = document.documentElement,
      next = mode === "dark" ? "light" : "dark";
    const read = () => {
      const c = getComputedStyle(el);
      return Object.fromEntries(TOKENS.map(k => [k, c.getPropertyValue(k).trim()]));
    };
    gsap.killTweensOf(el);
    const from = read();
    TOKENS.forEach(k => el.style.removeProperty(k));
    if (next === "light") el.dataset.mode = "light";
    else delete el.dataset.mode;
    if (!matchMedia(MOTION.reduce).matches)
      gsap.fromTo(el, from, {
        ...read(),
        duration: 0.4,
        ease: "power1.inOut",
        onComplete: () => TOKENS.forEach(k => el.style.removeProperty(k)),
      });
    try {
      localStorage.setItem("vs-mode", next);
    } catch {}
    setMode(next);
  });
  return { mode, toggle };
}

// o ícone e o nome mostram o tema para o qual o botão leva
export function ThemeButton(props) {
  const t = useTexts(),
    { mode, toggle } = useContext(ThemeContext),
    next = mode === "dark" ? "light" : "dark";
  return (
    <GhostButton variant="icon" aria-label={t.theme[next]} onClick={toggle} {...props}>
      {next === "light" ? ICONS.sun : ICONS.moon}
    </GhostButton>
  );
}
