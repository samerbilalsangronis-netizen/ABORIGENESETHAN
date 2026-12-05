import { catchItems, fishingWords, pairs as allPairs, patternRounds, patternShapes, peoples, sortBins, sortItems, stories } from "./content.js";
import { confetti, play, reducedMotion } from "./efectos.js";
import { listenButton } from "./narracion.js";

/* ---------- utilidades ---------- */
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const img = (name, alt = "", cls = "") => `<img class="${cls}" src="./art/${name}.webp" alt="${escapeHtml(alt)}" draggable="false" decoding="async">`;
const isEmoji = (value) => !/^[a-z0-9-]+$/.test(value);
const picture = (value, alt = "", cls = "") => isEmoji(value) ? `<span class="${cls} emoji-art" aria-hidden="true">${value}</span>` : img(value, alt, cls);

export function shuffle(values) {
  const order = values.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
const starsFor = (mistakes, three, two) => mistakes <= three ? 3 : mistakes <= two ? 2 : 1;
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function dots(total, current) {
  return `<div class="round-dots" aria-label="Ronda ${current + 1} de ${total}">${Array.from({ length: total }, (_, i) =>
    `<i class="${i < current ? "done" : i === current ? "now" : ""}"></i>`).join("")}</div>`;
}

function bubble(message, kind = "hint") {
  const face = kind === "success" ? "ethan-celebra" : "ethan-piensa";
  return `<p class="bubble ${kind}" role="status"><img class="bubble-ethan" src="./art/${face}.webp" alt="" draggable="false"><span>${escapeHtml(message)}</span></p>`;
}

function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}

