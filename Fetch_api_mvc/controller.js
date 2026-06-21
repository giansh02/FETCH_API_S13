
// listar
async function listarUsuarios() {
    const data = await obtenerUsuarios();
    mostrarUsuarios(data);
}

// buscar
async function buscarUsuario() {

    const id = document.getElementById("idUsuario").value;

    if (id === "" || isNaN(id)) {
        alert("Ingrese un ID válido");
        return;
    }

    const data = await obtenerUsuarioPorId(id);
    mostrarUsuario(data);
}

// crear publicación
async function enviarPublicacion() {

    const titulo = document.getElementById("titulo").value;
    const cuerpo = document.getElementById("cuerpo").value;
    const userId = document.getElementById("userId").value;

    if (titulo === "" || cuerpo === "" || userId === "") {
        alert("Complete todos los campos");
        return;
    }

    const data = {
        title: titulo,
        body: cuerpo,
        userId: parseInt(userId)
    };

    const respuesta = await crearPublicacion(data);

    mostrarPublicacion(respuesta);
}