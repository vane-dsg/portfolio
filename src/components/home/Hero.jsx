import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { CursorTag } from "../base/CursorTag.jsx";
import { Ribbon } from "../base/Ribbon.jsx";
import { Selection } from "../base/Selection.jsx";
import { SECTIONS, useTexts } from "../../conteudo/index.js";
import { imagem } from "../../imagens.js";

// figurinha: o mesmo desenho duas vezes, uma como contorno colorido e outra em linha preta. A classe "o" marca as linhas sem preenchimento
const ART = {
  pen: {
    rot: 38,
    d: (
      <>
        <path className="o" d="M14 104H106" />
        <path className="o" d="M53 101C32 96 15 80 13 58M67 101C88 96 105 80 107 58" />
        <circle cx="13" cy="51" r="6.5" />
        <circle cx="107" cy="51" r="6.5" />
        <path d="M60 93L43 62L50 33H70L77 62Z" />
        <path className="o" d="M60 93V67" />
        <circle cx="60" cy="61" r="6" />
        <rect x="45" y="20" width="30" height="13" rx="3" />
        <path d="M51 20V11a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9Z" />
        <rect x="53" y="97" width="14" height="14" rx="2" />
        <rect x="1" y="97" width="14" height="14" rx="2" />
        <rect x="105" y="97" width="14" height="14" rx="2" />
      </>
    ),
  },
  bulb: {
    rot: 20,
    d: (
      <>
        <path className="ray" d="M21 50H12M32.4 22.4L26 16M60 11V2M87.6 22.4L94 16M99 50H108" />
        <path d="M47 84C47 73 33 68 33 50A27 27 0 0 1 87 50C87 68 73 73 73 84Z" />
        <path className="o" d="M42 46C43 38 49 33 57 32M41 54V54.1" />
        <path className="o" d="M56 84V69C46 69 44 56 51 56S56 69 56 69H64S62 56 69 56S74 69 64 69V84" />
        <path d="M51 99H69A9 9 0 0 1 51 99Z" />
        <rect x="45" y="91" width="30" height="8" rx="4" />
        <rect x="43" y="83" width="34" height="8" rx="4" />
      </>
    ),
  },
};

const Sticker = ({ kind }) => (
  <div className={`sticker sticker--${kind}`} aria-hidden="true">
    <svg className="floaty" viewBox="0 0 120 120">
      <g transform={`rotate(${ART[kind].rot} 60 60)`}>
        <g className="halo">{ART[kind].d}</g>
        <g className="line">{ART[kind].d}</g>
      </g>
    </svg>
  </div>
);

export function Hero() {
  const t = useTexts(),
    h = t.hero,
    photo = imagem("home/apresentacao"),
    ref = useRef(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(ref),
        el = ref.current;
      gsap.matchMedia().add(MOTION.motion, () => {
        // o cursor vai até o canto, desenha a caixa e descansa; faixas, conteúdo e figurinhas entram em seguida
        const box = q(".intro")[0],
          role = q(".role")[0],
          W = box.offsetWidth,
          H = box.offsetHeight,
          x0 = role.offsetLeft,
          y0 = role.offsetTop;
        // cada faixa começa a se desenhar no ponto em que entra na tela, e não na ponta escondida fora dela
        const phone = matchMedia("(max-width: 760px)").matches;
        const trace = side => {
          const path = q(`.ribbon--${side} path`)[0],
            m = path.getScreenCTM(),
            T = path.getTotalLength(),
            b = el.getBoundingClientRect();
          const seen = i => {
            const p = path.getPointAtLength((T * i) / 300).matrixTransform(m);
            return p.x > b.left - 90 && p.x < b.right + 90 && p.y > b.top - 60 && p.y < b.bottom + 60;
          };
          let a = 0,
            z = 300;
          while (a < 300 && !seen(a)) a++;
          while (z > a && !seen(z)) z--; // só o trecho que aparece na tela conta no tempo do desenho
          return [path, { drawSVG: `${a / 3}% ${a / 3}%` }, { drawSVG: `${a / 3}% ${z / 3}%` }];
        };
        const draw = (side, vars) => {
          const [path, from, to] = trace(side);
          return gsap.fromTo(path, from, {
            ...to,
            ...vars,
            onComplete: () => {
              path.style.strokeDasharray = path.style.strokeDashoffset = "";
            },
          });
        };
        const at = (x, y) => ({ x: x - x0, y: y - y0 }),
          grow = { duration: 0.85, ease: "power3.out" },
          rise = { autoAlpha: 0, y: 16, duration: 0.55, ease: "power2.out" };
        gsap
          .timeline({ delay: 0.1 })
          // primeiro a caixa, a foto, o nome e a frase: prontos em cerca de 1,6 s
          .fromTo(role, { ...at(-2, -2), autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0)
          .from(q(".sel"), { width: 0, height: 0, ...grow, clearProps: "width,height" }, 0.2)
          .from(q(".sel"), { autoAlpha: 0, duration: 0.25 }, 0.2)
          .to(role, { ...at(W + 6, H + 8), ...grow }, 0.2)
          .from(q(".intro-name"), { autoAlpha: 0, duration: 0.35 }, 0.3)
          .from(q(".intro-photo"), rise, 0.7)
          .from(q("h1"), rise, 0.85)
          .from(q(".intro-text p"), rise, 1)
          // o resto complementa logo em seguida e termina em cerca de 3,2 s
          .to(role, { x: 0, y: 0, duration: 1.1, ease: "power2.inOut" }, 1.2)
          .add(draw(phone ? "phoneL" : "left", { duration: 1.7, ease: "sine.inOut" }), 1.2)
          .add(draw(phone ? "phoneR" : "right", { duration: 1.3, ease: "sine.inOut" }), 1.85)
          .from(q(".sticker"), { scale: 0.4, rotation: -14, autoAlpha: 0, duration: 0.75, stagger: 0.25, ease: "power3.out" }, 2.2);
        // depois, tudo flutua de leve; fora da tela, para
        const loop = gsap.timeline({ paused: true });
        q(".floaty").forEach((n, i) =>
          loop.to(
            n,
            {
              y: i % 2 ? 9 : -9,
              rotation: i % 2 ? -5 : 5,
              transformOrigin: "50% 50%",
              duration: 1.7 + i * 0.25,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            },
            0,
          ),
        );
        loop.to(q(".role > div"), { y: -10, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? loop.play() : loop.pause()));
        io.observe(el);
        return () => io.disconnect();
      });
    },
    { scope: ref },
  );
  return (
    <section className="hero" id={SECTIONS[0]} tabIndex={-1} style={{ outline: "none" }} aria-label={t.sections[0]} ref={ref}>
      <Ribbon side="right" />
      <p className="hero-logo" aria-hidden="true">
        {h.logo}
      </p>
      <div className="intro">
        <Ribbon side="left" />
        <Ribbon side="phoneL" />
        <Ribbon side="phoneR" />
        <Selection size />
        <span className="intro-name" aria-hidden="true">
          {h.label}
        </span>
        <div className="intro-card">
          <div className="intro-photo">
            <img src={photo[0]} width={photo[2]} height={photo[3]} alt={h.photo} />
          </div>
          <div className="intro-text">
            <h1>
              {h.hi} <br />
              Vanessa Sousa
            </h1>
            <p>{h.full}</p>
          </div>
        </div>
        <Sticker kind="pen" />
        <Sticker kind="bulb" />
        <CursorTag>{h.role}</CursorTag>
      </div>
    </section>
  );
}
