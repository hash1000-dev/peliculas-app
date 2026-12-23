import { Router } from 'express';
import * as q from '../db/queries.js';

const router = Router();

router.get('/', async (req, res) => {
    res.json(await q.listarPeliculas());
});

router.post('/', async (req, res) => {
    const { nombre, duracion, genero_id } = req.body;

    if (!nombre || !duracion || !genero_id) {
        return res.status(400).json({ error: 'Faltan campos' });
    }

    res.status(201).json(await q.agregarPelicula({ nombre, duracion, genero_id }));
});

export default router;