// little bursts wherever she taps, plus slow floating stickers
document.addEventListener("pointerdown", e => {
  const s = document.createElement("i");
  s.className = "spark";
  s.textContent = ["✨", "⭐", "🌸", "💛", "🫧"][Math.floor(Math.random()*5)];
  s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
});
