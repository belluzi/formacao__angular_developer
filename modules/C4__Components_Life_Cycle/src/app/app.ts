import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from './title/title';
import { CheckSample } from './check-sample/check-sample';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Title, CheckSample, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('C6-Components-Life-Cycle');
  isAliveCheckSample: boolean = true;

  disposeCheckSample(): void {
    this.isAliveCheckSample = false;
  }
}
