import { Component, OnInit, OnChanges, Input } from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.html',
  styleUrl: './title.css',
})
export class Title implements OnInit, OnChanges {
  @Input() nome: string = '';

  constructor() {
    console.log(`Constructor ${this.nome}`);
  }

  ngOnInit(): void {
    console.log('OnInit ' + this.nome);
  }

  ngOnChanges(): void {
    console.log('OnChanges ' + this.nome);
  }
}
