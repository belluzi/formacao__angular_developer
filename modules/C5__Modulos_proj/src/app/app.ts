import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaModule } from './lista/lista-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('C8-modulo-proj');
}
