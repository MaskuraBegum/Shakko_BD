import { CurlyBack, CurlyFront } from "./Curly";

// drawing of two friends hugging; set HUG_PHOTO to a real picture to replace it
const HUG_PHOTO = "";
function HugArt() {
  if (HUG_PHOTO) return <img src={HUG_PHOTO} alt="Shakko and Makoo hugging" className="w-64 max-w-full rounded-3xl pointer-events-none" />;
  const skin = "#e8b48f", hairA = "#2e1c18", hairB = "#4a2a20";
  const face = (x, y, hair, turn) => (
    <g transform={`rotate(${turn} ${x} ${y})`}>
      <circle cx={x} cy={y} r="33" fill={skin} />
      {hair !== hairA && <path d={`M${x-34} ${y+4}C${x-38} ${y-48} ${x+38} ${y-48} ${x+34} ${y+4}C${x+22} ${y-8} ${x+10} ${y-14} ${x+4} ${y-24}C${x-6} ${y-10} ${x-20} ${y-4} ${x-34} ${y+4}Z`} fill={hair} />}
      {hair === hairA && <CurlyFront x={x} y={y} k={1.35} fill={hair} />}
      <path d={`M${x-19} ${y+4}q6 -7 12 0M${x+7} ${y+4}q6 -7 12 0M${x-9} ${y+16}q9 10 18 0`} fill="none" stroke="#3a211b" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x-20} cy={y+13} r="6" fill="#ee86ab" opacity=".6" />
      <circle cx={x+20} cy={y+13} r="6" fill="#ee86ab" opacity=".6" />
    </g>
  );
  return (
    <svg viewBox="0 0 240 230" role="img" aria-label="Two friends hugging" className="w-64 max-w-full pointer-events-none">
      <circle cx="120" cy="115" r="112" fill="#ffeac2" />
      <CurlyBack x={91} y={92} k={1.4} fill={hairA} />
      <path d="M110 96C107 34 195 34 189 96L198 169Q150 189 102 169Z" fill={hairB} />
      <path d="M45 210Q42 120 92 122Q132 125 136 210Z" fill="#5fb3c4" />
      <path d="M106 210Q108 125 150 124Q200 122 196 210Z" fill="#ffd27a" />
      {face(91, 87, hairA, 9)}
      {face(149, 91, hairB, -9)}
      <path d="M60 148Q95 205 170 166" fill="none" stroke="#479aab" strokeWidth="21" strokeLinecap="round" />
      <path d="M182 153Q150 215 72 180" fill="none" stroke="#f2bd55" strokeWidth="21" strokeLinecap="round" />
      <circle cx="174" cy="164" r="11" fill={skin} />
      <circle cx="70" cy="179" r="11" fill={skin} />
      <path d="M120 30c-8-18-32-2 0 17c32-19 8-35 0-17Z" fill="#ee86ab" />
    </svg>
  );
}

export default HugArt;
