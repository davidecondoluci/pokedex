// se in index.html importo prima l'altro file JS
// qui avrò accesso alle variabili dell'altro file
const showPokemonButton = document.getElementById("show-pokemon");
const pokedex = document.getElementById("pokemon-container");
const typesContainer = document.getElementById("pokemon-types");

// variabile per tenere traccia del tipo selezionato
let selectedType = null;

// una funzione che prende in input la stringa con i tipi e ci ritorna
// una stringa con lo style del border e del box shadow
function cardBorder(types) {
  // divido la stringa dei tipi creando un array con 1 o 2 elementi (in base al pokemon)
  const typesArray = types.split(", ");
  let styling = `border-color: var(--${typesArray[0]}); `;
  if (typesArray[1]) {
    styling =
      styling + `box-shadow: inset 0px 0px 0px 4px var(--${typesArray[1]});`;
  }
  return styling;
}

// funzione per creare i badge dei tipi
function createTypeBadges(types) {
  const typesArray = types.split(", ");
  let badgesHTML = '<div class="pokemon-types">';
  for (const type of typesArray) {
    badgesHTML += `<span class="type-badge" style="background-color: var(--${type})">${type}</span>`;
  }
  badgesHTML += "</div>";
  return badgesHTML;
}

// creiamo una funzione che ci torni una stringa con dell'HTML
function createPokemonCard(data) {
  return `<div class="card">
        <img src="${data.image}"/>
        <span class="pokemon-name">${data.name}</span>
        ${createTypeBadges(data.type)}
    </div>`;
}

/**
 * displayPokemons è una funzione che prende la lista dei pokemon (array)
 * e per ognuno, chiama la funzione createPokemonCard,, la quale
 * prende come input i dati dei pokemon e ci torna una stringa
 * che contiene dell'HTML con all'interno i dati del singolo pokemon.
 * Poi unisce queste stringhe e le "RENDERIZZA" in pagina
 */
function displayPokemons(filterType = null) {
  const pokemonCardsArray = [];
  for (const pokemon of pokemonList) {
    // se c'è un filtro attivo, mostra solo i pokemon di quel tipo
    if (filterType) {
      if (pokemon.type.includes(filterType)) {
        pokemonCardsArray.push(createPokemonCard(pokemon));
      }
    } else {
      pokemonCardsArray.push(createPokemonCard(pokemon));
    }
  }
  pokedex.innerHTML = pokemonCardsArray.join("");
}

// funzione per ottenere tutti i tipi unici dei pokemon
function getAllPokemonTypes() {
  const allTypes = new Set();
  for (const pokemon of pokemonList) {
    const typesArray = pokemon.type.split(", ");
    for (const type of typesArray) {
      allTypes.add(type);
    }
  }
  return Array.from(allTypes).sort();
}

// funzione per creare i bottoni dei tipi
function createTypeButtons() {
  const types = getAllPokemonTypes();
  let buttonsHTML = `<button class="type-button type-button--all active" data-type="all">All</button>`;

  for (const type of types) {
    buttonsHTML += `<button class="type-button" data-type="${type}" style="background-color: var(--${type})">${type}</button>`;
  }

  typesContainer.innerHTML = buttonsHTML;

  // aggiungi event listener a tutti i bottoni
  const typeButtons = typesContainer.querySelectorAll(".type-button");
  typeButtons.forEach((button) => {
    button.addEventListener("click", handleTypeFilter);
  });
}

// funzione per gestire il click sui bottoni dei tipi
function handleTypeFilter(event) {
  const clickedType = event.target.dataset.type;

  // rimuovi la classe active da tutti i bottoni
  const allButtons = typesContainer.querySelectorAll(".type-button");
  allButtons.forEach((btn) => btn.classList.remove("active"));

  // aggiungi la classe active al bottone cliccato
  event.target.classList.add("active");

  // aggiorna il tipo selezionato e mostra i pokemon filtrati
  if (clickedType === "all") {
    selectedType = null;
  } else {
    selectedType = clickedType;
  }

  displayPokemons(selectedType);
}

// inizializza i bottoni dei tipi all'avvio
createTypeButtons();

showPokemonButton.addEventListener("click", () =>
  displayPokemons(selectedType)
);
