import { Component } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  template: `
    <nav class="navbar">

      <a
        routerLink="/"
        routerLinkActive="active"
        [routerLinkActiveOptions]="{ exact: true }">
        Dashboard
      </a>

      <a
        routerLink="/add-student"
        routerLinkActive="active">
        Add Student
      </a>

      <a
        routerLink="/students"
        routerLinkActive="active">
        Student List
      </a>

    </nav>

    <router-outlet></router-outlet>
  `,
  styleUrl: './app.css'
})
export class App {
}