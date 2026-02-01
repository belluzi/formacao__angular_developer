import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Aula de Services</h1>
    <app-card></app-card>
    <router-outlet></router-outlet>
  `,
  standalone: false,
  styleUrl: './app.component.css',
})
export class AppComponent {
  protected readonly title = signal('C10__Services_Angular');
}
