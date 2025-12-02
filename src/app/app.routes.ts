import { Routes } from '@angular/router';
import { PublicComponent } from './public/public.component';
import { AdminComponent } from './admin/admin.component';
import { ReportsComponent } from './admin/reports/reports.component';
import { LoginComponent } from './public/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/public', pathMatch: 'full' },
  { path: 'public', component: PublicComponent },
  { path: 'admin/reports', component: ReportsComponent, canActivate: [authGuard, roleGuard(['admin'])] },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard] },
  { path: 'public/login', component: LoginComponent}
];
