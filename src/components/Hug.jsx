import { useState, useEffect } from "react";
import Section from "./Section";
import { confetti } from "../utils/confetti";
import HugArt from "./HugArt";

function Hug() {
  const [fill, setFill] = useState(0);
  const [holding, setHolding] = useState(false);
  const full = fill >= 100;
  useEffect(() => {
    if (full) return;
    const i = setInterval(() => setFill(f => Math.max(0, Math.min(100, f + (holding ? 2 : -3)))), 50);
    return () => clearInterval(i);
  }, [holding, full]);
  useEffect(() => { if (full) { confetti(); navigator.vibrate?.(200); } }, [full]);
  const stop = () => setHolding(false);
  return (
    <Section title="Long distance hug" sub={full ? "Hug delivered. Makoo felt that one." : "Press and hold the heart until it's full"}>
      <button onPointerDown={() => setHolding(true)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onKeyDown={e => e.key === "Enter" && setHolding(true)} onKeyUp={stop} onContextMenu={e => e.preventDefault()} aria-label="Hold to hug" className="relative text-9xl select-none leading-none" style={{touchAction:"none", WebkitTouchCallout:"none", transform:`scale(${1 + fill/1000})`}}><HugArt /></button>
      <div className="mt-16 h-5 rounded-full overflow-hidden" style={{background:"var(--bg)"}}>
        <div className="h-full rounded-full" style={{width:`${fill}%`, background:"linear-gradient(90deg,#5fb3c4,#ffd27a,#ee86ab)"}} />
      </div>
      {full && <button className="btn mt-6" onClick={() => { setHolding(false); setFill(0); }}>Hug again</button>}
    </Section>
  );
}

export default Hug;
