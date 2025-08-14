import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Sidebar } from './core/sidebar/sidebar';
import { Dashboard } from './pages/dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 collapsed = false; // sidebar state
  onToggleSidebar() { this.collapsed = !this.collapsed; }

  ngOnInit() {
  window.addEventListener('resize', this.onResize.bind(this));
  this.onResize(); // set initial state
}

onResize() {
  if (window.innerWidth < 992) {
    this.collapsed = true; 
  } else {
    this.collapsed = false;
  }
}
}
