import { useGSAP, gsap, MOTION } from "../../animacao.js";

// linhas curvas entre blocos: se desenham na primeira vez que o diagrama aparece
export function useDrawWires(ref) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION.motion, () => {
        const lines = ref.current.querySelectorAll(".st-wires path");
        gsap.set(lines, { drawSVG: "0%" });
        const io = new IntersectionObserver(
          ([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            gsap.to(lines, { drawSVG: "100%", duration: 0.4, stagger: 0.1, ease: "none", clearProps: "strokeDasharray,strokeDashoffset" });
          },
          { threshold: 0.25 },
        );
        io.observe(ref.current);
        return () => io.disconnect();
      });
    },
    { scope: ref },
  );
}
