import { viewerCaption } from "../../components/case/AnnotatedImage.jsx";
import { Figure } from "../../components/case/Figure.jsx";
import { KeyNumbers } from "../../components/case/KeyNumbers.jsx";
import { PhoneRow } from "../../components/case/PhoneRow.jsx";
import { Quote } from "../../components/case/Quote.jsx";
import { Section } from "../../components/case/Section.jsx";
import { TextBlock } from "../../components/case/TextBlock.jsx";
import { TopicList } from "../../components/case/TopicList.jsx";
import { useSmall } from "../../components/case/useSmall.js";
import "./estilos.css";

export function Pagina({ t, img }) {
  const { why, study, draft, home, search, line, balance, topup, end } = t,
    { persona, map } = study,
    small = useSmall();
  const old = d => <PhoneRow img={img} tag={t.before} items={d.old} />,
    now = d => <PhoneRow img={img} now tag={t.after} items={d.now} />;
  // problema e telas de antes lado a lado; as novas embaixo, na largura toda
  const change = (d, H, id) => (
    <div className="sg-part">
      <div className="st-row ph-row">
        <TextBlock h={H} id={id} title={d.title} text={d.text} />
        {old(d)}
      </div>
      {now(d)}
    </div>
  );
  // com avaliação das lojas: texto e fala em cima, antes e depois na mesma linha
  const voiced = (d, id) => (
    <div className="sg-part">
      <div className="st-row sg-rev">
        <TextBlock id={id} title={d.title} text={d.text} />
        <Quote quote={d.quote} by={d.by} />
      </div>
      <div className="ph-set">
        {old(d)}
        {now(d)}
      </div>
    </div>
  );
  return (
    <>
      <Section id="st-why">
        <div className="st-row">
          <h2 id="st-why">{why.title}</h2>
          <TextBlock text={why.text} />
        </div>
      </Section>

      <Section id="st-study" aba="study">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-study" tabIndex={-1}>
              {study.title}
            </h2>
            <TextBlock text={study.text} />
          </div>
          <div className="st-fig" {...viewerCaption({ text: [study.board[0]] })}>
            <Figure img={img(small ? "pesquisa-quadro-celular" : "pesquisa-quadro", study.board[1])} eager />
            <p className="st-cap">{study.board[0]}</p>
          </div>
        </div>
        <div className="st-row">
          <div className="ph-persona">
            <h3>{persona.title}</h3>
            <div>
              <img src={img("persona")[0]} alt={persona.alt} width="321" height="321" />
              <p>
                <strong>{persona.name}</strong>
                {persona.sub}
              </p>
            </div>
          </div>
          <TextBlock text={persona.text}>
            <dl className="sg-open">
              {persona.items.map(([h, x]) => (
                <div key={h}>
                  <dt>{h}</dt>
                  <dd>{x}</dd>
                </div>
              ))}
            </dl>
          </TextBlock>
        </div>
        <div className="sg-part">
          <div className="st-row">
            <h3>{map.title}</h3>
            <TextBlock text={map.text} />
          </div>
          <div className="st-fig" {...viewerCaption({ text: [map.cap] })}>
            <Figure img={img(small ? "jornada-celular" : "jornada", map.alt)} eager />
            <p className="st-cap">{map.cap}</p>
          </div>
        </div>
        <TopicList data={study.issues} />
      </Section>

      <Section id="st-decisions" aba="decisions">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-decisions" tabIndex={-1}>
              {draft.title}
            </h2>
            <TextBlock text={draft.text} />
          </div>
          {small ? (
            <div className="sg-crops">
              {draft.caps.map((c, i) => (
                <div className="st-fig" key={c} {...viewerCaption({ text: [c] })}>
                  <Figure img={img(`rascunhos-celular-${i + 1}`, draft.alt)} eager />
                  <p className="st-cap">{c}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="st-fig" {...viewerCaption({ text: [draft.cap] })}>
              <Figure img={img("rascunhos", draft.alt)} eager />
              <p className="st-cap">{draft.cap}</p>
            </div>
          )}
        </div>
      </Section>

      <Section id="st-home">{voiced(home, "st-home")}</Section>
      <Section id="st-search">
        {change(search, "h2", "st-search")}
        {change(line, "h3")}
      </Section>
      <Section id="st-balance">
        {voiced(balance, "st-balance")}
        {change(topup, "h3")}
      </Section>

      <Section id="st-results" aba="results">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-results" tabIndex={-1}>
              {end.title}
            </h2>
            <TextBlock text={end.text} />
          </div>
          <KeyNumbers items={end.numbers} note={end.note} />
        </div>
        <div className="st-row">
          <h3>{end.auto.title}</h3>
          <TextBlock text={end.auto.text}>
            <div className="st-fig on-rule" {...viewerCaption({ text: [end.auto.rule[1]] })}>
              <Figure img={img("recarga-regra", end.auto.rule[0])} eager />
              <p className="st-cap">{end.auto.rule[1]}</p>
            </div>
          </TextBlock>
        </div>
      </Section>
    </>
  );
}
