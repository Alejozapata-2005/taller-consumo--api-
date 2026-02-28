const listaPokemon = document.querySelector("#listaPokemon");
const botonesHeader = document.querySelectorAll(".btn-header");
const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
let URL = "https://pokeapi.co/api/v2/pokemon/";

// load the first generation by default
for (let i = 1; i <= 151; i++) {
    fetch(URL + i)
        .then((response) => response.json())
        .then(data => mostrarPokemon(data));
}

/**
 * Crea y agrega una tarjeta de pokémon al contenedor.
 * Ahora muestra tipos, altura, peso, habilidades y estadísticas base.
 */
function mostrarPokemon(poke) {
    const tipos = poke.types
        .map(type => `<p class="${type.type.name} tipo">${type.type.name}</p>`)
        .join('');

    const abilities = poke.abilities
        .map(a => a.ability.name)
        .join(', ');

    const stats = poke.stats
        .map(s => `<p class="stat">${s.stat.name}: ${s.base_stat}</p>`)
        .join('');

    // mostrar algunos movimientos (poderes) básicos
    const moves = poke.moves
        .slice(0, 4)
        .map(m => m.move.name)
        .join(', ');

    let pokeId = poke.id.toString();
    if (pokeId.length === 1) {
        pokeId = "00" + pokeId;
    } else if (pokeId.length === 2) {
        pokeId = "0" + pokeId;
    }

    const div = document.createElement("div");
    div.classList.add("pokemon");
    div.innerHTML = `
        <p class="pokemon-id-back">#${pokeId}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${pokeId}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">Altura: ${poke.height}m</p>
                <p class="stat">Peso: ${poke.weight}kg</p>
            </div>
            <div class="pokemon-abilities">
                <p class="stat">Habilidades: ${abilities}</p>
            </div>
            <div class="pokemon-abilities">
                <p class="stat">Poderes: ${moves}</p>
            </div>
            <div class="pokemon-abilities">
                ${stats}
            </div>
        </div>
    `;
    listaPokemon.append(div);
}

botonesHeader.forEach(boton => boton.addEventListener("click", (event) => {
    const botonId = event.currentTarget.id;

    listaPokemon.innerHTML = "";

    for (let i = 1; i <= 151; i++) {
        fetch(URL + i)
            .then((response) => response.json())
            .then(data => {

                if(botonId === "ver-todos") {
                    mostrarPokemon(data);
                } else {
                    const tipos = data.types.map(type => type.type.name);
                    if (tipos.some(tipo => tipo.includes(botonId))) {
                        mostrarPokemon(data);
                    }
                }

            })
    }
}));

// búsqueda directa por nombre o id (con submit)
searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    listaPokemon.innerHTML = '';
    fetch(URL + query)
        .then(resp => {
            if (!resp.ok) throw new Error('No encontrado');
            return resp.json();
        })
        .then(data => {
            mostrarPokemon(data);
            searchForm.reset();
        })
        .catch(() => {
            alert('Pokémon no encontrado. Revisa el nombre o el id.');
        });
});

// filtrado en vivo mientras se escribe
searchInput.addEventListener('input', () => {
    const term = searchInput.value.trim().toLowerCase();
    // si no hay término, mostramos todo de nuevo
    if (!term) {
        document.querySelectorAll('.pokemon').forEach(card => {
            card.style.display = '';
        });
        return;
    }

    document.querySelectorAll('.pokemon').forEach(card => {
        const name = card.querySelector('.pokemon-nombre').textContent.toLowerCase();
        const idText = card.querySelector('.pokemon-id').textContent.toLowerCase();
        if (name.includes(term) || idText.includes(term)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
});