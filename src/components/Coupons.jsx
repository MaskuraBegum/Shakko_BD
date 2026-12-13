import { useState, useEffect } from "react";
import Section from "./Section";
import { CONFIG } from "../config";

function Coupons() {
  const [shown, setShown] = useState([]);
  return (
    <Section title="Your birthday coupons" sub="Tap to reveal. No expiry date.">
      <div className="grid sm:grid-cols-2 gap-4">
        {CONFIG.coupons.map((c, i) => (
          <button key={i} onClick={() => setShown(shown.includes(i) ? shown : [...shown, i])} className={`relative overflow-hidden min-h-[7rem] rounded-2xl border-4 border-dashed p-4 ${shown.includes(i) ? "torn" : ""}`} aria-label={shown.includes(i) ? c : `Tear open coupon ${i+1}`} style={{borderColor:"var(--gold)", background:"var(--card)"}}>
            <span className={`hand text-2xl sm:text-3xl ${shown.includes(i) ? "" : "invisible"}`}>{c}</span>
            <span aria-hidden="true" className="tear tear-l text-4xl">🎟️</span>
            <span aria-hidden="true" className="tear tear-r text-4xl">🎟️</span>
          </button>
        ))}
      </div>
      <p className="mt-6">Screenshot this and send it to Makoo to redeem.</p>
    </Section>
  );
}

export default Coupons;