import { useState, useEffect } from "react";
import Section from "./Section";
import { CONFIG } from "../config";

// cuts a long letter into pages that fit the screen, between sentences
function paginate(text, perLine, maxLines) {
  const height = t => t.split("\n").reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / perLine)), 0);
  const pages = [""];
  text.split(/\n\s*\n/).forEach(paragraph => {
    const sentences = paragraph.match(/[^.!?।]+[.!?।]*\s*|[.!?।]+\s*/g) || [];
    sentences.forEach((sentence, i) => {
      const last = pages.length - 1;
      const joined = pages[last] + (pages[last] && i === 0 ? "\n\n" : "") + sentence;
      if (pages[last] && height(joined) > maxLines) pages.push(sentence);
      else pages[last] = joined;
    });
  });
  return pages;
}

// how much writing fits on one page of this screen
function pageSize() {
  const wide = window.innerWidth >= 640;
  const perLine = Math.floor(wide ? (Math.min(window.innerWidth, 1024) - 150) / 12 : (window.innerWidth - 90) / 10);
  const maxLines = Math.max(5, Math.floor((window.innerHeight - 320) / (wide ? 41 : 33)));
  return [perLine, maxLines];
}

function Letter() {
  const [open, setOpen] = useState(false);
  const [pages] = useState(() => paginate(CONFIG.letter, ...pageSize()));
  const [page, setPage] = useState(0);
  const [n, setN] = useState(0);
  const text = pages[page];
  const done = n >= text.length;
  const last = page === pages.length - 1;
  useEffect(() => {
    if (!open || done) return;
    const t = setTimeout(() => setN(n + 1), 28);
    return () => clearTimeout(t);
  }, [open, n, done]);
  const turn = step => { setPage(page + step); setN(step < 0 ? pages[page + step].length : 0); };
  return (
    <Section big title="A letter for you" sub="Read it slowly">
      {!open ? (
        <button onClick={() => setOpen(true)} className="text-8xl bob" aria-label="Open the letter">💌</button>
      ) : (
        <>
          <div onClick={() => setN(text.length)} className="text-left rounded-lg p-4 sm:p-8 shadow-2xl" style={{background:"#fffaf0",color:"#3a2a55"}}>
            <p className="hand text-2xl sm:text-3xl leading-snug whitespace-pre-line break-words">{text.slice(0, n)}<span className="opacity-0">{text.slice(n)}</span></p>
            {last && <p className={`hand text-2xl sm:text-3xl text-right mt-4 ${done ? "" : "invisible"}`}>With love, {CONFIG.from}</p>}
          </div>
          {pages.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button className="btn" disabled={page === 0} onClick={() => turn(-1)} aria-label="Previous letter page">‹</button>
              <span className="font-bold tabular-nums">{page + 1} of {pages.length}</span>
              <button className="btn" disabled={last} onClick={() => turn(1)} aria-label="Next letter page">›</button>
            </div>
          )}
        </>
      )}
    </Section>
  );
}

export default Letter;