import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AuthPageComponent } from './pages/auth-page.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'login', component: AuthPageComponent, data: { mode: 'login' } },
  { path: 'register', component: AuthPageComponent, data: { mode: 'register' } },
  { path: 'tasks', component: DashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'tasks' }
];
