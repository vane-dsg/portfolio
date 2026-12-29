import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION } from "../../animacao.js";
import { arquivo } from "../../imagens.js";

// cada foto tem o seu giro e deslocamento quando está atrás: [graus, x%, y%]
const TILT = [
  [-12, -10, -2],
  [7, 7, -1],
  [-8, -7, 1],
  [9, 6, 1],
  [-10, -8, -3],
  [6, 8, 1],
];

// arrastar para o lado (ou clicar, ou Enter) manda a foto da frente para o fim da pilha
export function PhotoStack({ photos, next }) {
  const ref = useRef(null),
    order = useRef(photos.map((_, i) => i)),
    busy = useRef(false),
    drag = useRef(null);
  const [top, setTop] = useState(0);
  const els = () => [...ref.current.querySelectorAll(".print")];
  const quick = () => (matchMedia(MOTION.reduce).matches ? 0 : 1);
  const rest = (i, depth) =>
    depth
      ? { x: 0, y: 0, xPercent: TILT[i][1], yPercent: TILT[i][2], rotation: TILT[i][0], scale: 1, "--dim": 1 }
      : { x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0, scale: 1, "--dim": 0 };
  // só as três da frente aparecem
  const place = () => order.current.forEach((i, d) => gsap.set(els()[i], { zIndex: 10 - d, autoAlpha: d < 3 ? 1 : 0 }));
  const { contextSafe } = useGSAP(
    () => {
      order.current.forEach((i, d) => gsap.set(els()[i], rest(i, d)));
      place();
      gsap.matchMedia().add(MOTION.motion, () => {
        const three = order.current
          .slice(0, 3)
          .reverse()
          .map(i => els()[i]);
        gsap.from(three, {
          y: 60,
          rotation: 0,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: ref },
  );
  const advance = contextSafe((dir = -1) => {
    if (busy.current) return;
    busy.current = true;
    const [first, ...others] = order.current,
      el = els()[first],
      w = ref.current.offsetWidth,
      d = quick();
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
        },
      })
      .to(el, { x: dir * w * 0.92, rotation: dir * 6, duration: 0.28 * d, ease: "power2.out" })
      .add(() => {
        order.current = [...others, first];
        place();
        gsap.set(el, { autoAlpha: 1 });
        setTop(others[0]);
      })
      .to(el, { ...rest(first, 1), duration: 0.45 * d, ease: "power3.out" })
      .to(els()[others[0]], { ...rest(others[0], 0), duration: 0.45 * d, ease: "back.out(1.5)" }, "<")
      .add(place);
  });
  const down = e => {
    if (busy.current || e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, dx: 0 };
  };
  const move = contextSafe(e => {
    const g = drag.current;
    if (!g) return;
    g.dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    gsap.to(els()[order.current[0]], {
      x: g.dx,
      y: dy * 0.35,
      rotation: g.dx * 0.03,
      scale: 1.03,
      duration: 0.12 * quick(),
      ease: "power2.out",
      overwrite: "auto",
    });
  });
  const up = contextSafe(() => {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    g.moved = Math.abs(g.dx) > 5;
    ref.current.dataset.moved = g.moved ? "1" : "";
    if (Math.abs(g.dx) > 60) advance(Math.sign(g.dx));
    else if (g.moved)
      gsap.to(els()[order.current[0]], { ...rest(order.current[0], 0), duration: 0.4 * quick(), ease: "back.out(1.6)", overwrite: true });
  });
  const click = () => {
    if (ref.current.dataset.moved) {
      ref.current.dataset.moved = "";
      return;
    }
    advance();
  }; // o clique que encerra um arraste não conta
  return (
    <div className="stack" ref={ref}>
      {photos.map((p, i) => (
        <div className="print" key={i} aria-hidden="true">
          <img src={arquivo(`home/foto-${i + 1}.webp`)} alt="" width="760" height="760" draggable="false" />
        </div>
      ))}
      <button
        type="button"
        className="stack-btn"
        aria-label={next}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={click}
      />
      <p className="sr" aria-live="polite">
        {photos[top]}
      </p>
    </div>
  );
}
