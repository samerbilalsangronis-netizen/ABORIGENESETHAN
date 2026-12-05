import { games, peoples, sources } from "./content.js";
import { confetti, isMuted, play, setMuted } from "./efectos.js";
import { engines } from "./juegos.js";
import { listenButton, stopListening } from "./narracion.js";

const main = document.querySelector("main");
const scenery = document.querySelector("#scenery");
const announcement = document.querySelector("#announcement");
const progressKey = "aborigenes-ethan-recorrido-v1";
const starsKey = "aborigenes-ethan-estrellas-v1";
const lessonIds = Object.keys(peoples);
const gameIds = Object.keys(games);
const validProgress = [...lessonIds, ...gameIds];
let progress = new Set();
let stars = {};
let sceneKey = "";
let cleanup = null;
let gameMemory = { id: null, data: {} };

try {
  const saved = JSON.parse(localStorage.getItem(progressKey));
  if (Array.isArray(saved)) progress = new Set(saved.filter(id => validProgress.includes(id)));
  const savedStars = JSON.parse(localStorage.getItem(starsKey));
  if (savedStars && typeof savedStars === "object") {
    for (const id of gameIds) if (Number.isInteger(savedStars[id])) stars[id] = Math.min(3, Math.max(0, savedStars[id]));
  }
} catch {
  // La web funciona aunque el navegador no permita guardar datos.
}

function save() {
  try {
    localStorage.setItem(progressKey, JSON.stringify([...progress]));
    localStorage.setItem(starsKey, JSON.stringify(stars));
  } catch {
    // Sin almacenamiento, el avance dura solo esta visita.
  }
}

function complete(id, earned) {
  progress.add(id);
  if (earned) stars[id] = Math.max(stars[id] ?? 0, earned);
  save();
}

const totalStars = () => Object.values(stars).reduce((a, b) => a + b, 0);
const emoji = (value, className = "") => `<span class="${className}" aria-hidden="true">${value}</span>`;
const link = (label, href, style = "secondary") => `<a class="btn ${style}" href="${href}">${label}</a>`;
const back = (label, href) => `<a class="breadcrumb" href="${href}">← ${label}</a>`;
const starRow = (count, max = 3) => `<span class="stars" aria-label="${count} de ${max} estrellas">${Array.from({ length: max }, (_, i) => `<i class="${i < count ? "on" : ""}">★</i>`).join("")}</span>`;

/* ---------- tarjetas ---------- */
function lessonCards() {
  return `<div class="cards lessons">${Object.entries(peoples).map(([id, people]) =>
    `<a class="card lesson-card ${people.color}" href="#leccion/${id}/1">
      <span class="cover-wrap"><img class="cover" src="./art/escena-${id}.webp" alt="" decoding="async" loading="lazy">
        ${progress.has(id) ? `<span class="stamp-mini" aria-hidden="true">✓</span>` : ""}</span>
      <span class="card-body"><span class="kicker">📍 ${people.area}</span>
        <h3>${people.name}</h3><span class="card-text">${people.intro}</span>
        <span class="card-cta">${progress.has(id) ? "✓ Volver a explorar" : "Explorar →"}</span>
      </span>
    </a>`).join("")}</div>`;
}

function gameCards() {
  return `<div class="cards games">${Object.entries(games).map(([id, game]) =>
    `<a class="card game-card ${game.color}" href="#juego/${id}">
      <span class="game-art"><img src="./art/${game.art}.webp" alt="" decoding="async" loading="lazy">${emoji(game.icon, "game-badge")}</span>
      <span class="card-body"><h3>${game.name}</h3><span class="card-text">${game.description}</span>
        <span class="card-cta">${stars[id] ? starRow(stars[id]) : "¡Jugar! →"}</span>
      </span>
    </a>`).join("")}</div>`;
}

function home() {
  return `<section class="hero">
    <div class="hero-copy"><p class="eyebrow">Venezuela · Primer grado</p>
      <h1>Explora con <span>Ethan</span></h1>
      <p>¡Hola! Viaja conmigo a conocer los pueblos originarios de Venezuela.</p>
      <div class="actions hero-actions">
        ${link(`${emoji("🧭")} ¡Vamos a explorar!`, "#viaje/wayuu", "gold big")}
        ${link(`${emoji("🎮")} Jugar`, "#jugar", "primary big")}
        ${listenButton("Escuchar a Ethan", "", true)}
      </div>
      <p class="hero-stars">${emoji("⭐")} Tienes <b>${totalStars()}</b> estrellas · <a href="#progreso">Ver mi pasaporte</a></p>
    </div>
  </section>
  <section class="panel">
    <div class="section-head"><h2>Elige tu aventura</h2><p>Cuatro pueblos, cuatro historias.</p></div>${lessonCards()}
  </section>
  <section class="panel">
    <div class="section-head"><h2>¡A jugar!</h2><p>Gana hasta 3 estrellas en cada juego.</p></div>${gameCards()}
  </section>`;
}

