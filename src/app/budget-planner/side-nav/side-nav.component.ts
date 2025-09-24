import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  imports: [MatIconModule],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss'
})
export class SideNavComponent {
  isSlideOut = true;

  constructor(private router: Router) { }
  toggleSlideOut(): void {
    this.isSlideOut = !this.isSlideOut
  }

  onDash(): void {
    this.router.navigate(['/budget-planner/dashboard']);
  }

  onProfile(): void {
    this.router.navigate(['/budget-planner/profile']);
  }

  onHistory(): void {
    this.router.navigate(['/budget-planner/history']);
  }

  onLogout(): void {
    this.router.navigate(['/budget-planner/login']);
  }
}
