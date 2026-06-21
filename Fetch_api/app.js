// Función para listar Pokémon
function ListarPokemones() {

    fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
        .then(response => response.json())
        .then(data => {

            let pokemones = '';

            data.results.forEach(pokemon => {

                pokemones += `
                    <div>
                        <h3>${pokemon.name}</h3>
                        <a href="${pokemon.url}" target="_blank">
                            Ver Detalles
                        </a>
                        <hr>
                    </div>
                `;
            });

            document.getElementById('listaPokemones').innerHTML = pokemones;
        })
        .catch(error => {
            console.error('Error:', error);
        });
}


// Función para buscar un Pokémon
function BuscarPokemon() {
    //obtener el valor del input
    const nombrePokemon = document.getElementById('nombrePokemon').value.toLowerCase();
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`)
    .then(response => {
        if (!response.ok) {
            console.error('Error al buscar el pokemon:', response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log(data);
        document.getElementById('listaPokemones').innerHTML = `
            <div class="col-md-3">
                <div class="card mb-4">
                    <div class="card-body">
                        <img src="${data.sprites.front_default}" class="card-img-top" alt="${data.name}">
                        <h5 class="card-title">${data.name}</h5>
                        <p class="card-text">Altura: ${data.height}</p>
                        <p class="card-text">Peso: ${data.weight}</p>
                    </div>
                </div>
            </div>
        `;
    })
}

/**rest privado, consulta ruc, dni, tc: token-> 10ffb5f71ce61d8c01a80d9224b101bd9fdcd45bdf42bdd3599670612e524 */
//url endpoint https://apiperu.dev/api/dni/tipo_doc?api_token= ddddlkdjkjsdkjshdkfjhsdf#
var token = '10ffb5f71ce6d18c01a80d9224b101bd9fdcd45bdf42fbdd359967670612e524';

//metodo asincrono para consultar el ruc
/*function getRuc() {
    const ruc = document.getElementById('ruc').value;
    fetch(`https://apiperu.dev/api/ruc/${ruc}?api_token=${token}`).then(response => {
        if (!response.ok) {
            console.error('Error al consultar el RUC:', response.status);
            return;
        }
        return response.json();
    }).then(data => {
        console.log(data);
        document.getElementById('resultadoRuc').innerHTML = `
            <p><strong>RUC:</strong> ${data.data.ruc}</p>
            <p><strong>Razón Social:</strong> ${data.data.razon_social}</p>
            <p><strong>Dirección:</strong> ${data.data.direccion_completa}</p>
            <p><strong>Estado:</strong> ${data.data.estado}</p>
        `;
    }).catch(error => {
        console.error('Error al consultar el RUC:', error);
    });
}*/

//metodo asyncrono para consultar el ruc
async function getRuc() {
    const ruc = document.getElementById('ruc').value;
    try {
        const response = await fetch(`https://apiperu.dev/api/ruc/${ruc}?api_token=${token}`);
        const data = await response.json();
        console.log(data);
        document.getElementById('resultadoRuc').innerHTML = `
            <p><strong>RUC:</strong> ${data.data.ruc}</p>
            <p><strong>Razón Social:</strong> ${data.data.razon_social}</p>
            <p><strong>Dirección:</strong> ${data.data.direccion_completa}</p>
            <p><strong>Estado:</strong> ${data.data.estado}</p>
        `;
    } catch (error) {
        document.getElementById('resultadoRuc').innerHTML = `<p class="text-danger">Error al consultar el RUC: ${error.message}</p>`;
        console.error('Error al consultar el RUC:', error);
    }
}


// metodo no asincrono para consultar por dni
function getDni() {

    const dni = document.getElementById('dni').value;

    fetch(`https://apiperu.dev/api/dni/${dni}?api_token=${token}`)
    .then(response => {

        if (!response.ok) {
            console.error('Error al consultar el DNI:', response.status);
            return;
        }

        return response.json();

    })
    .then(data => {

        console.log(data);

        document.getElementById('resultadoDni').innerHTML = `
            <p><strong>DNI:</strong> ${data.data.numero}</p>
            <p><strong>Nombres:</strong> ${data.data.nombres}</p>
            <p><strong>Apellido Paterno:</strong> ${data.data.apellido_paterno}</p>
            <p><strong>Apellido Materno:</strong> ${data.data.apellido_materno}</p>
        `;

    })
    .catch(error => {

        console.error('Error al consultar el DNI:', error);

        document.getElementById('resultadoDni').innerHTML = `
            <p>Error al consultar el DNI</p>
        `;
    });
}

