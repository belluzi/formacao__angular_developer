import { Component, Input } from '@angular/core';

@Component({
  selector: 'my-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css'],
})
export class Button {
  @Input() label!: string; // Decorator para receber valor externo
  buttonText: string = 'Acessar';
  buttonTexts: string[] = ['Vender', 'Comprar'];
  buttonNumber: number = 1;
  buttonObject = {
    label: 'Adicionar ao carrinho',
  };

  getAlert(num: number): void {
    alert(num);
  }
}
