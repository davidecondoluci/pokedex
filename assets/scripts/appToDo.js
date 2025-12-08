// se in index.html importo prima l'altro file JS
// qui avrò accesso alle variabili dell'altro file
const pokedex = document.getElementById("pokemon-container");
const typesContainer = document.getElementById("pokemon-types");

// variabile per tenere traccia del tipo selezionato
let selectedType = null;

// funzione per creare i badge dei tipi
function createTypeBadges(types) {
  const typesArray = types.split(", ");
  let badgesHTML = '<div class="flex gap-1 flex-wrap justify-center">';
  for (const type of typesArray) {
    badgesHTML += `<span class="w-16 py-1 border border-black/20 rounded-md text-[0.65rem] uppercase tracking-wider font-normal text-white text-center" style="background-color: var(--${type})">${type}</span>`;
  }
  badgesHTML += "</div>";
  return badgesHTML;
}

// creiamo una funzione che ci torni una stringa con dell'HTML
function createPokemonCard(data) {
  return `<div class="bg-gradient-to-b from-white from-50% to-[#EFEFEF] to-50% rounded-2xl p-4 lg:p-5 xl:p-6 flex flex-col items-center relative transition-all duration-200 shadow-md hover:-translate-y-1 hover:shadow-lg group">
        <img src="${
          data.image
        }" class="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 object-contain transition-transform duration-200 group-hover:scale-110"/>
        <span class="font-['Roboto',sans-serif] text-sm md:text-base lg:text-lg text-[#333] mt-2 mb-1 capitalize font-medium">${
          data.name
        }</span>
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
  let buttonsHTML = `<button class="type-button w-24 py-1 rounded-md cursor-pointer font-['Roboto',sans-serif] font-normal uppercase tracking-wide transition-all duration-200 text-sm text-white bg-gray-500 hover:opacity-100 hover:scale-105 border border-black/20" data-type="all">All</button>`;

  for (const type of types) {
    buttonsHTML += `<button class="type-button w-24 py-1 rounded-md cursor-pointer font-['Roboto',sans-serif] font-normal uppercase tracking-wide transition-all duration-200 text-sm opacity-70 hover:opacity-100 hover:scale-105 text-white border border-black/20" data-type="${type}" style="background-color: var(--${type})">${type}</button>`;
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

  // rimuovi lo stile active da tutti i bottoni
  const allButtons = typesContainer.querySelectorAll(".type-button");
  allButtons.forEach((btn) => {
    btn.style.opacity = "0.7";
    btn.style.transform = "scale(1)";
  });

  // aggiungi lo stile active al bottone cliccato
  event.target.style.opacity = "1";
  event.target.style.transform = "scale(1.05)";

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

// Carica i pokemon all'avvio
displayPokemons(selectedType);
