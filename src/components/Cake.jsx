import { useState, useEffect } from "react";
import Section from "./Section";
import CakeArt from "./CakeArt";
import { confetti } from "../utils/confetti";
import { playTune } from "../utils/audio";

function Cake() {
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState("Blow the candles");
  const blow = () => { setDone(true); confetti(); playTune(); };
  const listen = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const an = ctx.createAnalyser(), data = new Uint8Array(an.fftSize);
      ctx.createMediaStreamSource(stream).connect(an);
      setHint("Now blow into your phone!");
      let loud = 0, tries = 0;
      const timer = setInterval(() => {
        an.getByteTimeDomainData(data);
        const vol = data.reduce((s, v) => s + Math.abs(v - 128), 0) / data.length;
        loud = vol > 18 ? loud + 1 : 0;
        if (loud > 3 || ++tries > 100) {
          clearInterval(timer); stream.getTracks().forEach(t => t.stop()); ctx.close();
          if (loud > 3) blow(); else setHint("I didn't hear it. Try again or use the button.");
        }
      }, 80);
    } catch (e) { setHint("Mic isn't available here. Use the Blow button."); }
  };
  return (
    <Section title="Make a wish" sub={done ? "Make Dua for your wish, May Allah make your wish comes true." : hint}>
      <CakeArt done={done} />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {done ? <button className="btn" onClick={() => { setDone(false); setHint("Make another wish"); }}>Light them again</button> : <>
          <button className="btn" onClick={blow}>🌬️ Blow all candles</button>
          <button className="btn" onClick={listen}>🎤 Blow for real</button>
        </>}
      </div>
    </Section>
  );
}

export default Cake;