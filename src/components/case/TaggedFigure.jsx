import { ICONS } from "../base/Icons.jsx";

// tela ou vídeo com etiqueta de componente em cima e legenda embaixo
export const TaggedFigure = ({ tag, cap, children }) => (
  <div className="st-fig">
    <div className="sg-tagged st-frame">
      <p className="project-tag">
        {ICONS.component}
        {tag}
      </p>
      {children}
    </div>
    <p className="st-cap">{cap}</p>
  </div>
);
