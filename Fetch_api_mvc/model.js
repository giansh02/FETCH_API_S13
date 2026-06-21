const API = "https://jsonplaceholder.typicode.com/users";

// listar todos
async function obtenerUsuarios() {
    const res = await fetch(API);
    return await res.json();
}

// buscar por id
async function obtenerUsuarioPorId(id) {
    const res = await fetch(`${API}/${id}`);
    return await res.json();
}

// CREAR PUBLICACIÓN (POST)
async function crearPublicacion(data) {

    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return await res.json();
}