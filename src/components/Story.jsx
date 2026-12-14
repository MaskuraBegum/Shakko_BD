import { useState, useEffect } from "react";
import Section from "./Section";
import Girl from "./Girl";
import Typed from "./Typed";
import { STORY, SKY } from "../story";
import { startMusic, stopMusic } from "../utils/audio";

function Story() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const s = STORY[i];
  const end = i === STORY.length - 1;
  useEffect(() => { // read the scene aloud, then move on
    if (!play) return;
    let alive = true, timer;
    const voice = window.speechSynthesis;
    const next = ms => { clearTimeout(timer); timer = setTimeout(() => end ? setPlay(false) : setI(i + 1), ms); };
    if (voice) {
      const words = [...(s.say || []), s.text].join(". ").replace(/\p{Extended_Pictographic}/gu, "");
      const u = new SpeechSynthesisUtterance(words);
      u.lang = "en-US"; u.rate = .92; u.pitch = 1.1;
      u.onend = () => alive && next(1200);
      voice.cancel(); voice.speak(u);
      next(6000 + words.length * 110); // backup if the voice never finishes
    } else next(3000 + s.text.length * 45);
    return () => { alive = false; clearTimeout(timer); voice?.cancel(); };
  }, [play, i]);
  useEffect(() => { if (play) return stopMusic; }, [play]);
  const toggle = () => {
    if (play) return setPlay(false);
    if (end) setI(0);
    startMusic(); // started on the tap so phones allow sound
    window.speechSynthesis?.speak(new SpeechSynthesisUtterance(" "));
    setPlay(true);
  };
  const dress = s.pink ? "#ee86ab" : null;
  return (
    <Section big title="How we met" sub="Our little movie. Turn your sound on.">
      <div className="rounded-3xl overflow-hidden shadow-xl sm:grid sm:grid-cols-[1.4fr_1fr] sm:items-center" style={{background:"#fffaf0", color:"#4b1d5c"}}>
        <svg viewBox="0 0 320 220" className="w-full block" style={{background:SKY[s.bg], transition:"background 1s"}} role="img" aria-label={s.text}>
          <g style={{transform:`scale(${[1, 1.05, 1.02][i % 3]})`, transformOrigin:"160px 140px", transition:"transform 3s ease-out"}}>
          {s.bg === "class" && <g><rect x="40" y="14" width="240" height="62" rx="6" fill="#2f6b55" /><text x="160" y="52" textAnchor="middle" fill="#fff" fontSize="18" className="hand">Our classroom</text></g>}
          {s.bg === "window" && <g><rect x="165" y="15" width="130" height="140" fill="#9bd3f5" stroke="#7a4a35" strokeWidth="7" /><path d="M230 15v140M165 85h130" stroke="#7a4a35" strokeWidth="4" /><circle cx="262" cy="45" r="13" fill="#fff3a6" /></g>}
          {s.bg === "rain" && Array.from({length:30}, (_, k) => <path key={k} className="drop" style={{animationDelay:`-${k*.13}s`}} d={`M${(k*53)%320} 0l-3 12`} stroke="#e4ecff" strokeWidth="2" />)}
          {(s.bg === "dream" || s.bg === "party") && Array.from({length:14}, (_, k) => <text key={k} className="breathe" x={(k*67)%300+8} y={(k*41)%90+20} fontSize="15" style={{animationDelay:`-${k*.4}s`}}>{s.bg === "party" ? ["🎈","🎉","🎂"][k%3] : ["✨","🤍","🌸"][k%3]}</text>)}
          {s.bg === "morning" && <g><circle cx="160" cy="150" r="65" fill="#fff3a6" /><text x="160" y="30" textAnchor="middle" fontSize="20" fill="#4b1d5c" className="hand">Early morning English class</text></g>}
          {s.bg === "cities" && <g>{[0,28,56,84,206,234,262,290].map((x, k) => <rect key={x} x={x} y={120 - (k%3)*25} width="26" height="120" fill="#1f1545" />)}<path d="M55 92Q160 -10 265 92" fill="none" stroke="#ffd873" strokeWidth="3" strokeDasharray="3 9" /><text className="breathe" x="160" y="50" textAnchor="middle" fontSize="24">🤍</text></g>}
          {s.bg === "call" && [22,174].map(x => <rect key={x} x={x} y="70" width="124" height="160" rx="18" fill="#fffaf0" stroke="#4b1d5c" strokeWidth="6" />)}
          {s.bg === "forever" && <g><circle cx="160" cy="110" r="85" fill="#ffb27a" opacity=".55" className="breathe" />{Array.from({length:28}, (_, k) => <circle key={k} className="star-svg" cx={(k*83)%320} cy={(k*37)%100+6} r={1 + k%3*.5} fill="#fff" style={{animationDelay:`-${k*.3}s`}} />)}<path className="draw" pathLength="1" d="M160 72C120 50 105 8 137 10Q154 11 160 29Q166 11 183 10C215 8 200 50 160 72Z" fill="none" stroke="#ffd873" strokeWidth="4" /></g>}
          {s.bg === "journey" && <g>
            {[[6,"#8a5a44"],[34,"#8a5a44"],[62,"#8a5a44"],[234,"#7a6aa8"],[262,"#7a6aa8"],[290,"#7a6aa8"]].map(([x, fill], k) => <rect key={x} x={x} y={62 - (k%3 === 1 ? 14 : 0)} width="24" height="160" rx="3" fill={fill} opacity=".35" />)}
            <text x="70" y="24" textAnchor="middle" fontSize="15" fill="#4b1d5c" className="hand">My university</text>
            <text x="250" y="24" textAnchor="middle" fontSize="15" fill="#4b1d5c" className="hand">Your university</text>
            <path d="M160 8V212" stroke="#c73a6d" strokeWidth="2" strokeDasharray="4 7" opacity=".5" />
            <Girl at={[34,105,"smile",4]} hair="#3a2418" long dress="#5fb3c4" />
            <Girl at={[286,105,"smile",-4]} hair="#241a3a" dress="#e8b85c" />
          </g>}
          <Girl at={s.c} hair="#6b3f2a" dress={dress || "#17a589"} />
          <Girl at={s.s} hair="#1f1216" long dress={dress || "#8b4fd6"} />
          <Girl at={s.m} hair="#4a2a20" curly dress={dress || "#ff8a4a"} />
          {s.bg === "snap" && <g>
            {[["🤪",0,1],["🥰",1,-1],["😂",2,1],["🍕",3,-1]].map(([face, k, way]) => (
              <g key={k} className={way > 0 ? "snap-right" : "snap-left"} style={{animationDelay:`${k*.75}s`}}>
                <rect x={way > 0 ? 88 : 200} y={70 + k*32} width="32" height="38" rx="4" fill="#fff" stroke="#4b1d5c" strokeWidth="2" />
                <text x={way > 0 ? 104 : 216} y={94 + k*32} textAnchor="middle" fontSize="18">{face}</text>
              </g>
            ))}
            {[55, 265].map(x => <g key={x}><rect x={x - 16} y="168" width="32" height="52" rx="7" fill="#4b1d5c" /><text x={x} y="200" textAnchor="middle" fontSize="17">📸</text></g>)}
          </g>}
          {s.bg === "journey" && <g>
            <path d="M95 172Q160 214 225 172" fill="none" stroke="#c73a6d" strokeWidth="7" strokeLinecap="round" />
            <path d="M95 172Q160 214 225 172" fill="none" stroke="#f9b8cf" strokeWidth="3" strokeDasharray="4 6" />
            {[95, 225].map(x => <text key={x} className="breathe" x={x} y="178" textAnchor="middle" fontSize="20">💗</text>)}
            <text className="breathe" x="160" y="200" textAnchor="middle" fontSize="18">🤍</text>
            {["🍜","🍔","🧋","🍕","🍩","🍛"].map((food, k) => <text key={food} className="breathe" x={[18,48,78,242,272,302][k]} y="212" textAnchor="middle" fontSize="20" style={{animationDelay:`-${k*.5}s`}}>{food}</text>)}
          </g>}
          {s.bg === "class" && <path d="M0 188h320v32H0Z" fill="#a8703f" />}
          {s.bg === "grad" && [112,208].map(x => <g key={x} className="breathe" fill="#2b1b45"><path d={`M${x-32} 90L${x} 78L${x+32} 90L${x} 102Z`} /><path d={`M${x+22} 92v24`} stroke="#ffc13d" strokeWidth="4" /></g>)}
          {["dream","party","call","forever","grad"].includes(s.bg) && Array.from({length:8}, (_, k) => <text key={i + "h" + k} className="lift" x={(k*43)%300+10} y="235" fontSize={12 + k%3*5} style={{animationDelay:`${k*.55}s`}}>{k%2 ? "🤍" : "💛"}</text>)}
          </g>
          <rect key={"f" + i} width="320" height="220" fill="#fffaf0" className="flash" />
          {s.say?.map((t, k) => t && <g key={i + "-" + k} className="bubble" style={{animationDelay:`${k*1.4}s`}}><rect x={k ? 170 : 6} y="34" width="144" height="28" rx="14" fill="#fff" /><text x={k ? 242 : 78} y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4b1d5c">{t}</text></g>)}
        </svg>
        <Typed key={i} text={s.text} />
        <div className="h-2 sm:col-span-2" style={{background:"#ffc13d", width:`${(i+1)/STORY.length*100}%`, transition:"width .5s"}} />
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button className="btn" disabled={!i} onClick={() => { setPlay(false); setI(i - 1); }} aria-label="Previous scene">⏮</button>
        <button className="btn" onClick={toggle}>{play ? "⏸ Pause" : "▶ Play"}</button>
        <button className="btn" disabled={end} onClick={() => { setPlay(false); setI(i + 1); }} aria-label="Next scene">⏭</button>
      </div>
    </Section>
  );
}

export default Story;