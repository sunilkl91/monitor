import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { NgxEchartsDirective } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { ParameterData, ParameterKey, StatusLevel } from '../../models/telemetry.model';
import { UnitConversionService } from '../../services/unit-conversion.service';
import { StatusService } from '../../services/status.service';


@Component({
  selector: 'app-gauge-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatSelectModule, FormsModule, NgxEchartsDirective],
  providers: [],
  templateUrl: './gauge-card.component.html',
  styleUrl: './gauge-card.component.scss',
})
export class GaugeCardComponent implements OnChanges {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) paramKey!: ParameterKey;
  @Input({ required: true }) data!: ParameterData;
  @Input() lastUpdated: Date | null = null;

  displayValue = 0;
  status: StatusLevel = 'Normal';
  gaugeOption: EChartsOption = {};
  chartOption: EChartsOption = {};

  constructor(
    public units: UnitConversionService,
    private statusService: StatusService
  ) {}

  ngOnChanges(): void {
    this.refresh();
  }

  onUnitChange(): void {
    this.refresh();
  }

  private refresh(): void {
    const unit = this.units.selectedUnits[this.paramKey];
    const baseUnit = this.data.unit;
    this.displayValue = this.units.convert(this.paramKey, this.data.value, baseUnit, unit);
    this.status = this.statusService.getStatus(this.paramKey, this.data.value);

    this.gaugeOption = {
      series: [{
        type: 'gauge',
        min: 0,
        max: this.paramKey === 'pressure' ? 1200 : this.paramKey === 'velocity' ? 300 : 60,
        progress: { show: true },
        detail: { formatter: `{value} ${unit}` },
        data: [{ value: this.displayValue }],
      }],
    };

    const history = this.data.history.map((h) => ({
      ...h,
      value: this.units.convert(this.paramKey, h.value, baseUnit, unit),
    }));

    this.chartOption = {
      animation: false,
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const p = Array.isArray(params) ? params[0] : params;
          return `${p.name}<br/>${p.value} ${unit}`;
        },
      },
      toolbox: {
        feature: { dataZoom: { yAxisIndex: 'none' }, restore: {}, saveAsImage: {} },
      },
      dataZoom: [{ type: 'inside' }, { type: 'slider' }],
      xAxis: { type: 'category', data: history.map((h) => h.time) },
      yAxis: { type: 'value', name: unit },
      series: [{ type: 'line', smooth: true, data: history.map((h) => h.value) }],
    };
  }
}