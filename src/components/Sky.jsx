import { useState, useEffect } from "react";
import Section from "./Section";
import { CONFIG } from "../config";
import { confetti } from "../utils/confetti";

const FIELD = Array.from({length:220}, (_, i) => ({
  x: Math.random()*100, y: Math.random()*100,
  s: i < 12 ? 3 + Math.random() : .6 + Math.random()*1.4,
  c: ["#ffffff","#ffffff","#cfe0ff","#ffe9c4"][i%4],
  d: 2 + Math.random()*4
}));

function Sky() {
  const spots = [[12,62],[30,22],[50,55],[70,18],[87,48]];
  const [seen, setSeen] = useState([]);
  const [last, setLast] = useState(null);
  const tap = i => {
    setLast(i);
    if (!seen.includes(i)) { setSeen([...seen, i]); if (seen.length === 4) confetti(); }
  };
  return (
    <Section title="Same sky, different cities" sub="Tap every star. Each one holds a wish.">
      <div className="relative h-[min(24rem,44dvh)] rounded-3xl overflow-hidden" style={{background:"radial-gradient(ellipse at 50% 120%,#1c3563,transparent 60%),linear-gradient(#01030c,#0a1330)"}}>
        <div className="milky" />
        {FIELD.map((f, i) => <i key={i} className="star" style={{left:`${f.x}%`, top:`${f.y}%`, width:f.s, height:f.s, background:f.c, boxShadow:`0 0 ${f.s*3}px ${f.c}`, animationDuration:`${f.d}s`, animationDelay:`-${f.d*f.x/100}s`}} />)}
        <i className="shoot" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {seen.length === 5 && <polyline points={spots.map(p => p.join(",")).join(" ")} fill="none" stroke="#ffc45c" strokeWidth=".5" />}
        </svg>
        {spots.map(([x, y], i) => (
          <button key={i} onClick={() => tap(i)} aria-label={`Wish star ${i+1}`} className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-3xl"
            style={{left:`${x}%`, top:`${y}%`}}><i className={`wish ${seen.includes(i) ? "lit" : ""}`} /></button>
        ))}
      </div>
      <p aria-live="polite" className="hand text-3xl mt-6 min-h-[5rem]">
        {last !== null && CONFIG.wishes[last]}
      </p>
      {seen.length === 5 && <p className="text-xl sm:text-2xl font-bold">Happy birthday, {CONFIG.name}. I'm only a phone call away.</p>}
    </Section>
  );
}

export default Sky;