import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  activeSection: 'employees' | 'departments' | 'designations' = 'employees';

  selectSection(section: 'employees' | 'departments' | 'designations', event: Event): void {
    event.preventDefault();
    this.activeSection = section;
  }
}
