import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-entry-data',
  templateUrl: './entry-data.component.html',
  styleUrls: ['./entry-data.component.css'],
  imports: [FormsModule],
})
export class EntryDataComponent {
  placeholder: string = 'E-mail';
  placepass: string = 'Senha';
  color: string = 'blue';
}
