const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'index.html';
}

const sidebar = document.querySelector('.sidebar');
const contenido = document.querySelector('.contenido');
const gridAnotaciones = document.querySelector('#grid-anotaciones');
const modal = document.querySelector('#modal-anotacion');
const formularioAnotacion = document.querySelector('#formulario-anotacion');
const tituloModal = document.querySelector('#titulo-modal');
const guardarAnotacion = document.querySelector('#guardar-anotacion');
const cancelarAnotacion = document.querySelector('#cancelar-anotacion');
const nuevaAnotacion = document.querySelector('#nueva-anotacion');
const cerrarSesion = document.querySelector('#cerrar-sesion');

nuevaAnotacion.addEventListener('click', () => {
    modal.style.display = 'block';
    tituloModal.textContent = 'Nueva Anotación';
    formularioAnotacion.reset();
});

cancelarAnotacion.addEventListener('click', () => {
    modal.style.display = 'none';
});

cerrarSesion.addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

fetch('https://api.agenda3.com/anotaciones', {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${token}`
    }
})
.then(response => response.json())
.then(data => {
    data.forEach(anotacion => {
        const anotacionHTML = `
            <div class="anotacion">
                <h3>${anotacion.titulo}</h3>
                <p>${anotacion.contenido.substring(0, 100)}...</p>
                <p>Fecha: ${anotacion.fecha}</p>
                <button class="editar-anotacion" data-id="${anotacion.id}">Editar</button>
                <button class="eliminar-anotacion" data-id="${anotacion.id}">Eliminar</button>
            </div>
        `;
        gridAnotaciones.insertAdjacentHTML('beforeend', anotacionHTML);
    });
})
.catch(error => console.error(error));

formularioAnotacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.querySelector('#titulo').value;
    const contenido = document.querySelector('#contenido').value;
    const id = tituloModal.dataset.id;

    if (id) {
        fetch(`https://api.agenda3.com/anotaciones/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ titulo, contenido })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            modal.style.display = 'none';
            window.location.reload();
        })
        .catch(error => console.error(error));
    } else {
        fetch('https://api.agenda3.com/anotaciones', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ titulo, contenido })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            modal.style.display = 'none';
            window.location.reload();
        })
        .catch(error => console.error(error));
    }
});

gridAnotaciones.addEventListener('click', (e) => {
    if (e.target.classList.contains('editar-anotacion')) {
        const id = e.target.dataset.id;
        fetch(`https://api.agenda3.com/anotaciones/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => response.json())
        .then(data => {
            tituloModal.textContent = 'Editar Anotación';
            tituloModal.dataset.id = id;
            document.querySelector('#titulo').value = data.titulo;
            document.querySelector('#contenido').value = data.contenido;
            modal.style.display = 'block';
        })
        .catch(error => console.error(error));
    } else if (e.target.classList.contains('eliminar-anotacion')) {
        const id = e.target.dataset.id;
        if (confirm('¿Estás seguro de eliminar esta anotación?')) {
            fetch(`https://api.agenda3.com/anotaciones/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(response => response.json())
            .then(data => {
                console.log(data);
                window.location.reload();
            })
            .catch(error => console.error(error));
        }
    }
});
