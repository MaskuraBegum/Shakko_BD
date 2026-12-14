import { useState } from "react";
import Section from "./Section";
import Photo from "./Photo";
import { CONFIG } from "../config";

// big photos, a few at a time: 1 on a phone, 2 on a computer
export default function UsAlbum() {
  const perView = window.matchMedia("(min-width: 640px)").matches ? 2 : 1;
  const [view, setView] = useState(0);
  const total = Math.ceil(CONFIG.photos.length / perView);
  const current = Math.min(view, total - 1);
  const start = current * perView;
  const move = step => setView((current + step + total) % total);
  return (
    <Section big title="Us" sub="Tap a photo to flip it">
      <div className="flex justify-center gap-4 sm:gap-10">
        {CONFIG.photos.slice(start, start + perView).map((p, i) => (
          <div key={start + i} className="page flex-1" style={{ maxWidth: "min(26rem, 48dvh)" }}>
            <Photo p={p} tilt={(start + i) % 2 ? 2 : -2} />
          </div>
        ))}
      </div>
      {total > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button className="btn" onClick={() => move(-1)} aria-label="Previous photos">‹</button>
          <span className="font-bold tabular-nums">{current + 1} of {total}</span>
          <button className="btn" onClick={() => move(1)} aria-label="Next photos">›</button>
        </div>
      )}
    </Section>
  );
}