import { Component} from '@angular/core';
import { Navbar } from './navbar/navbar';
import { CounterControl } from './counter-control/counter-control';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl:'app.css',
  imports:[Navbar,CounterControl]
})
export class App {
   
  

  
}