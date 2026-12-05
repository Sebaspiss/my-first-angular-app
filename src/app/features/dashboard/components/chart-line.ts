import { Component, OnInit, computed, inject } from "@angular/core";
import { UIChart } from 'primeng/chart';
import { Card } from "primeng/card";
import { ChartLineService } from "../services/chart-line.service";
import { ChartPeriod } from "../models/chart-line.model";

import type { ChartData, ChartOptions } from 'chart.js';

@Component({
  selector: "chart-line",
  templateUrl: "./chart-line.html",
  imports: [UIChart, Card]
})
export class ChartLine {
  protected chartService = inject(ChartLineService);

  protected readonly selectedPeriod = this.chartService.selectedPeriod;
  private readonly theme = readThemeColors();

  protected readonly options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: this.theme.text } } },
    scales: {
      x: { ticks: { color: this.theme.muted }, grid: { color: this.theme.border }, border: { display: false } },
      y: { ticks: { color: this.theme.muted }, grid: { color: this.theme.border }, border: { display: false } }
    }
  };

  protected readonly data = computed<ChartData<'line'>>(() => {
    const chart = this.chartService.chartData();
    return {
      labels: chart.labels,
      datasets: chart.datasets.map((ds, i) => ({
        label: ds.label,
        data: ds.data,
        fill: false,
        borderColor: this.theme.series[i % this.theme.series.length],
        tension: 0.4
      }))
    };
  });

  protected selectPeriod(period: ChartPeriod): void {
    this.chartService.setPeriod(period);
  }
}

function readThemeColors() {
  const s = getComputedStyle(document.documentElement);
  const v = (name: string) => s.getPropertyValue(name).trim();
  return {
    text: v('--p-text-color'),
    muted: v('--p-text-muted-color'),
    border: v('--p-content-border-color'),
    series: [v('--p-cyan-500'), v('--p-gray-500')]
  };
}