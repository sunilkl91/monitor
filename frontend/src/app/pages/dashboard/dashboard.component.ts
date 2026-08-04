import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subscription } from 'rxjs';
import { GaugeCardComponent } from '../../components/gauge-card/gauge-card.component';
import { TelemetryService } from '../../services/telemetry.service';
import { ExportService } from '../../services/export.service';
import { ThemeService } from '../../services/theme.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    GaugeCardComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit, OnDestroy {

  private sub?: Subscription;
 private readonly telemetry = inject(TelemetryService);
   constructor(
    private exportService: ExportService,
    public theme: ThemeService
  ) {
    
  }

  data$ = this.telemetry.data$;
  connection$ = this.telemetry.connection$;
  lastUpdated$ = this.telemetry.lastUpdated$;
  error$ = this.telemetry.errorMessage$;

  ngOnInit(): void {
    this.telemetry.startPolling();
  }

  exportCsv(): void {
    this.exportService.exportCsv(this.telemetry.getCollectedData());
  }

  exportExcel(): void {
    this.exportService.exportExcel(this.telemetry.getCollectedData());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}