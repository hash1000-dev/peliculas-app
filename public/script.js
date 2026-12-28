let idABuscar = null;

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
const guardarCambios = document.getElementById('guardar_cambios');

// Agregar género
const formAgregarGenero = document.getElementById('form-agregar-genero');
const inputGenero = document.getElementById('input-genero');

// Búsqueda y filtros
const selectFiltrarPorGenero = document.getElementById('select-filtrar-por-genero');

async function cargarGeneros() {
    const res = await fetch('/api/generos');
    const generos = await res.json();

    // generos.forEach(g => {
    //     const opt = document.createElement('option');
    //     opt.value = g.id;
    //     opt.textContent = g.nombre;
    //     selectGenero.appendChild(opt);
    // });
    // generos.forEach(g => {
    //     const opt = document.createElement('option');
    //     opt.value = g.id;
    //     opt.textContent = g.nombre;
    //     selectNuevoGenero.appendChild(opt);
    // });
    // generos.forEach(g => {
    //     const opt = document.createElement('option');
    //     opt.value = g.id;
    //     opt.textContent = g.nombre;
    //     selectFiltrarPorGenero.appendChild(opt);
    // });

    const selects = document.querySelectorAll('select');

    selects.forEach(select => {
        generos.forEach(g => {
            const opt = document.createElement('option');
            opt.value = g.id;
            opt.textContent = g.nombre;
            select.appendChild(opt);
        });
    })
}

async function cargarPeliculas(genero_id = null) {
    // const url = '/api/peliculas';

    const url = genero_id ? `/api/peliculas?genero_id=${encodeURIComponent(genero_id)}` : '/api/peliculas';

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
    idABuscar = null;

    if (btn.className === 'btnEliminarPelicula') {
        idABuscar = btn.dataset.id;
        const res = await fetch(`/api/peliculas/${idABuscar}`, {
            method: 'DELETE'
        });

        if (formEditarPelicula.classList.contains('activo')) {
            formEditarPelicula.classList.toggle('activo');
        }
        formEditarPelicula.reset();
    } else if (btn.className === 'btnEditarPelicula') {
        formEditarPelicula.classList.toggle('activo');
        idABuscar = btn.dataset.id;
        const res = await fetch(`/api/peliculas/${idABuscar}`);
        const peliculaAEditar = await res.json(); 

        inputNuevoTitulo.value = peliculaAEditar.titulo;
        inputNuevaDuracion.value = peliculaAEditar.duracion;
        selectNuevoGenero.value = peliculaAEditar.genero_id;
    };

    if (!selectFiltrarPorGenero.value) {
        await cargarPeliculas();
    } else {
        await cargarPeliculas(selectFiltrarPorGenero.value);
    }
});

formEditarPelicula.addEventListener('submit', async (e) => {
    e.preventDefault();

    const peliculaActualizada = {
        titulo: inputNuevoTitulo.value.trim(),
        duracion: inputNuevaDuracion.value ? Number(inputNuevaDuracion.value) : null,
        genero_id: selectNuevoGenero.value ? Number(selectNuevoGenero.value) : null 
    };

    const res = await fetch(`/api/peliculas/${idABuscar}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(peliculaActualizada)
    });

    if (!res.ok) {
        console.error('Error al actualizar:', res.status, await res.text());
    }

    if (!selectFiltrarPorGenero.value) {
        await cargarPeliculas();
    } else {
        await cargarPeliculas(selectFiltrarPorGenero.value);
    }
    formEditarPelicula.classList.toggle('activo');
    formEditarPelicula.reset();
});

selectFiltrarPorGenero.addEventListener('click', async (e) => {
    await cargarPeliculas(selectFiltrarPorGenero.value);
});

(async () => {
    await cargarGeneros();
    await cargarPeliculas();
})();