import { pool } from './index.js';

// Películas
export async function listarPeliculas() {
    const { rows } = await pool.query(`
        SELECT p.id, p.nombre, p.duracion, g.nombre AS nombre_genero
        FROM peliculas p
        JOIN generos g ON p.genero_id = g.id`
    );
    return rows;
}

export async function agregarPelicula({ nombre, duracion, genero_id }) {
    const { rows } = await pool.query(`
        INSERT INTO peliculas (nombre, duracion, genero_id)
        VALUES ($1, $2, $3)
        RETURNING id, nombre, duracion, genero_id`, [nombre, duracion, genero_id]
    );
    return rows[0];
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