// curly hair for Makoo: one soft, bouncy outline with a few ringlet highlights
const ring = pts => pts.map(([a, b], i) => i ? `A${Math.hypot(a - pts[i-1][0], b - pts[i-1][1]) * .56} ${Math.hypot(a - pts[i-1][0], b - pts[i-1][1]) * .56} 0 0 1 ${a} ${b}` : `M${a} ${b}`).join("") + "Z";
const BACK = Array.from({length:15}, (_, i) => { const a = i / 14 * Math.PI * 2; return [+(Math.cos(a)*35).toFixed(1), +(8 + Math.sin(a)*43).toFixed(1)]; });
const FRINGE = [[-27,4],[-28,-13],[-19,-27],[-5,-34],[10,-33],[22,-25],[28,-11],[27,4],[20,-10],[9,-16],[-3,-14],[-14,-13],[-22,-7],[-27,4]];
const CurlyBack = ({ x = 0, y = 0, k = 1, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={ring(BACK)} fill={fill} />
    <path d="M-33 4q8 3 3 10t4 10M-29 30q9 0 6 9M33 4q-8 3-3 10t-4 10M29 30q-9 0-6 9M-28 -12q7 0 4 8M28 -12q-7 0-4 8" fill="none" stroke="#8a5a44" strokeWidth="2.2" strokeLinecap="round" />
  </g>
);
const CurlyFront = ({ x = 0, y = 0, k = 1, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={ring(FRINGE)} fill={fill} />
    <path d="M-17 -19q6 -6 10 0t-4 5M5 -25q7 -4 9 3t-6 3" fill="none" stroke="#8a5a44" strokeWidth="2" strokeLinecap="round" />
  </g>
);

export { CurlyBack, CurlyFront };
