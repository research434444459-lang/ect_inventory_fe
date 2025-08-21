import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  get<T>(url: string, params?: any) {
  const cleaned: Record<string, any> = {};
  if (params) {
    Object.keys(params).forEach(k => {
      const v = params[k];
      if (v !== undefined && v !== null && v !== '') cleaned[k] = v;
    });
  }
  return this.http.get<T>(`${this.base}${url}`, { params: cleaned });
}
  post<T>(url: string, body?: any) { return this.http.post<T>(`${this.base}${url}`, body); }
  put<T>(url: string, body?: any)  { return this.http.put<T>(`${this.base}${url}`, body); }
  del<T>(url: string)              { return this.http.delete<T>(`${this.base}${url}`); }
}