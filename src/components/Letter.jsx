import { useState, useEffect } from "react";
import Section from "./Section";
import { CONFIG } from "../config";

function Letter() {
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!open || n >= CONFIG.letter.length) return;
    const t = setTimeout(() => setN(n + 1), 28);
    return () => clearTimeout(t);
  }, [open, n]);
  return (
    <Section title="A letter for you" sub="Read it slowly">
      {!open ? (
        <button onClick={() => setOpen(true)} className="text-8xl bob" aria-label="Open the letter">💌</button>
      ) : (
        <div onClick={() => setN(CONFIG.letter.length)} className="text-left rounded-lg p-6 sm:p-10 shadow-2xl" style={{background:"#fffaf0",color:"#3a2a55"}}>
          <p className="hand text-2xl sm:text-3xl whitespace-pre-line break-words">{CONFIG.letter.slice(0, n)}</p>
          {n >= CONFIG.letter.length && <p className="hand text-2xl sm:text-3xl text-right mt-6">With love, {CONFIG.from}</p>}
        </div>
      )}
    </Section>
  );
}

export default Letter;
