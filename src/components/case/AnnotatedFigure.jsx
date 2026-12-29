import { ICONS } from "../base/Icons.jsx";
import { AnnotatedImage, Note, viewerCaption } from "./AnnotatedImage.jsx";
import { Figure } from "./Figure.jsx";

// tela com comentários numerados e as notas embaixo, em colunas. tag: etiqueta de componente em cima; crops: no celular, a lista de recortes, um por nota
export const AnnotatedFigure = ({ tag, img, pins, notes, crops }) =>
  crops ? (
    <div className="sg-crops">
      {crops.map((recorte, i) => (
        <div className="st-fig" key={recorte[0]} {...viewerCaption({ notes: [notes[i]], from: i + 1 })}>
          <Figure img={[recorte[0], `${notes[i][0]}. ${img[1]}`, recorte[2], recorte[3]]} eager />
          <Note n={i + 1} note={notes[i]} />
        </div>
      ))}
    </div>
  ) : (
    <div className="st-fig">
      <div className={tag ? "sg-tagged st-frame" : undefined}>
        {tag && (
          <p className="project-tag">
            {ICONS.component}
            {tag}
          </p>
        )}
        <AnnotatedImage notes={notes} img={img} pins={pins} />
      </div>
      <div className="sg-notes3" style={{ "--k": notes.length }}>
        {notes.map((x, i) => (
          <Note key={x[0]} n={i + 1} note={x} />
        ))}
      </div>
    </div>
  );
