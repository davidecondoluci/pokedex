// se in index.html importo prima l'altro file JS
// qui avrò accesso alle variabili dell'altro file
const showPokemonButton = document.getElementById("show-pokemon");
const pokedex = document.getElementById("pokemon-container");

// una funzione che prende in input la stringa con i tipi e ci ritorna
// una stringa con lo style del border e del box shadow
function cardBorder(types) {
    // divido la stringa dei tipi creando un array con 1 o 2 elementi (in base al pokemon)
    const typesArray = types.split(", ")
    let styling = `border-color: var(--${typesArray[0]}); `
    if(typesArray[1]) {
        styling = styling + `box-shadow: inset 0px 0px 0px 4px var(--${typesArray[1]});`
    }
    return styling
}

// creiamo una funzione che ci torni una stringa con dell'HTML
function createPokemonCard(data) {
    return `<div class="card" 
        style="${cardBorder(data.type)}">
        <img src="${data.image}"/>
        <span>${data.name}</span>
        <span>${data.type}</span>
    </div>`
}

/**
 * displayPokemons è una funzione che prende la lista dei pokemon (array)
 * e per ognuno, chiama la funzione createPokemonCard,, la quale
 * prende come input i dati dei pokemon e ci torna una stringa 
 * che contiene dell'HTML con all'interno i dati del singolo pokemon.
 * Poi unisce queste stringhe e le "RENDERIZZA" in pagina
 */
function displayPokemons() {
    const pokemonCardsArray = []
    for(const pokemon of pokemonList) {
        pokemonCardsArray.push(createPokemonCard(pokemon))
    }
    pokedex.innerHTML = pokemonCardsArray.join("");
}

function getAllPokemonTypes() {
    for(const pokemon of pokemonList) {
        const pokemonTypes = pokemon.types.split
    }
}


showPokemonButton.addEventListener("click", displayPokemons);