import { useState, useEffect } from "react";

function Typed({ text }) {
  const chars = Array.from(text);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= chars.length) return;
    const t = setTimeout(() => setN(n + 1), 24);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <p aria-label={text} className="hand text-2xl px-5 py-4 min-h-[11rem] sm:min-h-[7rem]">
      {chars.slice(0, n).join("")}<span className="opacity-0">{chars.slice(n).join("")}</span>
    </p>
  );
}

export default Typed;
