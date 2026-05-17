import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {

  // Injecting auth service
  authService = inject(AuthService);

  // Injecting FormBuilder
  private fb = inject(FormBuilder);

  // Injecting Router
  private router = inject(Router);

  // Injecting ToastService
  private toast = inject(ToastService);

  // Reactive Form
  registerForm = this.fb.group({

    name: ['', Validators.required],

    email: [
      '',
      [Validators.required, Validators.email]
    ],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]
    ],

    password: [
      '',
      [Validators.required, Validators.minLength(6)]
    ]

  });

  // User object
  user: any = {
    name: '',
    email: '',
    phone: " ",
    password: ''
  };

  onSubmit() {

    // Check form valid or not
    if (this.registerForm.valid) {

      // Store form values into user object
      this.user.name =
        this.registerForm.value.name || '';

      this.user.email =
        this.registerForm.value.email || '';

      this.user.password =
        this.registerForm.value.password || '';

      console.log('User Data:', this.user);

      // Sending data to backend
      this.authService.registerUser(this.user)
        .subscribe({

          // Success response
          next: (res: any) => {

            console.log('Success Response:', res);
            this.toast.show('Registration successful! Please log in.', 'success');
            this.router.navigate(['/login']);

          },

          // Error response
          error: (err: any) => {

            console.log('Error Response:', err);
            this.toast.show(err.error?.message || 'Registration failed. Please try again.', 'error');

          }

        });

    }

    else {

      // Show validation errors
      this.registerForm.markAllAsTouched();

    }

  }

}