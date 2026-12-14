import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminComponent } from './pages/admin/admin.component';
import { adminGuard } from './core/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Luxe Frame Studio | Photography' },
  { path: 'admin/login', component: AdminLoginComponent, title: 'Admin Login | Luxe Frame Studio' },
  { path: 'admin', component: AdminComponent, canActivate: [adminGuard], title: 'Admin Dashboard | Luxe Frame Studio' },
  { path: '**', redirectTo: '' }
];
