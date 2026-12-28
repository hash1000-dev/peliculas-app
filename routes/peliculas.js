import { Router } from 'express';
import * as q from '../db/queries.js';

const router = Router();

router.get('/', async (req, res) => {
    res.json(await q.listarPeliculas());
});

router.get('/:id', async (req, res) => {
    res.json(await q.obtenerPelicula(Number(req.params.id)));
});

router.post('/', async (req, res) => {
    const { titulo, duracion, genero_id } = req.body;

    if (!titulo || !duracion || !genero_id) {
        return res.status(400).json({ error: 'Faltan campos' });
    }

    res.status(201).json(await q.agregarPelicula({ titulo, duracion, genero_id }));
});

router.put('/:id', async (res, req) => {
    const { titulo, duracion, genero_id } = req.body;

    const peliculaActualizada = await q.editarPelicula(Number(req.params.id), { titulo, duracion, genero_id, });

    res.status(201).json(peliculaActualizada);
});

router.delete('/:id', async (req, res) => {
    await q.eliminarPelicula(Number(req.params.id));
    res.status(201).json({ message: 'Película eliminada' }).end();
});

export default router;