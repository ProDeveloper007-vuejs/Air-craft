import { CommonModule } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-sidebar',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  @Input() collapsed = true;

 main = [
  { icon: 'bi-house', label: 'Dashboard', route: '/dashboard' },
  { icon: 'bi-database', label: 'Raw Data', route: '/raw-data' },
];

analysis = [
  { icon: 'bi-airplane', label: 'Flights', route: '/flights' },
  { icon: 'bi-graph-up', label: 'Flight Analysis', route: '/flight-analysis' },
  { icon: 'bi-exclamation-triangle', label: 'Events', badge: '3', route: '/events' },
];

support = [
  { icon: 'bi-file-text', label: 'Reports', route: '/reports' },
  { icon: 'bi-question-circle', label: 'Support', route: '/support' },
];

settings = [
  { theme: 'dark', icon: 'bi-moon-stars-fill', route: '/settings' }
];


  
  active = 'Dashboard';
  setActive(item:any) { this.active = item.label; }
  DarkTheme(data: any) {
    if (data.theme === 'dark') {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    }

  }




}
