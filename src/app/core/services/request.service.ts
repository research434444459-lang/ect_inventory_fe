import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { BorrowRequest } from '../models/request.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RequestService {
  private api = inject(ApiService);

  today(): Observable<BorrowRequest[]> { return this.api.get('/requests/today'); }
  searchByDate(dateISO: string): Observable<BorrowRequest[]> { return this.api.get('/requests', { date: dateISO }); }
  approve(id: string) { return this.api.post(`/requests/${id}/approve`, {}); }
  reject(id: string)  { return this.api.post(`/requests/${id}/reject`, {}); }
}