/* ---------- mapa y viaje ---------- */
const lessonArt = {
  warao: ["delta", "escena-warao", "relato-pesca", "relato-vestido", "relato-canal"],
  wayuu: ["guajira", "escena-wayuu", "relato-cosecha", "relato-mantas", "escena-wayuu"],
  pemon: ["sabana", "escena-pemon", "relato-budare", "mesa", "escena-pemon"],
};
const pins = { humogrias: [22, 47], wayuu: [19.1, 19.1], warao: [78.5, 35.6], pemon: [79.1, 61.9] };
const stops = [
  { id: "wayuu", title: "Entre cactus y tejidos" },
  { id: "humogrias", title: "El valle de los humogrías" },
  { id: "warao", title: "Por los canales del Orinoco" },
  { id: "pemon", title: "Entre tepuyes" },
];
const tourPath = (id) => `#viaje/${id}`;

function routeMap(current, compact = false) {
  const landscapes = { humogrias: "valle-humogrias", wayuu: "guajira", warao: "delta", pemon: "sabana" };
  return `<div class="map tour-map${compact ? " compact-map" : ""}">
    <img src="./art/mapa.svg" alt="Mapa de Venezuela">
    <svg class="route-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M19.1 19.1 Q13 36 22 47 C36 55 57 20 78.5 35.6 Q90 49 79.1 61.9" vector-effect="non-scaling-stroke"/>
    </svg>
    ${stops.map(({ id }, index) => {
      const [x, y] = pins[id];
      return `<a class="tour-pin ${progress.has(id) ? "visited" : ""}" style="left:${x}%;top:${y}%" href="${tourPath(id)}"
        aria-label="Parada ${index + 1}, ${peoples[id].area}" ${id === current ? 'aria-current="step"' : ""}><img src="./art/${landscapes[id]}.webp" alt=""><b>${progress.has(id) ? "✓" : index + 1}</b><span>${peoples[id].area}</span></a>`;
    }).join("")}
  </div>`;
}

function explore() {
  return `<section class="panel">
    <div class="page-head"><h1>Explora el mapa</h1><p>Toca un paisaje para viajar con Ethan.</p></div>
    ${routeMap()}
    <div class="actions map-actions">${link("🧭 Iniciar el viaje →", tourPath(stops[0].id), "gold big")}</div>
    ${lessonCards()}
  </section>`;
}