/* Arrastrar con el dedo o el ratón; un toque corto cuenta como clic. */
function draggable(el, { onDrop, onTap, targets }) {
  let start, dragging = false, id;
  const move = (event) => {
    if (event.pointerId !== id) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!dragging && Math.hypot(dx, dy) > 8) { dragging = true; el.classList.add("dragging"); }
    if (!dragging) return;
    el.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 30}deg)`;
    const over = targetAt(event);
    document.querySelectorAll(targets).forEach(t => t.classList.toggle("over", t === over));
  };
  const targetAt = (event) => {
    el.style.pointerEvents = "none";
    const below = document.elementFromPoint(event.clientX, event.clientY)?.closest(targets);
    el.style.pointerEvents = "";
    return below;
  };
  const up = (event) => {
    if (event.pointerId !== id) return;
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", up);
    document.querySelectorAll(targets).forEach(t => t.classList.remove("over"));
    const target = dragging ? targetAt(event) : null;
    el.classList.remove("dragging");
    el.style.transform = "";
    if (dragging) { if (target) onDrop(target); }
    else onTap?.();
    dragging = false;
  };
  el.addEventListener("pointerdown", (event) => {
    if (event.button > 0) return;
    id = event.pointerId;
    start = { x: event.clientX, y: event.clientY };
    el.setPointerCapture(id);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  });
  el.addEventListener("click", (event) => { if (event.detail === 0) onTap?.(); });
  el.addEventListener("dragstart", e => e.preventDefault());
}

/* ---------- 1. Preguntas con imágenes ---------- */
function quiz(ctx) {
  const { game, body, memory } = ctx;
  const rounds = game.rounds;
  memory.index ??= 0;
  memory.mistakes ??= 0;
  let locked = false;
  let tried = new Set();
  let message = "";

  const render = () => {
    const item = rounds[memory.index];
    const options = item.choices.map((choice, i) => {
      const art = choice.image;
      return `<button type="button" class="pick ${tried.has(i) ? "wrong" : ""}" data-pick="${i}" ${tried.has(i) ? "disabled" : ""}>
        ${item.image ? "" : art ? img(art, "", "pick-art") : `<span class="pick-emoji" aria-hidden="true">${choice.icon}</span>`}
        <span class="pick-label">${escapeHtml(choice.label)}</span></button>`;
    }).join("");
    body.innerHTML = `${dots(rounds.length, memory.index)}
      <div class="question">
        <h2 id="game-step" tabindex="-1">${escapeHtml(item.title)}</h2>
        <div class="tools">${listenButton("Escuchar", [item.title, ...item.choices.map(c => c.label)].join(". "))}
          <a class="btn ghost" href="#leccion/${item.people}/${item.scene + 1}/juego-${ctx.id}">📖 Ver la lección</a></div>
      </div>
      ${item.image ? `<div class="quiz-photo">${img(item.image, item.description)}</div>` : ""}
      <div class="picks ${item.image ? "text-only" : ""}">${options}</div>
      <div class="feedback">${message}</div>`;
  };

  body.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-pick]");
    if (!button || locked) return;
    const item = rounds[memory.index];
    const choice = Number(button.dataset.pick);
    if (choice === item.answer) {
      locked = true;
      button.classList.add("correct");
      body.querySelectorAll("[data-pick]").forEach(b => { b.disabled = true; });
      body.querySelector(".feedback").innerHTML = bubble(item.feedback, "success");
      play("correct");
      confetti(18);
      ctx.announce(item.feedback);
      await wait(1500);
      if (!body.isConnected) return;
      memory.index++;
      tried = new Set();
      message = "";
      locked = false;
      if (memory.index >= rounds.length) {
        const stars = starsFor(memory.mistakes, 1, rounds.length > 6 ? 4 : 3);
        memory.index = 0; memory.mistakes = 0;
        ctx.finish(stars);
      } else {
        render();
        body.querySelector("#game-step").focus({ preventScroll: true });
      }
    } else {
      memory.mistakes++;
      tried.add(choice);
      play("wrong");
      message = bubble(`Casi. Pista: ${item.hint}`);
      button.classList.add("wrong");
      shake(button);
      button.disabled = true;
      body.querySelector(".feedback").innerHTML = message;
      ctx.announce(`Casi. Pista: ${item.hint}`);
      body.querySelector("[data-pick]:enabled")?.focus({ preventScroll: true });
    }
  });
  render();
}

/* ---------- 2. Atrapa los alimentos ---------- */
function catchGame(ctx) {
  const { body } = ctx;
  const goal = 12;
  let score = 0, mistakes = 0, items = [], raf = 0, last = 0, spawnIn = 0, running = false;
  let basketX = .5, targetX = .5, keys = { left: false, right: false }, width = 1, height = 1;
  const slow = reducedMotion() ? .7 : 1;

  body.innerHTML = `<div class="catch-hud">
      <p class="hud-pill" aria-live="off">🧺 <b data-score>0</b> / ${goal}</p>
      <div class="good-list" aria-label="Atrapa estos alimentos">${catchItems.good.map(([art, label]) => img(art, label)).join("")}</div>
    </div>
    <div class="arena" data-arena>
      <div class="basket" data-basket aria-hidden="true">${img("cesta-tejida", "")}</div>
      <div class="arena-start" data-start>
        <h2 id="game-step" tabindex="-1">Atrapa solo los alimentos de las historias</h2>
        <p>Pescado, maíz, casabe y yuca. ¡No atrapes botas, piedras, remos ni hilos!</p>
        <p class="small">Mueve el dedo o el ratón sobre el río. También puedes usar las flechas ← →.</p>
        <button type="button" class="btn gold big" data-go>¡Empezar!</button>
      </div>
    </div>
    <div class="pad" aria-label="Mover la cesta">
      <button type="button" class="btn pad-btn" data-dir="left" aria-label="Mover a la izquierda">◀</button>
      <button type="button" class="btn pad-btn" data-dir="right" aria-label="Mover a la derecha">▶</button>
    </div>`;
  const arena = body.querySelector("[data-arena]");
  const basket = body.querySelector("[data-basket]");
  const scoreEl = body.querySelector("[data-score]");

  const measure = () => { width = arena.clientWidth; height = arena.clientHeight; };
  const spawn = () => {
    const good = Math.random() < .62;
    const [art, label] = good ? catchItems.good[Math.floor(Math.random() * catchItems.good.length)] : catchItems.bad[Math.floor(Math.random() * catchItems.bad.length)];
    const el = document.createElement("div");
    el.className = `faller ${good ? "good" : "bad"}`;
    el.innerHTML = img(art, "");
    el.setAttribute("aria-hidden", "true");
    arena.append(el);
    const level = score / goal;
    items.push({ el, good, label, x: .08 + Math.random() * .84, y: -70, speed: (110 + level * 120 + Math.random() * 40) * slow });
  };
  const pop = (text, x, kind) => {
    const el = document.createElement("span");
    el.className = `float-text ${kind}`;
    el.textContent = text;
    el.style.left = `${x * 100}%`;
    arena.append(el);
    setTimeout(() => el.remove(), 900);
  };
  const frame = (now) => {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (keys.left) targetX -= dt * 1.1;
    if (keys.right) targetX += dt * 1.1;
    targetX = Math.max(.07, Math.min(.93, targetX));
    basketX += (targetX - basketX) * Math.min(1, dt * 14);
    basket.style.transform = `translateX(${basketX * width}px) translateX(-50%)`;
    spawnIn -= dt;
    if (spawnIn <= 0) { spawn(); spawnIn = (1.05 - (score / goal) * .4) / slow; }
    const catchY = height - 92;
    items = items.filter(item => {
      item.y += item.speed * dt;
      item.el.style.transform = `translate(${item.x * width}px, ${item.y}px) translateX(-50%)`;
      if (item.y > catchY - 30 && item.y < catchY + 20 && Math.abs(item.x - basketX) * width < 58) {
        item.el.remove();
        if (item.good) {
          score++; play("catch"); pop("+1", item.x, "plus");
          scoreEl.textContent = score;
          basket.classList.remove("happy"); void basket.offsetWidth; basket.classList.add("happy");
          ctx.announce(`${item.label}. Llevas ${score} de ${goal}.`);
        } else {
          mistakes++; play("wrong"); pop("¡Uy!", item.x, "minus"); shake(basket);
          ctx.announce(`${item.label} no es un alimento.`);
        }
        return false;
      }
      if (item.y > height + 40) { item.el.remove(); return false; }
      return true;
    });
    if (score >= goal) { stop(); play("win"); ctx.finish(starsFor(mistakes, 1, 3)); return; }
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    measure();
    body.querySelector("[data-start]")?.remove();
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
    arena.focus?.();
  };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  body.querySelector("[data-go]").addEventListener("click", start);
  arena.addEventListener("pointermove", (event) => {
    if (!running) return;
    const rect = arena.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width;
  });
  arena.addEventListener("pointerdown", (event) => {
    if (!running) return;
    const rect = arena.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width;
  });
  body.querySelectorAll("[data-dir]").forEach(btn => {
    const dir = btn.dataset.dir;
    const on = (e) => { e.preventDefault(); keys[dir] = true; if (!running && body.querySelector("[data-start]")) start(); };
    const off = () => { keys[dir] = false; };
    btn.addEventListener("pointerdown", on);
    ["pointerup", "pointerleave", "pointercancel"].forEach(t => btn.addEventListener(t, off));
    btn.addEventListener("click", (e) => { if (e.detail === 0) targetX += dir === "left" ? -.12 : .12; });
  });
  const keyHandler = (event) => {
    const dir = event.key === "ArrowLeft" ? "left" : event.key === "ArrowRight" ? "right" : null;
    if (!dir || !running) return;
    event.preventDefault();
    keys[dir] = event.type === "keydown";
  };
  const visibility = () => { if (document.hidden && running) { stop(); body.querySelector("[data-arena]")?.insertAdjacentHTML("beforeend", `<div class="arena-start" data-start><h2>Pausa</h2><button type="button" class="btn gold big" data-go>Seguir</button></div>`); body.querySelector("[data-go]")?.addEventListener("click", start); } };
  window.addEventListener("keydown", keyHandler);
  window.addEventListener("keyup", keyHandler);
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", visibility);
  return () => {
    stop();
    window.removeEventListener("keydown", keyHandler);
    window.removeEventListener("keyup", keyHandler);
    window.removeEventListener("resize", measure);
    document.removeEventListener("visibilitychange", visibility);
  };
}

/* ---------- 3. ¿De qué pueblo es? ---------- */
function sortGame(ctx) {
  const { body } = ctx;
  const deck = shuffle(sortItems);
  let index = 0, mistakes = 0, wrongHere = 0, busy = false;
  const counts = Object.fromEntries(sortBins.map(b => [b.id, 0]));

  body.innerHTML = `<p class="lead" id="game-step" tabindex="-1">Arrastra el objeto hasta la casa de su pueblo, o toca la casa correcta.</p>
    ${dots(deck.length, 0)}
    <div class="sort-stage"><div class="sort-card-slot" data-slot></div></div>
    <div class="feedback" data-feedback></div>
    <div class="bins">${sortBins.map(bin => `<button type="button" class="bin" data-bin="${bin.id}">
      ${img(bin.art, "", "bin-art")}<span class="bin-label">${bin.label}</span><b class="bin-count" data-count="${bin.id}">0</b></button>`).join("")}</div>`;
  const slot = body.querySelector("[data-slot]");
  const feedback = body.querySelector("[data-feedback]");

  const showCard = () => {
    const item = deck[index];
    wrongHere = 0;
    body.querySelector(".round-dots").outerHTML = dots(deck.length, index);
    slot.innerHTML = `<div class="sort-card" tabindex="-1" data-card>${img(item.art, "", "sort-art")}<span>${escapeHtml(item.label)}</span></div>`;
    const card = slot.querySelector("[data-card]");
    draggable(card, { targets: ".bin", onDrop: (bin) => choose(bin.dataset.bin) });
    ctx.announce(`Nuevo objeto: ${item.label}. ¿De qué pueblo es?`);
  };
  const choose = async (binId) => {
    if (busy) return;
    const item = deck[index];
    const bin = body.querySelector(`[data-bin="${binId}"]`);
    const card = slot.querySelector("[data-card]");
    if (binId === item.bin) {
      busy = true;
      play("correct");
      counts[binId]++;
      body.querySelector(`[data-count="${binId}"]`).textContent = counts[binId];
      body.querySelectorAll(".bin").forEach(b => b.classList.remove("hint-glow"));
      bin.classList.add("yes");
      card.classList.add("fly");
      feedback.innerHTML = bubble(`¡Muy bien! ${item.label}: ${peoples[binId].name}.`, "success");
      ctx.announce(`¡Muy bien! ${item.label} va con el pueblo ${peoples[binId].name}.`);
      await wait(700);
      if (!body.isConnected) return;
      bin.classList.remove("yes");
      feedback.innerHTML = "";
      busy = false;
      index++;
      if (index >= deck.length) { ctx.finish(starsFor(mistakes, 1, 4)); return; }
      showCard();
    } else {
      mistakes++;
      wrongHere++;
      play("wrong");
      shake(bin);
      if (card) shake(card);
      const tip = wrongHere > 1 ? `${item.hint} Mira la casa que brilla.` : item.hint;
      if (wrongHere > 1) body.querySelector(`[data-bin="${item.bin}"]`).classList.add("hint-glow");
      feedback.innerHTML = bubble(`Ahí no. ${tip}`);
      ctx.announce(`Ahí no. ${tip}`);
    }
  };
  body.querySelectorAll(".bin").forEach(bin => bin.addEventListener("click", () => choose(bin.dataset.bin)));
  showCard();
}

/* ---------- 4. Memoria ---------- */
function memoryGame(ctx) {
  const { body } = ctx;
  const pairs = shuffle(allPairs).slice(0, 6);
  const deck = shuffle([...pairs.keys(), ...pairs.keys()]);
  let open = [], matched = new Set(), moves = 0, busy = false;

  body.innerHTML = `<div class="memory-hud"><p class="lead" id="game-step" tabindex="-1">Busca dos cartas iguales.</p>
      <p class="hud-pill">Intentos: <b data-moves>0</b></p><p class="hud-pill">Parejas: <b data-pairs>0</b> / ${pairs.length}</p></div>
    <div class="memory-grid">${deck.map((pair, i) => `<button type="button" class="mcard" data-card="${i}" aria-label="Carta ${i + 1}">
      <span class="mface back" aria-hidden="true">?</span>
      <span class="mface front">${img(pairs[pair].art, "")}<b>${escapeHtml(pairs[pair].label)}</b></span></button>`).join("")}</div>
    <div class="feedback" data-feedback></div>`;
  const feedback = body.querySelector("[data-feedback]");

  body.querySelector(".memory-grid").addEventListener("click", async (event) => {
    const card = event.target.closest("[data-card]");
    if (!card || busy) return;
    const i = Number(card.dataset.card);
    if (open.includes(i) || matched.has(i)) return;
    play("flip");
    card.classList.add("flipped");
    card.setAttribute("aria-label", `Carta ${i + 1}: ${pairs[deck[i]].label}`);
    open.push(i);
    if (open.length < 2) { ctx.announce(pairs[deck[i]].label); return; }
    moves++;
    body.querySelector("[data-moves]").textContent = moves;
    const [a, b] = open;
    const cards = [a, b].map(n => body.querySelector(`[data-card="${n}"]`));
    if (deck[a] === deck[b]) {
      matched.add(a); matched.add(b);
      open = [];
      cards.forEach(c => { c.classList.add("matched"); c.disabled = true; });
      play("correct");
      body.querySelector("[data-pairs]").textContent = matched.size / 2;
      feedback.innerHTML = bubble(pairs[deck[a]].fact, "success");
      ctx.announce(`¡Pareja! ${pairs[deck[a]].fact}`);
      if (matched.size === deck.length) {
        await wait(900);
        if (body.isConnected) ctx.finish(starsFor(moves, 9, 13));
      }
    } else {
      busy = true;
      ctx.announce(`${pairs[deck[b]].label}. No son iguales.`);
      await wait(1000);
      cards.forEach(c => { c.classList.remove("flipped"); c.setAttribute("aria-label", `Carta ${Number(c.dataset.card) + 1}`); });
      open = [];
      busy = false;
    }
  });
}

/* ---------- 5. Pesca de letras ---------- */
const fishColors = ["#ff9f43", "#4cb5ae", "#f6c445", "#ef6f6c", "#7c9cf0"];
const fishSvg = (color, letter) => `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M92 35 L118 12 L112 35 L118 58 Z" fill="${color}" stroke="#203f34" stroke-width="3" stroke-linejoin="round"/><ellipse cx="55" cy="35" rx="45" ry="28" fill="${color}" stroke="#203f34" stroke-width="3"/><circle cx="26" cy="28" r="5" fill="#203f34"/><circle cx="27.5" cy="26.5" r="1.6" fill="#fff"/><text x="60" y="47" text-anchor="middle" font-size="34" font-weight="900" fill="#203f34" font-family="Nunito, sans-serif">${letter}</text></svg>`;

