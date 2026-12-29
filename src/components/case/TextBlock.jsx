import { caseText } from "../base/richText.jsx";

export const TextBlock = ({ h, title, text, id, children }) => {
  const H = h || "h2";
  return (
    <div className="st-txt">
      {title && (
        <H id={id} tabIndex={id ? -1 : undefined}>
          {title}
        </H>
      )}
      {[].concat(text || []).map(x => (
        <p key={x}>{caseText(x)}</p>
      ))}
      {children}
    </div>
  );
};
