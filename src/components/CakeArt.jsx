import { CONFIG } from "../config";

// wavy frosting with drips along the top of a tier
const drip = (x, y, w, n) => {
  const s = w / n;
  let d = `M${x} ${y + 14}Q${x} ${y} ${x + 14} ${y}H${x + w - 14}Q${x + w} ${y} ${x + w} ${y + 14}`;
  for (let i = 0; i < n; i++) {
    const r = x + w - i * s, low = y + (i % 2 ? 26 : 38);
    d += `C${r} ${low} ${r - s * .65} ${low} ${r - s * .65} ${y + 20}Q${r - s * .82} ${y + 10} ${r - s} ${y + 16}`;
  }
  return d + "Z";
};

const Pearls = ({ x, y, w }) =>
  Array.from({ length: Math.floor(w / 12) }, (_, i) => <circle key={i} cx={x + 8 + i * 12} cy={y} r="4.5" fill="#fff" stroke="#f3b6c9" />);

const Sprinkles = ({ x, y, w, h }) =>
  Array.from({ length: Math.floor(w / 9) }, (_, i) => (
    <rect key={i} x={x + 10 + (i * 37) % (w - 20)} y={y + (i * 13) % h} width="7" height="2.6" rx="1.3"
      fill={["#c73a6d", "#e8b85c", "#fff", "#b79bff"][i % 4]} transform={`rotate(${(i * 47) % 180} ${x + 13 + (i * 37) % (w - 20)} ${y + 1 + (i * 13) % h})`} />
  ));

const Berry = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 12C-14 4 -11 -9 0 -5C11 -9 14 4 0 12Z" fill="#e0405f" />
    <path d="M-6 -6L0 -3L6 -6L2 -9H-2Z" fill="#5a9e6f" />
    <path d="M-4 0v1M3 -1v1M0 5v1" stroke="#ffe08a" strokeWidth="1.8" strokeLinecap="round" />
  </g>
);

const Flower = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cy="-6" rx="4.8" ry="6.5" fill="#fff" stroke="#f3a6c0" transform={`rotate(${a})`} />)}
    <circle r="3.8" fill="#e8b85c" />
  </g>
);

export default function CakeArt({ done }) {
  return (
    <svg viewBox="0 0 300 310" className="mx-auto block w-full" style={{ maxWidth: "min(24rem, 46dvh)" }} role="img" aria-label={done ? "Birthday cake with candles blown out" : "Birthday cake with five lit candles"}>
      {/* candles */}
      {[110, 130, 150, 170, 190].map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y="40" width="8" height="52" rx="3" fill="#fff" stroke="#ee86ab" />
          <path d={`M${x - 4} 52l8 -6M${x - 4} 66l8 -6M${x - 4} 80l8 -6`} stroke="#ee86ab" strokeWidth="3" />
          {done ? (
            <path d={`M${x} 36q-7 -7 0 -13t0 -13`} fill="none" stroke="#b9a9b4" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <g className="flame" style={{ transformBox: "fill-box", transformOrigin: "bottom", animationDelay: `-${i * .2}s` }}>
              <path d={`M${x} 16C${x + 11} 28 ${x + 7} 39 ${x} 39C${x - 7} 39 ${x - 11} 28 ${x} 16Z`} fill="#ffb02e" />
              <path d={`M${x} 26C${x + 5} 32 ${x + 3} 37 ${x} 37C${x - 3} 37 ${x - 5} 32 ${x} 26Z`} fill="#fff3a6" />
            </g>
          )}
        </g>
      ))}

      {/* top tier */}
      <rect x="85" y="88" width="130" height="62" rx="14" fill="#ffd3e0" />
      <Sprinkles x={85} y={126} w={130} h={14} />
      <path d={drip(85, 88, 130, 6)} fill="#fff" stroke="#f7c3d3" />
      {[100, 125, 175, 200].map(x => <Berry key={x} x={x} y={86} />)}
      <Flower x={150} y={92} k={1.2} />

      {/* middle tier */}
      <rect x="62" y="150" width="176" height="58" rx="14" fill="#fff8ee" stroke="#f3d9c4" />
      <path d={drip(62, 150, 176, 8)} fill="#f48fb1" />
      {Array.from({ length: 6 }, (_, i) => <Flower key={i} x={84 + i * 26.5} y={192} k={.8} />)}
      <Pearls x={85} y={150} w={130} />

      {/* bottom tier */}
      <rect x="38" y="208" width="224" height="68" rx="16" fill="#f9a8c2" />
      <path d={drip(38, 208, 224, 10)} fill="#fff" stroke="#f7c3d3" />
      <rect x="95" y="240" width="110" height="28" rx="14" fill="#fff" stroke="#e8b85c" strokeWidth="2" />
      <text x="150" y="261" textAnchor="middle" className="hand" fontSize="22" fontWeight="700" fill="#c73a6d">{CONFIG.name}</text>
      {[60, 78, 222, 240].map(x => <text key={x} x={x} y="261" textAnchor="middle" fontSize="15" fill="#fff">♥</text>)}
      <Pearls x={62} y={208} w={176} />
      <Pearls x={38} y={275} w={224} />

      {/* stand */}
      <ellipse cx="150" cy="283" rx="138" ry="9" fill="#e8b85c" />
      <path d="M128 290h44l8 14h-60Z" fill="#d9a441" />
      <rect x="100" y="302" width="100" height="6" rx="3" fill="#e8b85c" />
    </svg>
  );
}