import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormGroup,
} from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['../auth-pages.css'],
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
})
export class LoginComponent {
  // Reactive form for login
  loginForm: FormGroup;

  // Feedback messages
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Initialize the login form with validators
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  // Handle form submission
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    // Call AuthService to log in
    this.authService.login({ email, password }).subscribe({
      next: (res) => {
        this.authService.saveToken(res.access_token);
        this.successMessage = 'Login successful! Redirecting...';

        // Redirect to products page after 1 second
        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 1000);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Login failed! Please check your credentials.';
      },
    });
  }
}
