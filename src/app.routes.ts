import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./app/pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'availability', loadComponent: () => import('./app/pages/availability/availability.component').then(m => m.AvailabilityComponent) },
  { path: 'equipment/:id', loadComponent: () => import('./app/pages/equipment-detail/equipment-detail.component').then(m => m.EquipmentDetailComponent) },
  { path: 'admin', loadComponent: () => import('./app/pages/admin/admin-home.component').then(m => m.AdminHomeComponent) },
  { path: 'admin/login', loadComponent: () => import('./app/pages/admin/admin-login.component').then(m => m.AdminLoginComponent) },
  { path: '**', redirectTo: '' }
];