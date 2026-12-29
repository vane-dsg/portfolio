import { useEffect, useRef, useState } from "react";
import { Figure } from "./Figure.jsx";

export const twoDigits = n => String(n).padStart(2, "0");

// legenda que a imagem leva para o visualizador: { title, text: [], notes: [[título, texto]], from }
export const viewerCaption = x => ({ "data-vw": JSON.stringify(x) });

// imagem com comentários numerados. Os números só aparecem quando a imagem já está pronta para ser pintada. pins: [x, y] ou [x, y, largura, altura] em %
export function AnnotatedImage({ img, pins, from = 1, notes, text, className = "" }) {
  const ref = useRef(null),
    [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    ref.current
      .querySelector("img")
      .decode()
      .catch(() => {})
      .then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  return (
    <div className={`st-pins ${className}`.trim()} ref={ref} data-ready={ready || undefined} {...viewerCaption({ text, notes, from })}>
      <Figure img={img} eager />
      {pins.map(([x, y, w, h], i) => (
        <span
          key={i}
          className={`st-pin${w ? " st-pin--box" : ""}`}
          aria-hidden="true"
          style={{ "--x": `${x}%`, "--y": `${y}%`, ...(w && { "--w": `${w}%`, "--h": `${h}%` }) }}
        >
          <span className="st-num">{twoDigits(from + i)}</span>
        </span>
      ))}
    </div>
  );
}

// head: o título da nota é um subtítulo de verdade, na fonte com serifa
export const Note = ({ n, note: [t, x], head, className = "" }) => (
  <div className={`sg-note${head ? " sg-note--head" : ""} ${className}`.trim()}>
    <span className="st-num" aria-hidden="true">
      {twoDigits(n)}
    </span>
    {head ? (
      <div>
        <h4>{t}</h4>
        <p>{x}</p>
      </div>
    ) : (
      <p>
        <strong>{t}</strong>
        {x}
      </p>
    )}
  </div>
);
