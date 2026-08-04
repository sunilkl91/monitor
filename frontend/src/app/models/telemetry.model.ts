export interface HistoryPoint {
  time: string;
  value: number;
}

export interface ParameterData {
  value: number;
  unit: string;
  history: HistoryPoint[];
}

export interface DashboardResponse {
  timestamp: string;
  velocity: ParameterData;
  pressure: ParameterData;
  temperature: ParameterData;
}

export type ParameterKey = 'velocity' | 'pressure' | 'temperature';
export type StatusLevel = 'Normal' | 'Warning' | 'Critical';
export type ThemeMode = 'light' | 'dark';