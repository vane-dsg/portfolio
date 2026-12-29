import { CursorTag } from "../base/CursorTag.jsx";

// citação assinada com o cursor de quem falou
export const Quote = ({ quote, by, small }) => (
  <figure className={`st-quote${small ? " st-quote--sm" : ""}`}>
    <blockquote>{quote}</blockquote>
    {by && (
      <figcaption>
        <CursorTag>{by}</CursorTag>
        <span className="sr">{by}</span>
      </figcaption>
    )}
  </figure>
);
