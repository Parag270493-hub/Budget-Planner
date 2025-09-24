import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProfileComponent } from './profile/profile.component';
import { FormComponent } from './form/form.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SideNavComponent } from './side-nav/side-nav.component';
import { HistoryComponent } from './history/history.component';
import { IncomeComponent } from './income/income.component';
import { ExpenseComponent } from './expense/expense.component';
import { TodoComponent } from './todo/todo.component';

const routes: Routes = [
    { path: 'login', component: FormComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'side-nav', component: SideNavComponent },
    { path: 'history', component: HistoryComponent },
    { path: 'income', component: IncomeComponent },
    { path: 'expense', component: ExpenseComponent },
    { path: 'todo', component: TodoComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BudgetPlannerRoutingModule { }
