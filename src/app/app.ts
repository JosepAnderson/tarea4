import { Component, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Trending } from './components/trending/trending';
import { Featured } from './components/featured/featured';
import { Offer } from './components/offer/offer';
import { Categories } from './components/categories/categories';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, Trending, Featured, Offer, Categories],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('perri');
}