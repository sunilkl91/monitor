import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ThemeMode } from '../models/telemetry.model';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme$ = new BehaviorSubject<ThemeMode>('light');

  toggle(): void {
    const next = this.theme$.value === 'light' ? 'dark' : 'light';
    this.theme$.next(next);
    document.body.classList.toggle('dark-theme', next === 'dark');
  }
}