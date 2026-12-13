import { useState, useEffect } from "react";
import { CONFIG } from "../config";
import Screen from "./Screen";
import App from "../App";

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const s = Math.max(0, Math.floor((CONFIG.unlockAt - now) / 1000));
  if (!s) return <App />;
  const parts = [["days", s/86400], ["hours", s%86400/3600], ["min", s%3600/60], ["sec", s%60]];
  return (
    <Screen>
      <div className="text-7xl bob">🎁</div>
      <h1 className="text-3xl sm:text-5xl font-bold">Not yet, {CONFIG.name}!</h1>
      <div className="flex gap-3 sm:gap-6">
        {parts.map(([l, v]) => (
          <div key={l} className="rounded-2xl p-3 w-16 sm:w-24" style={{background:"var(--card)"}}>
            <div className="text-2xl sm:text-4xl font-bold tabular-nums">{Math.floor(v)}</div>
            <div className="text-xs sm:text-sm">{l}</div>
          </div>
        ))}
      </div>
    </Screen>
  );
}

export default Countdown;
