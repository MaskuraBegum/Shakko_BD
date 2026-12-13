import { useState, useEffect } from "react";

function Photo({ p, tilt }) {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)} aria-pressed={on} className={`flip w-full ${on ? "on" : ""}`} style={{transform:`rotate(${tilt}deg)`}}>
      <div className="inner relative aspect-[4/5]">
        <div className="face absolute inset-0 bg-white p-2 sm:p-3 shadow-xl">
          <div className="w-full h-full flex items-center justify-center text-6xl" style={{background:"linear-gradient(135deg,#cdeef0,#ffeac2)"}}>
            {p.src ? <img src={p.src} alt="Shakko and Makoo" className="w-full h-full object-cover" /> : "👭"}
          </div>
        </div>
        <div className="face back absolute inset-0 flex items-center justify-center p-3 shadow-xl border-4 overflow-hidden" style={{background:"var(--card)", borderColor:"var(--pink)"}}>
          <span className="hand text-xl sm:text-3xl break-words">{p.note}</span>
        </div>
      </div>
    </button>
  );
}

export default Photo;
