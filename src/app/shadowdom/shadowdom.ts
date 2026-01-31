import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-shadowdom',
  imports: [FormsModule],
  templateUrl: './shadowdom.html',
  styleUrl: './shadowdom.scss',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class Shadowdom {

}
