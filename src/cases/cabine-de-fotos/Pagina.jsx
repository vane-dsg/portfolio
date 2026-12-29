import { AnnotatedFigure } from "../../components/case/AnnotatedFigure.jsx";
import { viewerCaption } from "../../components/case/AnnotatedImage.jsx";
import { ComparisonTable } from "../../components/case/ComparisonTable.jsx";
import { Figure } from "../../components/case/Figure.jsx";
import { Section } from "../../components/case/Section.jsx";
import { TextBlock } from "../../components/case/TextBlock.jsx";
import { TopicList } from "../../components/case/TopicList.jsx";
import { useSmall } from "../../components/case/useSmall.js";

export function Pagina({ t, img }) {
  const { why, brief, flow, tools, tests, event, end } = t,
    small = useSmall();
  return (
    <>
      <Section id="st-why">
        <div className="st-row">
          <h2 id="st-why">{why.title}</h2>
          <TextBlock text={why.text} />
        </div>
        <TopicList data={why.issues} />
      </Section>

      <Section id="st-decisions" aba="decisions">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-decisions" tabIndex={-1}>
              {brief.title}
            </h2>
            <TextBlock text={brief.text} />
          </div>
          <div className="sg-duo sg-duo--even ph-chat">
            <div>
              <h3>{brief.me}</h3>
              {brief.prompt.map(([T, x], i) =>
                T === "p" ? (
                  <p key={i}>{x}</p>
                ) : (
                  <T key={i}>
                    {x.map(y => (
                      <li key={y}>{y}</li>
                    ))}
                  </T>
                ),
              )}
            </div>
            <div>
              <h3>{brief.ai}</h3>
              {brief.reply.map(x => (
                <p key={x}>{x}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="st-flow">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-flow">{flow.title}</h2>
            <TextBlock text={flow.text} />
          </div>
          <AnnotatedFigure
            tag={flow.tag}
            notes={flow.notes}
            img={img("fluxo", flow.alt)}
            pins={[
              [3.4, 8.6, 22.9, 37],
              [25.8, 8.6, 45.4, 37],
              [70.9, 8.6, 22.9, 37],
              [70.9, 47.8, 25.4, 42.6],
            ]}
            crops={small && [1, 2, 3, 4].map(i => img(`fluxo-celular-${i}`))}
          />
        </div>
      </Section>

      <Section id="st-tools">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-tools">{tools.title}</h2>
            <TextBlock text={tools.text} />
          </div>
          <ComparisonTable heads={tools.heads} rows={tools.rows} />
        </div>
      </Section>

      <Section id="st-tests" aba="tests">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-tests" tabIndex={-1}>
              {tests.title}
            </h2>
            <TextBlock text={tests.text} />
          </div>
          <ComparisonTable heads={tests.heads} rows={tests.rows} />
        </div>
      </Section>

      <Section id="st-event">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-event">{event.title}</h2>
            <TextBlock text={event.text} />
          </div>
          <div className="sg-duo sg-duo--even ph-event">
            {event.sides.map(([h, x, [f, alt]]) => (
              <div key={f} {...viewerCaption({ title: h, text: [x] })}>
                <h3>{h}</h3>
                <p>{x}</p>
                <Figure img={img(f, alt)} eager />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="st-results" aba="results">
        <div className="st-row st-row--mid sg-nb">
          <div className="st-fig" {...viewerCaption({ text: [end.cap] })}>
            <Figure className="ph-bare" img={img("resultado-stories", end.alt)} eager />
            <p className="st-cap">{end.cap}</p>
          </div>
          <TextBlock id="st-results" title={end.title} text={end.text} />
        </div>
        <TopicList data={end.ask} />
      </Section>
    </>
  );
}
