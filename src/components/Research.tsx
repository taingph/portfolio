import { ArrowUpRight } from "lucide-react";
import { research } from "@/data/research";
import RolloutFigure from "./RolloutFigure";

export default function Research() {
  return (
    <section className="research" id="research">
      <div className="wrap">
        <h2 className="heading">
          Research, <em>now in progress</em>
        </h2>
        <div className="study">
          <div>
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
          </div>
          <dl className="study-facts">
            {research.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <RolloutFigure />
        <ul className="questions">
          {research.questions.map((question) => (
            <li key={question.title}>
              <h4>{question.title}</h4>
              <p>{question.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
