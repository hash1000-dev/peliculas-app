const formAgregarPelicula = document.getElementById('form-agregar-pelicula');
const selectGenero = document.getElementById('select-genero');
const inputTitulo = document.getElementById('input-titulo');
const inputDuracion = document.getElementById('input-duracion');
const listaPeliculas = document.getElementById('lista-peliculas');

async function cargarGeneros() {
    const res = await fetch('/api/generos');
    const generos = await res.json();

    generos.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = g.nombre;
        selectGenero.appendChild(opt);
    });
}

async function cargarPeliculas(busqueda = '') {
    const url = busqueda 
        ? `/api/peliculas?titulo=${encodeURIComponent(busqueda)}` 
        : '/api/peliculas';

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
        li.textContent = `${p.titulo} ${p.duracion} - ${p.genero_id}`;
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.dataset.id = p.id;
        mov.appendChild(li);
        mov.appendChild(btnEliminar);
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

(async () => {
    await cargarGeneros();
})();