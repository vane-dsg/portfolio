// GSAP e plugins, registrados uma vez só. Toda animação do site importa daqui
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, DrawSVGPlugin);

// condições para gsap.matchMedia(): quem pede menos movimento recebe a página parada
export const MOTION = { reduce: "(prefers-reduced-motion: reduce)", motion: "(prefers-reduced-motion: no-preference)" };
export { gsap, useGSAP, ScrollTrigger };
