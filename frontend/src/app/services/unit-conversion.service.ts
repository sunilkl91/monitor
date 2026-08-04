import { Injectable } from '@angular/core';
import { ParameterKey } from '../models/telemetry.model';

@Injectable({ providedIn: 'root' })
export class UnitConversionService {
  private readonly velocityUnits = ['mm/s', 'cm/s', 'm/s', 'km/h', 'ft/s'] as const;
  private readonly pressureUnits = ['Pa', 'kPa', 'mbar', 'bar', 'psi', 'atm'] as const;
  private readonly temperatureUnits = ['°C', '°F', 'K'] as const;

  selectedUnits: Record<ParameterKey, string> = {
    velocity: 'cm/s',
    pressure: 'mbar',
    temperature: '°C',
  };

  getUnits(key: ParameterKey): readonly string[] {
    if (key === 'velocity') return this.velocityUnits;
    if (key === 'pressure') return this.pressureUnits;
    return this.temperatureUnits;
  }

  convert(key: ParameterKey, value: number, fromUnit: string, toUnit: string): number {
    if (fromUnit === toUnit) return value;

    if (key === 'velocity') {
      const base = this.toBaseVelocity(value, fromUnit);
      return this.fromBaseVelocity(base, toUnit);
    }
    if (key === 'pressure') {
      const base = this.toBasePressure(value, fromUnit);
      return this.fromBasePressure(base, toUnit);
    }
    const baseC = this.toBaseTemperature(value, fromUnit);
    return this.fromBaseTemperature(baseC, toUnit);
  }

  private toBaseVelocity(v: number, unit: string): number {
    const map: Record<string, number> = {
      'mm/s': 0.1, 'cm/s': 1, 'm/s': 100, 'km/h': 2777.78, 'ft/s': 30.48,
    };
    return v * (map[unit] ?? 1);
  }

  private fromBaseVelocity(v: number, unit: string): number {
    const map: Record<string, number> = {
      'mm/s': 10, 'cm/s': 1, 'm/s': 0.01, 'km/h': 0.00036, 'ft/s': 0.0328084,
    };
    return v * (map[unit] ?? 1);
  }

  private toBasePressure(v: number, unit: string): number {
    const map: Record<string, number> = {
      Pa: 0.01, kPa: 10, mbar: 1, bar: 1000, psi: 68.9476, atm: 1013.25,
    };
    return v * (map[unit] ?? 1);
  }

  private fromBasePressure(v: number, unit: string): number {
    const map: Record<string, number> = {
      Pa: 100, kPa: 0.1, mbar: 1, bar: 0.001, psi: 0.0145038, atm: 0.000986923,
    };
    return v * (map[unit] ?? 1);
  }

  private toBaseTemperature(v: number, unit: string): number {
    if (unit === '°F') return (v - 32) * (5 / 9);
    if (unit === 'K') return v - 273.15;
    return v;
  }

  private fromBaseTemperature(c: number, unit: string): number {
    if (unit === '°F') return c * (9 / 5) + 32;
    if (unit === 'K') return c + 273.15;
    return c;
  }
}