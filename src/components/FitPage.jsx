import { useState, useRef, useLayoutEffect } from "react";

// shrinks a page just enough to fit the screen, so nothing ever needs scrolling
export default function FitPage({ children }) {
  const box = useRef(null), content = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(1, box.current.clientHeight / content.current.offsetHeight));
    const watcher = new ResizeObserver(fit);
    watcher.observe(box.current);
    watcher.observe(content.current);
    fit();
    return () => watcher.disconnect();
  }, []);
  return (
    <main ref={box} className="page flex-1 min-h-0 flex items-center justify-center overflow-hidden">
      <div ref={content} className="w-full shrink-0 flow-root" style={{ transform: `scale(${scale})` }}>{children}</div>
    </main>
  );
}