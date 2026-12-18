import { Component, signal } from '@angular/core';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';

@Component({
  imports: [Login, Signup],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-forms-deep-dive');
}
