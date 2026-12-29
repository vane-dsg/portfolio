import { useId, useLayoutEffect, useRef } from "react";
import { gsap } from "../../animacao.js";

// faixas que se desenham. box: [x, y, largura, altura] do desenho; axis: direção do degradê; stops: [posição, cor, opacidade].
// Todo caminho começa e termina fora da tela. A faixa se estica até o tamanho que o CSS der a ela, e a espessura é sempre --rb
const YELLOW = [
    [0, "#f5783d"],
    [0.33, "#f5993d"],
    [0.66, "#f5bb3b"],
    [1, "#f8b55a"],
  ],
  PINK = [
    [0, "#e77fa9"],
    [0.33, "#f28fb7"],
    [0.66, "var(--shape-rose)"],
    [1, "#ffb3d0"],
  ];

const RIBBONS = {
  left: {
    box: [-494.5, -296, 494.5, 592],
    axis: [-494, 0, 150, 0],
    stops: YELLOW,
    d: "M-2400 240C-1700 240 -900 294 -560 255C-300 225 -113 90 -113 -68C-113 -190 -180 -268 -251 -268C-320 -268 -353 -210 -353 -147C-353 -20 -230 86 -80 86C70 86 118 -60 146 -298C160 -417 190 -650 260 -1500",
  },
  right: {
    box: [0, 0, 330, 1024],
    axis: [0, 0, 0, 660],
    stops: PINK,
    d: "M54 -60C26 60 17 130 17 200C17 420 130 560 390 690C520 755 680 800 900 830",
  },
  // celular: o quadro vai de y 56 a y 619. A amarela entra por cima, um pouco à esquerda do centro, passa atrás do cartão e sai pela lateral esquerda, no meio dele.
  // A rosa entra pela lateral direita, na mesma altura, reaparece embaixo do cartão e sai pela mesma lateral
  phoneL: { box: [0, 0, 390, 829], axis: [-10, 330, 190, 30], stops: YELLOW, d: "M240 -120C170 50 100 240 -90 318" },
  phoneR: { box: [0, 0, 390, 829], axis: [0, 340, 0, 760], stops: PINK, d: "M500 318C340 380 266 480 272 590C278 690 370 748 540 752" },
  // as da seção de projetos se apagam até a ponta: escurecem no tema escuro e clareiam no claro (--ribbon-tip-yellow, --ribbon-tip-pink e a opacidade --ribbon-tip-opacity)
  workL: {
    box: [0, -210, 110, 680],
    axis: [0, 420, 0, -150],
    stops: [
      [0, "#f4713b"],
      [0.3, "#f5943d"],
      [0.55, "#f7bb57"],
      [1, "var(--ribbon-tip-yellow)", "var(--ribbon-tip-opacity)"],
    ],
    d: "M-260 520C-60 430 110 280 110 95C110 -40 50 -140 -160 -290",
  },
  workR: {
    box: [0, 0, 290, 994],
    axis: [0, 0, 0, 930],
    stops: [
      [0, "#e77fa9"],
      [0.35, "#f28fb7"],
      [0.55, "var(--shape-rose)"],
      [1, "var(--ribbon-tip-pink)", "var(--ribbon-tip-opacity)"],
    ],
    d: "M560 -119C160 28 0 270 0 490C0 690 160 850 560 1167",
  },
  // as do fim da página são cinza: a esquerda faz um laço e se apaga atrás do título, e a direita desce até sair pela lateral
  talkL: {
    box: [0, 0, 440, 813],
    axis: [90, 0, 436, 0],
    stops: [
      [0, "var(--r1)"],
      [0.75, "var(--r2)"],
      [1, "var(--r2)", 0],
    ],
    d: "M-90 458C120 440 381 340 381 128C381 0 320 -90 250 -90C180 -90 141 -30 141 52C141 180 260 288 440 288",
  },
  talkR: {
    box: [1350, 0, 340, 813],
    axis: [0, 0, 0, 620],
    stops: [
      [0, "var(--r3)"],
      [1, "var(--r2)"],
    ],
    d: "M1396 -90C1366 100 1382 290 1490 412C1560 486 1640 522 1800 590",
  },
};

export function Ribbon({ side }) {
  const r = RIBBONS[side],
    ref = useRef(null),
    id = "ribbon" + useId().replace(/:/g, "-");
  useLayoutEffect(() => {
    const svg = ref.current,
      [bx, by, bw, bh] = r.box;
    const fit = () => {
      const { width, height } = svg.getBoundingClientRect();
      if (!width) return;
      const at = (x, y) => [((x - bx) * width) / bw, ((y - by) * height) / bh].map(v => +v.toFixed(2));
      svg.querySelector("path").setAttribute(
        "d",
        r.d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => at(+x, +y).join(" ")),
      );
      const [x1, y1] = at(r.axis[0], r.axis[1]),
        [x2, y2] = at(r.axis[2], r.axis[3]);
      Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => svg.querySelector("linearGradient").setAttribute(k, v));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);
  return (
    <svg className={`ribbon ribbon--${side}`} aria-hidden="true" ref={ref}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse">
          {r.stops.map(([o, c, a = 1]) => (
            <stop key={o} offset={o} style={{ stopColor: c, stopOpacity: a }} />
          ))}
        </linearGradient>
      </defs>
      <path stroke={`url(#${id})`} />
    </svg>
  );
}

// a faixa se desenha conforme a página rola: entra pela lateral, acompanha a tela e sai pela mesma lateral. dir: o sentido do desenho
export const drawOnScroll = (svg, dir, range) =>
  gsap.fromTo(
    svg.querySelector("path"),
    { drawSVG: "0% 0%" },
    {
      drawSVG: "0% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: svg,
        scrub: 0.6,
        invalidateOnRefresh: true,
        ...(dir === "up" ? { start: "bottom 110%", end: "top 0%" } : { start: "top 80%", end: "bottom 40%" }),
        ...range,
      },
    },
  );
