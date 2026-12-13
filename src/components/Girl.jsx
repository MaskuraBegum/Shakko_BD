import { CurlyBack, CurlyFront } from "./Curly";

function Girl({ at, hair, long, curly, dress }) {
  const [x, y, mood, look] = at || [380, 120, "smile", 0];
  const mouth = { smile:"M-7 11q7 6 14 0", laugh:"M-9 9q9 16 18 0Z", sad:"M-7 16q7 -7 14 0", wow:"M-4 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }[mood];
  return (
    <g style={{transform:`translate(${x}px,${y}px)`, transition:"transform 1.4s cubic-bezier(.34,1.4,.64,1)", opacity: at ? 1 : 0}}>
      <g className={mood === "laugh" ? "giggle" : "breathe"}>
        {curly ? <CurlyBack fill={hair} /> : <path d={long ? "M-30 0C-32 -44 32 -44 30 0L38 68Q0 82 -38 68Z" : "M-29 0C-30 -42 30 -42 29 0L30 30H-30Z"} fill={hair} />}
        <path d="M-34 110Q-32 28 0 28Q32 28 34 110Z" fill={dress} />
        <circle r="24" fill="#e8b48f" />
        {curly ? <CurlyFront fill={hair} /> : <path d="M-25 2C-30 -36 30 -36 25 2Q12 -6 6 -17Q-6 -3 -25 2Z" fill={hair} />}
        {(mood === "laugh" || mood === "wow") && <g className="wave"><path d="M24 60Q44 56 44 34" fill="none" stroke={dress} strokeWidth="11" strokeLinecap="round" /><circle cx="44" cy="31" r="7" fill="#e8b48f" /></g>}
        <g transform={`translate(${look} 0)`} stroke="#3a211b" strokeWidth="2.5" strokeLinecap="round" fill="none">
          {mood === "laugh" ? <path d="M-13 2q4 -6 8 0M5 2q4 -6 8 0" /> : <path className="blink" d="M-9 0v3M9 0v3" strokeWidth="4" />}
          <path d={mouth} fill={mood === "laugh" ? "#8a2f3a" : "none"} />
        </g>
      </g>
    </g>
  );
}

export default Girl;
