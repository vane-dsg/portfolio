import { BASE } from "../../imagens.js";

// **negrito** e [texto](endereço) dentro dos textos. Endereço que começa com / é uma página do próprio site
const richText = s => {
  if (typeof s !== "string" || !/\*\*|\]\(/.test(s)) return s;
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((x, i) => {
    if (i % 2 === 0) return x;
    if (x.startsWith("**")) return <strong key={i}>{x.slice(2, -2)}</strong>;
    const k = x.indexOf("](");
    const href = x.slice(k + 2, -1),
      inner = href.startsWith("/");
    return (
      <a key={i} className="cv-link" href={inner ? BASE + href.slice(1) : href} {...(inner ? {} : { target: "_blank", rel: "noopener" })}>
        {x.slice(1, k)}
      </a>
    );
  });
};

// o mesmo, sem deixar "e-mail" quebrar no hífen
export const caseText = s => richText(s.replace(/e-mail/g, "e-\u2060mail"));
