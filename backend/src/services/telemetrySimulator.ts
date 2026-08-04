import { DashboardResponse } from '../types/telemetry';

const MAX_HISTORY = 100;

interface ParameterState {
  baseValue: number;
  currentValue: number;
  unit: string;
  history: { time: string; value: number }[];
}

export class TelemetrySimulator {
  private cycleCount = 0;
  private readonly parameters: Record<string, ParameterState> = {
    velocity: { baseValue: 185.4, currentValue: 185.4, unit: 'cm/s', history: [] },
    pressure: { baseValue: 1012, currentValue: 1012, unit: 'mbar', history: [] },
    temperature: { baseValue: 36.8, currentValue: 36.8, unit: '°C', history: [] },
  };

  constructor() {
    this.seedHistory();
    setInterval(() => this.tick(), 1000);
  }

  private seedHistory(): void {
    const now = Date.now();
    for (let i = 4; i >= 0; i--) {
      const date = new Date(now - i * 1000);
      for (const key of Object.keys(this.parameters)) {
        this.pushHistory(key, date, this.parameters[key].currentValue);
      }
    }
  }

  private tick(): void {
    this.cycleCount++;
    const driftToBase = this.cycleCount % 5 === 0;

    for (const key of Object.keys(this.parameters)) {
      const param = this.parameters[key];

      if (driftToBase) {
        param.currentValue += (param.baseValue - param.currentValue) * 0.08;
      } else {
        const delta = (Math.random() - 0.5) * 0.2;
        param.currentValue *= 1 + delta;
      }

      param.currentValue = this.round(key, param.currentValue);
      this.pushHistory(key, new Date(), param.currentValue);
    }
  }

  private round(key: string, value: number): number {
    return key === 'pressure' ? Math.round(value) : Math.round(value * 10) / 10;
  }

  private pushHistory(key: string, date: Date, value: number): void {
    const param = this.parameters[key];
    const time = date.toISOString().slice(11, 19);
    param.history.push({ time, value });
    if (param.history.length > MAX_HISTORY) param.history.shift();
  }

  getDashboard(): DashboardResponse {
    const clone = (p: ParameterState) => ({
      value: p.currentValue,
      unit: p.unit,
      history: [...p.history],
    });

    return {
      timestamp: new Date().toISOString(),
      velocity: clone(this.parameters.velocity),
      pressure: clone(this.parameters.pressure),
      temperature: clone(this.parameters.temperature),
    };
  }
}