import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private toast = inject(ToastService);

  showPassword = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  user: any = {
    email: '',
    password: ''
  };

  onSubmit() {
    if (this.loginForm.valid) {
      this.user.email = this.loginForm.value.email || '';
      this.user.password = this.loginForm.value.password || '';

      this.authService.loginUser(this.user).subscribe({
        next: (res: any) => {
          this.toast.show('Logged in successfully! Welcome back.', 'success');
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          this.toast.show(err.error?.message || 'Login failed. Please check your credentials.', 'error');
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
