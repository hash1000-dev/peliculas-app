import express from 'express';
import { initDb } from './db/index.js';
import session from 'express-session';
import generosRouter from './routes/generos.js';
import peliculasRouter from './routes/peliculas.js';

const app = express();
app.set('trust-proxy', 1);
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'esta-es-la-clave-secreta',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24
    }
}));

app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/api/generos', generosRouter);
app.use('/api/peliculas', peliculasRouter);

await initDb();
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));