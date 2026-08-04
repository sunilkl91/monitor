import express from 'express';
import cors from 'cors';
import dashboardRoutes from './routes/dashboard';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use('/api', dashboardRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`API: http://localhost:${PORT}/api/dashboard`);
});