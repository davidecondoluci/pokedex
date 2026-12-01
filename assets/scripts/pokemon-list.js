const pokemonList = [
  {
    id: 1,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    name: "bulbasaur",
    type: "grass, poison",
  },
  {
    id: 2,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png",
    name: "ivysaur",
    type: "grass, poison",
  },
  {
    id: 3,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png",
    name: "venusaur",
    type: "grass, poison",
  },
  {
    id: 4,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    name: "charmander",
    type: "fire",
  },
  {
    id: 5,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png",
    name: "charmeleon",
    type: "fire",
  },
  {
    id: 6,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
    name: "charizard",
    type: "fire, flying",
  },
  {
    id: 7,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    name: "squirtle",
    type: "water",
  },
  {
    id: 8,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png",
    name: "wartortle",
    type: "water",
  },
  {
    id: 9,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png",
    name: "blastoise",
    type: "water",
  },
  {
    id: 10,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png",
    name: "caterpie",
    type: "bug",
  },
  {
    id: 11,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/11.png",
    name: "metapod",
    type: "bug",
  },
  {
    id: 12,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/12.png",
    name: "butterfree",
    type: "bug, flying",
  },
  {
    id: 13,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/13.png",
    name: "weedle",
    type: "bug, poison",
  },
  {
    id: 14,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/14.png",
    name: "kakuna",
    type: "bug, poison",
  },
  {
    id: 15,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/15.png",
    name: "beedrill",
    type: "bug, poison",
  },
  {
    id: 16,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png",
    name: "pidgey",
    type: "normal, flying",
  },
  {
    id: 17,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/17.png",
    name: "pidgeotto",
    type: "normal, flying",
  },
  {
    id: 18,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/18.png",
    name: "pidgeot",
    type: "normal, flying",
  },
  {
    id: 19,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png",
    name: "rattata",
    type: "normal",
  },
  {
    id: 20,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/20.png",
    name: "raticate",
    type: "normal",
  },
  {
    id: 21,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/21.png",
    name: "spearow",
    type: "normal, flying",
  },
  {
    id: 22,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/22.png",
    name: "fearow",
    type: "normal, flying",
  },
  {
    id: 23,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/23.png",
    name: "ekans",
    type: "poison",
  },
  {
    id: 24,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/24.png",
    name: "arbok",
    type: "poison",
  },
  {
    id: 25,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    name: "pikachu",
    type: "electric",
  },
  {
    id: 26,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png",
    name: "raichu",
    type: "electric",
  },
  {
    id: 27,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/27.png",
    name: "sandshrew",
    type: "ground",
  },
  {
    id: 28,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/28.png",
    name: "sandslash",
    type: "ground",
  },
  {
    id: 29,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/29.png",
    name: "nidoran-f",
    type: "poison",
  },
  {
    id: 30,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/30.png",
    name: "nidorina",
    type: "poison",
  },
  {
    id: 31,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/31.png",
    name: "nidoqueen",
    type: "poison, ground",
  },
  {
    id: 32,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/32.png",
    name: "nidoran-m",
    type: "poison",
  },
  {
    id: 33,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/33.png",
    name: "nidorino",
    type: "poison",
  },
  {
    id: 34,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/34.png",
    name: "nidoking",
    type: "poison, ground",
  },
  {
    id: 35,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/35.png",
    name: "clefairy",
    type: "fairy",
  },
  {
    id: 36,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/36.png",
    name: "clefable",
    type: "fairy",
  },
  {
    id: 37,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/37.png",
    name: "vulpix",
    type: "fire",
  },
  {
    id: 38,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/38.png",
    name: "ninetales",
    type: "fire",
  },
  {
    id: 39,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png",
    name: "jigglypuff",
    type: "normal, fairy",
  },
  {
    id: 40,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/40.png",
    name: "wigglytuff",
    type: "normal, fairy",
  },
  {
    id: 41,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/41.png",
    name: "zubat",
    type: "poison, flying",
  },
  {
    id: 42,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/42.png",
    name: "golbat",
    type: "poison, flying",
  },
  {
    id: 43,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/43.png",
    name: "oddish",
    type: "grass, poison",
  },
  {
    id: 44,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/44.png",
    name: "gloom",
    type: "grass, poison",
  },
  {
    id: 45,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/45.png",
    name: "vileplume",
    type: "grass, poison",
  },
  {
    id: 46,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/46.png",
    name: "paras",
    type: "bug, grass",
  },
  {
    id: 47,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/47.png",
    name: "parasect",
    type: "bug, grass",
  },
  {
    id: 48,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/48.png",
    name: "venonat",
    type: "bug, poison",
  },
  {
    id: 49,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/49.png",
    name: "venomoth",
    type: "bug, poison",
  },
  {
    id: 50,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/50.png",
    name: "diglett",
    type: "ground",
  },
  {
    id: 51,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/51.png",
    name: "dugtrio",
    type: "ground",
  },
  {
    id: 52,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/52.png",
    name: "meowth",
    type: "normal",
  },
  {
    id: 53,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/53.png",
    name: "persian",
    type: "normal",
  },
  {
    id: 54,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png",
    name: "psyduck",
    type: "water",
  },
  {
    id: 55,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/55.png",
    name: "golduck",
    type: "water",
  },
  {
    id: 56,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/56.png",
    name: "mankey",
    type: "fighting",
  },
  {
    id: 57,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/57.png",
    name: "primeape",
    type: "fighting",
  },
  {
    id: 58,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/58.png",
    name: "growlithe",
    type: "fire",
  },
  {
    id: 59,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/59.png",
    name: "arcanine",
    type: "fire",
  },
  {
    id: 60,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/60.png",
    name: "poliwag",
    type: "water",
  },
  {
    id: 61,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/61.png",
    name: "poliwhirl",
    type: "water",
  },
  {
    id: 62,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/62.png",
    name: "poliwrath",
    type: "water, fighting",
  },
  {
    id: 63,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/63.png",
    name: "abra",
    type: "psychic",
  },
  {
    id: 64,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/64.png",
    name: "kadabra",
    type: "psychic",
  },
  {
    id: 65,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/65.png",
    name: "alakazam",
    type: "psychic",
  },
  {
    id: 66,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/66.png",
    name: "machop",
    type: "fighting",
  },
  {
    id: 67,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/67.png",
    name: "machoke",
    type: "fighting",
  },
  {
    id: 68,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/68.png",
    name: "machamp",
    type: "fighting",
  },
  {
    id: 69,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/69.png",
    name: "bellsprout",
    type: "grass, poison",
  },
  {
    id: 70,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/70.png",
    name: "weepinbell",
    type: "grass, poison",
  },
  {
    id: 71,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/71.png",
    name: "victreebel",
    type: "grass, poison",
  },
  {
    id: 72,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/72.png",
    name: "tentacool",
    type: "water, poison",
  },
  {
    id: 73,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/73.png",
    name: "tentacruel",
    type: "water, poison",
  },
  {
    id: 74,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png",
    name: "geodude",
    type: "rock, ground",
  },
  {
    id: 75,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/75.png",
    name: "graveler",
    type: "rock, ground",
  },
  {
    id: 76,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/76.png",
    name: "golem",
    type: "rock, ground",
  },
  {
    id: 77,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/77.png",
    name: "ponyta",
    type: "fire",
  },
  {
    id: 78,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/78.png",
    name: "rapidash",
    type: "fire",
  },
  {
    id: 79,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/79.png",
    name: "slowpoke",
    type: "water, psychic",
  },
  {
    id: 80,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/80.png",
    name: "slowbro",
    type: "water, psychic",
  },
  {
    id: 81,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/81.png",
    name: "magnemite",
    type: "electric, steel",
  },
  {
    id: 82,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/82.png",
    name: "magneton",
    type: "electric, steel",
  },
  {
    id: 83,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/83.png",
    name: "farfetchd",
    type: "normal, flying",
  },
  {
    id: 84,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/84.png",
    name: "doduo",
    type: "normal, flying",
  },
  {
    id: 85,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/85.png",
    name: "dodrio",
    type: "normal, flying",
  },
  {
    id: 86,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/86.png",
    name: "seel",
    type: "water",
  },
  {
    id: 87,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/87.png",
    name: "dewgong",
    type: "water, ice",
  },
  {
    id: 88,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/88.png",
    name: "grimer",
    type: "poison",
  },
  {
    id: 89,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/89.png",
    name: "muk",
    type: "poison",
  },
  {
    id: 90,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/90.png",
    name: "shellder",
    type: "water",
  },
  {
    id: 91,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/91.png",
    name: "cloyster",
    type: "water, ice",
  },
  {
    id: 92,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/92.png",
    name: "gastly",
    type: "ghost, poison",
  },
  {
    id: 93,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/93.png",
    name: "haunter",
    type: "ghost, poison",
  },
  {
    id: 94,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png",
    name: "gengar",
    type: "ghost, poison",
  },
  {
    id: 95,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/95.png",
    name: "onix",
    type: "rock, ground",
  },
  {
    id: 96,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/96.png",
    name: "drowzee",
    type: "psychic",
  },
  {
    id: 97,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/97.png",
    name: "hypno",
    type: "psychic",
  },
  {
    id: 98,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/98.png",
    name: "krabby",
    type: "water",
  },
  {
    id: 99,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/99.png",
    name: "kingler",
    type: "water",
  },
  {
    id: 100,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/100.png",
    name: "voltorb",
    type: "electric",
  },
  {
    id: 101,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/101.png",
    name: "electrode",
    type: "electric",
  },
  {
    id: 102,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/102.png",
    name: "exeggcute",
    type: "grass, psychic",
  },
  {
    id: 103,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/103.png",
    name: "exeggutor",
    type: "grass, psychic",
  },
  {
    id: 104,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/104.png",
    name: "cubone",
    type: "ground",
  },
  {
    id: 105,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/105.png",
    name: "marowak",
    type: "ground",
  },
  {
    id: 106,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/106.png",
    name: "hitmonlee",
    type: "fighting",
  },
  {
    id: 107,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/107.png",
    name: "hitmonchan",
    type: "fighting",
  },
  {
    id: 108,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/108.png",
    name: "lickitung",
    type: "normal",
  },
  {
    id: 109,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/109.png",
    name: "koffing",
    type: "poison",
  },
  {
    id: 110,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/110.png",
    name: "weezing",
    type: "poison",
  },
  {
    id: 111,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/111.png",
    name: "rhyhorn",
    type: "ground, rock",
  },
  {
    id: 112,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/112.png",
    name: "rhydon",
    type: "ground, rock",
  },
  {
    id: 113,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/113.png",
    name: "chansey",
    type: "normal",
  },
  {
    id: 114,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/114.png",
    name: "tangela",
    type: "grass",
  },
  {
    id: 115,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/115.png",
    name: "kangaskhan",
    type: "normal",
  },
  {
    id: 116,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/116.png",
    name: "horsea",
    type: "water",
  },
  {
    id: 117,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/117.png",
    name: "seadra",
    type: "water",
  },
  {
    id: 118,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/118.png",
    name: "goldeen",
    type: "water",
  },
  {
    id: 119,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/119.png",
    name: "seaking",
    type: "water",
  },
  {
    id: 120,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/120.png",
    name: "staryu",
    type: "water",
  },
  {
    id: 121,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/121.png",
    name: "starmie",
    type: "water, psychic",
  },
  {
    id: 122,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/122.png",
    name: "mr-mime",
    type: "psychic, fairy",
  },
  {
    id: 123,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/123.png",
    name: "scyther",
    type: "bug, flying",
  },
  {
    id: 124,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/124.png",
    name: "jynx",
    type: "ice, psychic",
  },
  {
    id: 125,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/125.png",
    name: "electabuzz",
    type: "electric",
  },
  {
    id: 126,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/126.png",
    name: "magmar",
    type: "fire",
  },
  {
    id: 127,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/127.png",
    name: "pinsir",
    type: "bug",
  },
  {
    id: 128,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/128.png",
    name: "tauros",
    type: "normal",
  },
  {
    id: 129,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/129.png",
    name: "magikarp",
    type: "water",
  },
  {
    id: 130,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/130.png",
    name: "gyarados",
    type: "water, flying",
  },
  {
    id: 131,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png",
    name: "lapras",
    type: "water, ice",
  },
  {
    id: 132,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png",
    name: "ditto",
    type: "normal",
  },
  {
    id: 133,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png",
    name: "eevee",
    type: "normal",
  },
  {
    id: 134,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/134.png",
    name: "vaporeon",
    type: "water",
  },
  {
    id: 135,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/135.png",
    name: "jolteon",
    type: "electric",
  },
  {
    id: 136,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/136.png",
    name: "flareon",
    type: "fire",
  },
  {
    id: 137,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/137.png",
    name: "porygon",
    type: "normal",
  },
  {
    id: 138,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/138.png",
    name: "omanyte",
    type: "rock, water",
  },
  {
    id: 139,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/139.png",
    name: "omastar",
    type: "rock, water",
  },
  {
    id: 140,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/140.png",
    name: "kabuto",
    type: "rock, water",
  },
  {
    id: 141,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/141.png",
    name: "kabutops",
    type: "rock, water",
  },
  {
    id: 142,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/142.png",
    name: "aerodactyl",
    type: "rock, flying",
  },
  {
    id: 143,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png",
    name: "snorlax",
    type: "normal",
  },
  {
    id: 144,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/144.png",
    name: "articuno",
    type: "ice, flying",
  },
  {
    id: 145,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/145.png",
    name: "zapdos",
    type: "electric, flying",
  },
  {
    id: 146,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/146.png",
    name: "moltres",
    type: "fire, flying",
  },
  {
    id: 147,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/147.png",
    name: "dratini",
    type: "dragon",
  },
  {
    id: 148,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/148.png",
    name: "dragonair",
    type: "dragon",
  },
  {
    id: 149,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png",
    name: "dragonite",
    type: "dragon, flying",
  },
  {
    id: 150,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png",
    name: "mewtwo",
    type: "psychic",
  },
  {
    id: 151,
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png",
    name: "mew",
    type: "psychic",
  },
];
