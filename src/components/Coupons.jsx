import { useState } from "react";
import Section from "./Section";
import { CONFIG } from "../config";
import { confetti } from "../utils/confetti";

const KEY = "chosen-coupon"; // remembers her choice on her phone

function savedChoice() {
  try {
    const i = localStorage.getItem(KEY);
    return i !== null && CONFIG.coupons[i] ? Number(i) : null;
  } catch { return null; }
}

function save(i) {
  try { i === null ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, i); } catch {}
}

function Coupons() {
  const [chosen, setChosen] = useState(savedChoice);
  const [shown, setShown] = useState(chosen === null ? [] : [chosen]);
  const picked = chosen !== null;
  const tap = i => {
    if (!shown.includes(i)) return setShown([...shown, i]); // first tap tears it open
    if (picked) return;
    setChosen(i); save(i); confetti(); // second tap chooses it
  };
  const reset = () => { setChosen(null); save(null); };
  return (
    <Section title="Your birthday coupons" sub={picked ? "Good choice!" : "Tear them open, then pick just one to use."}>
      <div className="grid sm:grid-cols-2 gap-4">
        {CONFIG.coupons.map((c, i) => {
          const open = shown.includes(i), mine = chosen === i;
          return (
            <button key={i} onClick={() => tap(i)} aria-pressed={mine}
              aria-label={open ? `${c}${mine ? " (chosen)" : picked ? "" : ", tap to choose"}` : `Tear open coupon ${i+1}`}
              className={`relative overflow-hidden min-h-[7rem] rounded-2xl border-4 p-4 flex flex-col items-center justify-center transition-opacity ${mine ? "border-solid" : "border-dashed"} ${picked && !mine ? "opacity-40" : ""} ${open ? "torn" : ""}`}
              style={{borderColor: mine ? "var(--accent)" : "var(--gold)", background:"var(--card)"}}>
              <span className={`hand text-2xl sm:text-3xl ${open ? "" : "invisible"}`}>{c}</span>
              {open && (mine || !picked) && <span className="mt-1 text-sm font-bold" style={{color:"var(--accent)"}}>{mine ? "✓ Chosen" : "Tap to choose"}</span>}
              <span aria-hidden="true" className="tear tear-l text-4xl">🎟️</span>
              <span aria-hidden="true" className="tear tear-r text-4xl">🎟️</span>
            </button>
          );
        })}
      </div>
      <p className="mt-5">{picked ? "Screenshot this and send it to Makoo to redeem." : "You can use only one, so choose wisely."}</p>
      {picked && <button className="btn mt-3" onClick={reset}>Change my choice</button>}
    </Section>
  );
}

export default Coupons;