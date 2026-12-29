import { ICONS } from "../base/Icons.jsx";
import { Selection } from "../base/Selection.jsx";
import { imagem } from "../../imagens.js";
import { BackButton } from "../../layouts/BackButton.jsx";

// abertura: título e introdução à esquerda, dados do projeto à direita, imagem no frame de componente e, quando existe, a escala do projeto
// project: o case; texts: os textos dele no idioma atual. Usa a imagem da capa do card, ou a de "abertura", quando o case tem uma própria
export function CaseHero({ project, texts: s }) {
  const { card } = s,
    { cor, lado } = project.capa,
    { arquivo, className } = project.abertura || project.capa,
    [src, alt, w, h] = imagem(`cases/${project.slug}/${arquivo}`, s.cover);
  return (
    <header className="sg-hero st-w">
      <BackButton />
      <ul className="case-meta">
        {card.meta.map(m => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <div className="sg-intro">
        <div>
          <h1 id="cv-title" tabIndex={-1}>
            {card.title}
          </h1>
          <p className="sg-lede">{s.lede}</p>
        </div>
        {s.facts && (
          <dl className="sg-facts">
            {s.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className={`sg-cover${lado === "right" ? "" : ` sg-cover--${lado}`} st-frame`}>
        <p className="project-tag">
          {ICONS.component}
          {card.name}
        </p>
        <div className="st-cover" style={{ "--tone": `var(--shape-${cor})` }}>
          <img className={className} src={src} alt={alt} width={w} height={h} />
        </div>
        <Selection />
      </div>
      {s.scale && (
        <dl className="sg-scale" style={s.scale.length < 4 ? { "--n": s.scale.length } : undefined}>
          {s.scale.map(([n, l]) => (
            <div key={l}>
              <dt>{l}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
