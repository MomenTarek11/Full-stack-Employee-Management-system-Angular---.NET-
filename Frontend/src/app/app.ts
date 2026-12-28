import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgxSpinnerModule],
  templateUrl: './app.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Employee-Management-system');
}
