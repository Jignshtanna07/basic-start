import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-encapsulated',
  imports: [FormsModule],
  templateUrl: './encapsulated.html',
  styleUrl: './encapsulated.scss',
  encapsulation:ViewEncapsulation.Emulated
})
export class Encapsulated {

}
