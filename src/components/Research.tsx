import { ArrowUpRight } from "lucide-react";
import { research } from "@/data/research";
import RolloutFigure from "./RolloutFigure";
import Reveal from "./Reveal";

export default function Research() {
  return (
    <section className="research" id="research">
      <div className="wrap">
        <Reveal as="h2" className="heading">
          Research, <em>now in progress</em>
        </Reveal>
        <div className="study">
          <Reveal>
            <h3>{research.title}</h3>
            <p className="study-subtitle">{research.subtitle}</p>
            <a
              className="button ghost"
              href={research.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View repository <ArrowUpRight size={17} aria-hidden />
            </a>
          </Reveal>
          <Reveal index={1}>
            <dl className="study-facts">
            {research.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            </dl>
          </Reveal>
        </div>
        <Reveal>
          <RolloutFigure />
        </Reveal>
        <ul className="questions">
          {research.questions.map((question, i) => (
            <Reveal as="li" key={question.title} index={i}>
              <h4>{question.title}</h4>
              <p>{question.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
