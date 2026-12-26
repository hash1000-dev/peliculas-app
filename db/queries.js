import { pool } from './index.js';

// Películas
export async function listarPeliculas() {
    const { rows } = await pool.query(`
        SELECT p.id, p.titulo, p.duracion, g.nombre AS nombre_genero
        FROM peliculas p
        JOIN generos g ON p.genero_id = g.id`
    );
    return rows;
}

export async function agregarPelicula({ titulo, duracion, genero_id }) {
    const { rows } = await pool.query(`
        INSERT INTO peliculas (titulo, duracion, genero_id)
        VALUES ($1, $2, $3)
        RETURNING id, titulo, duracion, genero_id`, [titulo, duracion, genero_id]
    );
    return rows[0];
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