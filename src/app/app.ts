import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Poloczenie } from "./poloczenie/poloczenie";

@Component({
  selector: 'app-root',
  imports: [Poloczenie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('czolgi');
}
