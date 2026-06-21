// LISTAR TODO
function mostrarUsuarios(data) {

    let filas = "";

    data.forEach(u => {

        filas += `
        <tr>
            <td>${u.id}</td>
            <td>${u.name}</td>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.address.street}</td>
            <td>${u.address.suite}</td>
            <td>${u.address.city}</td>
            <td>${u.address.zipcode}</td>
            <td>${u.phone}</td>
            <td>${u.website}</td>
            <td>${u.company.name}</td>
        </tr>
        `;
    });

    document.getElementById("tablaUsuarios").innerHTML = filas;
}


// BUSCAR X ID
function mostrarUsuario(u) {

    document.getElementById("resultadoUsuario").innerHTML = `
        <tr>
            <td>${u.id}</td>
            <td>${u.name}</td>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.address.street}</td>
            <td>${u.address.suite}</td>
            <td>${u.address.city}</td>
            <td>${u.address.zipcode}</td>
            <td>${u.phone}</td>
            <td>${u.website}</td>
            <td>${u.company.name}</td>
        </tr>
    `;
}

// MOSTRAR PUBLICACION CREADA
function mostrarPublicacion(p) {

    document.getElementById("resultadoPublicacion").innerHTML = `
        <div class="alert alert-success mt-3">
            <h5>Publicación creada</h5>
            <p><b>ID:</b> ${p.id}</p>
            <p><b>Título:</b> ${p.title}</p>
            <p><b>Contenido:</b> ${p.body}</p>
            <p><b>User ID:</b> ${p.userId}</p>
        </div>
    `;
}