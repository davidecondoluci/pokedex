// pokemon-list.js viene caricato prima di questo file,
// quindi qui abbiamo accesso alla variabile pokemonList
const pokedex = document.getElementById("pokemon-container");
const typesContainer = document.getElementById("pokemon-types");
const searchInput = document.getElementById("search");
const resultCount = document.getElementById("result-count");

const detail = {
  number: document.getElementById("detail-number"),
  image: document.getElementById("detail-image"),
  name: document.getElementById("detail-name"),
  types: document.getElementById("detail-types"),
  text: document.getElementById("detail-text"),
  height: document.getElementById("detail-height"),
  weight: document.getElementById("detail-weight"),
  stats: document.getElementById("detail-stats"),
};

const ARTWORK_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";
const API_URL = "https://pokeapi.co/api/v2/";

// nomi da mostrare per i casi particolari
const DISPLAY_NAMES = {
  "nidoran-f": "nidoran ♀",
  "nidoran-m": "nidoran ♂",
  "mr-mime": "mr. mime",
  farfetchd: "farfetch'd",
};

const STAT_LABELS = {
  hp: "PS",
  attack: "Att",
  defense: "Dif",
  "special-attack": "Att.Sp",
  "special-defense": "Dif.Sp",
  speed: "Vel",
};

// stato dell'app
let selectedType = null;
let searchTerm = "";
let visiblePokemons = [...pokemonList];
let selectedId = pokemonList[0].id;
let currentCry = null;
const detailsCache = new Map();

function getTypes(pokemon) {
  return pokemon.type.split(", ");
}

function displayName(pokemon) {
  return DISPLAY_NAMES[pokemon.name] || pokemon.name;
}

function formatNumber(id) {
  return "#" + String(id).padStart(3, "0");
}

// funzione per creare i badge dei tipi
function createTypeBadges(types) {
  return types
    .map((type) => `<span class="type-badge" style="background-color: var(--${type})">${type}</span>`)
    .join("");
}

// creiamo una funzione che ci torni una stringa con dell'HTML
function createPokemonCard(data) {
  const name = displayName(data);
  const dots = getTypes(data)
    .map((type) => `<span style="background-color: var(--${type})" title="${type}"></span>`)
    .join("");
  return `<button type="button" class="pokemon-card${data.id === selectedId ? " selected" : ""}" data-id="${data.id}" aria-label="${formatNumber(data.id)} ${name}">
      <span class="card-number">${formatNumber(data.id)}</span>
      <img src="${data.image}" alt="" loading="lazy" />
      <span class="card-name">${name}</span>
      <span class="card-types">${dots}</span>
    </button>`;
}

/**
 * Filtra la lista dei pokemon per tipo e ricerca, poi per ognuno
 * chiama createPokemonCard e "RENDERIZZA" le card in pagina
 */