function fishingGame(ctx) {
  const { body } = ctx;
  const words = shuffle(fishingWords).slice(0, 6);
  const alphabet = "ABCDEFGILMNOPRSTUVY".split("");
  let round = 0, mistakes = 0, fish = [], raf = 0, last = 0, locked = false;
  const slow = reducedMotion() ? .35 : 1;

  const render = () => {
    const { word, art } = words[round];
    const answer = word[0];
    const letters = shuffle([answer, ...shuffle(alphabet.filter(l => l !== answer)).slice(0, 3)]);
    body.innerHTML = `${dots(words.length, round)}
      <div class="word-card">${img(art, "", "word-art")}
        <div><h2 id="game-step" tabindex="-1" aria-label="¿Con qué letra empieza ${word}?"><span class="blank" data-blank>?</span>${word.slice(1)}</h2>
        <p>¿Con qué letra empieza? Toca el pez correcto.</p>
        ${listenButton("Escuchar la palabra", `${word.toLowerCase()}. ¿Con qué letra empieza ${word.toLowerCase()}?`)}</div></div>
      <div class="pond" data-river>${letters.map((letter, i) => `<button type="button" class="fish" data-letter="${letter}" aria-label="Pez con la letra ${letter}">${fishSvg(fishColors[i % fishColors.length], letter)}</button>`).join("")}
        <div class="ripples" aria-hidden="true"></div></div>
      <div class="feedback" data-feedback></div>`;
    const river = body.querySelector("[data-river]");
    fish = [...river.querySelectorAll(".fish")].map((el, i) => ({
      el, lane: i, x: Math.random(), dir: Math.random() < .5 ? -1 : 1, speed: (.06 + Math.random() * .05) * slow, phase: Math.random() * 6,
    }));
    locked = false;
  };
  const frame = (now) => {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    const river = body.querySelector("[data-river]");
    if (river) {
      const w = river.clientWidth, h = river.clientHeight;
      const lanes = fish.length;
      fish.forEach(f => {
        if (f.el.classList.contains("caught")) return;
        f.x += f.dir * f.speed * dt;
        if (f.x > .92) { f.x = .92; f.dir = -1; }
        if (f.x < .08) { f.x = .08; f.dir = 1; }
        f.phase += dt * 2.4;
        const y = ((f.lane + .5) / lanes) * h + Math.sin(f.phase) * 6;
        f.el.style.transform = `translate(${f.x * w}px, ${y}px) translate(-50%, -50%) scaleX(${f.dir > 0 ? -1 : 1})`;
        f.el.querySelector("text").setAttribute("transform", f.dir > 0 ? "translate(120 0) scale(-1 1)" : "");
      });
    }
    raf = requestAnimationFrame(frame);
  };
  body.addEventListener("click", async (event) => {
    const target = event.target.closest(".fish");
    if (!target || locked) return;
    const { word } = words[round];
    const feedback = body.querySelector("[data-feedback]");
    if (target.dataset.letter === word[0]) {
      locked = true;
      target.classList.add("caught");
      play("correct");
      confetti(16);
      const blank = body.querySelector("[data-blank]");
      blank.textContent = word[0];
      blank.classList.add("filled");
      feedback.innerHTML = bubble(`¡${word[0]} de ${word}!`, "success");
      ctx.announce(`¡Muy bien! ${word} empieza con ${word[0]}.`);
      await wait(1500);
      if (!body.isConnected) return;
      round++;
      if (round >= words.length) { cancelAnimationFrame(raf); ctx.finish(starsFor(mistakes, 1, 3)); return; }
      render();
      body.querySelector("#game-step").focus({ preventScroll: true });
    } else {
      mistakes++;
      play("wrong");
      target.classList.add("nope");
      target.disabled = true;
      feedback.innerHTML = bubble(`Esa es la ${target.dataset.letter}. Escucha otra vez: ${word.toLowerCase()}.`);
      ctx.announce(`Esa es la letra ${target.dataset.letter}. Prueba otra vez.`);
    }
  });
  render();
  last = performance.now();
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

/* ---------- 6. Teje el patrón ---------- */
function shapeSvg(index, size = 44) {
  const { id, color } = patternShapes[index];
  const s = { rombo: `<polygon points="22,3 41,22 22,41 3,22"/>`, triangulo: `<polygon points="22,4 41,39 3,39"/>`, cuadro: `<rect x="6" y="6" width="32" height="32" rx="3"/>`, circulo: `<circle cx="22" cy="22" r="18"/>` }[id];
  return `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true"><g fill="${color}" stroke="#2b1d12" stroke-width="2.5" stroke-linejoin="round">${s}</g></svg>`;
}
const bandHtml = (row, filled, active = -1) => `<div class="band">${row.map((shape, i) =>
  filled.has(i) ? `<span class="weave-cell ${i === active ? "pop" : ""}">${shapeSvg(shape)}</span>` :
  `<span class="weave-cell empty ${i === active ? "target" : ""}">?</span>`).join("")}</div>`;

function patternGame(ctx) {
  const { body } = ctx;
  let round = 0, mistakes = 0, filled, wrongHere = 0;
  const woven = [];

  const render = (justFilled = -1) => {
    const { row, missing } = patternRounds[round];
    const next = missing.find(i => !filled.has(i));
    const used = [...new Set(row)];
    const extra = patternShapes.map((_, i) => i).filter(i => !used.includes(i));
    const choices = [...used, ...extra].slice(0, Math.max(3, used.length + 1)).sort((a, b) => a - b);
    body.innerHTML = `${dots(patternRounds.length, round)}
      <div class="pattern-wrap">
        <div class="loom">
          <h2 id="game-step" tabindex="-1">¿Qué figura sigue?</h2>
          <p>Mira lo que se repite y completa la fila de la manta.</p>
          ${bandHtml(row, filled, next ?? justFilled)}
          <div class="shape-picks">${choices.map(i => `<button type="button" class="shape-pick" data-shape="${i}" aria-label="${patternShapes[i].label}">${shapeSvg(i, 56)}</button>`).join("")}</div>
          <div class="feedback" data-feedback></div>
        </div>
        <div class="manta-preview" aria-label="Tu manta: ${woven.length} filas tejidas">
          <p class="kicker">Tu manta</p>
          <div class="manta">${woven.map(r => bandHtml(r, new Set(r.keys()))).join("") || `<p class="manta-empty">Aquí aparecerán tus filas 🧶</p>`}</div>
        </div>
      </div>`;
  };
  const startRound = () => { filled = new Set(patternRounds[round].row.keys()); patternRounds[round].missing.forEach(i => filled.delete(i)); wrongHere = 0; render(); };

  body.addEventListener("click", async (event) => {
    const pick = event.target.closest("[data-shape]");
    if (!pick) return;
    const { row, missing } = patternRounds[round];
    const next = missing.find(i => !filled.has(i));
    if (next === undefined) return;
    const shape = Number(pick.dataset.shape);
    if (shape === row[next]) {
      filled.add(next);
      play("pop");
      if (filled.size === row.length) {
        render(next);
        play("correct");
        woven.push(row);
        body.querySelector("[data-feedback]").innerHTML = bubble("¡Fila tejida!", "success");
        ctx.announce("¡Fila tejida!");
        body.querySelectorAll(".shape-pick").forEach(b => { b.disabled = true; });
        await wait(1200);
        if (!body.isConnected) return;
        round++;
        if (round >= patternRounds.length) {
          ctx.finish(starsFor(mistakes, 1, 3), `<div class="manta final">${woven.map(r => bandHtml(r, new Set(r.keys()))).join("")}</div><p>¡Tejiste tu propia manta!</p>`);
          return;
        }
        startRound();
      } else {
        render(next);
        ctx.announce(`Muy bien, ${patternShapes[shape].label}. Falta otra figura.`);
      }
      body.querySelector(".shape-pick")?.focus({ preventScroll: true });
    } else {
      mistakes++; wrongHere++;
      play("wrong");
      shake(pick);
      const before = row.slice(0, next).map(i => patternShapes[i].label.split(" ")[0]).slice(-3).join(", ");
      const tip = wrongHere > 1 ? `Di en voz alta: ${before}... ¿qué sigue?` : "Esa figura no sigue. Mira el principio de la fila.";
      body.querySelector("[data-feedback]").innerHTML = bubble(tip);
      ctx.announce(tip);
    }
  });
  startRound();
}

/* ---------- 7. Ordena la historia ---------- */
function orderGame(ctx) {
  const { body } = ctx;
  let round = 0, mistakes = 0, slots, tray, locked;
  const labels = (n) => n === 3 ? ["Primero", "Después", "Al final"] : ["Primero", "Después", "Luego", "Al final"];

  const startRound = () => {
    const story = stories[round];
    slots = Array(story.steps.length).fill(null);
    locked = new Set();
    let order;
    do { order = shuffle([...story.steps.keys()]); } while (order.every((v, i) => v === i));
    tray = order;
    render();
  };
  const render = (message = "") => {
    const story = stories[round];
    const card = (step, where) => `<button type="button" class="story-card ${locked.has(step) ? "locked" : ""}" data-step="${step}" data-where="${where}" ${locked.has(step) ? "disabled" : ""}>
      ${picture(story.steps[step][0], "", "story-art")}<span>${escapeHtml(story.steps[step][1])}</span></button>`;
    body.innerHTML = `${dots(stories.length, round)}
      <div class="question"><h2 id="game-step" tabindex="-1">Historia ${peoples[story.people].name}: ¿qué pasó primero?</h2>
        <div class="tools">${listenButton("Escuchar", "Ordena la historia. " + story.steps.map(s => s[1]).join(". "))}</div></div>
      <p class="lead">Toca las escenas en orden, o arrástralas a su lugar.</p>
      <ol class="slots n${slots.length}">${slots.map((step, i) => `<li class="slot ${step !== null ? "full" : ""}" data-slot="${i}">
        <span class="slot-label">${i + 1}. ${labels(slots.length)[i]}</span>${step !== null ? card(step, `slot:${i}`) : `<span class="slot-empty" aria-hidden="true">＋</span>`}</li>`).join("")}</ol>
      <div class="tray">${tray.map(step => card(step, "tray")).join("")}</div>
      <div class="feedback" data-feedback>${message}</div>`;
    body.querySelectorAll(".tray .story-card").forEach(el => draggable(el, {
      targets: ".slot", onTap: () => place(Number(el.dataset.step)), onDrop: (slot) => place(Number(el.dataset.step), Number(slot.dataset.slot)),
    }));
    body.querySelectorAll(".slot .story-card:not(.locked)").forEach(el => el.addEventListener("click", () => unplace(Number(el.dataset.step))));
  };
  const place = (step, at) => {
    if (at === undefined || slots[at] !== null) at = slots.indexOf(null);
    if (at < 0) return;
    slots[at] = step;
    tray = tray.filter(s => s !== step);
    play("pop");
    if (slots.includes(null)) { render(); body.querySelector(".tray .story-card")?.focus({ preventScroll: true }); }
    else check();
  };
  const unplace = (step) => {
    const at = slots.indexOf(step);
    if (at < 0 || locked.has(step)) return;
    slots[at] = null;
    tray.push(step);
    render();
  };
  const check = async () => {
    const story = stories[round];
    if (slots.every((s, i) => s === i)) {
      slots.forEach(s => locked.add(s));
      render(bubble("¡Así pasó la historia!", "success"));
      play("correct"); confetti(24);
      ctx.announce("¡Muy bien! Así pasó la historia.");
      await wait(1700);
      if (!body.isConnected) return;
      round++;
      if (round >= stories.length) { ctx.finish(starsFor(mistakes, 0, 2)); return; }
      startRound();
      body.querySelector("#game-step").focus({ preventScroll: true });
    } else {
      mistakes++;
      play("wrong");
      slots.forEach((s, i) => { if (s === i) locked.add(s); });
      const wrong = slots.filter((s, i) => s !== i);
      slots = slots.map((s, i) => s === i ? s : null);
      tray = [...tray, ...wrong];
      const tip = story.hint ?? "Algunas escenas no van ahí. Las que quedaron fijas ya están bien.";
      render(bubble(tip));
      ctx.announce(tip);
    }
  };
  startRound();
}

export const engines = { quiz, catch: catchGame, sort: sortGame, memory: memoryGame, fishing: fishingGame, pattern: patternGame, order: orderGame };
