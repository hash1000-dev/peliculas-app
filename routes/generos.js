import { Router } from 'express';
import * as q from '../db/queries.js';

const router = Router();

router.get('/', async (req, res) => {
    res.json(await q.listarGeneros());
});

router.post('/', async (req, res) => {
    const { nombre } = req.body;

    if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

    const genero = await q.agregarGenero({ nombre });
    res.status(201).json(genero);
});

router.delete('/:id', async (req, res) => {
    await q.eliminarGenero(Number(req.params.id));
    res.status(201).json({ message: 'Género eliminado '}).end();
});

export default router;