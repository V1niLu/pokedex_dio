const pokeApi = {}

pokeApi.getPokemonDetails = function(pokemon){
    return fetch(pokemon.url).then((response) => response.json())
}

pokeApi.getPokemonPage = function(pokemon){
    return fetch(pokemon)
        .then((response) => response.json())
        .then((responseBody) => responseBody.next)
        .then((nextPage) => nextPage)
        .catch((error) => console.error(error))
}

pokeApi.getPokemon = function(offset, limit = 10){
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
    return fetch(url)
        .then((response) => response.json()) //transforma em json
        .then((responseBody) => responseBody.results) //pega só o json nome e url
        .then((pokemonList) => pokemonList.map(pokeApi.getPokemonDetails)) //transforma em uma lista de promessas
        .then((detailRequest) => Promise.all(detailRequest)) //espera todas as promessas serem resolvidas e retorna uma lista de detalhes dos pokemons
        .then((pokemonDetails) => pokemonDetails) //retorna a lista de detalhes dos pokemons
        .catch((error) => console.error(error))
}


