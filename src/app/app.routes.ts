import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AvailabilityComponent } from './pages/availability/availability.component';
import { EquipmentDetailComponent } from './pages/equipment-detail/equipment-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'availability', component: AvailabilityComponent },
  { path: 'equipment/:id', component: EquipmentDetailComponent },
  { path: '**', redirectTo: '' }
];
