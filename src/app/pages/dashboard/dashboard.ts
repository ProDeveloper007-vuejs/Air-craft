import { Component } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { BarController, CategoryScale, Chart, ChartConfiguration, ChartData, ChartOptions, ChartType, Color, Legend, LinearScale, LineController, LineElement, PointElement, Title, Tooltip } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  LineController
);

@Component({
  selector: 'app-dashboard',
  imports: [BaseChartDirective,NgxChartsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {





  
  // ===== Bar Chart (Top 10 Events) =====
  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: { color: '#000' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#000', maxRotation: 45, minRotation: 45 }
      },
      y: {
        ticks: { color: '#000', stepSize: 6 }
      }
    }
  };

  public barChartLabels = [
    'Bank Angle',
    'High Speed',
    'Hard Landing',
    'Unstable Approach',
    'GPWS Warning'
  ];

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: this.barChartLabels,
    datasets: [
      {
        data: [24, 18, 15, 12, 10],
        label: 'Event Count',
        backgroundColor: '#3b82f6',
        borderRadius: 4
      }
    ]
  };

  
  lineData = [
    {
      name: 'Count',
      series: [
        { name: '2024-03-01', value: 12 },
        { name: '2024-03-05', value: 19 },
        { name: '2024-03-10', value: 14 },
        { name: '2024-03-15', value: 24 }
      ]
    }
  ];
colorScheme = {
  domain: ['#3b82f6'] 
};
lineLabels = this.lineData.map(d => d.name);

  public pieChartType: ChartType = 'pie';

  public pieChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#000',
          font: { size: 14 }
        }
      }
    }
  };

  public pieChartData: ChartData = {
    labels: ['Severe', 'Moderate', 'Minor'],
    datasets: [
      {
        data: [10, 20, 40],
        backgroundColor: ['#ff6f6f', '#4dd0e1', '#29b6f6'],
        borderWidth: 0
      }
    ]
  };


  // Table data
  latestFlights = [
    { to: 'LAX', tko: 'Normal', cr: 'Check', app: 'Warning' },
    { to: 'ORD', tko: 'Warning', cr: 'Normal', app: 'Normal' },
    { to: 'MIA', tko: 'Normal', cr: 'Normal', app: 'Check' },
    { to: 'SEA', tko: 'Warning', cr: 'Check', app: 'Normal' },
    { to: 'ATL', tko: 'Normal', cr: 'Normal', app: 'Warning' },
    { to: 'BOS', tko: 'Normal', cr: 'Check', app: 'Normal' }
  ];

}