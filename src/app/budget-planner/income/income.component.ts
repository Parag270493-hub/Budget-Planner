import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-income',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './income.component.html',
  styleUrl: './income.component.scss'
})
export class IncomeComponent {
  incomeForm: any;
  selectedMonth: any;
  januaryIncome: any[] = [
    { source: "Salary", amount: 5000, investments: "401(k)" },
    { source: "Freelancing", amount: 1000, investments: "stocks" }
  ]

  februaryIncome: any[] = [
    { source: "Salary", amount: 5000, investments: "401(k)" },
    { source: "Rental income", amount: 4000, investments: "Real Estate" }
  ]

  marchIncome: any[] = [
    { source: "Salary", amount: 5000, investments: "401(k)" },
    { source: "Freelancing", amount: 1000, investments: "stocks" },
    { source: "Rental income", amount: 4000, investments: "Real Estate" }
  ]
  monthSelected: boolean = false;


  constructor(private fb: FormBuilder, private route: Router) {

    const currentDate = new Date();
    this.selectedMonth = currentDate.toLocaleString('default', { month: 'long' })
  }

  ngOnInit(): void {
    this.incomeForm = this.fb.group({
      month: ['', Validators.required],
      source: ['', Validators.required],
      amount: ['', Validators.required],
      investments: ['', Validators.required]
    })
  }

  onSubmit(): void {
    if (this.incomeForm.valid) {
      const income = this.incomeForm.value;
      switch (this.selectedMonth) {
        case 'January':
          this.januaryIncome.push(income);
          break;
        case 'February':
          this.februaryIncome.push(income);
          break;
        case 'March':
          this.marchIncome.push(income);
          break;
        default:
          break
      }
      this.incomeForm.reset();
      this.incomeForm.pathValue({ month: '', source: '', amount: '', investments: '' })
    }

  }

  onChange(event: any): void {
    this.selectedMonth = event.target.value;
    this.monthSelected = true;
    this.getFilteredIncome();

  }

  getFilteredIncome() {
    let filteredIncome: any[] = []
    switch (this.selectedMonth) {
      case 'January':
        filteredIncome = [...this.januaryIncome];
        break;
      case "February":
        filteredIncome = [...this.februaryIncome];
        break;
      case "March":
        filteredIncome = [...this.marchIncome];
        break;
      default:
        break;
    }
    return filteredIncome;
  }

  calculateTotalIncome(month: string): any {
    let totalIncome = 0;
    for (let income of this.getIncomeForMonth(month)) {
      totalIncome += income.amount
    }
    return totalIncome
  }

  getIncomeForMonth(month: string): any[] {
    switch (month) {
      case 'January':
        return this.januaryIncome;
      case 'February':
        return this.februaryIncome;
      case 'March':
        return this.marchIncome;
      default:
        return []
    }
  }

  saveForm(): void {
    console.log("form saved");
  }

  onBack(): void {
    this.route.navigate(['/budget-planner/dashboard'])
  }
}
