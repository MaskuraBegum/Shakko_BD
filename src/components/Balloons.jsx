import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Section from "./Section";
import { CONFIG } from "../config";
import { confetti } from "../utils/confetti";

function Balloons() {
  const [popped, setPopped] = useState([]);
  const [last, setLast] = useState(null);
  useEffect(() => {
    if (last === null) return;
    const t = setTimeout(() => setLast(null), 5500);
    return () => clearTimeout(t);
  }, [last]);
  const colors = ["#5fb3c4", "#ffd27a", "#8fe3cf", "#ee86ab", "#9db4f0", "#ffab8a"];
  const pop = i => {
    if (popped.includes(i)) return;
    setPopped([...popped, i]); setLast(i);
    if (popped.length === CONFIG.reasons.length - 1) confetti();
  };
  return (
    <Section title="Pop the balloons" sub={`${popped.length} of ${CONFIG.reasons.length} popped`}>
      <div className="grid grid-cols-3 gap-y-8 justify-items-center">
        {CONFIG.reasons.map((r, i) => (
          <button key={i} onClick={() => pop(i)} aria-label={`Pop balloon ${i+1}`} className="h-32 w-24 flex flex-col items-center justify-center">
            {popped.includes(i) ? <span className="text-5xl">💥</span> : (
              <span className="bob flex flex-col items-center" style={{animationDelay:`${i*.3}s`}}>
                <span className="block w-20 h-24" style={{background:colors[i%6], borderRadius:"50% 50% 50% 50% / 45% 45% 55% 55%"}} />
                <span className="block w-px h-8 bg-current" />
              </span>
            )}
          </button>
        ))}
      </div>
      {createPortal(<div aria-live="polite" className="fixed inset-0 z-40 flex items-center justify-center p-8 pointer-events-none">
        {last !== null && <p key={last} className="hand text-3xl sm:text-4xl rounded-3xl px-8 py-8 max-w-sm shadow-2xl border-4" style={{background:"var(--card)", borderColor:"var(--pink)", animation:"pop 5.5s both"}}>{CONFIG.reasons[last]}</p>}
      </div>, document.body)}
    </Section>
  );
}

export default Balloons;