function displayPokemons() {
  const term = searchTerm.trim().toLowerCase().replace(/^#/, "");
  visiblePokemons = pokemonList.filter((pokemon) => {
    if (selectedType && !getTypes(pokemon).includes(selectedType)) return false;
    if (!term) return true;
    return (
      pokemon.name.includes(term) ||
      displayName(pokemon).includes(term) ||
      String(pokemon.id) === term.replace(/^0+/, "")
    );
  });

  pokedex.innerHTML = visiblePokemons.map(createPokemonCard).join("");
  resultCount.textContent = visiblePokemons.length
    ? `${visiblePokemons.length} Pokémon trovati`
    : "Nessun Pokémon trovato";
}

// funzione per ottenere tutti i tipi unici dei pokemon
function getAllPokemonTypes() {
  const allTypes = new Set();
  for (const pokemon of pokemonList) {
    getTypes(pokemon).forEach((type) => allTypes.add(type));
  }
  return Array.from(allTypes).sort();
}

// funzione per creare i bottoni dei tipi
function createTypeButtons() {
  let buttonsHTML = `<button type="button" class="type-button active" data-type="all" style="background-color:#555">tutti</button>`;
  for (const type of getAllPokemonTypes()) {
    buttonsHTML += `<button type="button" class="type-button" data-type="${type}" style="background-color: var(--${type})">${type}</button>`;
  }
  typesContainer.innerHTML = buttonsHTML;
}

// funzione per gestire il click sui bottoni dei tipi
function handleTypeFilter(event) {
  const button = event.target.closest(".type-button");
  if (!button) return;

  typesContainer.querySelectorAll(".type-button").forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");

  selectedType = button.dataset.type === "all" ? null : button.dataset.type;
  displayPokemons();
}

// ===== Schermo di dettaglio =====

async function fetchDetails(id) {
  if (detailsCache.has(id)) return detailsCache.get(id);
  const [pokemonRes, speciesRes] = await Promise.all([
    fetch(`${API_URL}pokemon/${id}`),
    fetch(`${API_URL}pokemon-species/${id}`),
  ]);
  if (!pokemonRes.ok || !speciesRes.ok) throw new Error("Risposta API non valida");
  const pokemon = await pokemonRes.json();
  const species = await speciesRes.json();

  const entries = species.flavor_text_entries;
  const entry =
    entries.find((e) => e.language.name === "it") || entries.find((e) => e.language.name === "en");

  const details = {
    height: pokemon.height / 10, // decimetri -> metri
    weight: pokemon.weight / 10, // ettogrammi -> kg
    stats: pokemon.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
    cry: pokemon.cries && (pokemon.cries.legacy || pokemon.cries.latest),
    text: entry ? entry.flavor_text.replace(/[\n\f\r]+/g, " ") : "",
  };
  detailsCache.set(id, details);
  return details;
}

function renderStats(stats) {
  detail.stats.innerHTML = stats
    .map((s) => {
      const percent = Math.min(100, Math.round((s.value / 160) * 100));
      return `<span>${STAT_LABELS[s.name] || s.name}</span><span>${s.value}</span><div class="stat-bar"><span style="width:${percent}%"></span></div>`;
    })
    .join("");
}

function blinkLens() {
  const lens = document.querySelector(".lens");
  lens.classList.remove("blink");
  void lens.offsetWidth; // riavvia l'animazione
  lens.classList.add("blink");
}

// scorre solo il riquadro della lista (non tutta la pagina) per mostrare la card
function scrollListTo(card) {
  const list = pokedex.closest(".list-screen");
  const listRect = list.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  if (cardRect.top < listRect.top) {
    list.scrollBy({ top: cardRect.top - listRect.top - 8, behavior: "smooth" });
  } else if (cardRect.bottom > listRect.bottom) {
    list.scrollBy({ top: cardRect.bottom - listRect.bottom + 8, behavior: "smooth" });
  }
}

async function selectPokemon(id, { scroll = true } = {}) {
  const pokemon = pokemonList.find((p) => p.id === id);
  if (!pokemon) return;
  selectedId = id;

  // evidenzia la card selezionata
  pokedex.querySelectorAll(".pokemon-card").forEach((card) => {
    const isSelected = Number(card.dataset.id) === id;
    card.classList.toggle("selected", isSelected);
    if (isSelected && scroll) scrollListTo(card);
  });

  // dati che abbiamo già in locale
  detail.number.textContent = formatNumber(id);
  detail.name.textContent = displayName(pokemon);
  detail.image.alt = displayName(pokemon);
  detail.image.onerror = () => {
    detail.image.onerror = null;
    detail.image.src = pokemon.image; // fallback allo sprite piccolo
  };
  detail.image.src = ARTWORK_URL + id + ".png";
  detail.image.classList.remove("pop");
  void detail.image.offsetWidth;
  detail.image.classList.add("pop");
  detail.types.innerHTML = createTypeBadges(getTypes(pokemon));
  blinkLens();

  // dati dalla PokéAPI
  detail.text.textContent = "Caricamento dati…";
  detail.height.textContent = "—";
  detail.weight.textContent = "—";
  detail.stats.innerHTML = "";
  try {
    const info = await fetchDetails(id);
    if (selectedId !== id) return; // nel frattempo è stato selezionato un altro pokemon
    detail.text.textContent = info.text;
    detail.height.textContent = info.height.toLocaleString("it-IT") + " m";
    detail.weight.textContent = info.weight.toLocaleString("it-IT") + " kg";
    renderStats(info.stats);
  } catch (error) {
    if (selectedId !== id) return;
    detail.text.textContent = "Dati non disponibili (sei offline?).";
  }
}

// passa al pokemon precedente/successivo tra quelli visibili
function step(direction) {
  const list = visiblePokemons.length ? visiblePokemons : pokemonList;
  const index = list.findIndex((p) => p.id === selectedId);
  const next = index === -1 ? 0 : (index + direction + list.length) % list.length;
  selectPokemon(list[next].id);
}

async function playCry() {
  const led = document.getElementById("speaker-led");
  try {
    const info = await fetchDetails(selectedId);
    if (!info.cry) return;
    if (currentCry) currentCry.pause();
    currentCry = new Audio(info.cry);
    currentCry.volume = 0.4;
    led.classList.add("on");
    currentCry.addEventListener("ended", () => led.classList.remove("on"));
    await currentCry.play();
  } catch (error) {
    led.classList.remove("on");
  }
}

// ===== Event listener =====
typesContainer.addEventListener("click", handleTypeFilter);

pokedex.addEventListener("click", (event) => {
  const card = event.target.closest(".pokemon-card");
  if (!card) return;
  selectPokemon(Number(card.dataset.id), { scroll: false });

  // su mobile lo schermo è più in alto: se non si vede, ci torniamo
  const screen = document.getElementById("detail-screen");
  if (screen.getBoundingClientRect().bottom < 0) {
    screen.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  displayPokemons();
});

document.querySelectorAll(".dpad-btn").forEach((btn) => {
  btn.addEventListener("click", () => step(Number(btn.dataset.step)));
});

document.getElementById("cry-btn").addEventListener("click", playCry);

document.addEventListener("keydown", (event) => {
  if (event.target === searchInput) return;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    step(1);
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    step(-1);
  }
});

// ===== Avvio =====
createTypeButtons();
displayPokemons();
selectPokemon(selectedId, { scroll: false });
