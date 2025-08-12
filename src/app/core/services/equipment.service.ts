import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { AvailabilityQuery, EquipmentItem } from '../models/equipment.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  private api = inject(ApiService);

  list(keyword?: string): Observable<EquipmentItem[]> {
    return this.api.get('/equipment', { keyword });
  }

  getOne(id: string): Observable<EquipmentItem> {
    return this.api.get(`/equipment/${id}`);
  }

  availability(q: AvailabilityQuery): Observable<EquipmentItem[]> {
    return this.api.get('/equipment/availability', q);
  }
}