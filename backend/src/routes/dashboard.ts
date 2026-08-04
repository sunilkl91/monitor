import { Router } from 'express';
import { TelemetrySimulator } from '../services/telemetrySimulator';

const router = Router();
const simulator = new TelemetrySimulator();

router.get('/dashboard', (_req, res) => {
  res.json(simulator.getDashboard());
});

export default router;