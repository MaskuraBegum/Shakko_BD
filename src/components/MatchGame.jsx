import { useState, useEffect } from "react";
import Section from "./Section";
import { confetti } from "../utils/confetti";

function MatchGame() {
  const deal = () => ["🎂","🎁","🎈","🍕","🍦","👑"].flatMap(e => [e, e]).sort(() => Math.random() - .5);
  const [cards, setCards] = useState(deal);
  const [picked, setPicked] = useState([]);
  const [found, setFound] = useState([]);
  const [moves, setMoves] = useState(0);
  const won = found.length === 12;
  useEffect(() => {
    if (picked.length < 2) return;
    const [a, b] = picked;
    const t = setTimeout(() => {
      if (cards[a] === cards[b]) {
        setFound(f => [...f, a, b]);
        if (found.length === 10) confetti();
      }
      setPicked([]);
    }, 700);
    return () => clearTimeout(t);
  }, [picked]);
  const pick = i => {
    if (picked.length === 2 || picked.includes(i) || found.includes(i)) return;
    if (picked.length === 1) setMoves(moves + 1);
    setPicked([...picked, i]);
  };
  return (
    <Section title="Find the party pairs" sub={won ? `All found in ${moves} moves. Smart Shakko!` : `Match all six pairs. Moves: ${moves}`}>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map((c, i) => {
          const up = picked.includes(i) || found.includes(i);
          return (
            <button key={i} onClick={() => pick(i)} aria-label={up ? c : `Hidden card ${i+1}`} className={`flip w-full ${up ? "on" : ""}`}>
              <div className="inner relative aspect-square">
                <div className="face absolute inset-0 rounded-2xl flex items-center justify-center text-3xl font-bold text-white" style={{background:"linear-gradient(135deg,#ff6b4a,#8b4fd6)"}}>?</div>
                <div className="face back absolute inset-0 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl border-4" style={{background:"#fffaf0", borderColor: found.includes(i) ? "#17a589" : "#ffc13d"}}>{c}</div>
              </div>
            </button>
          );
        })}
      </div>
      {won && <button className="btn mt-8" onClick={() => { setCards(deal()); setFound([]); setMoves(0); }}>Play again</button>}
    </Section>
  );
}

export default MatchGame;