function tour(id) {
  const index = stops.findIndex(stop => stop.id === id);
  const stop = stops[index];
  if (!stop) {
    return `<section class="scene-stage"><article class="panel focus-card tour-card">
      ${back("Mapa", "#explorar")}
      <p class="big-emoji" aria-hidden="true">🎉</p>
      <h1>¡Completaste el viaje!</h1>
      <p>Visitaste La Guajira, La Grita, el delta del Orinoco y la Gran Sabana.</p>
      ${routeMap(null, true)}
      <div class="actions">${link("🎮 ¡A jugar!", "#jugar", "gold big")}${link("Volver al mapa", "#explorar")}</div>
    </article></section>`;
  }
  const people = peoples[id];
  const next = stops[index + 1];
  const previous = stops[index - 1];
  return `<section class="scene-stage tour-stage"><article class="panel focus-card tour-card">
    ${back("Mapa", "#explorar")}
    <div class="tour-progress" aria-hidden="true">${stops.map((_, i) => `<i class="${i <= index ? "on" : ""}"></i>`).join("")}</div>
    <p class="eyebrow">Parada ${index + 1} de ${stops.length}</p>
    <h1>${people.area}</h1>
    <p class="tour-subtitle">${stop.title} · Pueblo ${people.name}</p>
    <p>${people.intro}</p>
    ${routeMap(id, true)}
    <div class="actions tour-actions">
      ${link("📖 Ver la historia", `#leccion/${id}/1/viaje`, "primary")}
      ${next ? link("Siguiente parada →", tourPath(next.id), "gold") : link("Terminar el viaje →", tourPath("fin"), "gold")}
    </div>
    ${previous ? `<a class="tour-previous" href="${tourPath(previous.id)}">← Parada anterior</a>` : ""}
  </article></section>`;
}

/* ---------- lección ---------- */
function lesson(id, sceneIndex, source) {
  const people = peoples[id];
  const [topic, title, description, icon, , imageDescription] = people.scenes[sceneIndex];
  const last = sceneIndex === people.scenes.length - 1;
  const suffix = source ? `/${source}` : "";
  const lessonPath = (page) => `#leccion/${id}/${page}${suffix}`;
  const fromGame = source?.startsWith("juego-") && gameIds.includes(source.slice(6)) ? source.slice(6) : null;
  const backLink = source === "viaje" ? back("Volver al viaje", tourPath(id)) : fromGame ? back(`Volver a ${games[fromGame].name}`, `#juego/${fromGame}`) : back("Mapa", "#explorar");
  const finish = fromGame ? link("Volver al juego →", `#juego/${fromGame}`, "gold")
    : `<button type="button" class="btn gold" data-action="finish-lesson:${id}">${source === "viaje" ? "Volver al viaje →" : "¡Terminé! Ganar sello ✓"}</button>`;
  return `<section class="scene-stage lesson-stage">
    <article class="lesson-overlay">
      ${backLink}
      <p class="eyebrow">Pueblo ${people.name} · ${people.area}</p>
      <div class="lesson-bar" role="progressbar" aria-label="Avance de la historia" aria-valuemin="1" aria-valuemax="${people.scenes.length}" aria-valuenow="${sceneIndex + 1}"><i style="width:${((sceneIndex + 1) / people.scenes.length) * 100}%"></i></div>
      <nav class="steps" aria-label="Páginas de la lección">${people.scenes.map(([label], index) =>
        `<a href="${lessonPath(index + 1)}" aria-label="Página ${index + 1}, ${label}" ${index === sceneIndex ? 'aria-current="step"' : ""} class="${index < sceneIndex ? "seen" : ""}">${index + 1}</a>`).join("")}</nav>
      ${imageDescription ? `<p class="sr-only">${imageDescription}</p>` : ""}
      <div class="lesson-copy"><span class="kicker"><span aria-hidden="true">${icon}</span> ${topic}</span><h1 id="scene-title" tabindex="-1">${title}</h1><p>${description}</p></div>
      <div class="actions lesson-controls">
        ${listenButton("Escuchar", title + ". " + description)}
        ${sceneIndex > 0 ? link("←", lessonPath(sceneIndex), "secondary round") : ""}
        ${last ? finish : link("Siguiente →", lessonPath(sceneIndex + 2), "gold")}
      </div>
    </article>
  </section>`;
}

/* ---------- juegos ---------- */
function gameShell(id) {
  const game = games[id];
  return `<div class="scene-stage game-stage"><section class="panel board ${game.color}-tint" data-game="${id}">
    <div class="board-head">${back("Juegos", "#jugar")}
      <h1 class="activity-name">${emoji(game.icon, "title-icon")} ${game.name}</h1>
      ${stars[id] ? `<span class="best">Récord ${starRow(stars[id])}</span>` : ""}</div>
    <div class="game-body" data-body></div>
  </section></div>`;
}

