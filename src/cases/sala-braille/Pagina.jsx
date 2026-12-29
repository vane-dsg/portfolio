import { ClassModes } from "./Diagrama.jsx";
import { caseText } from "../../components/base/richText.jsx";
import { AnnotatedFigure } from "../../components/case/AnnotatedFigure.jsx";
import { viewerCaption } from "../../components/case/AnnotatedImage.jsx";
import { Figure } from "../../components/case/Figure.jsx";
import { Section } from "../../components/case/Section.jsx";
import { TaggedFigure } from "../../components/case/TaggedFigure.jsx";
import { TextBlock } from "../../components/case/TextBlock.jsx";
import { VideoClip } from "../../components/case/VideoClip.jsx";
import { arquivo } from "../../imagens.js";
import { useSmall } from "../../components/case/useSmall.js";
import "./estilos.css";

export function Pagina({ t, img }) {
  const { why, remote, track, pair, access, end } = t,
    { roll, talk } = access,
    small = useSmall();
  return (
    <>
      <Section id="st-why">
        <div className="st-row sg-nb st-study">
          <Figure img={img("reglete", why.alt)} cap={why.cap} eager />
          <TextBlock id="st-why" title={why.title} text={why.text} />
        </div>
      </Section>

      <Section id="st-decisions" aba="decisions">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-decisions" tabIndex={-1}>
              {remote.title}
            </h2>
            <TextBlock text={remote.text} />
          </div>
          <div className="st-fig">
            <ClassModes tags={remote.tags} modes={remote.modes} />
            <p className="st-cap">{remote.both}</p>
          </div>
        </div>
      </Section>

      <Section id="st-track">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-track">{track.title}</h2>
            <TextBlock text={track.text} />
          </div>
          <AnnotatedFigure
            tag={track.tag}
            notes={track.notes}
            img={img("turma", track.alt)}
            pins={[
              [7.9, 12.4, 16.2, 69],
              [24.8, 12.4, 61.6, 34],
              [87.2, 12.4, 10.2, 34],
            ]}
            crops={small && [1, 2, 3].map(i => img(`turma-celular-${i}`))}
          />
        </div>
      </Section>

      <Section id="st-pair">
        <div className="sg-part">
          <div className="st-row">
            <h2 id="st-pair">{pair.title}</h2>
            <TextBlock text={pair.text} />
          </div>
          <div className="sg-pair sg-pair--even">
            <TaggedFigure tag={pair.app[0]} cap={pair.app[1]}>
              <div {...viewerCaption({ title: pair.app[0], text: [pair.app[1]] })}>
                <Figure img={img("associar", pair.app[2])} eager />
              </div>
            </TaggedFigure>
            <TaggedFigure tag={pair.device[0]} cap={pair.device[1]}>
              <VideoClip
                video={arquivo("cases/sala-braille/video-celulas.mp4")}
                poster={img("video-celulas-capa")}
                label={pair.device[2]}
                play={pair.device[3]}
              />
            </TaggedFigure>
          </div>
        </div>
      </Section>

      <Section id="st-access" aba="access">
        <div className="st-row">
          <h2 id="st-access" tabIndex={-1}>
            {access.title}
          </h2>
          <TextBlock text={access.text} />
        </div>
        <div className="sg-part">
          <div className="st-row">
            <h3>{roll.title}</h3>
            <TextBlock text={roll.text} />
          </div>
          <AnnotatedFigure
            notes={roll.notes}
            img={img(small ? "linha-celular" : "linha", roll.alt)}
            pins={
              small
                ? [
                    [7.1, 27, 7, 46],
                    [15.4, 12.5, 83.8, 75],
                  ]
                : [
                    [2.9, 27, 3.1, 46],
                    [6.6, 12.5, 92, 75],
                  ]
            }
          />
        </div>
        <div className="sg-part">
          <div className="st-row">
            <h3>{talk.title}</h3>
            <TextBlock text={talk.text} />
          </div>
          <TaggedFigure tag={talk.tag} cap={talk.cap}>
            <ol className="eb-steps">
              {["1-perfil", "2-codigo", "3-online"].map((f, i) => (
                <li key={f} {...viewerCaption({ title: talk.steps[i][0], text: [talk.cap] })}>
                  <Figure img={img(`acesso-${f}`, talk.steps[i][1])} eager />
                </li>
              ))}
            </ol>
          </TaggedFigure>
        </div>
      </Section>

      <Section id="st-results" aba="results">
        <div className="st-row sg-rev">
          <TextBlock id="st-results" title={end.title} text={end.text}>
            <p>{caseText(end.link)}</p>
          </TextBlock>
          <div className="st-fig clip-tall">
            <VideoClip youtube="zjfVbb5PSzE" poster={img("video-sala-capa")} label={end.film[1]} play={pair.device[3]} />
            <p className="st-cap">{caseText(end.film[0])}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
