import { Router } from 'express';
import * as q from '../db/queries.js';

const router = Router();

router.get('/', async (req, res) => {
    res.json(await q.listarGeneros());
});

router.post('/', async (req, res) => {
    const { nombre } = req.body;

    if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

    await q.agregarGenero({ nombre });
    res.status(201).json({ message: 'Género agregado.' });
})

export default router;