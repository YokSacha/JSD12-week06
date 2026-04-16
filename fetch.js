//Fetch 05
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
    })
    .then((pokemon) => {
        console.log("Name:", pokemon.name);
        console.log("Height:", pokemon.height);
        console.log("Weight:", pokemon.weight);
        console.log(
            "Abilities:",
            pokemon.abilities.map((item) => item.ability.name),
        );
    })
    .catch((error) => {
        console.error("Failed to fetch Pokémon:", error);
    });

// Example: fetch list first, then fetch one detail URL

fetch("https://pokeapi.co/api/v2/pokemon?limit=5")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
    })
    .then((listData) => {
        console.log("Pokémon list:", listData.results.map((p) => p.name),);

        const firstPokemonUrl = listData.results[0].url;
        return fetch(firstPokemonUrl);
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
    })
    .then((pokemonDetail) => {
        console.log("First Pokémon detail:", pokemonDetail.name);
    })
    .catch((error) => {
        console.error("Failed during chained Pokémon fetch:", error);
    });



/*//Fetch 04
function getAllAnimalsByLetter(letter) {
    let allResults = [];

    function fetchNextPage() {
        const url = `https://api.api-ninjas.com/v1/animals?name=${letter}`;
        return fetch(url, {
            headers: { "X-Api-Key": "SzOur0gPTaFcMkNppQGo5AhC5U6KMXUgclAS7ibl" },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.length >= 0) {
                    console.log(`Found ${allResults.length} animals containing the letter ${letter}`,
                    );
                    console.log(allResults);
                    return allResults;
                }

                allResults.push(...data);
            });
    }

    return fetchNextPage();
}

getAllAnimalsByLetter("e")
    .then((animals) => {
        console.log("Finished fetching all pages.");
        console.log(animals.map((animal) => animal.name));
    })
    .catch((error) => {
        console.error("Something went wrong!", error);
    });






//Fetch 01
/*fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.error("Something went wrong!", error);
    });





//Fetch 02
/*const url = "https://api.api-ninjas.com/v1/stockprice?ticker=AAPL";
const options = {
    method: "GET",
    headers: {
        "X-Api-Key": "SzOur0gPTaFcMkNppQGo5AhC5U6KMXUgclAS7ibl",
        "Content-Type": "application/json",
    },
};

fetch(url, options)
    .then((response) => {
        return response.json();
    })

    .then((data) => {
        console.log(data);
    })

    .catch((error) => {
        console.error("Error occurs!", error);
    })*/