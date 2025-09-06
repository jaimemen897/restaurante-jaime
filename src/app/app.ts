import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Footer} from './components/footer/footer';
import {Locations} from './components/locations/locations';
import {Carta} from './components/carta/carta';
import {Aboutus} from './components/aboutus/aboutus';
import {Carrousel} from './components/carrousel/carrousel';
import {Navbar} from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Locations, Carta, Aboutus, Carrousel, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('restaurantejaime2');
}
