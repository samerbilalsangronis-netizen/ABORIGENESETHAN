/* Sonidos sintetizados y confeti. No hay archivos de audio que descargar. */
const muteKey = "aborigenes-ethan-silencio";
let muted = false;
try { muted = localStorage.getItem(muteKey) === "1"; } catch { /* sin almacenamiento */ }
let context;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isMuted = () => muted;

export function setMuted(value) {
  muted = value;
  try { localStorage.setItem(muteKey, value ? "1" : "0"); } catch { /* sin almacenamiento */ }
}

function tone(frequency, start, duration, type = "sine", volume = 0.18) {
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, context.currentTime + start);
  gain.gain.setValueAtTime(0.0001, context.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + start + duration);
  osc.connect(gain).connect(context.destination);
  osc.start(context.currentTime + start);
  osc.stop(context.currentTime + start + duration + 0.05);
}

const songs = {
  correct: () => { tone(660, 0, .14, "triangle"); tone(990, .1, .22, "triangle"); },
  wrong: () => { tone(220, 0, .2, "sine", .14); tone(175, .14, .26, "sine", .12); },
  pop: () => tone(880 + Math.random() * 300, 0, .08, "square", .06),
  flip: () => tone(520, 0, .06, "triangle", .08),
  catch: () => { tone(740, 0, .08, "triangle"); tone(1110, .06, .1, "triangle"); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .12, .3, "triangle", .16)),
};

export function play(name) {
  if (muted || !songs[name]) return;
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === "suspended") context.resume();
    songs[name]();
  } catch { /* el audio es opcional */ }
}

const colors = ["#f5c453", "#e2553b", "#2f8f5b", "#2f6fb5", "#ff9fb2", "#7fd1c7"];
export function confetti(amount = 70) {
  if (reducedMotion()) return;
  const layer = document.createElement("div");
  layer.className = "confetti";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * .5}s`;
    piece.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    piece.style.setProperty("--drift", `${(Math.random() - .5) * 220}px`);
    piece.style.setProperty("--spin", `${Math.random() * 900}deg`);
    layer.append(piece);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3500);
}
