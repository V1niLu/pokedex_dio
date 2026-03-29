console.log("Sucesso!")

const pokemonListUl = document.getElementById("pokemonListUl");
const pokemonType = document.getElementById("type");
const buttonPage = document.getElementById("proxButton");

offset = 0;
limit = 10;

function convertPokemonToList(pokemon){
    const type = pokemon.types[0].type.name;
    return `
        <li class="${type} pokemon">
            <h1>${pokemon.name} <span>Nº ${pokemon.id}</span></h1>
            <div class="details">
                <ol>
                    ${pokemon.types.map((type) => `<li>${type.type.name}</li>`).join("")}
                </ol>
                <img src="${pokemon.sprites.other['official-artwork'].front_default}"
                alt="${pokemon.name}">
            </div>
        </li>
    `
}

pokeApi.getPokemon(offset, limit).then((pokemonList) => { 
    pokemonListUl.innerHTML += pokemonList.map(convertPokemonToList).join("");
})
    .catch((error) => console.error(error))

function addPokemon(){
    offset += limit;
    pokeApi.getPokemon(offset, limit).then((pokemonList) => { 
        pokemonListUl.innerHTML += pokemonList.map(convertPokemonToList).join("");
    })
    .catch((error) => console.error(error))
}

buttonPage.addEventListener("click", addPokemon);