import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  BehaviorSubject,
  catchError,
  interval,
  of,
  startWith,
  Subscription,
  switchMap,
  tap,
} from 'rxjs';
import { DashboardResponse } from '../models/telemetry.model';

export type ConnectionState = 'connected' | 'disconnected' | 'loading' | 'error';

@Injectable({ providedIn: 'root' })
export class TelemetryService implements OnDestroy {
  private readonly apiUrl = 'http://localhost:3000/api/dashboard';
  private sub?: Subscription;

  data$ = new BehaviorSubject<DashboardResponse | null>(null);
  connection$ = new BehaviorSubject<ConnectionState>('loading');
  lastUpdated$ = new BehaviorSubject<Date | null>(null);
  errorMessage$ = new BehaviorSubject<string | null>(null);

  private collected: DashboardResponse[] = [];

  startPolling(): void {
    this.sub?.unsubscribe();
    this.sub = interval(1000)
      .pipe(
        startWith(0),
        switchMap(() =>
          this.http.get<DashboardResponse>(this.apiUrl).pipe(
            tap((data) => {
              this.data$.next(data);
              this.lastUpdated$.next(new Date());
              this.connection$.next('connected');
              this.errorMessage$.next(null);
              this.collected.push(data);
              if (this.collected.length > 500) this.collected.shift();
            }),
            catchError((err) => {
              this.connection$.next('error');
              this.errorMessage$.next(err.message ?? 'Failed to fetch telemetry');
              return of(null);
            })
          )
        )
      )
      .subscribe();
  }

  getCollectedData(): DashboardResponse[] {
    return [...this.collected];
  }

  constructor(private http: HttpClient) {}

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}