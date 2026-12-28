// Agregar película
const formAgregarPelicula = document.getElementById('form-agregar-pelicula');
const selectGenero = document.getElementById('select-genero');
const inputTitulo = document.getElementById('input-titulo');
const inputDuracion = document.getElementById('input-duracion');
const listaPeliculas = document.getElementById('lista-peliculas');

// Editar película
const formEditarPelicula = document.getElementById('form-editar-pelicula');
const inputNuevoTitulo = document.getElementById('input-nuevo-titulo');
const inputNuevaDuracion = document.getElementById('input-nueva-duracion');
const selectNuevoGenero = document.getElementById('select-nuevo-genero');

// Agregar género
const formAgregarGenero = document.getElementById('form-agregar-genero');
const inputGenero = document.getElementById('input-genero');

async function cargarGeneros() {
    const res = await fetch('/api/generos');
    const generos = await res.json();

    generos.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = g.nombre;
        selectGenero.appendChild(opt);
        selectNuevoGenero.appendChild(opt);
    });
}

async function cargarPeliculas() {
    const url = '/api/peliculas';

    const res = await fetch(url);
    const peliculas = await res.json();

    listaPeliculas.innerHTML = '';

    if (peliculas.length === 0) {
        listaPeliculas.innerHTML = '<li>No hay películas todavía</li>';
        return;
    }

    for (const p of peliculas) {
        const mov = document.createElement('div');
        const li = document.createElement('li');
        li.textContent = `${p.titulo} ${p.duracion} minutos - ${p.genero_nombre}`;
        const btnEliminar = document.createElement('button');
        btnEliminar.className = 'btnEliminarPelicula';
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.dataset.id = p.id;
        const btnEditar = document.createElement('button');
        btnEditar.classList = 'btnEditarPelicula';
        btnEditar.textContent = 'Editar';
        btnEditar.dataset.id = p.id;
        mov.appendChild(li);
        mov.appendChild(btnEliminar);
        mov.appendChild(btnEditar);
        listaPeliculas.appendChild(mov);
    }
}

formAgregarPelicula.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nuevaPelicula = {
        titulo: inputTitulo.value.trim(),
        duracion: inputDuracion.value ? Number(inputDuracion.value) : null,
        genero_id: selectGenero.value ? Number(selectGenero.value) : null
    };

    const res = await fetch(`/api/peliculas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevaPelicula)
    });

    formAgregarPelicula.reset();
    await cargarPeliculas();
});

formAgregarGenero.addEventListener('click', async (e) => {
    e.preventDefault();

    const nuevoGenero = {
        nombre: inputGenero.value.trim()
    }

    const res = await fetch('/api/generos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoGenero)
    });

    formAgregarGenero.reset();
});

listaPeliculas.addEventListener('click', async (e) => {
    const btn = e.target;
    let id = null;

    if (btn.className === 'btnEliminarPelicula') {
        id = btn.dataset.id;
        const res = await fetch(`/api/peliculas/${id}`, {
            method: 'DELETE'
        });
    }
    if (btn.className === 'btnEditarPelicula') {
        formEditarPelicula.classList.toggle('activo');
        id = btn.dataset.id;
        const peliculaAEditar = await fetch(`/api/peliculas/${id}`);

        inputNuevoTitulo.titulo = peliculaAEditar.titulo;
        inputNuevaDuracion.titulo = peliculaAEditar.duracion;
        selectNuevoGenero.value = peliculaAEditar.genero_id;
    };

    await cargarPeliculas();
});

(async () => {
    await cargarGeneros();
    await cargarPeliculas();
})();