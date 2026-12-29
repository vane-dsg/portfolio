import { viewerCaption } from "./AnnotatedImage.jsx";
import { Figure } from "./Figure.jsx";

// telas de celular lado a lado, na ordem da tarefa, cada uma com a sua legenda. now: as telas novas (etiqueta roxa); sem ele, as de antes (a mesma etiqueta, em azul). items: [[arquivo, alt], legenda]; img: as imagens do case
export const PhoneRow = ({ tag, now, items, img }) => (
  <div className={`ph${now ? " ph--now st-frame" : ""}`} style={{ "--k": items.length }}>
    <p className={`project-tag${now ? "" : " project-tag--before"}`}>{tag}</p>
    {items.map(([[f, alt], cap]) => (
      <div className="ph-one" key={f} {...viewerCaption({ title: tag, text: [cap] })}>
        <Figure img={img(f, alt)} eager />
        <p className="st-cap">{cap}</p>
      </div>
    ))}
  </div>
);
