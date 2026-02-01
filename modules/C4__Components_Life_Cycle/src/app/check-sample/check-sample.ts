import {
  Component,
  OnInit,
  DoCheck,
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';

@Component({
  selector: 'app-check-sample',
  imports: [],
  templateUrl: './check-sample.html',
  styleUrl: './check-sample.css',
})
export class CheckSample
  implements
    OnInit,
    DoCheck,
    AfterContentChecked,
    AfterContentInit,
    AfterViewChecked,
    AfterViewInit,
    OnDestroy
{
  quantity: number = 0;

  constructor() {}

  add() {
    this.quantity += 1;
  }

  decrease() {
    this.quantity -= 1;
  }

  // ao iniciar o componente
  ngOnInit(): void {
    console.log('ngOnInit');
  }

  // Alteração => verificar componente novamente: DoCheck -> content -> view
  ngDoCheck(): void {
    console.log('ngDoCheck');
  }

  // depois da inicialização do conteúdo
  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }

  // depois da inicialização da view
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }

  // depois que o conteúdo foi verificado pós-alteração
  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }

  // view verificada, após alguma alteração
  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
  }

  // ao destruir o componente
  ngOnDestroy(): void {
    console.log('Goodbye my friend...');
  }
}
