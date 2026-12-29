const QUESTIONS: Record<string, { text: string; parts: string[] }> = {
  "agentic-rag": {
    text: "Where was the director of the film Stalker born?",
    parts: ["Who directed Stalker?", "Where was that person born?"],
  },
  geoestate: {
    text: "Two-bedroom apartment around 4 billion VND, near a school, not near a market",
    parts: ["2 bedrooms", "About 4 billion VND", "Near a school", "Not near a market"],
  },
};

/** Bar heights for the spoken question: quiet, speech, a short pause, speech, quiet. */
const WAVE = [
  6, 6, 8, 34, 62, 88, 54, 96, 72, 40, 66, 28, 8, 6, 8, 44, 78, 112, 84, 58, 98, 64, 36, 52, 70,
  30, 10, 6, 6, 6,
];

/** Small drawings of what goes into each hero walkthrough. */
export default function RunInput({ id }: { id: string }) {
  const question = QUESTIONS[id];
  if (question) {
    return (
      <div className="question">
        <p>{question.text}</p>
        <ul>
          {question.parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (id === "voice") {
    return (
      <svg viewBox="0 0 300 150" className="waveform" aria-hidden="true">
        {WAVE.map((height, i) => (
          <rect
            key={i}
            x={i * 10 + 2}
            y={75 - height / 2}
            width="5"
            height={height}
            rx="2.5"
            fill={height > 12 ? "#2f6bff" : "#b9c9e6"}
          />
        ))}
      </svg>
    );
  }

  if (id === "pdf") {
    return (
      <svg viewBox="0 0 190 250" className="drawing" aria-hidden="true">
        <rect x="1" y="1" width="188" height="248" rx="5" fill="#fff" stroke="#b7c7e6" />
        <rect x="18" y="18" width="112" height="9" rx="4.5" fill="#1a2540" />
        <rect x="18" y="34" width="70" height="5" rx="2.5" fill="#a9b6cd" />
        <g fill="#c5cede">
          {[54, 65, 76, 87, 98, 172, 183, 194, 205, 216].map((y, i) => (
            <rect key={y} x="18" y={y} width={i % 5 === 4 ? 44 : 70} height="5" rx="2.5" />
          ))}
          {[142, 153, 164, 175, 186, 197, 208, 219].map((y, i) => (
            <rect key={y} x="102" y={y} width={i === 7 ? 38 : 70} height="5" rx="2.5" />
          ))}
        </g>
        <rect x="18" y="114" width="70" height="44" rx="4" fill="#dce8ff" />
        <text x="53" y="142" textAnchor="middle" fontSize="17" fontStyle="italic" fill="#2457d6">
          Σ xᵢ²
        </text>
        <g fill="none" stroke="#2f6bff" strokeWidth="1.5">
          <rect x="102" y="54" width="70" height="74" rx="3" />
          <path d="M102 72H172M102 91H172M102 110H172M125 54V128M149 54V128" />
        </g>
      </svg>
    );
  }

  if (id === "manga") {
    return (
      <svg viewBox="0 0 220 250" className="drawing" aria-hidden="true">
        <rect x="1" y="1" width="218" height="248" rx="4" fill="#fff" stroke="#cfd8e8" />
        <g fill="#eef2f9" stroke="#1a2540" strokeWidth="2">
          <path d="M12 12H208V100L12 118Z" />
          <path d="M12 128L112 119V238H12Z" />
          <path d="M122 118L208 110V238H122Z" />
        </g>
        <path d="M12 118L84 12H130L52 114Z" fill="#dbe4f3" />
        <circle cx="66" cy="190" r="24" fill="#cdd9ee" />
        <path d="M24 238C28 212 104 212 108 238Z" fill="#b9c9e6" />
        <g fill="#fff" stroke="#1a2540" strokeWidth="1.6">
          <ellipse cx="164" cy="50" rx="30" ry="30" />
          <ellipse cx="164" cy="164" rx="30" ry="36" />
        </g>
        <g stroke="#1a2540" strokeWidth="3" strokeDasharray="6 3">
          <path d="M156 32V66M168 32V58M156 142V186M168 142V174" />
        </g>
        <g fill="none" stroke="#2f6bff" strokeWidth="2">
          <rect x="130" y="16" width="68" height="68" rx="3" />
          <rect x="130" y="124" width="68" height="80" rx="3" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 250" className="drawing" aria-hidden="true">
      <rect x="1" y="1" width="218" height="146" rx="6" fill="#0c1428" />
      <path d="M30 128A110 110 0 0 1 190 128L150 26H70Z" fill="#1a2747" />
      <path d="M44 88C80 70 140 72 178 88" stroke="#a9bfe9" strokeWidth="5" fill="none" />
      <path d="M40 112C82 104 142 104 182 112" stroke="#a9bfe9" strokeWidth="5" fill="none" />
      <path d="M92 107C102 88 124 88 134 107Z" fill="#5db4ff" />
      <rect x="82" y="80" width="62" height="36" rx="3" fill="none" stroke="#5db4ff" strokeWidth="2" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(0 ${162 + row * 23})`}>
          <rect x="1" width="218" height="17" rx="4" fill="#eef2f9" />
          <rect x="10" y="6" width={[70, 54, 82, 62][row]} height="5" rx="2.5" fill="#a9b6cd" />
          <rect x="176" y="6" width="32" height="5" rx="2.5" fill="#1a2540" />
        </g>
      ))}
    </svg>
  );
}
