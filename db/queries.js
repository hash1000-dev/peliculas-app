import { pool } from './index.js';

// Películas
// export async function listarPeliculas() {
//     const query = `
//         SELECT p.id, p.titulo, p.duracion,
//         g.nombre AS genero_nombre
//         FROM peliculas p
//         JOIN generos g ON p.genero_id = g.id
//     `;

//     const { rows } = await pool.query(query);

//     return rows;
// }

export async function listarPeliculas(genero_id = null) {
    let query = `
        SELECT p.id, p.titulo, p.duracion,
        g.nombre AS genero_nombre
        FROM peliculas p
        JOIN generos g ON p.genero_id = g.id
    `;
    const params = [];

    if (genero_id) {
        query += ' WHERE g.id = $1';
        params.push(genero_id);
    }

    const { rows } = await pool.query(query, params);
    return rows;
}

export async function obtenerPelicula(id) {
    const { rows } = await pool.query(`
        SELECT id, titulo, duracion, genero_id
        FROM peliculas
        WHERE id = $1`, [id]
    );
    return rows[0];
}

export async function agregarPelicula({ titulo, duracion, genero_id }) {
    const { rows } = await pool.query(`
        INSERT INTO peliculas (titulo, duracion, genero_id)
        VALUES ($1, $2, $3)
        RETURNING id, titulo, duracion, genero_id`, [titulo, duracion, genero_id]
    );
    return rows[0];
}

export async function editarPelicula(id, {titulo, duracion, genero_id}) {
    const { rows } = await pool.query(`
        UPDATE peliculas 
        SET titulo = $1, duracion = $2, genero_id = $3
        WHERE id = $4
        RETURNING id, titulo, duracion, genero_id`, [titulo, duracion, genero_id, id]
    );
    return rows[0] || null;
}

export async function eliminarPelicula(id) {
    const { rowCount } = await pool.query(`
        DELETE FROM peliculas
        WHERE id = $1`, [id]
    );
    return rowCount; 
}

// Géneros
export async function listarGeneros() {
    const { rows } = await pool.query(`
        SELECT id, nombre
        FROM generos`
    );
    return rows;
}

export async function agregarGenero({ nombre }) {
    const { rows } = await pool.query(`
        INSERT INTO generos (nombre)
        VALUES ($1)
        RETURNING id, nombre`, [nombre]
    );
    return rows[0];
}

export async function eliminarGenero(id) {
    const { rowCount } = await pool.query(`
        DELETE FROM generos
        WHERE id = $1`, [id]
    );
    return rowCount;
}