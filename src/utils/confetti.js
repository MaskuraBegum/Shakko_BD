export function confetti() {
  const c = ["#ff7aa8", "#ffc45c", "#8fe3cf", "#b79bff"];
  for (let i = 0; i < 110; i++) {
    const p = document.createElement("i");
    p.className = "confetti";
    p.style.cssText = `left:${Math.random()*100}vw;background:${c[i%4]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.6}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}
