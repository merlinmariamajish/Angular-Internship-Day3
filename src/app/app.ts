import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordian } from './accordian/accordian';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Contactus } from './contactus/contactus';

@Component({
  imports: [Navbar, Accordian, Carousel, Home, Aboutus, Contactus, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('project');
}
