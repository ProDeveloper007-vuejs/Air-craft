import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'raw-data',
    loadComponent: () =>
      import('./pages/raw-data/raw-data').then(m => m.RawData)
  },
  {
    path: 'flights',
    loadComponent: () =>
      import('./pages/flights/flights').then(m => m.Flights)
  },
  {
    path: 'flight-analysis',
    loadComponent: () =>
      import('./pages/flight-analysis/flight-analysis').then(m => m.FlightAnalysis)
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./pages/events/events').then(m => m.Events)
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports').then(m => m.Reports)
  },
    {
        path: 'support',
        loadComponent: () =>
            import('./pages/support/support').then(m => m.Support)
    },


  { path: '**', redirectTo: 'dashboard' }
];
