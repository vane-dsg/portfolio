import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { CopyButton, FillButton } from "../base/Buttons.jsx";
import { ICONS } from "../base/Icons.jsx";
import { Ribbon, drawOnScroll } from "../base/Ribbon.jsx";
import { Selection } from "../base/Selection.jsx";
import { EMAIL, LINKS } from "../../conteudo/contato.js";
import { useTexts } from "../../conteudo/index.js";

export function Footer() {
  const t = useTexts(),
    c = t.contact,
    ref = useRef(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(ref),
        el = ref.current;
      gsap.matchMedia().add(MOTION.motion, () => {
        // clamp: é o fim da página, então os dois desenhos terminam junto com a rolagem
        drawOnScroll(q(".ribbon--talkL")[0], "down", { trigger: el, start: "top 88%", end: "clamp(top 12%)" });
        drawOnScroll(q(".ribbon--talkR")[0], "down", { trigger: el, start: "top 72%", end: "clamp(top 0%)" });
        gsap.from(q("h2"), {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "clamp(top 75%)", once: true },
        });
        gsap
          .timeline({ scrollTrigger: { trigger: q(".talk-card")[0], start: "clamp(top 90%)", once: true } })
          .from(q(".sel"), { width: 0, height: 0, duration: 0.9, ease: "power3.out", clearProps: "width,height" }, 0)
          .from(q(".sel"), { autoAlpha: 0, duration: 0.3 }, 0)
          .from(
            q(".talk-card li > *, .foot"),
            { opacity: 0, y: 16, duration: 0.5, stagger: 0.08, ease: "power2.out", clearProps: "transform" },
            0.35,
          );
      });
    },
    { scope: ref },
  );
  return (
    <footer className="talk" ref={ref} style={{ "--fit": c.fit[0], "--fit-s": c.fit[1] }}>
      <Ribbon side="talkL" />
      <Ribbon side="talkR" />
      <h2>{c.title}</h2>
      <div className="talk-card">
        <Selection />
        <ul style={{ display: "contents" }}>
          <li>
            <p>{c.email}</p>
            <div className="talk-links">
              <CopyButton className="talk-link" value={EMAIL} label={c.copy} done={c.copied} fallback={`mailto:${EMAIL}`} />
            </div>
          </li>
          <li>
            <p>{c.social}</p>
            <div className="talk-links">
              {["linkedin", "instagram"].map(k => (
                <a className="talk-link" key={k} href={LINKS[k]} target="_blank" rel="noopener">
                  <FillButton icon={ICONS.out}>{c[k]}</FillButton>
                  <span className="sr"> {t.newTab}</span>
                </a>
              ))}
            </div>
          </li>
        </ul>
      </div>
      <p className="foot">© 2026 Vanessa Sousa</p>
    </footer>
  );
}
