import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Carousel } from "./carousel/carousel";
import { Home } from "./home/home";
import { Products } from './products/products';
import { About } from "./about/about";
import { Contact } from "./contact/contact";
import { P1 } from "./p1/p1";
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet , Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce');
}
