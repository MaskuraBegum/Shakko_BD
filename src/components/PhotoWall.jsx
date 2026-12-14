import { useState, useEffect } from "react";
import Photo from "./Photo";
import { CONFIG } from "../config";

function useWide() {
  const query = window.matchMedia("(min-width: 640px)");
  const [wide, setWide] = useState(query.matches);
  useEffect(() => {
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

function Rope({ photos, start, sag: SAG }) { // sag = how much the rope hangs down (px)
  const n = photos.length;
  return (
    <div className="w-full px-1 pb-4">
      <div className="relative flex items-start">
        <svg className="absolute left-0 top-0 w-full" height={SAG + 20} viewBox={`0 0 100 ${SAG + 20}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={`M0 10Q50 ${10 + SAG * 2} 100 10`} fill="none" stroke="#b98a5e" strokeWidth="4" vectorEffect="non-scaling-stroke" />
          <path d={`M0 10Q50 ${10 + SAG * 2} 100 10`} fill="none" stroke="#e6c7a1" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
        </svg>
        {photos.map((p, i) => {
          const t = (i + .5) / n; // position along the rope, 0 to 1
          return (
            <div key={i} className="relative flex-1 min-w-0 px-1 sm:px-2" style={{ marginTop: 10 + SAG * 4 * t * (1 - t) - 8 }}>
              <div className="swing mx-auto max-w-[8rem] sm:max-w-[10rem]" style={{ animationDelay: `-${(start + i) * .7}s` }}>
                <i className="peg" aria-hidden="true" />
                <Photo p={p} tilt={(start + i) % 2 ? 2 : -2} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PhotoWall() {
  const wide = useWide();
  const all = CONFIG.wallPhotos;
  const half = Math.ceil(all.length / 2);
  const ropes = wide ? [all] : [all.slice(0, half), all.slice(half)];
  return (
    <div className="wall w-full max-w-6xl rounded-3xl px-1 pt-3 mt-4 sm:mt-8">
      {ropes.map((photos, r) => <Rope key={r} photos={photos} start={r * half} sag={wide ? 60 : 40} />)}
    </div>
  );
}