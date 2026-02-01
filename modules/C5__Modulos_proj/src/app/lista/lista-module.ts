import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from './input/input';
import { ListView } from './list-view/list-view';

@NgModule({
  declarations: [],
  imports: [CommonModule, InputComponent, ListView],
  exports: [InputComponent, ListView],
})
export class ListaModule {}
