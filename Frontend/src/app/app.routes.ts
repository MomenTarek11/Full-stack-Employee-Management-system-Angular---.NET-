import { Routes } from '@angular/router';
import { Login } from './core/auth/login/login';
import { EmployeeList } from './features/employees/components/employee-list/employee-list';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { DepartementList } from './features/departments/components/departement-list/departement-list';
import { Designations } from './features/designation/components/designations/designations';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'employees', pathMatch: 'full' },
      { path: 'employees', component: EmployeeList },
      { path: 'department', component: DepartementList },
      { path: 'designations', component: Designations },
    ],
  },
];
