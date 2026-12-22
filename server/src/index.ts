import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import pool from './db';
import authRoutes from './routes/auth.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/api/health', async (_req: Request, res: Response) => {
    try {
        const result = await pool.query<{ now: Date}>('SELECT NOW()');
        res.json({ ok: true, app: 'Rolevo', dbTime: result.rows[0].now });
    } catch (err) {
        const message = err instanceof Error ? err.message: 'Unknown error';
        res.status(500).json({ ok: false, error: message});
    }
});

const PORT = Number(process.env.PORT) || 4000;
app.get("/", (req, res) => {
    res.status(200).json({
        succes:true,
        message: "Welcome to Rolevo API"
    });
});
app.listen(PORT, () => {
    console.log(`Rolevo API is running on http://localhost:${PORT}`);
});