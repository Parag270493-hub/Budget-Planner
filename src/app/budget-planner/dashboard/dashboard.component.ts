import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { SideNavComponent } from '../side-nav/side-nav.component';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, MatIconModule, SideNavComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  lastMonthIncome: string[] = ['January:$12000', 'Feb:$2000', 'March:$2500'];
  currentMonthIncome: string = '$4000';

  lastMonthExpense: string[] = ['January:$12000', 'Feb:$2000', 'March:$2500'];
  currentMonthExpense: string = '$4000';

  todoTranscation: { description: string }[] = [
    { description: 'Pay light bill' },
    { description: 'submit report' },
    { description: 'buy laptop ' },
    { description: 'buy mobile' },
  ]

  totalCurrentMonthIncome: number = 12000;
  totalCurrentMonthExpense: number = 200;
  constructor(private route: Router) { }

  onIncome(): void {
    this.route.navigate(['/budget-planner/income'])
  }

  onExpense(): void {
    this.route.navigate(['/budget-planner/expense'])
  }

  onTodo(): void {
    this.route.navigate(['/budget-planner/todo'])
  }

  get currentMonthSavings(): number {
    return this.totalCurrentMonthIncome - this.totalCurrentMonthExpense
  }

}
