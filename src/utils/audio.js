// Plays the traditional birthday tune with the browser's synth (no audio file)
let audio;
function playTune() {
  audio?.close();
  audio = new (window.AudioContext || window.webkitAudioContext)();
  const n = { G:392, A:440, B:494, C:523, D:587, E:659, F:698, H:784 };
  let t = audio.currentTime + .1;
  "G.5 G.5 A1 G1 C1 B2 G.5 G.5 A1 G1 D1 C2 G.5 G.5 H1 E1 C1 B1 A2 F.5 F.5 E1 C1 D1 C2".split(" ").forEach(s => {
    const d = parseFloat(s.slice(1)) * .42, o = audio.createOscillator(), g = audio.createGain();
    o.type = "triangle"; o.frequency.value = n[s[0]];
    g.gain.setValueAtTime(.001, t);
    g.gain.exponentialRampToValueAtTime(.25, t + .03);
    g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d); t += d;
  });
}

// soft background music made by the browser (no audio file)
let bgm, bgmTimer;
function startMusic() {
  stopMusic();
  bgm = new (window.AudioContext || window.webkitAudioContext)();
  const chords = [[262,330,392],[196,247,294],[220,262,330],[175,220,262]];
  let t = bgm.currentTime + .1, k = 0;
  const note = (f, at, len, vol) => {
    const o = bgm.createOscillator(), g = bgm.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(.001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + .05);
    g.gain.exponentialRampToValueAtTime(.001, at + len);
    o.connect(g).connect(bgm.destination); o.start(at); o.stop(at + len);
  };
  const fill = () => {
    while (t < bgm.currentTime + 3) {
      const c = chords[k++ % 4];
      [0,1,2,1,0,1,2,1].forEach((n, j) => note(c[n] * 2, t + j * .35, .7, .035));
      note(c[0] / 2, t, 2.7, .045);
      t += 2.8;
    }
  };
  fill(); bgmTimer = setInterval(fill, 1000);
}
function stopMusic() {
  clearInterval(bgmTimer); bgm?.close(); bgm = null;
}

export { playTune, startMusic, stopMusic };
