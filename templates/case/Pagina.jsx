import { AnnotatedFigure } from "../../components/case/AnnotatedFigure.jsx";
import { ComparisonTable } from "../../components/case/ComparisonTable.jsx";
import { Figure } from "../../components/case/Figure.jsx";
import { Quote } from "../../components/case/Quote.jsx";
import { Section } from "../../components/case/Section.jsx";
import { TextBlock } from "../../components/case/TextBlock.jsx";
import { TopicList } from "../../components/case/TopicList.jsx";

// Sequência das seções. A abertura e o próximo projeto já vêm prontos (src/pages/case.jsx).
// t: os textos do idioma atual; img: as imagens de assets/cases/<case>/
// aba: coloca a seção no índice da barra. Pode ser uma chave de "tabs" (src/conteudo/pt.js), que já tem tradução, ou o nome escrito
export function Pagina({ t, img }) {
  const { contexto, investigacao, decisoes, resultados } = t;
  return (
    <>
      {contexto && (
        <Section id="st-why">
          <div className="st-row">
            <h2 id="st-why">{contexto.title}</h2>
            <TextBlock text={contexto.text} />
          </div>
        </Section>
      )}

      {investigacao && (
        <Section id="st-study" aba="study">
          <div className="sg-part">
            <div className="st-row sg-rev">
              <TextBlock id="st-study" title={investigacao.title} text={investigacao.text} />
              {investigacao.quote && <Quote quote={investigacao.quote} by={investigacao.by} />}
            </div>
            {investigacao.imagem && <Figure img={img(...investigacao.imagem)} cap={investigacao.legenda} />}
          </div>
        </Section>
      )}

      {decisoes?.length > 0 && (
        <Section id="st-decisions" aba="decisions">
          {decisoes.map((d, i) => {
            const Titulo = i ? "h3" : "h2";
            return (
              <div className="sg-part" key={d.title}>
                <div className="st-row">
                  <Titulo id={i ? undefined : "st-decisions"} tabIndex={i ? undefined : -1}>
                    {d.title}
                  </Titulo>
                  <TextBlock text={d.text} />
                </div>
                {d.imagem && <AnnotatedFigure tag={d.tag} img={img(...d.imagem)} pins={d.pins || []} notes={d.notes || []} />}
              </div>
            );
          })}
        </Section>
      )}

      {resultados && (
        <Section id="st-results" aba="results">
          <div className="sg-part">
            <div className="st-row">
              <h2 id="st-results" tabIndex={-1}>
                {resultados.title}
              </h2>
              <TextBlock text={resultados.text} />
            </div>
            {resultados.rows && <ComparisonTable heads={resultados.heads} rows={resultados.rows} />}
          </div>
          {resultados.ask && <TopicList data={resultados.ask} />}
        </Section>
      )}
    </>
  );
}
