import { useState, useEffect } from "react";
import Section from "./Section";
import { confetti } from "../utils/confetti";

function Wheel() {
  const dares = ["Send Makoo a silly selfie 🤪", "Voice note: sing one line 🎤", "Tell Makoo your birthday wish 🌠", "Call Makoo right now 📞", "Share your favourite memory of us 💭", "Visit me in Cumilla and stay for 1 week 🚌", ];
  const [deg, setDeg] = useState(0);
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const spin = () => {
    const i = Math.floor(Math.random()*6);
    setBusy(true); setResult("");
    setDeg(deg - (deg % 360) + 1800 + (330 - i*60));
    setTimeout(() => { setResult(dares[i]); setBusy(false); confetti(); }, 3200);
  };
  return (
    <Section title="Birthday wheel" sub="Whatever it says, you have to do it">
      <div className="relative w-64 h-64 mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 -top-4 z-10 text-3xl">🔻</div>
        <div className="w-full h-full rounded-full shadow-2xl" style={{transform:`rotate(${deg}deg)`, transition:"transform 3s cubic-bezier(.15,.7,.1,1)", background:"conic-gradient(#ff7aa8 0 60deg,#ffc45c 0 120deg,#8fe3cf 0 180deg,#b79bff 0 240deg,#ff9d7a 0 300deg,#7ac4ff 0)"}} />
      </div>
      <button className="btn mt-8" onClick={spin} disabled={busy}>{busy ? "Spinning…" : "Spin"}</button>
      <p aria-live="polite" className="hand text-3xl mt-6 min-h-[5rem]">{result}</p>
    </Section>
  );
}

export default Wheel;
