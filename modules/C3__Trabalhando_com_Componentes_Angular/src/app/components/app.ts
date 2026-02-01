import { Component, VERSION } from '@angular/core';
import { MenuComponent } from '../components/menu.component';
import { Button } from './button.component';
import { EntryDataComponent } from './entry-data.component';

@Component({
  selector: 'app-root',
  imports: [MenuComponent, Button, EntryDataComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  name = 'Lucas Belluzi';
  message =
    'Essa foi a mensagem definida no typescript do componente! <br/>' +
    '<b>Versão do Angular:</b> ' +
    VERSION.major;
  buttonLabel: string = 'Carrinho';
}