const cheers = ["¡Lo lograste!", "¡Muy bien!", "¡Excelente trabajo!"];
function mountGame(id) {
  const game = games[id];
  const body = main.querySelector("[data-body]");
  if (gameMemory.id !== id) gameMemory = { id, data: {} };
  const ctx = {
    id, game, body, memory: gameMemory.data, announce,
    finish(earned, extra = "") {
      cleanup?.();
      cleanup = null;
      complete(id, earned);
      play("win");
      confetti();
      const others = gameIds.filter(g => g !== id && !stars[g]);
      const suggestion = others[0] ?? gameIds[(gameIds.indexOf(id) + 1) % gameIds.length];
      body.innerHTML = `<div class="win">
        <img class="win-ethan" src="./art/ethan-celebra.webp" alt="">
        <div class="win-stars" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < earned ? "on" : ""}" style="animation-delay:${.2 + i * .25}s">★</i>`).join("")}</div>
        <h2 id="game-step" tabindex="-1">${cheers[earned - 1]}</h2>
        <p>Ganaste ${earned} de 3 estrellas en ${game.name}.</p>
        ${extra}
        <div class="actions center">
          <button type="button" class="btn gold big" data-action="replay">↻ Jugar otra vez</button>
          ${link(`${games[suggestion].icon} ${games[suggestion].name}`, `#juego/${suggestion}`, "primary big")}
          ${link("Todos los juegos", "#jugar")}
        </div></div>`;
      announce(`${cheers[earned - 1]} Ganaste ${earned} de 3 estrellas.`);
      body.querySelector("#game-step").focus({ preventScroll: true });
      body.closest(".board")?.scrollIntoView({ block: "start", behavior: "smooth" });
    },
  };
  cleanup = engines[game.type](ctx) || null;
}

/* ---------- logros ---------- */
function progressView() {
  const done = lessonIds.filter(id => progress.has(id)).length;
  const max = gameIds.length * 3;
  return `<section class="panel">
    <div class="page-head"><h1>Mi pasaporte</h1><p>Gana un sello en cada historia y estrellas en cada juego.</p></div>
    <div class="passport">${lessonIds.map(id => `<a class="stamp ${progress.has(id) ? "got" : ""}" href="#leccion/${id}/1">
      <span class="stamp-img"><img src="./art/sello-${id}.webp" alt=""></span>
      <b>${peoples[id].name}</b><small>${progress.has(id) ? "✓ Sello ganado" : "Por descubrir"}</small></a>`).join("")}</div>
    <div class="score-row"><p class="hud-pill big">📖 Sellos: <b>${done}</b> / ${lessonIds.length}</p><p class="hud-pill big">⭐ Estrellas: <b>${totalStars()}</b> / ${max}</p></div>
    <div class="meter" role="progressbar" aria-label="Estrellas ganadas" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${totalStars()}"><i style="width:${(totalStars() / max) * 100}%"></i></div>
    <div class="section-head"><h2>Mis juegos</h2></div>
    <ul class="score-list">${gameIds.map(id => `<li><a href="#juego/${id}">${emoji(games[id].icon)}<span>${games[id].name}</span>${starRow(stars[id] ?? 0)}</a></li>`).join("")}</ul>
  </section>`;
}

function guide() {
  return `<section class="panel guide">
    <div class="page-head"><h1>Guía docente</h1><p>Pueblos originarios de Venezuela · Primer grado</p></div>
    <section><h2>Cómo usar la web</h2><p>Abre una historia, escucha cada escena y conversa sobre sus detalles. Después, invita al grupo a jugar con lo que vio.</p>
      <ul><li>Relacionar un paisaje con una vivienda o lugar de reunión.</li><li>Distinguir alimentos, objetos y prendas en su contexto.</li><li>Reconocer que los pueblos originarios siguen presentes en Venezuela.</li></ul>
      <h3>Los juegos</h3>
      <ul>
        <li><b>¿Qué ves?</b> y <b>Reto del explorador</b>: comprensión y vocabulario, con pistas y enlace a la lección.</li>
        <li><b>Atrapa los alimentos</b>: coordinación ojo-mano y discriminación (alimento / no alimento).</li>
        <li><b>¿De qué pueblo es?</b>: clasificar objetos según la historia de cada pueblo.</li>
        <li><b>Pesca de letras</b>: conciencia fonológica, sonido inicial de palabras.</li>
        <li><b>Teje el patrón</b>: patrones y figuras geométricas inspirados en la manta wayúu.</li>
        <li><b>Ordena la historia</b> y <b>Memoria</b>: secuencias temporales y atención.</li>
      </ul>
      <p>Para conversar: ¿qué detalle de la historia te ayudó a elegir?</p>
      <div class="actions">${link("Abrir historias", "#explorar")}${link("Abrir juegos", "#jugar")}</div>
    </section>
    <section><h2>Fuentes</h2><p>Las imágenes son ilustraciones educativas. La piedra de moler de la lección humogría es una representación de su uso. La referencia histórica procede de la crónica local de Macario Sandoval. El mapa indica lugares aproximados de las historias.</p>
      <ul>${sources.map(([title, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a></li>`).join("")}
      <li><a href="https://github.com/johan/world.geo.json" target="_blank" rel="noopener noreferrer">World GeoJSON · Contorno del mapa</a></li></ul>
    </section>
    <section><h2>Dispositivos compartidos</h2>
      <p>El avance se guarda en este navegador. Puedes reiniciarlo si otro estudiante va a comenzar.</p>
      <div class="actions">${`<button type="button" class="btn secondary" data-action="reset">Reiniciar los logros</button>`}</div>
    </section>
  </section>`;
}

/* ---------- rutas ---------- */
function route() {
  const [page = "inicio", id, number, source] = (location.hash.slice(1) || "inicio").split("/");
  return { page, id, scene: Number(number) - 1, source };
}

const sceneLabels = {
  humogrias: "Ilustración de La Grita entre las montañas andinas.",
  warao: "Familia Warao en una canoa junto a una casa sobre postes, en el delta del Orinoco.",
  wayuu: "Una tejedora Wayúu le muestra su trabajo a una niña a la sombra de una enramada.",
  pemon: "Una familia Pemón comparte casabe al pie de los tepuyes de la Gran Sabana.",
};
const gameScenes = { identificar: "humogrias", atrapa: "warao", clasifica: "wayuu", memoria: "pemon", pesca: "warao", patron: "wayuu", ordenar: "pemon", reto: "pemon" };

function updateScenery(page, id, index) {
  let scene = page === "inicio" ? "ethan" : "warao";
  if (page === "leccion" && lessonIds.includes(id)) scene = id;
  if (page === "viaje") scene = lessonIds.includes(id) ? id : "pemon";
  if (page === "jugar") scene = "wayuu";
  if (page === "progreso" || page === "guia") scene = "pemon";
  if (page === "juego" && gameIds.includes(id)) scene = gameScenes[id];
  const lessonScene = page === "leccion" && peoples[id]?.scenes[index];
  const art = lessonScene ? lessonScene[4] || lessonArt[id]?.[index] || `escena-${id}` : `escena-${scene}`;
  document.body.classList.toggle("reading-lesson", Boolean(lessonScene));
  document.body.dataset.page = page;
  if (art === sceneKey) return;
  sceneKey = art;
  scenery.className = `scenery scenery-${scene}`;
  scenery.innerHTML = `<img src="./art/${art}.webp" alt="">`;
}

function render() {
  stopListening();
  cleanup?.();
  cleanup = null;
  const { page, id, scene, source } = route();
  let view;
  let active = page;
  if (page === "explorar") view = explore();
  else if (page === "viaje") {
    view = tour(lessonIds.includes(id) || id === "fin" ? id : stops[0].id);
    active = "explorar";
  } else if (page === "jugar") view = `<section class="panel"><div class="page-head with-ethan"><img class="head-ethan" src="./art/ethan-saluda.webp" alt=""><div><h1>¡A jugar!</h1><p>Elige un juego. Gana hasta 3 estrellas en cada uno.</p></div></div>${gameCards()}</section>`;
  else if (page === "progreso") view = progressView();
  else if (page === "guia") view = guide();
  else if (page === "leccion" && lessonIds.includes(id) && Number.isInteger(scene) && peoples[id].scenes[scene]) {
    view = lesson(id, scene, source);
    active = "explorar";
  } else if (page === "juego" && gameIds.includes(id)) {
    view = gameShell(id);
    active = "jugar";
  } else {
    view = home();
    active = "inicio";
  }
  updateScenery(page, id, scene);
  main.innerHTML = view;
  if (page === "juego" && gameIds.includes(id)) mountGame(id);
  if (page === "viaje" && sceneLabels[id]) {
    const summary = document.createElement("p");
    summary.className = "sr-only";
    summary.textContent = sceneLabels[id];
    main.prepend(summary);
  }
  document.querySelectorAll(".nav a").forEach(anchor => {
    if (anchor.hash === `#${active}`) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  });
}

function announce(message) {
  announcement.textContent = "";
  requestAnimationFrame(() => { announcement.textContent = message; });
}

function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = message;
  document.body.append(el);
  setTimeout(() => el.remove(), 3200);
}

main.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action]");
  if (!control) return;
  const [action, value] = control.dataset.action.split(":");
  const { source } = route();
  if (action === "reset" && window.confirm("¿Quieres borrar el avance guardado en este navegador?")) {
    progress.clear();
    stars = {};
    save();
    location.hash = "progreso";
  } else if (action === "finish-lesson") {
    const isNew = !progress.has(value);
    complete(value);
    if (isNew) { play("win"); confetti(); toast(`¡Ganaste el sello ${peoples[value].name}! 🏅`); }
    location.hash = source === "viaje" ? tourPath(value) : "progreso";
  } else if (action === "replay") {
    gameMemory = { id: null, data: {} };
    render();
    main.querySelector("#game-step")?.focus({ preventScroll: true });
  }
});

function navigate() {
  const { page, id, source } = route();
  const keepGame = (page === "juego" && id === gameMemory.id) || (page === "leccion" && source === `juego-${gameMemory.id}`);
  if (!keepGame) gameMemory = { id: null, data: {} };
  announce("");
  render();
  window.scrollTo(0, 0);
  (main.querySelector("#scene-title") ?? main).focus({ preventScroll: true });
}

const soundToggle = document.querySelector("[data-sound]");
const paintSound = () => {
  soundToggle.setAttribute("aria-pressed", String(!isMuted()));
  soundToggle.classList.toggle("muted", isMuted());
  soundToggle.setAttribute("aria-label", isMuted() ? "Activar sonidos" : "Silenciar sonidos");
};
soundToggle.addEventListener("click", () => { setMuted(!isMuted()); paintSound(); play("pop"); });
paintSound();

document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", navigate);
render();
