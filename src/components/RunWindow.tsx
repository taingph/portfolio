"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { runs } from "@/data/runs";
import { PROJECT_DEFINITIONS } from "@/data/projects";
import RunInput from "./RunInput";

const STEP_MS = 320;

export default function RunWindow() {
  const [index, setIndex] = useState(0);
  const run = runs[index];
  const [done, setDone] = useState(run.steps.length);
  const finished = done >= run.steps.length;
  const url = PROJECT_DEFINITIONS.find((p) => p.repoName === run.repoName)?.htmlUrl;

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => setDone(done + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [done, finished]);

  const select = (next: number) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIndex(next);
    setDone(still ? runs[next].steps.length : 0);
  };

  return (
    <div className="run">
      <section className="window" aria-label="How my projects work">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{run.repoName}</span>
        </div>
        <header className="run-head">
          <div>
            <h2>{run.title}</h2>
            <p>{run.summary}</p>
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer">
            View code <ArrowUpRight size={15} aria-hidden />
          </a>
        </header>
        <div className="run-body">
          <div className="run-input">
            <h3>Input</h3>
            <div className="run-stage">
              <RunInput id={run.id} />
            </div>
            <p className="caption">{run.inputCaption}</p>
          </div>
          <ol className="run-steps">
            {run.steps.map((step, i) => (
              <li
                key={step.name}
                data-state={i < done ? "done" : i === done ? "active" : "waiting"}
              >
                <span className="step-mark">{i < done && <Check size={12} strokeWidth={3} />}</span>
                <span>
                  <b>{step.name}</b>
                  <small>{step.tool}</small>
                </span>
              </li>
            ))}
          </ol>
          <div className="run-output" data-ready={finished}>
            <h3>Reported result</h3>
            <dl>
              {run.outputs.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    {row.before && (
                      <span className="before">
                        <span className="sr-only">from </span>
                        {row.before}
                        <span aria-hidden> → </span>
                        <span className="sr-only"> to </span>
                      </span>
                    )}
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <div className="run-tabs" role="group" aria-label="Choose a project">
        {runs.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {item.tab}
          </button>
        ))}
      </div>
    </div>
  );
}
