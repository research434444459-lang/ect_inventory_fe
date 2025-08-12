import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(token: string) { localStorage.setItem('le_token', token); }
  logout() { localStorage.removeItem('le_token'); }
  get token() { return localStorage.getItem('le_token'); }
  get isLoggedIn() { return !!this.token; }
}