import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../app/core/services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.component.html'
})
export class AdminLoginComponent {
  username = '';
  password = '';
  error = '';
  private router = inject(Router);
  private auth = inject(AuthService);

  submit() {
    // เชื่อม API จริงภายหลัง ตอนนี้ mock
    if (this.username && this.password) {
      this.auth.login('mock-token');
      this.router.navigateByUrl('/admin');
    } else {
      this.error = 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน';
    }
  }
}