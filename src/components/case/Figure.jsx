import { EXPAND_ICON } from "../base/Icons.jsx";
import { useTexts } from "../../conteudo/index.js";

// imagem do case: clicar (ou Enter/Espaço) abre no visualizador
export function Figure({ img: [src, alt, w, h], cap, className = "", eager, tab = 0 }) {
  // eager: carrega junto com a página; tab: fora da ordem do Tab com -1
  const t = useTexts();
  return (
    <figure className={`cv-fig ${className}`.trim()}>
      <div className="cv-zoom" data-viewer="photo" role="button" tabIndex={tab} aria-label={`${t.zoom}: ${alt}`}>
        <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" />
        <span className="cv-expand" aria-hidden="true">
          {EXPAND_ICON}
        </span>
      </div>
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}
