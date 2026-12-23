import pg from 'pg';
const { Pool } = pg;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

export async function initDb() {
    await pool.query(`
        
        CREATE TABLE IF NOT EXISTS generos (
            id SERIAL PRIMARY KEY,
            nombre TEXT NOT NULL
        );
        
        CREATE TABLE IF NOT EXISTS peliculas (
            id SERIAL PRIMARY KEY,
            nombre TEXT NOT NULL,
            duracion INTEGER NOT NULL,
            genero_id INTEGER NOT NULL REFERENCES generos(id)
        );
    `);
}