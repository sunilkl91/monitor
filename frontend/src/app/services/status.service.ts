import { Injectable } from '@angular/core';
import { ParameterKey, StatusLevel } from '../models/telemetry.model';

@Injectable({ providedIn: 'root' })
export class StatusService {
  getStatus(key: ParameterKey, value: number): StatusLevel {
    const ranges: Record<ParameterKey, { warn: [number, number]; crit: [number, number] }> = {
      velocity: { warn: [150, 220], crit: [100, 250] },
      pressure: { warn: [980, 1040], crit: [950, 1070] },
      temperature: { warn: [30, 42], crit: [25, 45] },
    };
    const r = ranges[key];
    if (value < r.crit[0] || value > r.crit[1]) return 'Critical';
    if (value < r.warn[0] || value > r.warn[1]) return 'Warning';
    return 'Normal';
  }
}