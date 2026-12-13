const Floaties = () => (
  <div aria-hidden="true">{["🎈","🧁","⭐","🎀","🎈","🍭"].map((e, i) => <span key={i} className="floaty" style={{left:`${4 + i*17}%`, animationDelay:`-${i*3.5}s`, animationDuration:`${16 + i*2}s`}}>{e}</span>)}</div>
);

export default Floaties;
