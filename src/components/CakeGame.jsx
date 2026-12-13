import { useState, useEffect } from "react";
import Section from "./Section";
import { confetti } from "../utils/confetti";

function CakeGame() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(null); // null = not played yet
  const [pos, setPos] = useState([50, 50]);
  const playing = time > 0;
  const played = time === 0;
  const move = () => setPos([12 + Math.random()*76, 15 + Math.random()*70]);
  const start = () => { setScore(0); setPos([50, 50]); setTime(15); };
  const grab = () => { setScore(s => s + 1); move(); };
  useEffect(() => { // one countdown per round
    if (!playing) return;
    const i = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(i);
  }, [playing]);
  useEffect(() => { // cake hops away if not caught in time
    if (!playing) return;
    const t = setTimeout(move, 1000);
    return () => clearTimeout(t);
  }, [pos, playing]);
  useEffect(() => { if (played && score >= 8) confetti(); }, [played]);
  return (
    <Section title="Catch the cake" sub={playing ? `${time}s left, ${score} caught` : played ? `You caught ${score}. ${score >= 8 ? "Cake champion!" : "Makoo says try again."}` : "15 seconds. Catch 8 to win."}>
      <div className="relative h-72 rounded-3xl overflow-hidden" style={{background:"var(--card)"}}>
        {playing ? (
          <button onPointerDown={grab} onKeyDown={e => { if (e.key === "Enter" && !e.repeat) grab(); }} aria-label="Catch the cake" className="absolute -translate-x-1/2 -translate-y-1/2 text-5xl w-20 h-20 select-none" style={{left:`${pos[0]}%`, top:`${pos[1]}%`, touchAction:"manipulation"}}>🧁</button>
        ) : <div className="absolute inset-0 flex items-center justify-center"><button className="btn" onClick={start}>{played ? "Play again" : "Start"}</button></div>}
      </div>
    </Section>
  );
}

export default CakeGame;
