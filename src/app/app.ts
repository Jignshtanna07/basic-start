import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Btn } from './btn/btn';
import { Shadowdom } from './shadowdom/shadowdom';
import { Capsulatenone } from './capsulatenone/capsulatenone';
import { Encapsulated } from './encapsulated/encapsulated';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Btn,Shadowdom,Capsulatenone,Encapsulated,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('basic-start');

  cansave : boolean = false;

  count : number = 0;

  trackCount(){
    this.count++;
    console.log("Count is ", this.count);
  }
}
