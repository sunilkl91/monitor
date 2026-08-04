import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { DashboardResponse } from '../models/telemetry.model';

@Injectable({ providedIn: 'root' })
export class ExportService {
  exportCsv(rows: DashboardResponse[]): void {
    const flat = rows.map((r) => ({
      timestamp: r.timestamp,
      velocity: r.velocity.value,
      velocityUnit: r.velocity.unit,
      pressure: r.pressure.value,
      pressureUnit: r.pressure.unit,
      temperature: r.temperature.value,
      temperatureUnit: r.temperature.unit,
    }));
    const ws = XLSX.utils.json_to_sheet(flat);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Telemetry');
    const buf = XLSX.write(wb, { bookType: 'csv', type: 'array' });
    saveAs(new Blob([buf]), `telemetry-${Date.now()}.csv`);
  }

  exportExcel(rows: DashboardResponse[]): void {
    const flat = rows.map((r) => ({
      timestamp: r.timestamp,
      velocity: r.velocity.value,
      velocityUnit: r.velocity.unit,
      pressure: r.pressure.value,
      pressureUnit: r.pressure.unit,
      temperature: r.temperature.value,
      temperatureUnit: r.temperature.unit,
    }));
    const ws = XLSX.utils.json_to_sheet(flat);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Telemetry');
    const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([buf]), `telemetry-${Date.now()}.xlsx`);
  }
}