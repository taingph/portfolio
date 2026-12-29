"use client";

import { useState } from "react";

const RANGES = [1, 7, 14, 30];
const HISTORY = 14;
const DAYS = 30;
const WIDTH = 1200;
const HEIGHT = 300;

const x = (day: number) => ((day + HISTORY) / (HISTORY + DAYS)) * WIDTH;

/** Invented curves that show the mechanism. They are not data from the study. */
const actual = (day: number) =>
  165 - 42 * Math.sin(day / 4.1) - 20 * Math.sin(day / 1.9 + 1) + day * 0.6;
const forecast = (day: number) => actual(day) - 0.22 * day ** 1.75 - 5 * Math.sin(day / 2.3);

const days = (from: number, to: number) =>
  Array.from({ length: (to - from) * 4 + 1 }, (_, i) => from + i / 4);
const line = (range: number[], y: (day: number) => number) =>
  range.map((d, i) => `${i ? "L" : "M"}${x(d).toFixed(1)} ${y(d).toFixed(1)}`).join("");

export default function RolloutFigure() {
  const [range, setRange] = useState(14);
  const ahead = days(0, range);
  const gap =
    line(ahead, actual) + line([...ahead].reverse(), forecast).replace("M", "L") + "Z";

  return (
    <figure className="rollout">
      <div className="rollout-controls">
        <span id="rollout-label">Days ahead</span>
        <div role="group" aria-labelledby="rollout-label">
          {RANGES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === range}
              onClick={() => setRange(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="rollout-legend" aria-hidden="true">
          <span>
            <i /> Actual
          </span>
          <span>
            <i className="forecast" /> Forecast
          </span>
          <span>
            <i className="gap" /> Error
          </span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMaxYMid slice"
        role="img"
        aria-label={`Illustration of a recursive forecast drifting away from the actual values over ${range} days`}
      >
        <line x1={x(0)} x2={x(0)} y1="20" y2="290" stroke="#aeb9d0" strokeOpacity="0.5" strokeDasharray="4 6" />
        <path d={line(days(0, DAYS), actual)} fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
        <path d={gap} fill="#5db4ff" fillOpacity="0.25" />
        <path d={line(days(-HISTORY, range), actual)} fill="none" stroke="#fff" strokeWidth="3" />
        <path d={line(ahead, forecast)} fill="none" stroke="#5db4ff" strokeWidth="3" />
        {Array.from({ length: range }, (_, i) => i + 1).map((day) => (
          <circle key={day} cx={x(day)} cy={forecast(day)} r="5" fill="#5db4ff" stroke="#0f1830" strokeWidth="2" />
        ))}
      </svg>
      <figcaption>
        Each forecast becomes the input for the next day, so small errors can build up.
        Illustration only, not results from the study.
      </figcaption>
    </figure>
  );
}
