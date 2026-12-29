import { useEffect, useState } from "react";

// tela pequena: troca as imagens largas pelos recortes
export function useSmall(q = "(max-width: 760px)") {
  const [small, setSmall] = useState(() => (typeof matchMedia === "undefined" ? false : matchMedia(q).matches));
  useEffect(() => {
    const m = matchMedia(q),
      on = () => setSmall(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return small;
}
